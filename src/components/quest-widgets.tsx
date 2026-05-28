"use client";

import { useState } from "react";

// ─── TYPES ───────────────────────────────────────────────────────────────────

export interface Command {
  label: string;
  code: string;
}

export interface CommonError {
  title: string;
  errorCode: string;
  fix: string;
}

export interface QuestWidgetsProps {
  commands: Command[];
  commonErrors: CommonError[];
  flowSteps: string[];
}

// ─── COPY BUTTON ─────────────────────────────────────────────────────────────

function CopyBtn({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  }

  return (
    <button
      onClick={copy}
      aria-label={copied ? "Copiado" : "Copiar comando"}
      className={`shrink-0 px-2.5 py-1 rounded text-[10px] font-mono border transition-all duration-200 active:scale-90 ${
        copied
          ? "bg-pink-400/20 text-pink-400 border-pink-400/40 shadow-[0_0_10px_rgba(244,114,182,0.25)] scale-105"
          : "bg-[#1a1118] text-zinc-500 border-zinc-800 hover:border-pink-400/30 hover:text-pink-400 hover:scale-105"
      }`}
    >
      {copied ? "✓ Copiado!" : "Copiar"}
    </button>
  );
}

// ─── 🧰 GRIMÓRIO DE COMANDOS ────────────────────────────────────────────────

function Grimorio({ commands }: { commands: Command[] }) {
  return (
    <div className="rounded-xl border border-pink-500/10 bg-[#110d14] p-5 animate-[fade-in_0.3s_ease-out]">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-lg">🧰</span>
        <h3 className="text-sm font-bold text-pink-400">Grimório de Comandos</h3>
        <span className="ml-auto text-[10px] text-zinc-700 font-mono">{commands.length} cmds</span>
      </div>

      <div className="grid gap-2">
        {commands.map((cmd, i) => (
          <div
            key={i}
            onClick={() => navigator.clipboard.writeText(cmd.code)}
            className="group flex items-center justify-between gap-3 rounded-lg bg-[#0c0a0e] border border-zinc-800/50 px-4 py-3 cursor-pointer hover:border-pink-400/25 hover:bg-[#0e0b12] hover:shadow-[0_0_12px_rgba(244,114,182,0.04)] transition-all duration-200"
          >
            <div className="flex-1 min-w-0">
              <code className="text-xs font-mono text-pink-400 block truncate group-hover:text-pink-300 transition-colors">
                {cmd.code}
              </code>
              <p className="text-[11px] text-zinc-600 mt-0.5 group-hover:text-zinc-500 transition-colors">
                {cmd.label}
              </p>
            </div>
            <CopyBtn text={cmd.code} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 🔮 PLAYGROUND DE DEBUG ──────────────────────────────────────────────────

function DebugPlayground({ commonErrors }: { commonErrors: CommonError[] }) {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="rounded-xl border border-rose-500/15 bg-[#0c0a0e] overflow-hidden animate-[fade-in_0.3s_ease-out]">
      {/* Terminal header */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#110d14] border-b border-rose-900/20">
        <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
        <div className="w-2.5 h-2.5 rounded-full bg-pink-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
        <span className="ml-2 text-[10px] font-mono text-zinc-600">
          // ANOMALIAS FREQUENTES DETECTADAS
        </span>
        <span className="ml-auto text-[10px] text-zinc-700 font-mono">{commonErrors.length} bugs</span>
      </div>

      <div className="p-4 space-y-3">
        {commonErrors.map((err, i) => (
          <div
            key={i}
            className="rounded-lg border border-zinc-800/40 bg-[#110d14] overflow-hidden transition-all duration-200 hover:border-rose-400/20"
          >
            {/* Header clicável */}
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

            {/* Conteúdo expandido */}
            <div className={`overflow-hidden transition-all duration-300 ${expanded === i ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}>
              <div className="px-4 pb-4 space-y-2.5">
                {/* Error output */}
                <div className="rounded-md bg-[#1a1118] border border-rose-900/20 px-3 py-2.5">
                  <code className="text-[11px] font-mono text-rose-400/80 whitespace-pre-wrap leading-relaxed">
                    {err.errorCode}
                  </code>
                </div>

                {/* Fix */}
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
  );
}

// ─── 🗺️ DIAGRAMA DE FLUXO ───────────────────────────────────────────────────

function FlowDiagram({ flowSteps }: { flowSteps: string[] }) {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <div className="rounded-xl border border-pink-500/10 bg-[#110d14] p-5 animate-[fade-in_0.3s_ease-out]">
      <div className="flex items-center gap-2 mb-5">
        <span className="text-lg">🗺️</span>
        <h3 className="text-sm font-bold text-pink-400">Fluxo da Quest</h3>
      </div>

      <div className="flex items-center justify-center gap-0 overflow-x-auto py-3 px-2">
        {flowSteps.map((step, i) => (
          <div key={i} className="flex items-center shrink-0">
            {/* Node */}
            <div
              className="flex flex-col items-center gap-2 group cursor-default"
              onMouseEnter={() => setHoveredStep(i)}
              onMouseLeave={() => setHoveredStep(null)}
            >
              {/* Step number */}
              <div
                className={`w-12 h-12 rounded-xl border flex items-center justify-center text-xs font-bold font-mono transition-all duration-300 ${
                  hoveredStep === i
                    ? "bg-pink-400/10 border-pink-400/50 text-pink-400 shadow-[0_0_20px_rgba(244,114,182,0.2)] scale-110"
                    : "bg-[#0c0a0e] border-pink-400/15 text-zinc-400 shadow-[0_0_8px_rgba(244,114,182,0.05)]"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* Label */}
              <span
                className={`text-[10px] font-mono text-center max-w-[80px] leading-tight transition-colors duration-200 ${
                  hoveredStep === i ? "text-pink-400" : "text-zinc-500"
                }`}
              >
                {step}
              </span>
            </div>

            {/* Arrow connector */}
            {i < flowSteps.length - 1 && (
              <div className="flex items-center mx-1.5 mb-6">
                <div className="w-6 h-px bg-gradient-to-r from-pink-400/40 to-pink-400/10" />
                <span className="text-pink-400/50 text-[11px] animate-pulse">›</span>
                <div className="w-2 h-px bg-pink-400/10" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── TABS + EXPORT ───────────────────────────────────────────────────────────

const tabs = [
  { id: "grimorio", label: "🧰 Grimório" },
  { id: "debug", label: "🔮 Debug" },
  { id: "fluxo", label: "🗺️ Fluxo" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function QuestWidgets({ commands, commonErrors, flowSteps }: QuestWidgetsProps) {
  const [activeTab, setActiveTab] = useState<TabId>("grimorio");

  return (
    <section aria-label="Ferramentas da Quest">
      {/* Tab bar */}
      <div className="flex gap-1 mb-4 p-1 rounded-lg bg-[#0c0a0e] border border-zinc-800/50 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            aria-pressed={activeTab === tab.id}
            className={`px-3.5 py-2 rounded-md text-xs font-medium transition-all duration-200 active:scale-95 ${
              activeTab === tab.id
                ? "bg-pink-400/10 text-pink-400 border border-pink-400/20 shadow-[0_0_8px_rgba(244,114,182,0.1)]"
                : "text-zinc-500 border border-transparent hover:text-zinc-300 hover:bg-white/[0.02]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Panels */}
      {activeTab === "grimorio" && <Grimorio commands={commands} />}
      {activeTab === "debug" && <DebugPlayground commonErrors={commonErrors} />}
      {activeTab === "fluxo" && <FlowDiagram flowSteps={flowSteps} />}
    </section>
  );
}
