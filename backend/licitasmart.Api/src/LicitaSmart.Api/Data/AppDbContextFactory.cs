using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;

namespace LicitaSmart.Api.Data;

/// <summary>
/// Factory usada apenas em design-time (dotnet ef).
/// Garante que as migrations continuem sendo geradas para PostgreSQL,
/// mesmo que o ambiente de desenvolvimento use SQLite em runtime.
/// </summary>
public sealed class AppDbContextFactory : IDesignTimeDbContextFactory<AppDbContext>
{
  public AppDbContext CreateDbContext(string[] args)
  {
    var configuration = new ConfigurationBuilder()
        .SetBasePath(Directory.GetCurrentDirectory())
        .AddJsonFile("appsettings.json", optional: true)
        .AddJsonFile("appsettings.Development.json", optional: true)
        .AddUserSecrets(
            typeof(AppDbContextFactory).Assembly,
            optional: true)
        .AddEnvironmentVariables()
        .Build();

    var connectionString =
        configuration.GetConnectionString("DefaultConnection")
        ?? "Host=localhost;Port=5432;Database=licitasmart;Username=lfadmin;Password=design-time";

    var options = new DbContextOptionsBuilder<AppDbContext>()
        .UseNpgsql(connectionString)
        .Options;

    return new AppDbContext(options);
  }
}
