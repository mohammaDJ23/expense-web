# Expense Web

A modern, feature-rich expense management application designed to record, organize, and analyze financial expenses through structured bill management and associated entities.

Built with React, TypeScript, and Vite, the application emphasizes maintainability, type safety, reusable components, and reliable backend integration.

## Overview

Expense Web is the frontend application of the Expense ecosystem. It provides a centralized interface for managing bills and their relationships with locations, consumers, and receivers.

Rather than treating expenses as isolated transactions, the application organizes financial records around related entities, providing meaningful context about where expenses occurred, who consumed the associated goods or services, and who received the payment.

The application also provides analytical dashboards, financial summaries, search capabilities, and data exporting.

## Features

### Bill Management

- Create, view, update, and delete bills.
- Associate bills with locations, consumers, and receivers.
- Associate multiple consumers with a single bill.
- Browse bill records and detailed bill information.
- Select related entities through searchable input components.

### Entity Management

Create, browse, view, and update the entities associated with financial records:

| Entity   | Description                                                         |
| -------- | ------------------------------------------------------------------- |
| Bill     | Represents an individual expense record.                            |
| Location | Represents the place associated with an expense.                    |
| Consumer | Represents an individual or entity consuming the goods or services. |
| Receiver | Represents the recipient of a payment.                              |

### Dashboard and Analytics

- Financial summaries and total expense amounts.
- Bill statistics and historical expense trends.
- Time-based expense visualization.
- Most frequently used locations, consumers, and receivers.
- Entity and user statistics.
- Bill data export.

### Search and Data Navigation

- Search across bills and associated entities.
- Debounced search interactions.
- Infinite-query-based data loading.
- Reusable record cards and selection components.
- Dedicated list and detail pages.

### Authentication and Account Management

- User registration and login.
- Password recovery and reset.
- Local account management.
- Authentication-aware route middleware.
- User profile and listing interfaces.
- Credential-enabled communication with the backend.

### User Interface

- Responsive application layout.
- Reusable and composable UI components.
- Desktop and mobile navigation.
- Schema-based form validation.
- Loading indicators and skeleton components.
- Empty states and error handling.
- Application-level error boundaries.

## Technology Stack

| Category                | Technologies                    |
| ----------------------- | ------------------------------- |
| Core                    | React, TypeScript               |
| Build Tool              | Vite                            |
| Styling                 | Tailwind CSS, Tailwind Variants |
| Routing                 | React Router                    |
| Server State Management | TanStack React Query            |
| HTTP Client             | Axios                           |
| API Code Generation     | Orval, OpenAPI                  |
| Form Management         | React Hook Form                 |
| Schema Validation       | Zod                             |
| Data Visualization      | Recharts                        |
| Icons                   | Lucide React                    |
| Date Management         | date-fns                        |
| Package Management      | pnpm                            |
| Code Quality            | ESLint, Prettier, Knip          |
| Git Workflow            | Husky, lint-staged, Commitlint  |
| Release Management      | Semantic Release                |
| Containerization        | Docker, Docker Compose          |
| Web Server              | Nginx                           |
| CI/CD                   | GitHub Actions                  |

## Architecture

The application follows a feature-based architecture that organizes business functionality into dedicated modules while maintaining shared infrastructure and reusable components.

### Feature-Based Organization

Business features are organized around their respective domains, including authentication, bills, consumers, locations, receivers, and dashboard analytics. Each domain is further divided into use-case-specific modules, such as creation, listing, detail views, and updates.

This approach promotes colocation, separation of concerns, maintainability, and scalability while minimizing dependencies between modules.

### API Integration

The application uses a contract-driven approach to backend communication.

Orval generates TypeScript models, API endpoints, and React Query integrations directly from the backend's OpenAPI specification.

The generated API client is integrated with a centralized Axios instance responsible for HTTP communication, credential handling, and client timezone propagation.

```mermaid
flowchart TD
    A[React Application] --> B[Feature Modules]
    B --> C[TanStack React Query]
    C --> D[Orval Generated API Client]
    D --> E[Axios HTTP Layer]
    E --> F[Expense API]
    G[OpenAPI Specification] -. Code Generation .-> D
```

### Server State Management

TanStack React Query is responsible for managing asynchronous server state, including:

- Data fetching and caching.
- Query invalidation.
- Mutations and data synchronization.
- Infinite queries.
- Loading and error states.

### Routing

React Router handles application navigation, route organization, authentication middleware, and protected application flows.

### Form Management

React Hook Form and Zod provide structured form state management and schema-based validation, helping maintain consistency across data-entry workflows.

## Project Structure

The following is a simplified representation of the repository's main directories and configuration files. The `bills/create/` module is expanded to illustrate the use-case-specific feature structure.

```text
expense-web/
├── .github/                  # GitHub workflows
├── .husky/                   # Git hooks
├── scripts/                  # Development and deployment scripts
├── src/
│   ├── api/
│   │   ├── http/             # Centralized HTTP client
│   │   └── orval/
│   │       └── generated/
│   │           ├── endpoints/
│   │           └── models/
│   ├── app/                  # Application configuration
│   │   ├── providers/        # Application providers
│   │   └── routes/           # Routing configuration
│   ├── features/             # Domain-specific features
│   │   ├── authentication/
│   │   ├── bills/
│   │   │   ├── create/
│   │   │   │   ├── components/ # Use-case-specific UI components
│   │   │   │   ├── contexts/   # Module-scoped state and providers
│   │   │   │   ├── hooks/      # Reusable logic and data interactions
│   │   │   │   ├── schemas/    # Validation schemas
│   │   │   │   ├── page.tsx    # Page-level composition
│   │   │   │   ├── route.tsx   # Route definition
│   │   │   │   └── ...
│   │   │   ├── list/
│   │   │   ├── item/
│   │   │   └── update/
│   │   ├── consumers/
│   │   ├── dashboard/
│   │   ├── locations/
│   │   ├── receivers/
│   │   └── shared/
│   └── main.tsx              # Application entry point
├── backend-apis.json         # OpenAPI specification
├── orval.config.ts           # API generation configuration
├── vite.config.ts            # Vite configuration
├── eslint.config.mjs         # ESLint configuration
├── Dockerfile
├── docker-compose.ci.yml
├── docker-compose.development.yml
├── docker-compose.production.yml
├── nginx.conf
├── CHANGELOG.md
└── package.json
```

### Feature Organization

Each domain is divided into use-case-specific modules, such as `create`, `list`, `item`, and `update`. Each module encapsulates its own components, contexts, hooks, validation schemas, page components, and route definitions. This approach promotes colocation, separation of concerns, maintainability, and scalability while minimizing dependencies between modules.

Shared infrastructure and reusable functionality are maintained outside individual use-case modules. The internal structure may vary depending on each module's responsibilities. The expanded `create/` tree is illustrative rather than an exhaustive file listing.

## Getting Started

### Prerequisites

Ensure the following requirements are installed:

- Node.js 24
- pnpm 10.29.2
- Git
- Docker and Docker Compose (optional)

A running instance of the [Expense API](https://github.com/mohammaDJ23/expense-api) is required for full application functionality.

### Installation

Clone the repository:

```bash
git clone https://github.com/mohammaDJ23/expense-web.git
```

Navigate to the project directory:

```bash
cd expense-web
```

Install dependencies:

```bash
pnpm install
```

### Environment Variables

Configure the environment variables in the `.env` file.

| Variable       | Description                  |
| -------------- | ---------------------------- |
| `VITE_API_URL` | Base URL of the Expense API. |

Example:

```env
VITE_API_URL=http://localhost:<api-port>
```

Replace `<api-port>` with the port used by your backend instance.

### Development

Start the development server:

```bash
pnpm dev
```

The application is available at [http://localhost:9595](http://localhost:9595).

### Production Build

Generate an optimized production build:

```bash
pnpm build
```

The generated application is available in the `dist` directory.

Preview the production build locally:

```bash
pnpm preview
```

## API Client Generation

The frontend maintains a local OpenAPI specification in `backend-apis.json`.

To regenerate the API client after updating the backend specification, run:

```bash
pnpm api:generate
```

To watch for specification changes and automatically regenerate the client:

```bash
pnpm api:generate:watch
```

Generated API endpoints and TypeScript models are located in:

```text
src/api/orval/generated/
├── endpoints/
└── models/
```

Generated files should not be modified manually. Changes should be introduced through the OpenAPI specification or Orval configuration.

## Available Scripts

| Command                             | Description                                                               |
| ----------------------------------- | ------------------------------------------------------------------------- |
| `pnpm dev`                          | Start the development server.                                             |
| `pnpm build`                        | Compile TypeScript and build the application.                             |
| `pnpm preview`                      | Preview the production build.                                             |
| `pnpm format`                       | Format project files.                                                     |
| `pnpm format:ci`                    | Check code formatting.                                                    |
| `pnpm lint:fix`                     | Run ESLint and fix supported issues.                                      |
| `pnpm lint:ci`                      | Run ESLint checks.                                                        |
| `pnpm knip`                         | Detect unused files, exports, and dependencies.                           |
| `pnpm install:ci`                   | Install dependencies using the frozen lockfile without lifecycle scripts. |
| `pnpm api:generate`                 | Generate the API client.                                                  |
| `pnpm api:generate:watch`           | Watch and regenerate the API client.                                      |
| `pnpm eslint:security:scan`         | Run ESLint-based security checks.                                         |
| `pnpm ts:compilation:security:scan` | Run TypeScript checks using the security configuration.                   |
| `pnpm ts:tsec:security:scan`        | Run TypeScript security analysis using tsec.                              |

## Docker

The application supports separate container configurations for development, continuous integration, and production environments.

For the available project scripts, refer to [`package.json`](./package.json) or list them with:

```bash
pnpm run
```

### Development

The development container exposes the application on port `9595` and mounts the source directory to support local development.

### Production

The production configuration uses a multi-stage Docker build to compile the application and serve static assets through Nginx.

The production Compose configuration pulls the published application image and exposes it on port `80`.

Production container configuration includes:

- Read-only filesystem.
- Restricted Linux capabilities.
- Privilege escalation restrictions.
- CPU and memory limits.
- Container health checks.
- Log rotation.

The backend API URL is supplied at build time through `VITE_API_URL`.

## Code Quality and Development Workflow

The project incorporates automated tooling to maintain code consistency and improve development reliability.

- **ESLint:** Static analysis and coding standards.
- **Prettier:** Consistent code formatting.
- **Knip:** Detection of unused dependencies, exports, and files.
- **Husky:** Git hook management.
- **lint-staged:** Checks and formatting for staged changes.
- **Commitlint:** Conventional commit message enforcement.
- **tsec:** TypeScript-based security analysis.

## Continuous Integration and Release Management

The repository includes GitHub Actions configuration, container image management scripts, and automated release tooling.

Semantic Release is used to automate version management and changelog generation based on conventional commits.

Release history is documented in [CHANGELOG.md](./CHANGELOG.md).

## Related Projects

| Repository                                                | Description                                                                       |
| --------------------------------------------------------- | --------------------------------------------------------------------------------- |
| [Expense Web](https://github.com/mohammaDJ23/expense-web) | Frontend application for expense management.                                      |
| [Expense API](https://github.com/mohammaDJ23/expense-api) | Backend application providing business logic, data persistence, and API services. |
