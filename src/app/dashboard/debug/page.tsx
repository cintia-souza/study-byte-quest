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

export default function DebugPage() {
  const [activeQuest, setActiveQuest] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(null);
  const current = quests[activeQuest];
  const data = getWidgetData(current.phase, current.quest);

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-2">🔮 Playground de Debug</h1>
      <p className="text-sm text-zinc-500 mb-6">
        Erros comuns que iniciantes cometem — e como resolver cada um.
      </p>

      <div className="flex flex-wrap gap-1.5 mb-6">
        {quests.map((q, i) => (
          <button
            key={i}
            onClick={() => { setActiveQuest(i); setExpanded(null); }}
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

      <div className="rounded-xl border border-rose-500/15 bg-[#0c0a0e] overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-2.5 bg-[#110d14] border-b border-rose-900/20">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
          <div className="w-2.5 h-2.5 rounded-full bg-pink-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          <span className="ml-2 text-[10px] font-mono text-zinc-600">
            // ANOMALIAS FREQUENTES DETECTADAS
          </span>
        </div>

        <div className="p-4 space-y-3">
          {data.commonErrors.map((err, i) => (
            <div
              key={i}
              className="rounded-lg border border-zinc-800/40 bg-[#110d14] overflow-hidden transition-all duration-200 hover:border-rose-400/20"
            >
              <button
                onClick={() => setExpanded(expanded === i ? null : i)}
                className="w-full flex items-center gap-2 px-4 py-3 text-left transition-colors hover:bg-white/[0.01]"
              >
                <span className="text-rose-400 text-xs shrink-0">⚠</span>
                <span className="text-xs text-zinc-300 flex-1">{err.title}</span>
                <span className={`text-zinc-600 text-xs transition-transform duration-200 ${expanded === i ? "rotate-90" : ""}`}>
                  ▶
                </span>
              </button>

              <div className={`overflow-hidden transition-all duration-300 ${expanded === i ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}>
                <div className="px-4 pb-4 space-y-2.5">
                  <div className="rounded-md bg-[#1a1118] border border-rose-900/20 px-3 py-2.5">
                    <code className="text-[11px] font-mono text-rose-400/80 whitespace-pre-wrap leading-relaxed">
                      {err.errorCode}
                    </code>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-emerald-400 text-xs mt-0.5 shrink-0">✓</span>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">{err.fix}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
