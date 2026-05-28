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

export default function FluxoPage() {
  const [activeQuest, setActiveQuest] = useState(0);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const current = quests[activeQuest];
  const data = getWidgetData(current.phase, current.quest);

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-2">🗺️ Diagramas de Fluxo</h1>
      <p className="text-sm text-zinc-500 mb-6">
        Visualize o caminho dos dados e processos de cada quest.
      </p>

      <div className="flex flex-wrap gap-1.5 mb-8">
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

      <div className="rounded-xl border border-pink-500/10 bg-[#110d14] p-8">
        <div className="flex items-center justify-center gap-0 overflow-x-auto py-4">
          {data.flowSteps.map((step, i) => (
            <div key={i} className="flex items-center shrink-0">
              <div
                className="flex flex-col items-center gap-2 cursor-default"
                onMouseEnter={() => setHoveredStep(i)}
                onMouseLeave={() => setHoveredStep(null)}
              >
                <div
                  className={`w-14 h-14 rounded-xl border flex items-center justify-center text-sm font-bold font-mono transition-all duration-300 ${
                    hoveredStep === i
                      ? "bg-pink-400/10 border-pink-400/50 text-pink-400 shadow-[0_0_20px_rgba(244,114,182,0.2)] scale-110"
                      : "bg-[#0c0a0e] border-pink-400/15 text-zinc-400 shadow-[0_0_8px_rgba(244,114,182,0.05)]"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <span
                  className={`text-[11px] font-mono text-center max-w-[85px] leading-tight transition-colors duration-200 ${
                    hoveredStep === i ? "text-pink-400" : "text-zinc-500"
                  }`}
                >
                  {step}
                </span>
              </div>

              {i < data.flowSteps.length - 1 && (
                <div className="flex items-center mx-2 mb-6">
                  <div className="w-8 h-px bg-gradient-to-r from-pink-400/40 to-pink-400/10" />
                  <span className="text-pink-400/50 text-xs animate-pulse">›</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-zinc-800/30 text-center">
          <p className="text-[10px] text-zinc-600 font-mono">
            {current.label} — Fluxo de dados e operações
          </p>
        </div>
      </div>
    </div>
  );
}
