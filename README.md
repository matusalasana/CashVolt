# CashVolt

CashVolt is a personal finance app for organizing accounts, transactions, budgets, and savings in one place. It is designed for everyday money management in Ethiopian birr (ETB), with clear summaries that help you understand where your money goes.

<p align="center">
  <a href="https://cash-volt.vercel.app">Open the live app</a>
  ·
  <a href="https://github.com/matusalasana/CashVolt/issues">Report an issue</a>
</p>

## Screenshots

<p align="center">
  <img src="./screenshots/landing-desktop.png" alt="CashVolt landing page on desktop" width="760" />
  <img src="./screenshots/landing-mobile.png" alt="CashVolt landing page on a mobile phone" width="210" />
</p>

## Features

- **Transaction tracking** — record and organize income and expenses.
- **Accounts and categories** — keep financial accounts and spending categories organized.
- **Budgets and savings** — set spending limits and track savings goals.
- **Dashboard and analytics** — review balances, spending, and financial trends.
- **AI financial intelligence** — get grounded insights, ask questions about your records, review budget suggestions, forecast savings goals, and request optional category suggestions.
- **Personal workspace** — use account authentication and profile settings.
- **Responsive interface** — use the app on desktop or mobile, with light and dark themes.
- **Backend health page** — check API and database availability at `/health`.

AI calculations stay on the backend, and suggestions never change financial
records without your approval. See the [AI integration guide](./docs/AI_INTEGRATION.md)
for data handling, setup, endpoint details, and calculation rules.

## Technology

| Area | Technologies |
| --- | --- |
| Client | React 19, TypeScript, Vite |
| UI | Tailwind CSS 4, DaisyUI, Lucide |
| Data and forms | TanStack Query, Axios, React Hook Form, Zod |
| Charts | Chart.js, Recharts |
| Server | Node.js, Express 5 |
| Database | PostgreSQL with Neon |
| Authentication | JSON Web Tokens and HTTP cookies |

## Getting started

### Prerequisites

- Node.js 20 or newer and npm
- A PostgreSQL database compatible with Neon
- The CashVolt database schema provisioned in that database

### 1. Clone the repository

```bash
git clone https://github.com/matusalasana/CashVolt.git
cd CashVolt
```

### 2. Configure and start the server

Create `server/.env` and add your local configuration:

```env
PORT=3000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=replace_with_a_long_random_secret
FRONTEND_URL=https://cash-volt.vercel.app
FRONTEND_LOCALHOST_URL=http://localhost:5173
NODE_ENV=development
AI_PROVIDER=openai
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4o-mini
AI_REQUEST_TIMEOUT_MS=20000
```

`DATABASE_URL` and `JWT_SECRET` are required for database and authentication
features. The AI endpoints that use a language model also require a server-side
`OPENAI_API_KEY`. Keep real credentials in your local `.env` file and never
commit them.

Install the server dependencies and start the API:

```bash
cd server
npm install
npm run dev
```

The API listens on `http://localhost:3000`.

### 3. Start the client

In a second terminal, from the repository root:

```bash
cd client
npm install
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173`). In development the client sends API requests to `http://localhost:3000/api`; in production it uses `/api`.

## Development commands

Run these commands from `client/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create the production client build |
| `npm run preview` | Preview the production build locally |

Run `npm run dev` from `server/` to start the API with Nodemon.

## API and health checks

The API exposes feature routes under `/api`, including authentication, accounts, categories, transactions, budgets, savings, analytics, and users.

The health page is available at:

- `GET /health`
- `GET /api/health`

Each request checks database connectivity and reports API uptime. The endpoint returns `200` when the database is available and `503` when the service is degraded.

## Deployment

The client is configured for Vercel deployment. The Express API can be deployed to a Node.js host that supports long-running services. Configure the database connection, JWT secret, and allowed frontend origins in the server environment before deploying.

## Contributing

Issues and pull requests are welcome. For substantial changes, open an issue first to discuss the approach. Before submitting a client change, run:

```bash
npm run lint
npm run build
```

## License

This repository does not currently include a project-wide license. Contact the project owner before redistributing the code.
