import { env as cfEnv } from "cloudflare:workers";
import dotenv from "dotenv";

dotenv.config();

const getVar = (key, fallback = undefined) => {
  return cfEnv?.[key] ?? process.env?.[key] ?? fallback;
};

export const env = {
  get PORT() { return getVar("PORT", "3000"); },
  get NODE_ENV() { return getVar("NODE_ENV", "production"); },
  get DATABASE_URL() { return getVar("DATABASE_URL"); },
  get JWT_SECRET() { return getVar("JWT_SECRET"); },
  get AI_API_KEY() { return getVar("AI_API_KEY"); },
  get AI_MODEL() { return getVar("AI_MODEL"); },
  get AI_PROVIDER() { return getVar("AI_PROVIDER"); },
  get AI_REQUEST_TIMEOUT_MS() { return Number(getVar("AI_REQUEST_TIMEOUT_MS", 30000)); },
  get FRONTEND_URL() { return getVar("FRONTEND_URL"); },
  get FRONTEND_LOCALHOST_URL() { return getVar("FRONTEND_LOCALHOST_URL"); },
};
