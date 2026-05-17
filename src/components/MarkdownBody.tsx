import ReactMarkdown from "react-markdown";

export default function MarkdownBody({ content }: { content: string }) {
  return (
    <div className="markdown-body text-lg leading-relaxed text-stone-700 [&_h1]:mb-4 [&_h1]:text-2xl [&_h1]:font-medium [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-medium [&_p]:mb-4 [&_a]:text-amber-800 [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-stone-300 [&_blockquote]:pl-4 [&_blockquote]:text-stone-500 [&_code]:rounded [&_code]:bg-stone-100 [&_code]:px-1 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}
