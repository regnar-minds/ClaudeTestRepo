This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Run the app (always specify the csproj — the folder contains both a .csproj and .sln)
dotnet run --project ClaudeTestProject.csproj

# Build
dotnet build ClaudeTestProject.csproj

# EF Core migrations
dotnet ef migrations add <MigrationName> --project ClaudeTestProject.csproj
dotnet ef database update --project ClaudeTestProject.csproj
```

The app runs on `http://localhost:5255` (HTTP) or `https://localhost:7193` (HTTPS) in development.
Swagger UI is available at `/swagger` in the Development environment.

## Architecture

This is a minimal ASP.NET Core web API targeting .NET 10, using the minimal hosting model (`WebApplication.CreateBuilder`). There is no `Startup.cs` — all configuration and route registration happens in `Program.cs`.

- **Program.cs** — entry point; builds and runs the app, registers all routes
- **appsettings.json / appsettings.Development.json** — configuration (logging, allowed hosts)
- **Properties/launchSettings.json** — local dev launch profiles (URLs, environment variables)

## API
All API's should be registered and be accessible via swagger.

## Persistence
All data should be handled by the ORM entity-framework, and be configured to work with a PostgreSQL database.

## Structure

```
TestBackend/
├── Controllers/          # API controllers ([ApiController] + [Route])
│   └── CarController.cs
├── Data/                 # EF Core DbContext
│   └── AppDbContext.cs
├── Models/               # Entity / domain models
│   └── Car.cs
├── Repositories/         # Data-access layer (interfaces + implementations)
│   ├── ICarRepository.cs
│   └── CarRepository.cs
├── Services/             # Business-logic layer (interfaces + implementations)
│   ├── ICarService.cs
│   └── CarService.cs
├── Properties/
│   └── launchSettings.json
├── appsettings.json              # Shared config (logging, connection strings)
├── appsettings.Development.json  # Dev overrides
├── ClaudeTestProject.csproj
├── Program.cs            # App entry point — DI registration, middleware, routing
└── TestBackend.sln
```

### Conventions
- Each resource gets its own controller, service interface/impl, and repository interface/impl.
- Controllers depend on services; services depend on repositories; repositories depend on `AppDbContext`.
- All new entities must be added as `DbSet<T>` in `AppDbContext` and covered by an EF Core migration.
- Connection string key is `ConnectionStrings:DefaultConnection` in `appsettings.json`.

