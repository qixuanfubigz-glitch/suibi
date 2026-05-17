import Link from "next/link";
import { notFound } from "next/navigation";
import EssayEditor from "@/components/EssayEditor";
import MarkdownBody from "@/components/MarkdownBody";
import { formatDate, getEssay } from "@/lib/essays";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ edit?: string }>;
};

export default async function EssayPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { edit } = await searchParams;
  const essay = await getEssay(id);

  if (!essay) notFound();

  const isEditing = edit === "1";

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-6 py-12 md:py-16">
      <nav className="mb-10 flex items-center justify-between">
        <Link
          href="/"
          className="text-sm text-stone-400 transition hover:text-stone-600"
        >
          ← 返回
        </Link>
        {!isEditing && (
          <Link
            href={`/essays/${id}?edit=1`}
            className="text-sm text-stone-500 transition hover:text-stone-700"
          >
            编辑
          </Link>
        )}
      </nav>

      {isEditing ? (
        <EssayEditor
          id={essay.id}
          initialTitle={essay.title}
          initialContent={essay.content}
        />
      ) : (
        <article>
          <h1 className="mb-3 text-3xl font-medium text-stone-800">
            {essay.title}
          </h1>
          <time className="mb-10 block text-sm text-stone-400">
            {formatDate(essay.updatedAt)}
          </time>
          <MarkdownBody content={essay.content} />
        </article>
      )}
    </main>
  );
}
