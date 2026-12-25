
import { neon } from "@neondatabase/serverless";
import dotenv from "dotenv";

dotenv.config();

export const getSQL = (databaseUrl) => {
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured");
  }

  return neon(databaseUrl);
};

export const testDBConnection = async (
  { databaseUrl = process.env.DATABASE_URL, log = true } = {}
) => {
  try {
    const sql = getSQL(databaseUrl);
    await sql`SELECT NOW()`;

    if (log) console.log("✅ Database connected");

    return true;
  } catch (err) {
    if (log) console.error("❌ Database connection failed:", err);
    return false;
  }
};
