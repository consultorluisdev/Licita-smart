using LicitaSmart.Api.Data;
using LicitaSmart.Api.Features.Agent;
using LicitaSmart.Api.Features.Licitacoes;
using LicitaSmart.Api.Integrations.Pncp;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var databaseProvider = builder.Configuration["Database:Provider"];

if (string.IsNullOrWhiteSpace(databaseProvider))
{
    databaseProvider = builder.Environment.IsDevelopment()
        ? "Sqlite"
        : "Postgres";
}

var useSqlite = databaseProvider.Equals(
    "Sqlite",
    StringComparison.OrdinalIgnoreCase);

var connectionString = useSqlite
    ? builder.Configuration.GetConnectionString("Sqlite")
      ?? "Data Source=licitasmart.dev.db"
    : builder.Configuration.GetConnectionString("DefaultConnection")
      ?? throw new InvalidOperationException(
          "ConnectionStrings:DefaultConnection não foi configurada.");

builder.Services.AddDbContext<AppDbContext>(options =>
{
    if (useSqlite)
    {
        options.UseSqlite(connectionString);
    }
    else
    {
        options.UseNpgsql(connectionString);
    }
});

builder.Services.AddScoped<LicitacaoService>();

// configuracao PNCP
builder.Services.Configure<PncpOptions>(
    builder.Configuration.GetSection("Pncp"));

// client HTTP PNCP
builder.Services.AddHttpClient<IPncpClient, PncpClient>((ServiceProvider, client) =>
{
    var options = ServiceProvider.GetRequiredService<IOptions<PncpOptions>>().Value;

    client.BaseAddress = new Uri(options.BaseUrl);
    client.Timeout = TimeSpan.FromSeconds(90);

    client.DefaultRequestHeaders.Accept.ParseAdd("application/json");

    client.DefaultRequestHeaders.UserAgent.ParseAdd(
        "LicitaSmart/1.0");
})
.AddStandardResilienceHandler(options =>
{
    options.AttemptTimeout.Timeout = TimeSpan.FromSeconds(60);
    options.TotalRequestTimeout.Timeout = TimeSpan.FromSeconds(240);
    options.CircuitBreaker.SamplingDuration = TimeSpan.FromSeconds(150);
    options.Retry.MaxRetryAttempts = 2;
});

builder.Services.AddHostedService<PncpSynchronizer>();

// agente de analise (antes era o servico Rust na porta 8082)
var agentOptions = builder.Configuration
    .GetSection(AgentOptions.SectionName)
    .Get<AgentOptions>() ?? new AgentOptions();

builder.Services.Configure<AgentOptions>(
    builder.Configuration.GetSection(AgentOptions.SectionName));

builder.Services.AddHttpClient<AgentService>(client =>
{
    client.Timeout = TimeSpan.FromSeconds(agentOptions.TimeoutSeconds);
});

// sincronização automatica
builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
    {
        policy.AllowAnyHeader().AllowAnyMethod().AllowAnyOrigin();
    });
});

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();

    if (db.Database.IsSqlite())
    {
        await db.Database.EnsureCreatedAsync();
        await db.Database.ExecuteSqlRawAsync("PRAGMA journal_mode=WAL;");
    }
    else
    {
        const int maxTentativas = 5;

        for (var tentativa = 1; ; tentativa++)
        {
            try
            {
                await db.Database.MigrateAsync();
                break;
            }
            catch (Exception ex) when (tentativa < maxTentativas)
            {
                app.Logger.LogWarning(
                    ex,
                    "Falha ao aplicar migrations (tentativa {Tentativa}/{Total}). Nova tentativa em 5s.",
                    tentativa,
                    maxTentativas);

                await Task.Delay(TimeSpan.FromSeconds(5));
            }
        }
    }

    app.Logger.LogInformation(
        "Banco de dados configurado com provider {Provider}.",
        useSqlite ? "SQLite" : "PostgreSQL");
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("Frontend");

app.UseHttpsRedirection();

app.MapGet("/health", (AgentService agent) => Results.Ok(new
{
    status = "ok",
    agent = new
    {
        provider = agent.Provider,
        model = agent.Model
    }
}))
.WithName("HealthCheck")
.WithSummary("Verifica a disponibilidade da API")
.Produces(StatusCodes.Status200OK);

app.MapControllers();

app.Run();
