import Link from "next/link";
import EssayEditor from "@/components/EssayEditor";

export default function WritePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-6 py-12 md:py-16">
      <nav className="mb-10">
        <Link
          href="/"
          className="text-sm text-stone-400 transition hover:text-stone-600"
        >
          ← 返回
        </Link>
      </nav>
      <EssayEditor />
    </main>
  );
}
