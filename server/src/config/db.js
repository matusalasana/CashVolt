import { neon } from "@neondatabase/serverless";
<<<<<<< HEAD
import { env } from "cloudflare:workers";
import dotenv from "dotenv";

dotenv.config();

const getDatabaseUrl = (overrideUrl) => {
  const dbUrl = overrideUrl || process.env.DATABASE_URL || env?.DATABASE_URL;
  if (!dbUrl) {
    throw new Error("DATABASE_URL is not configured");
  }
  return dbUrl;
};

// Supports direct tagged-template queries: await sql`SELECT * FROM users WHERE ...`
export const sql = (strings, ...values) => {
  const client = neon(getDatabaseUrl());
  return client(strings, ...values);
};

// Also supports parameterized queries if used anywhere: await sql.query("SELECT ...", [id])
sql.query = (queryText, params) => {
  const client = neon(getDatabaseUrl());
  return client.query(queryText, params);
};

export const testDBConnection = async (
  { databaseUrl, log = true } = {}
) => {
  try {
    const client = neon(getDatabaseUrl(databaseUrl));
=======
import { env } from "./env.js";

const getClient = (overrideUrl) => {
  const url = overrideUrl || env?.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not configured");
  }
  return neon(url);
};

// Supports direct tagged-template queries: await sql`SELECT * FROM users WHERE ...`
export const sql = (strings, ...values) => {
  return getClient()(strings, ...values);
};

// Also supports parameterized queries if used anywhere: await sql.query("SELECT ...", [id])
sql.query = (queryText, params) => {
  return getClient().query(queryText, params);
};

export const testDBConnection = async ({ databaseUrl, log = true } = {}) => {
  try {
    const client = getClient(databaseUrl);
>>>>>>> 97d35f2 (Refactor db.js for improved database URL handling)
    await client`SELECT NOW()`;

    if (log) console.log("✅ Database connected");
    return true;
  } catch (err) {
    if (log) console.error("❌ Database connection failed:", err);
    return false;
  }
};
