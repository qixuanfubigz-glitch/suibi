import { ensureDb } from "@/lib/db";

export type Essay = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};

type Row = {
  id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
};

function rowToEssay(row: Row): Essay {
  return {
    id: row.id,
    title: row.title,
    content: row.content,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function listEssays(): Promise<Essay[]> {
  const db = await ensureDb();
  const result = await db.execute(
    "SELECT id, title, content, created_at, updated_at FROM essays ORDER BY updated_at DESC"
  );
  return result.rows.map((row) =>
    rowToEssay({
      id: row.id as string,
      title: row.title as string,
      content: row.content as string,
      created_at: row.created_at as string,
      updated_at: row.updated_at as string,
    })
  );
}

export async function getEssay(id: string): Promise<Essay | null> {
  const db = await ensureDb();
  const result = await db.execute({
    sql: "SELECT id, title, content, created_at, updated_at FROM essays WHERE id = ?",
    args: [id],
  });
  if (result.rows.length === 0) return null;
  const row = result.rows[0];
  return rowToEssay({
    id: row.id as string,
    title: row.title as string,
    content: row.content as string,
    created_at: row.created_at as string,
    updated_at: row.updated_at as string,
  });
}

export async function createEssay(
  title: string,
  content: string
): Promise<Essay> {
  const db = await ensureDb();
  const now = new Date().toISOString();
  const essay: Essay = {
    id: crypto.randomUUID(),
    title: title.trim() || "无题",
    content,
    createdAt: now,
    updatedAt: now,
  };
  await db.execute({
    sql: `INSERT INTO essays (id, title, content, created_at, updated_at)
          VALUES (?, ?, ?, ?, ?)`,
    args: [
      essay.id,
      essay.title,
      essay.content,
      essay.createdAt,
      essay.updatedAt,
    ],
  });
  return essay;
}

export async function updateEssay(
  id: string,
  title: string,
  content: string
): Promise<Essay | null> {
  const existing = await getEssay(id);
  if (!existing) return null;

  const essay: Essay = {
    ...existing,
    title: title.trim() || "无题",
    content,
    updatedAt: new Date().toISOString(),
  };
  const db = await ensureDb();
  await db.execute({
    sql: `UPDATE essays SET title = ?, content = ?, updated_at = ? WHERE id = ?`,
    args: [essay.title, essay.content, essay.updatedAt, id],
  });
  return essay;
}

export async function deleteEssay(id: string): Promise<boolean> {
  const db = await ensureDb();
  const result = await db.execute({
    sql: "DELETE FROM essays WHERE id = ?",
    args: [id],
  });
  return result.rowsAffected > 0;
}

export function excerpt(content: string, max = 120): string {
  const plain = content.replace(/[#*`_~\[\]()>-]/g, "").trim();
  if (plain.length <= max) return plain;
  return plain.slice(0, max) + "…";
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
