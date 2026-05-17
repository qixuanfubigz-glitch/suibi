import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { excerpt, formatDate, listEssays } from "@/lib/essays";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const essays = await listEssays();

  return (
    <main className="mx-auto min-h-screen w-full max-w-2xl px-6 py-12 md:py-16">
      <SiteHeader />

      {essays.length === 0 ? (
        <section className="mt-20 text-center">
          <p className="text-stone-400">还没有随笔</p>
          <Link
            href="/write"
            className="mt-6 inline-block text-amber-800 underline-offset-4 hover:underline"
          >
            写下第一篇 →
          </Link>
        </section>
      ) : (
        <ul className="space-y-1">
          {essays.map((essay) => (
            <li key={essay.id}>
              <Link
                href={`/essays/${essay.id}`}
                className="group block rounded-xl px-4 py-5 transition hover:bg-white/70"
              >
                <h2 className="text-lg font-medium text-stone-800 group-hover:text-amber-900">
                  {essay.title}
                </h2>
                {essay.content.trim() && (
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-500">
                    {excerpt(essay.content)}
                  </p>
                )}
                <time className="mt-3 block text-xs text-stone-400">
                  {formatDate(essay.updatedAt)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
