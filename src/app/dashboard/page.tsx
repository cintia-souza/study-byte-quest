import { auth } from "@/lib/auth";
import { getPhases, getUserProgress } from "@/lib/queries";
import Link from "next/link";

// ─── PATENTES ────────────────────────────────────────────────────────────────

const tiers = [
  { min: 0, title: "File Boy", icon: "📁" },
  { min: 2, title: "Git Novice", icon: "🌱" },
  { min: 4, title: "Script Weaver", icon: "⚡" },
  { min: 7, title: "Interface Crafter", icon: "🎨" },
  { min: 9, title: "API Hunter", icon: "🔌" },
  { min: 11, title: "Full-Stack Sentinel", icon: "🛡️" },
];

function getTier(completed: number) {
  return [...tiers].reverse().find((t) => completed >= t.min) || tiers[0];
}

// ─── ATRIBUTOS RPG ──────────────────────────────────────────────────────────

// Mapeia quests por atributo baseado no order da fase
function calcAttributes(completedQuestIds: Set<string>, phases: Awaited<ReturnType<typeof getPhases>>) {
  let int = 0; // Lógica — Fase 2 Quest 1 (TypeScript/Algoritmos) + Fase 1 Quest 1 (Terminal)
  let cha = 0; // Estética — Fase 1 Quest 3 (HTML/Tailwind) + Fase 3 Quest 1 (React)
  let str = 0; // Deploy — Quests que pedem GitHub Pages ou deploy (Fase 1 Q3, Fase 4 Q2)

  for (const phase of phases) {
    for (const quest of phase.quests) {
      if (!completedQuestIds.has(quest.id)) continue;

      // INT: Terminal, Lógica/TypeScript, SQL
      if ((phase.order === 1 && quest.order === 1) ||
          (phase.order === 2 && quest.order === 1) ||
          (phase.order === 3 && quest.order === 3)) {
        int++;
      }
      // CHA: HTML/Tailwind, React, Manipulação DOM
      if ((phase.order === 1 && quest.order === 3) ||
          (phase.order === 2 && quest.order === 2) ||
          (phase.order === 3 && quest.order === 1)) {
        cha++;
      }
      // STR: Git, APIs, Node/Express, Full-Stack Deploy
      if ((phase.order === 1 && quest.order === 2) ||
          (phase.order === 2 && quest.order === 3) ||
          (phase.order === 3 && quest.order === 2) ||
          (phase.order === 4)) {
        str++;
      }
    }
  }

  return { int, cha, str };
}

// ─── PAGE ────────────────────────────────────────────────────────────────────

export default async function DashboardHome() {
  const session = await auth();

  const [phases, progress] = await Promise.all([
    getPhases(),
    getUserProgress(session?.user?.id ?? ""),
  ]);

  const completedIds = new Set(progress.map((p) => p.questId));
  const totalQuests = phases.reduce((acc, p) => acc + p.quests.length, 0);
  const completedQuests = completedIds.size;
  const progressPercent = totalQuests > 0 ? Math.round((completedQuests / totalQuests) * 100) : 0;

  const tier = getTier(completedQuests);
  const nextTier = tiers.find((t) => t.min > completedQuests);
  const attrs = calcAttributes(completedIds, phases);

  // Histórico de logs ordenado por data (mais recente primeiro)
  const logs = progress
    .filter((p) => p.completedAt)
    .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime())
    .slice(0, 8);

  // Mapa de questId → quest info para os logs
  const questMap = new Map(
    phases.flatMap((p) => p.quests.map((q) => [q.id, { title: q.title, order: q.order, phase: p.order }]))
  );

  // Circunferência do SVG radial (raio 54)
  const circumference = 2 * Math.PI * 54;
  const strokeOffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="max-w-4xl">
      {/* Header com saudação */}
      <h1 className="text-2xl font-bold mb-8">
        Olá, <span className="text-pink-400">{session?.user?.name?.split(" ")[0] || "Dev"}</span>
      </h1>

      {/* Grid principal: Patente + Radial */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {/* Cartão de Patente */}
        <div className="rounded-xl border border-pink-400/30 bg-gradient-to-br from-[#13101a] to-[#0c0a0e] p-6 shadow-[0_0_30px_rgba(244,114,182,0.08)]">
          <p className="text-xs text-zinc-600 font-mono mb-3">DEVELOPER TIER</p>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-xl bg-pink-400/10 border border-pink-400/20 flex items-center justify-center text-2xl shadow-[0_0_15px_rgba(244,114,182,0.15)]">
              {tier.icon}
            </div>
            <div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent">
                {tier.title}
              </h2>
              <p className="text-xs text-zinc-500 mt-0.5">
                {completedQuests}/{totalQuests} quests concluídas
              </p>
            </div>
          </div>
          {nextTier && (
            <div className="mt-3 pt-3 border-t border-zinc-800/50">
              <p className="text-xs text-zinc-600">
                Próxima patente: <span className="text-pink-400/80">{nextTier.icon} {nextTier.title}</span>
                <span className="text-zinc-700"> — faltam {nextTier.min - completedQuests} quests</span>
              </p>
            </div>
          )}
        </div>

        {/* Radial Pulse de Conclusão */}
        <div className="rounded-xl border border-rose-900/30 bg-[#110d14] p-6 flex items-center justify-center">
          <div className="relative w-32 h-32">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              {/* Track */}
              <circle cx="60" cy="60" r="54" fill="none" stroke="#1a1118" strokeWidth="8" />
              {/* Progress */}
              <circle
                cx="60" cy="60" r="54" fill="none"
                stroke="url(#radialGradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                className="transition-all duration-1000"
                style={{ filter: "drop-shadow(0 0 6px rgba(244,114,182,0.5))" }}
              />
              <defs>
                <linearGradient id="radialGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#fb7185" />
                  <stop offset="100%" stopColor="#f472b6" />
                </linearGradient>
              </defs>
            </svg>
            {/* Texto central */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-white">{progressPercent}%</span>
              <span className="text-[10px] text-zinc-500 mt-0.5">COMPLETO</span>
            </div>
          </div>
        </div>
      </div>

      {/* Atributos RPG */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="rounded-xl border border-rose-900/30 bg-[#110d14] p-4 text-center">
          <p className="text-xs text-zinc-600 font-mono mb-1">INT</p>
          <p className="text-2xl font-bold text-blue-400">{attrs.int}</p>
          <p className="text-[10px] text-zinc-600 mt-1">Lógica</p>
        </div>
        <div className="rounded-xl border border-rose-900/30 bg-[#110d14] p-4 text-center">
          <p className="text-xs text-zinc-600 font-mono mb-1">CHA</p>
          <p className="text-2xl font-bold text-pink-400">{attrs.cha}</p>
          <p className="text-[10px] text-zinc-600 mt-1">Estética</p>
        </div>
        <div className="rounded-xl border border-rose-900/30 bg-[#110d14] p-4 text-center">
          <p className="text-xs text-zinc-600 font-mono mb-1">STR</p>
          <p className="text-2xl font-bold text-amber-400">{attrs.str}</p>
          <p className="text-[10px] text-zinc-600 mt-1">Deploy</p>
        </div>
      </div>

      {/* Histórico de Logs */}
      <div className="rounded-xl border border-rose-900/30 bg-[#0c0a0e] overflow-hidden">
        {/* Header terminal */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-[#110d14] border-b border-rose-900/20">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-pink-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
          <span className="ml-2 text-xs font-mono text-zinc-600">system://mission-log</span>
        </div>

        <div className="p-4 font-mono text-xs space-y-2 max-h-64 overflow-y-auto">
          {logs.length === 0 ? (
            <p className="text-zinc-700">
              <span className="text-zinc-600">[SYSTEM]</span> Nenhuma quest concluída ainda. Comece sua jornada!
            </p>
          ) : (
            logs.map((log) => {
              const quest = questMap.get(log.questId);
              const date = new Date(log.completedAt);
              const time = date.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
              const day = date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });

              return (
                <p key={log.questId} className="text-zinc-400 leading-relaxed">
                  <span className="text-zinc-600">[{day} {time}]</span>{" "}
                  <span className="text-emerald-400">QUEST COMPLETE</span>{" "}
                  <span className="text-zinc-500">→</span>{" "}
                  <span className="text-pink-400/80">{quest?.title || "Quest desconhecida"}</span>
                </p>
              );
            })
          )}
          <p className="text-zinc-700 animate-pulse">█</p>
        </div>
      </div>

      {/* CTA para a grade */}
      <div className="mt-8 text-center">
        <Link
          href="/dashboard/grade"
          className="inline-block px-6 py-3 rounded-lg bg-pink-400/10 text-pink-400 border border-pink-400/30 text-sm font-semibold hover:bg-pink-400/20 hover:shadow-[0_0_20px_rgba(244,114,182,0.15)] transition-all"
        >
          Continuar Jornada →
        </Link>
      </div>
    </div>
  );
}
