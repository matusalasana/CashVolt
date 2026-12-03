# CashVolt

CashVolt is a personal finance app for keeping accounts, transactions, budgets, savings goals, and financial insights in one place. Its dashboard turns everyday money activity into a clearer picture of your finances.

<p align="center">
  <a href="https://cash-volt.vercel.app">Live app</a>
  ·
  <a href="https://github.com/matusalasana/CashVolt/issues">Report an issue</a>
</p>

<p align="center">
  <img src="./screenshots/dashboard-preview.jpg" alt="CashVolt dashboard" width="900" />
</p>

## Features

- **Dashboard and analytics** — review account balances, income, expenses, and trends.
- **Transactions and categories** — record financial activity and organize it by category.
- **Accounts** — keep multiple financial accounts together.
- **Budgets and savings** — set category budgets and track savings goals.
- **Authentication** — sign in to a protected, personal workspace.
- **Responsive interface** — use the app on desktop and mobile, with light and dark themes.

## Technology

| Area | Technologies |
| --- | --- |
| Client | React 19, TypeScript, Vite |
| UI | Tailwind CSS 4, DaisyUI, Lucide |
| Data and forms | TanStack Query, Axios, React Hook Form, Zod |
| Charts | Chart.js, Recharts |
| Server | Node.js, Express 5 |
| Database | PostgreSQL with Neon |
| Authentication | JSON Web Tokens, HTTP cookies |

## Project layout

```text
CashVolt/
├── client/
│   ├── public/
│   └── src/
│       ├── api/          # API client and resource endpoints
│       ├── components/   # Shared UI and feature components
│       ├── context/      # App-wide context providers
│       ├── hooks/        # Data and authentication hooks
│       ├── pages/        # Route-level screens
│       ├── types/        # TypeScript types and validation schemas
│       └── utils/
└── server/
    └── src/
        ├── config/       # Database and environment configuration
        ├── middleware/
        ├── modules/      # API routes and feature logic
        └── utils/
```

## Getting started

### Prerequisites

- Node.js 20 or newer and npm
- A PostgreSQL database, such as a Neon project

### 1. Clone the repository

```bash
git clone https://github.com/matusalasana/CashVolt.git
cd CashVolt
```

### 2. Configure the server

Create `server/.env` with the database connection string and JWT secret:

```env
PORT=3000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=replace_with_a_long_random_secret
FRONTEND_URL=https://cash-volt.vercel.app
FRONTEND_LOCALHOST_URL=http://localhost:5173
NODE_ENV=development
```

`DATABASE_URL` and `JWT_SECRET` are required for the server to provide its database and authentication features. Use your own values; do not commit `.env` files.

Install dependencies and start the API:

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
| `npm run build` | Create the production client build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

Run `npm run dev` from `server/` to start the API with Nodemon.

## Deployment

The client is configured for Vercel deployment. The Express API can be deployed to a Node.js host that supports long-running services. Configure the database connection, JWT secret, and allowed frontend origins in the server environment before deploying.

### Backend health check

The backend serves a responsive health page at `/health` and `/api/health`.
Each request checks database connectivity and reports the API process uptime.
The endpoint returns `200` when the database is available and `503` when the
service is degraded, making it suitable for deployment monitoring.

## Contributing

Issues and pull requests are welcome. For substantial changes, please open an issue first to discuss the approach. Before submitting a client change, run:

```bash
npm run lint
npm run build
```

## License

No repository-wide license file is currently included. Please contact the project owner before redistributing this project.
