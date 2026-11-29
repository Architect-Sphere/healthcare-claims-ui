
# Healthcare Claims Platform

An enterprise-style healthcare insurance claims management platform.

## Technology Stack

- .NET 10
- Angular 21
- SQL Server 2022
- Apache Kafka
- Redis
- Docker
- GitHub Actions

## Architecture

The application follows a layered architecture:

- Domain
- Application
- Infrastructure
- API
- Background Worker

## Features

- Claims submission
- Claims management
- Claims review
- Claims approval and rejection
- Audit logging
- Asynchronous event processing
- Redis caching
- REST API

## Prerequisites

- .NET 10 SDK
- Node.js 22
- Angular CLI 21
- Docker Desktop
- Git

## Local Setup

### Start infrastructure

```bash
cd infrastructure
docker compose up -d
```

### Run backend

```bash
cd backend
dotnet restore
dotnet build
dotnet run --project src/HealthcareClaims.API
```

### Run frontend

```bash
cd frontend/healthcare-claims-ui
npm install
npm start
```

## Local URLs

- Angular: http://localhost:4200
- Backend: Check ASP.NET Core launch settings
- Swagger: /swagger

## Repository

https://github.com/Architect-Sphere/healthcare-claims-platform

## Disclaimer

This is an educational reference implementation.
It is not certified for production healthcare data processing.
