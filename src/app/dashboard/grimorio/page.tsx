"use client";

import { useState } from "react";
import { getWidgetData } from "@/lib/widget-data";

const quests = [
  { phase: 1, quest: 1, label: "Terminal & Internet" },
  { phase: 1, quest: 2, label: "Git & GitHub" },
  { phase: 1, quest: 3, label: "HTML + Tailwind" },
  { phase: 2, quest: 1, label: "TypeScript & Algoritmos" },
  { phase: 2, quest: 2, label: "DOM & Interatividade" },
  { phase: 2, quest: 3, label: "Consumo de APIs" },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <button
      onClick={handleCopy}
      className={`px-2.5 py-1 rounded text-[10px] font-mono border transition-all duration-200 active:scale-90 ${
        copied
          ? "bg-pink-400/20 text-pink-400 border-pink-400/40 shadow-[0_0_10px_rgba(244,114,182,0.25)] scale-105"
          : "bg-[#1a1118] text-zinc-500 border-zinc-800 hover:border-pink-400/30 hover:text-pink-400 hover:scale-105"
      }`}
    >
      {copied ? "✓ Copiado!" : "Copiar"}
    </button>
  );
}

export default function GrimorioPage() {
  const [activeQuest, setActiveQuest] = useState(0);
  const current = quests[activeQuest];
  const data = getWidgetData(current.phase, current.quest);

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-2">🧰 Grimório de Comandos</h1>
      <p className="text-sm text-zinc-500 mb-6">
        Todos os comandos essenciais organizados por quest. Copie com um clique.
      </p>

      <div className="flex flex-wrap gap-1.5 mb-6">
        {quests.map((q, i) => (
          <button
            key={i}
            onClick={() => setActiveQuest(i)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 active:scale-95 ${
              i === activeQuest
                ? "bg-pink-400/10 text-pink-400 border border-pink-400/20 shadow-[0_0_8px_rgba(244,114,182,0.1)]"
                : "text-zinc-500 border border-zinc-800 hover:border-pink-400/20 hover:text-zinc-300"
            }`}
          >
            {q.label}
          </button>
        ))}
      </div>

      <div className="grid gap-2">
        {data.commands.map((cmd, i) => (
          <div
            key={i}
            className="group flex items-center justify-between gap-3 rounded-lg bg-[#0c0a0e] border border-zinc-800/50 px-4 py-3 hover:border-pink-400/20 hover:bg-[#0e0b12] transition-all duration-200"
          >
            <div className="flex-1 min-w-0">
              <code className="text-xs font-mono text-pink-400 block truncate group-hover:text-pink-300 transition-colors">{cmd.code}</code>
              <p className="text-[11px] text-zinc-600 mt-0.5">{cmd.label}</p>
            </div>
            <CopyButton text={cmd.code} />
          </div>
        ))}
      </div>
    </div>
  );
}
