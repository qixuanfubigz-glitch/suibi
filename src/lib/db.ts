import { createClient, type Client } from "@libsql/client";
import fs from "fs/promises";
import path from "path";

let client: Client | null = null;
let schemaReady: Promise<void> | null = null;

function resolveDatabaseUrl(): string {
  const turso = process.env.TURSO_DATABASE_URL?.trim();
  if (turso) return turso;

  const database = process.env.DATABASE_URL?.trim();
  if (database) return database;

  const dbPath = path.join(process.cwd(), "data", "essays.db");
  return `file:${dbPath.replace(/\\/g, "/")}`;
}

export function getDb(): Client {
  if (!client) {
    const url = resolveDatabaseUrl();
    const authToken = process.env.TURSO_AUTH_TOKEN?.trim();
    client = createClient(
      authToken ? { url, authToken } : { url }
    );
  }
  return client;
}

async function prepareLocalFileDb() {
  const url = resolveDatabaseUrl();
  if (!url.startsWith("file:")) return;
  const filePath = url.slice("file:".length);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
}

export async function ensureDb(): Promise<Client> {
  if (!schemaReady) {
    schemaReady = (async () => {
      await prepareLocalFileDb();
      const db = getDb();
      await db.execute(`
        CREATE TABLE IF NOT EXISTS essays (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          content TEXT NOT NULL,
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )
      `);
      await db.execute(`
        CREATE INDEX IF NOT EXISTS idx_essays_updated
        ON essays (updated_at DESC)
      `);
    })();
  }
  await schemaReady;
  return getDb();
}
