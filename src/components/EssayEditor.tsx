"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  id?: string;
  initialTitle?: string;
  initialContent?: string;
};

export default function EssayEditor({
  id,
  initialTitle = "",
  initialContent = "",
}: Props) {
  const router = useRouter();
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef(false);

  const save = useCallback(async () => {
    if (saving) return;
    setSaving(true);
    setSaved(false);
    setError(null);

    try {
      if (id) {
        const res = await fetch(`/api/essays/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, content }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "保存失败");
      } else {
        const res = await fetch("/api/essays", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, content }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "保存失败");
        router.replace(`/essays/${data.id}`);
        router.refresh();
        return;
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (e) {
      setError(e instanceof Error ? e.message : "保存失败");
    } finally {
      setSaving(false);
    }
  }, [id, title, content, saving, router]);

  useEffect(() => {
    if (!id) return;
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      void save();
    }, 1500);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [title, content, id, save]);

  async function handleDelete() {
    if (!id || !confirm("确定删除这篇随笔吗？")) return;
    setDeleting(true);
    await fetch(`/api/essays/${id}`, { method: "DELETE" });
    router.push("/");
    router.refresh();
  }

  return (
    <article className="flex flex-1 flex-col">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="标题（可留空）"
        className="mb-6 w-full border-none bg-transparent text-2xl font-medium text-stone-800 placeholder:text-stone-300 focus:outline-none md:text-3xl"
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="此刻想说的话……"
        className="min-h-[50vh] flex-1 resize-none border-none bg-transparent text-lg leading-relaxed text-stone-700 placeholder:text-stone-300 focus:outline-none"
        autoFocus={!id}
      />
      <footer className="mt-8 flex items-center gap-4 border-t border-stone-200/80 pt-6 text-sm text-stone-500">
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="rounded-full bg-stone-800 px-5 py-2 text-stone-50 transition hover:bg-stone-700 disabled:opacity-50"
        >
          {saving ? "保存中…" : id ? "保存" : "发布"}
        </button>
        {saved && <span className="text-emerald-600">已保存</span>}
        {error && (
          <p className="w-full text-sm text-red-600" role="alert">
            {error}
          </p>
        )}
        {id && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="ml-auto text-red-500/80 transition hover:text-red-600"
          >
            删除
          </button>
        )}
        <span className="ml-auto hidden text-stone-400 sm:inline">
          支持 Markdown
        </span>
      </footer>
    </article>
  );
}
