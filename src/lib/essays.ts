import fs from "fs/promises";
import path from "path";

export type Essay = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};

const DATA_DIR = path.join(process.cwd(), "data", "essays");

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

function essayPath(id: string) {
  return path.join(DATA_DIR, `${id}.json`);
}

export async function listEssays(): Promise<Essay[]> {
  await ensureDataDir();
  const files = await fs.readdir(DATA_DIR);
  const essays: Essay[] = [];

  for (const file of files) {
    if (!file.endsWith(".json")) continue;
    const raw = await fs.readFile(path.join(DATA_DIR, file), "utf-8");
    essays.push(JSON.parse(raw) as Essay);
  }

  return essays.sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

export async function getEssay(id: string): Promise<Essay | null> {
  try {
    const raw = await fs.readFile(essayPath(id), "utf-8");
    return JSON.parse(raw) as Essay;
  } catch {
    return null;
  }
}

export async function createEssay(
  title: string,
  content: string
): Promise<Essay> {
  await ensureDataDir();
  const now = new Date().toISOString();
  const essay: Essay = {
    id: crypto.randomUUID(),
    title: title.trim() || "无题",
    content,
    createdAt: now,
    updatedAt: now,
  };
  await fs.writeFile(essayPath(essay.id), JSON.stringify(essay, null, 2));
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
  await fs.writeFile(essayPath(id), JSON.stringify(essay, null, 2));
  return essay;
}

export async function deleteEssay(id: string): Promise<boolean> {
  try {
    await fs.unlink(essayPath(id));
    return true;
  } catch {
    return false;
  }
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
