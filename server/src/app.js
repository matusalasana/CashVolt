import express from "express";
import { readFileSync } from "node:fs";
import cors from "cors";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";

import authRoutes from "./modules/auth/auth.routes.js";
import accountsRoutes from "./modules/accounts/accounts.routes.js";
import categoriesRoutes from "./modules/categories/categories.routes.js";
import transactionsRoutes from "./modules/transactions/transactions.routes.js";
import budgetsRoutes from "./modules/budgets/budgets.routes.js";
import savingsRoutes from "./modules/savings/savings.routes.js";
import analyticsRoutes from "./modules/analytics/analytics.routes.js";
import usersRoutes from "./modules/users/users.routes.js";
import aiRoutes from "./modules/ai/ai.routes.js";
import {FRONTEND_URL, FRONTEND_LOCALHOST_URL  } from "./config/env.js";
import { testDBConnection } from "./config/db.js";


const app = express();
const healthTemplate = readFileSync(
  new URL("./templates/health.html", import.meta.url),
  "utf8",
);

const formatUptime = (uptimeSeconds) => {
  const days = Math.floor(uptimeSeconds / 86_400);
  const hours = Math.floor((uptimeSeconds % 86_400) / 3_600);
  const minutes = Math.floor((uptimeSeconds % 3_600) / 60);
  const seconds = uptimeSeconds % 60;

  if (days) return `${days}d ${hours}h`;
  if (hours) return `${hours}h ${minutes}m`;
  if (minutes) return `${minutes}m ${seconds}s`;
  return `${seconds}s`;
};

app.get(["/health", "/api/health"], async (_req, res) => {
  const databaseCheckStartedAt = performance.now();
  const databaseConnected = await testDBConnection({ log: false });
  const databaseCheckDuration = Math.round(
    performance.now() - databaseCheckStartedAt,
  );
  const status = databaseConnected ? "Operational" : "Degraded";
  const statusClass = databaseConnected ? "good" : "warning";
  const html = healthTemplate
    .replaceAll("{{STATUS}}", status)
    .replaceAll("{{STATUS_CLASS}}", statusClass)
    .replaceAll("{{DATABASE_STATUS}}", databaseConnected ? "Connected" : "Unavailable")
    .replaceAll("{{DATABASE_CHECK_MS}}", databaseCheckDuration.toString())
    .replaceAll("{{UPTIME}}", formatUptime(Math.floor(process.uptime())))
    .replaceAll("{{CHECKED_AT}}", new Date().toISOString());

  res
    .status(databaseConnected ? 200 : 503)
    .set("Cache-Control", "no-store")
    .set("X-Content-Type-Options", "nosniff")
    .set("Referrer-Policy", "no-referrer")
    .type("html")
    .send(html);
});

// Rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});

// Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(limiter);

app.use(
  cors({
    origin: [ FRONTEND_URL, FRONTEND_LOCALHOST_URL ],
    credentials: true,
  })
);


app.use("/api/accounts", accountsRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionsRoutes);
app.use("/api/budgets", budgetsRoutes);
app.use("/api/savings", savingsRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/ai", aiRoutes);


export default app;