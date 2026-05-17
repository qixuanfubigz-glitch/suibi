import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="mb-12 flex items-center justify-between">
      <Link href="/" className="group">
        <h1 className="text-xl font-medium tracking-wide text-stone-800 transition group-hover:text-stone-600">
          随笔
        </h1>
        <p className="mt-0.5 text-xs text-stone-400">随时记录，慢慢积累</p>
      </Link>
      <Link
        href="/write"
        className="rounded-full border border-stone-300 bg-white/60 px-4 py-2 text-sm text-stone-700 shadow-sm backdrop-blur transition hover:border-stone-400 hover:bg-white"
      >
        写一笔
      </Link>
    </header>
  );
}
