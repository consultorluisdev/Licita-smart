# Vistoria do Sistema — Licita Smart

**Data:** 07/12/2026  
**Escopo:** análise estática do repositório + validação de build, testes e execução local com SQLite.  
**Base analisada:** working tree local (inclui alterações ainda não commitadas de frontend e design system).  
**Ambiente:** Windows, .NET SDK 10.0.404, Node.js/npm, API em `http://localhost:8081`, frontend Vite em `http://localhost:5174`.

---

## 1. Resumo executivo

**Status geral: APTO para desenvolvimento local com SQLite. COM RESSALVAS para produção.**

O fluxo principal — API .NET + banco SQLite em desenvolvimento + sincronização com o PNCP + listagem de licitações + frontend React — está funcionando.

Validações realizadas nesta vistoria:

| Verificação | Resultado |
|---|---|
| Build do backend | ✅ 0 erros, 0 warnings |
| Testes automatizados | ✅ 4/4 aprovados |
| API `/health` | ✅ HTTP 200 |
| API `/licitacoes` | ✅ HTTP 200, 50 registros de SC |
| Banco SQLite | ✅ criado, schema aplicado, WAL ativo |
| Sincronização inicial PNCP | ✅ página 1 importada (50 registros) |
| Build do frontend | ✅ concluído |
| Lint do frontend | ✅ sem erros |
| Migrations PostgreSQL | ✅ `20261118021340_InitialCreate` localizada |
| PostgreSQL em execução local | ⚠️ não testado (sem instância local) |
| Chat do agente ponta a ponta | ⚠️ não testado (depende do Ollama/OpenAI) |
| Deploy no Render | ⚠️ não executado nesta vistoria |

**Principais riscos:** autenticação ainda é mock no frontend e não existe no backend; módulos de Favoritos, Órgãos e Auth estão vazios; CORS liberado para qualquer origem; sincronização inicial em produção pode varrer até 1000 páginas do PNCP a cada cold start.

---

## 2. Arquitetura real

| Camada | Tecnologia | Porta |
|---|---|---|
| Frontend | React 19 + TypeScript + Vite + Tailwind CSS | `5174` |
| Backend | .NET 10 / ASP.NET Core / EF Core 10 | `8081` |
| Agente de IA | Serviço interno da API (`POST /api/v1/chat`) | `8081` |
| Banco (dev) | SQLite (`licitasmart.dev.db`) | — |
| Banco (prod) | PostgreSQL (Render) | `5432` |
| Integração externa | API PNCP | `443` |

> O README raiz ainda descreve uma API Rust + Axum e portas antigas (`8080`/`8082`). A fonte correta para execução é `docs/COMO-RODAR.md`.

### Estrutura relevante

```text
Licita-smart/
├── backend/licitasmart.Api/
│   ├── src/LicitaSmart.Api/
│   │   ├── Data/                 # AppDbContext, factory design-time e migrations
│   │   ├── Domain/Entities/      # Licitacao, Orgao, Usuario, Favorito
│   │   ├── Features/
│   │   │   ├── Agent/            # agente interno (Ollama/OpenAI)
│   │   │   ├── Auth/             # scaffolding vazio
│   │   │   ├── Favoritos/        # scaffolding vazio
│   │   │   ├── Licitacoes/       # listagem e detalhe
│   │   │   └── Orgaos/           # scaffolding vazio
│   │   ├── Integrations/Pncp/    # client, synchronizer, options e models
│   │   └── Program.cs            # DI, provider de banco, CORS, startup
│   └── tests/LicitaSmart.Tests/
├── frontend/licita-ti/src/
│   ├── pages/                    # 12 telas
│   ├── services/                 # licitações, dashboard, agente e auth mock
│   ├── hooks/
│   └── api.ts                    # Axios centralizado
├── docs/
│   ├── COMO-RODAR.md
│   ├── AUDITORIA_COMPLETA.md     # desatualizada
│   └── STATUS-E-PROXIMOS-PASSOS.md
├── render.yaml
└── VISTORIA_SISTEMA.md
```

---

## 3. Banco de dados

### Desenvolvimento — SQLite

- Provider selecionado por `Database:Provider=Sqlite` ou, na ausência da chave, automaticamente em `Development`.
- Connection string padrão: `Data Source=licitasmart.dev.db`.
- Schema criado com `EnsureCreatedAsync()`.
- `PRAGMA journal_mode=WAL` habilitado.
- Arquivos `licitasmart.dev.db`, `-shm` e `-wal` ficam no diretório de execução da API.
- `.gitignore` cobre `*.db`, `*.db-shm` e `*.db-wal`.
- `.dockerignore` exclui banco local e `appsettings.Development.json` da imagem.

**Validação real:** banco criado em `backend/licitasmart.Api/src/LicitaSmart.Api/licitasmart.dev.db`, com 50 licitações de SC persistidas.

### Produção — PostgreSQL

- `Database:Provider=Postgres` definido em `render.yaml`.
- Startup aplica migrations com `MigrateAsync()` e até 5 tentativas com intervalo de 5 s.
- Migrations continuam exclusivamente PostgreSQL.
- `Data/AppDbContextFactory.cs` garante design-time em Npgsql, mesmo com o runtime dev em SQLite.

**Ressalva:** o caminho PostgreSQL não foi executado nesta máquina por não haver instância local, Docker ou WSL disponíveis. A migration existente foi validada via `dotnet ef migrations list --no-connect`.

### Observação sobre o Render free

O disco do Render free é efêmero. Por isso o SQLite é usado **somente em desenvolvimento**; produção permanece em PostgreSQL gerenciado.

---

## 4. Endpoints disponíveis

| Método | Rota | Situação |
|---|---|---|
| GET | `/health` | ✅ Funcional; retorna status e provider/modelo do agente |
| GET | `/licitacoes` | ✅ Funcional; filtros e paginação |
| GET | `/api/licitacoes` | ✅ Mesma action, rota alternativa |
| GET | `/licitacoes/{id}` | ✅ Funcional; 404 quando não encontrada |
| POST | `/api/v1/chat` | ✅ Implementado; depende de Ollama/OpenAI disponível |
| GET | `/swagger` | ✅ Apenas em Development |

Parâmetros aceitos em `/licitacoes`: `uf`, `municipio`, `orgao`, `modalidade`, `situacao`, `page`, `pageSize`.  
`pageSize` é limitado no serviço; `page` mínimo é 1.

---

## 5. Integração PNCP

- `PncpClient` consulta contratações com proposta aberta.
- Handler HTTP com resiliência padrão: tentativa de 60 s, total de 240 s, 2 retries e circuit breaker com janela de 150 s.
- `PncpSynchronizer` roda como `BackgroundService`.
- Sincronização inicial opcional via `Pncp:ExecutarAoSIniciar`.
- Execução diária no horário configurado (`Pncp:HorarioExecucao`, padrão 20:00).
- Upsert por `PncpId` e por CNPJ do órgão, evitando duplicação em novas execuções.

Configuração local atual: UF `SC`, 5 páginas por execução, sync inicial habilitado.  
Configuração de produção: sync inicial habilitado, UF `SC`, mas **sem limite explícito de páginas** — herda `MaxPaginasPorExecucao=1000` de `appsettings.json`.

---

## 6. Frontend

### Telas presentes

Dashboard, Licitações, Agent, Pesquisa, Monitoramento, Alertas, Fornecedores, Favoritos, Análises, Relatórios, Integrações, Configurações e Login.

### Integrações reais

- `Dashboard` → `dashboardService` → `/licitacoes`.
- `Licitações` → `useLicitacoes` → `/licitacoes`.
- `Agent` → `agentService` → `/api/v1/chat`.
- Status da sidebar → `/health` com polling.

### Configuração de URL

- `VITE_API_URL` ou fallback `http://localhost:8081`.
- `VITE_AGENT_URL` ou, na ausência, a mesma URL da API.
- Não há `.env.example` versionado no frontend.

### Autenticação

- `Login` usa `authService` **mockado** em `localStorage`.
- Credencial de demonstração: `admin@licitasmart.com` / `admin`.
- `App.tsx` não possui guarda de rota; todas as telas estão acessíveis sem login.
- O backend possui entidades `Usuario` e `Favorito`, mas os arquivos de Auth/Favoritos estão vazios.

---

## 7. Achados da vistoria

| ID | Severidade | Achado | Evidência | Impacto | Recomendação |
|---|---|---|---|---|---|
| A01 | **Alta** | Autenticação mock e rotas sem proteção | `services/authService.ts` usa token fixo em `localStorage`; `Features/Auth/*.cs` vazios; `Config/JwtOptions.cs` vazio | Qualquer pessoa acessa todas as telas; não há segurança real | Implementar Auth/JWT no backend e guarda de rotas no frontend antes de expor produção |
| A02 | **Alta** | Módulos Favoritos e Órgãos são apenas scaffolding | Controllers, services, DTOs e validators com 0 linha | Funcionalidades anunciadas não existem; endpoints retornariam 404 | Implementar ou remover os arquivos vazios para não induzir a erro |
| A03 | **Média** | CORS liberado para qualquer origem em todos os ambientes | `Program.cs`: `AllowAnyOrigin()` na policy `Frontend` | Superfície de ataque maior em produção | Restringir origens por ambiente (`AllowedOrigins` configurável) |
| A04 | **Média** | Sync inicial em produção pode varrer até 1000 páginas | `render.yaml` liga `ExecutarAoSIniciar=true`; `appsettings.json` define `MaxPaginasPorExecucao=1000` | Cold start longo, carga desnecessária no PNCP e risco de timeout/rate limit | Definir `Pncp__MaxPaginasPorExecucao` no Render (ex.: 5–20) ou desligar o sync inicial |
| A05 | **Média** | Filtro de TI não é aplicado de ponta a ponta | `Licitacoes.tsx` envia `apenas_ti: true`; `licitacaoService.ts` descarta o parâmetro; `LicitacaoQuery` não possui `ApenasTi` | A tela mostra licitações de alimentação, saúde etc. mesmo com o filtro de TI ativo | Implementar `ApenasTi` no backend e repassar o parâmetro no frontend |
| A06 | **Média** | Dashboard calcula métricas apenas sobre a primeira página | `dashboardService.ts` busca `pageSize=50` e agrega no cliente | Números não representam o total real do banco | Criar endpoint de estatísticas/agregação no backend |
| A07 | **Média** | README raiz desatualizado | Descreve Rust/Axum, `cargo run`, portas `8080`/`8082` e SQLite como “atual” | Onboarding incorreto e comandos que não funcionam | Reescrever o README com .NET 10, SQLite dev, PostgreSQL prod e porta `8081` |
| A08 | **Média** | `UseHttpsRedirection()` sem HTTPS configurado em dev | Log: “Failed to determine the https port for redirect” | Ruído no log e possível comportamento inconsistente atrás de proxy | Aplicar redirecionamento apenas fora de Development ou configurar forwarded headers/porta HTTPS |
| A09 | **Baixa** | Cobertura de testes insuficiente | 4 testes; `UnitTest1` vazio; sem testes de API/banco | Regressões em endpoints e sync passam despercebidas | Adicionar testes de integração com `WebApplicationFactory` e SQLite in-memory |
| A10 | **Baixa** | Sem pipeline de CI | Nenhum workflow em `.github/workflows` | Build/test/lint dependem de execução manual | Criar workflow de build, test e lint em PRs |
| A11 | **Baixa** | Arquivos de design system dentro do projeto da API | `components/`, `screens/`, `design-system.json`, `react-native-theme.ts` na raiz de `LicitaSmart.Api` | Poluição do projeto e risco de cópia indevida no publish | Mover para `docs/design-system/` ou pasta própria fora do projeto .NET |
| A12 | **Baixa** | `GlobalExceptionHandler` vazio | `Middleware/GlobalExceptionHandler.cs` com 0 linha | Erros não tratados retornam stack trace padrão | Implementar middleware ou remover o arquivo |
| A13 | **Baixa** | Ausência de `.env.example` no frontend | Nenhum arquivo versionado | Configuração inicial depende da documentação | Versionar `frontend/licita-ti/.env.example` |

---

## 8. Segurança e configuração

Pontos positivos:

- Nenhuma credencial real encontrada em arquivos versionados.
- `appsettings.Development.json` é ignorado pelo git.
- Banco local e configuração de desenvolvimento são excluídos do Docker.
- Swagger exposto apenas em Development.
- Chave da OpenAI prevista para variável de ambiente no Render.
- PNG/JSON de design system não contêm segredos.

Pontos de atenção:

- CORS aberto (A03).
- Autenticação inexistente (A01).
- Token mock em `localStorage` não deve ser tratado como segurança.
- O `render.yaml` usa `sync: false` para `Agent__OpenAiApiKey`, exigindo configuração manual no painel.

---

## 9. Riscos operacionais

1. **Render free dorme** — o primeiro acesso após inatividade pode demorar; com sync inicial de até 1000 páginas, pode piorar.
2. **SQLite não é opção para produção no Render free** — disco efêmero; manter PostgreSQL.
3. **PostgreSQL não foi testado localmente** — a primeira validação real será no deploy.
4. **Dependência de Ollama** — sem Ollama local ou chave OpenAI, `/api/v1/chat` responde 503.
5. **PNCP instável** — timeouts e 429 são tratados com retry, mas a sincronização pode ser interrompida; o banco mantém os registros já gravados.

---

## 10. Recomendações priorizadas

### P0 — antes de qualquer uso por terceiros

1. Implementar autenticação real (backend + frontend) e proteger rotas.
2. Restringir CORS às origens do frontend.
3. Limitar ou desligar a sincronização inicial no Render.

### P1 — próximas entregas

4. Implementar Favoritos e Órgãos (ou remover o scaffolding).
5. Corrigir o filtro de TI de ponta a ponta.
6. Criar endpoint de métricas do dashboard.
7. Atualizar o README raiz.
8. Adicionar testes de integração da API e do sync.

### P2 — qualidade e organização

9. Criar pipeline de CI.
10. Mover arquivos de design system para fora do projeto da API.
11. Implementar ou remover `GlobalExceptionHandler`.
12. Versionar `.env.example` do frontend.

---

## 11. Comandos de reprodução

### Backend

```powershell
cd backend/licitasmart.Api
dotnet build LicitaSmart.slnx
dotnet test LicitaSmart.slnx
dotnet run --project src/LicitaSmart.Api --launch-profile http
```

### Frontend

```powershell
cd frontend/licita-ti
npm install
npm run dev
```

### Validação rápida

```powershell
Invoke-RestMethod http://localhost:8081/health
Invoke-RestMethod "http://localhost:8081/licitacoes?page=1&pageSize=5"
```

### Recriar o banco SQLite

Pare a API e remova:

```powershell
Remove-Item licitasmart.dev.db, licitasmart.dev.db-shm, licitasmart.dev.db-wal -ErrorAction SilentlyContinue
```

A próxima execução recria o schema e, com `Pncp:ExecutarAoSIniciar=true`, repopula os dados.

---

## 12. Conclusão

A base de desenvolvimento está saudável: compila sem warnings, passa nos testes existentes, sobe com SQLite, cria o schema e entrega dados reais do PNCP para o frontend. A troca SQLite (dev) / PostgreSQL (prod) está implementada de forma consistente e documentada em `docs/COMO-RODAR.md`.

As lacunas mais relevantes não são de infraestrutura, e sim de **produto e segurança**: autenticação mock, módulos vazios, CORS aberto e filtros que não chegam ao backend. Resolver os itens P0 antes de abrir o sistema para usuários externos é o caminho recomendado.

> Esta vistoria reflete o estado do working tree em 07/12/2026 e não substitui testes de carga, pentest ou validação em ambiente de produção.
