// PostgreSQL connection. DATABASE_URL comes from the .env file (or Vercel settings).
import { Pool } from "pg";

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
