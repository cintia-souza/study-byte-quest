"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import type { Components } from "react-markdown";

interface Props {
  content: string;
}

const components: Components = {
  // ─── HEADINGS ────────────────────────────────────────────────────────────
  h2: ({ children }) => (
    <h2 className="text-lg font-bold text-white mt-6 mb-3 flex items-center gap-2">
      <span className="w-1 h-5 rounded-full bg-gradient-to-b from-pink-400 to-rose-500" />
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-base font-semibold text-zinc-200 mt-5 mb-2">{children}</h3>
  ),

  // ─── PARAGRAPHS ──────────────────────────────────────────────────────────
  p: ({ children }) => (
    <p className="text-sm text-zinc-400 leading-relaxed mb-3">{children}</p>
  ),

  // ─── BOLD / STRONG ───────────────────────────────────────────────────────
  strong: ({ children }) => (
    <strong className="text-white font-semibold">{children}</strong>
  ),

  // ─── INLINE CODE ─────────────────────────────────────────────────────────
  code: ({ children, className }) => {
    // Block code (has language class)
    if (className) {
      return <code className={className}>{children}</code>;
    }
    // Inline code
    return (
      <code className="text-pink-400 bg-[#1a1118] px-1.5 py-0.5 rounded text-xs font-mono border border-pink-900/20">
        {children}
      </code>
    );
  },

  // ─── CODE BLOCKS ─────────────────────────────────────────────────────────
  pre: ({ children }) => (
    <pre className="bg-[#0c0a0e] border border-rose-900/20 rounded-lg p-4 overflow-x-auto mb-4 text-xs font-mono leading-relaxed">
      {children}
    </pre>
  ),

  // ─── BLOCKQUOTES (Hacker Alert Boxes) ────────────────────────────────────
  blockquote: ({ children }) => {
    // Detect type by content
    const text = String(children);
    const isDanger = text.includes("⚠️") || text.includes("PERIGO") || text.includes("CUIDADO");
    const isInfo = text.includes("💡") || text.includes("DICA") || text.includes("PRO");

    let borderColor = "border-pink-400/40";
    let bgColor = "bg-pink-400/[0.03]";
    let iconBg = "bg-pink-400/10";

    if (isDanger) {
      borderColor = "border-rose-500/40";
      bgColor = "bg-rose-500/[0.04]";
      iconBg = "bg-rose-500/10";
    } else if (isInfo) {
      borderColor = "border-pink-400/40";
      bgColor = "bg-pink-400/[0.03]";
      iconBg = "bg-pink-400/10";
    }

    return (
      <div className={`rounded-lg border-l-[3px] ${borderColor} ${bgColor} px-4 py-3 mb-4`}>
        <div className="[&>p]:text-zinc-300 [&>p]:text-xs [&>p]:leading-relaxed [&>p]:mb-0">
          {children}
        </div>
      </div>
    );
  },

  // ─── LISTS ───────────────────────────────────────────────────────────────
  ul: ({ children }) => (
    <ul className="space-y-1.5 mb-4 ml-1">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="space-y-1.5 mb-4 ml-1 list-decimal list-inside">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="text-sm text-zinc-400 leading-relaxed flex items-start gap-2">
      <span className="text-pink-400/60 mt-1.5 shrink-0 text-[6px]">●</span>
      <span>{children}</span>
    </li>
  ),

  // ─── TABLES (GFM) ───────────────────────────────────────────────────────
  table: ({ children }) => (
    <div className="overflow-x-auto mb-4 rounded-lg border border-rose-900/20">
      <table className="w-full text-xs">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-[#1a1118] border-b border-rose-900/20">{children}</thead>
  ),
  tbody: ({ children }) => (
    <tbody className="[&>tr:nth-child(even)]:bg-[#0e0b12]">{children}</tbody>
  ),
  tr: ({ children }) => (
    <tr className="border-b border-zinc-800/30">{children}</tr>
  ),
  th: ({ children }) => (
    <th className="px-3 py-2 text-left text-pink-400 font-semibold font-mono">{children}</th>
  ),
  td: ({ children }) => (
    <td className="px-3 py-2 text-zinc-400">{children}</td>
  ),

  // ─── LINKS ───────────────────────────────────────────────────────────────
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-pink-400 hover:text-pink-300 underline underline-offset-2 decoration-pink-400/30 hover:decoration-pink-400/60 transition-colors"
    >
      {children}
    </a>
  ),

  // ─── IMAGES ──────────────────────────────────────────────────────────────
  img: ({ src, alt }) => (
    <img
      src={src}
      alt={alt || ""}
      className="rounded-lg border border-pink-500/20 shadow-[0_0_15px_rgba(244,114,182,0.06)] my-4 max-w-full"
    />
  ),

  // ─── VIDEO (raw HTML support) ────────────────────────────────────────────
  video: (props) => (
    <video
      {...props}
      className="rounded-lg border border-pink-500/20 shadow-[0_0_20px_rgba(244,114,182,0.08)] my-4 w-full max-w-md"
      autoPlay
      loop
      muted
      playsInline
    />
  ),

  // ─── IFRAME (YouTube embeds) ─────────────────────────────────────────────
  iframe: (props) => (
    <div className="my-5 rounded-xl border border-pink-500/20 overflow-hidden shadow-[0_0_20px_rgba(244,114,182,0.06)] aspect-video">
      <iframe
        {...props}
        className="w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    </div>
  ),

  // ─── HORIZONTAL RULE ─────────────────────────────────────────────────────
  hr: () => (
    <hr className="border-none h-px bg-gradient-to-r from-transparent via-pink-400/20 to-transparent my-6" />
  ),
};

export default function RichContent({ content }: Props) {
  return (
    <div className="rich-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
