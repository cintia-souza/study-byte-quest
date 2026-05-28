import { auth } from "@/lib/auth";
import { getPhases, getUserProgress } from "@/lib/queries";

// ─── PATENTES ────────────────────────────────────────────────────────────────

const tiers = [
  { min: 0, title: "File Boy", icon: "📁", rank: "01" },
  { min: 2, title: "Git Novice", icon: "🌱", rank: "02" },
  { min: 4, title: "Script Weaver", icon: "⚡", rank: "03" },
  { min: 7, title: "Interface Crafter", icon: "🎨", rank: "04" },
  { min: 9, title: "API Hunter", icon: "🔌", rank: "05" },
  { min: 11, title: "Full-Stack Sentinel", icon: "🛡️", rank: "06" },
];

function getTier(completed: number) {
  return [...tiers].reverse().find((t) => completed >= t.min) || tiers[0];
}

// ─── CONQUISTAS ──────────────────────────────────────────────────────────────

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: (ctx: { completed: number; phases: number[]; totalQuests: number }) => boolean;
}

const achievements: Achievement[] = [
  {
    id: "first-push",
    title: "Primeiro Push",
    description: "Completou sua primeira quest",
    icon: "🚀",
    condition: ({ completed }) => completed >= 1,
  },
  {
    id: "terminal-master",
    title: "Mestre do Terminal",
    description: "Concluiu todas as quests da Fase 1",
    icon: "🖥️",
    condition: ({ phases }) => phases[0] === 3,
  },
  {
    id: "tailwind-wizard",
    title: "Mago do Tailwind",
    description: "Criou uma Landing Page com Tailwind CSS",
    icon: "🎨",
    condition: ({ phases }) => phases[0] >= 3,
  },
  {
    id: "bug-destroyer",
    title: "Destruidor de Bugs",
    description: "Completou 5 quests sem desistir",
    icon: "🐛",
    condition: ({ completed }) => completed >= 5,
  },
  {
    id: "api-connected",
    title: "Conectado ao Mundo",
    description: "Consumiu uma API externa com sucesso",
    icon: "🌐",
    condition: ({ phases }) => phases[1] >= 3,
  },
  {
    id: "half-way",
    title: "Meio Caminho",
    description: "Completou 50% do curso",
    icon: "⚡",
    condition: ({ completed, totalQuests }) => completed >= Math.ceil(totalQuests / 2),
  },
  {
    id: "react-builder",
    title: "Construtor React",
    description: "Clonou uma interface com componentes",
    icon: "⚛️",
    condition: ({ phases }) => phases[2] >= 1,
  },
  {
    id: "full-stack",
    title: "Full-Stack Sentinel",
    description: "Completou todas as quests do curso",
    icon: "🛡️",
    condition: ({ completed, totalQuests }) => completed >= totalQuests,
  },
];

// ─── PAGE ────────────────────────────────────────────────────────────────────

export default async function PerfilPage() {
  const session = await auth();

  const [phases, progress] = await Promise.all([
    getPhases(),
    getUserProgress(session?.user?.id ?? ""),
  ]);

  const completedIds = new Set(progress.map((p) => p.questId));
  const totalQuests = phases.reduce((acc, p) => acc + p.quests.length, 0);
  const completedCount = completedIds.size;

  // Quests concluídas por fase
  const phasesCompleted = phases.map(
    (phase) => phase.quests.filter((q) => completedIds.has(q.id)).length
  );

  const tier = getTier(completedCount);
  const nextTier = tiers.find((t) => t.min > completedCount);

  // Calcular conquistas
  const achievementCtx = { completed: completedCount, phases: phasesCompleted, totalQuests };
  const unlockedAchievements = achievements.map((a) => ({
    ...a,
    unlocked: a.condition(achievementCtx),
  }));

  // Data de primeira submissão (aproximação de "data de entrada")
  const firstSubmission = progress.length > 0
    ? progress.reduce((oldest, p) =>
        new Date(p.completedAt) < new Date(oldest.completedAt) ? p : oldest
      )
    : null;

  const joinDate = firstSubmission
    ? new Date(firstSubmission.completedAt).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })
    : "Ainda não começou";

  // Dias de jornada
  const daysOnPlatform = firstSubmission
    ? Math.max(1, Math.ceil((Date.now() - new Date(firstSubmission.completedAt).getTime()) / 86400000))
    : 0;

  return (
    <div className="max-w-5xl">
      <h1 className="text-2xl font-bold mb-8">Perfil</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        {/* ─── COLUNA ESQUERDA: Character Widget ─── */}
        <div className="lg:col-span-5 space-y-5">

          {/* Avatar Card */}
          <div className="rounded-xl border border-pink-400/20 bg-[#110d14] p-6 text-center">
            {/* Avatar Holográfico */}
            <div className="relative w-28 h-28 mx-auto mb-5">
              {/* Anel externo pulsante */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 animate-[glow-pulse_2s_ease-in-out_infinite] opacity-60 blur-sm" />
              {/* Anel gradiente */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-rose-400 via-pink-500 to-fuchsia-500 p-[3px]">
                <div className="w-full h-full rounded-full bg-[#0c0a0e] flex items-center justify-center">
                  <span className="text-4xl">{tier.icon}</span>
                </div>
              </div>
              {/* Badge de rank */}
              <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center text-[10px] font-bold text-white shadow-[0_0_10px_rgba(244,114,182,0.4)]">
                {tier.rank}
              </div>
            </div>

            {/* Nome e Patente */}
            <h2 className="text-lg font-bold">{session?.user?.name || "Dev"}</h2>
            <p className="text-xs text-zinc-500 mt-0.5">{session?.user?.email}</p>
            <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-pink-400/10 border border-pink-400/20">
              <span className="text-xs">{tier.icon}</span>
              <span className="text-xs font-semibold text-pink-400">{tier.title}</span>
            </div>

            {/* Barra para próximo tier */}
            {nextTier && (
              <div className="mt-5">
                <div className="flex justify-between text-[10px] text-zinc-600 mb-1.5">
                  <span>{tier.title}</span>
                  <span>{nextTier.title}</span>
                </div>
                <div className="w-full h-2 bg-[#1a1118] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-rose-500 to-pink-400 rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(100, ((completedCount - (tiers[tiers.indexOf(tier)].min)) / (nextTier.min - tiers[tiers.indexOf(tier)].min)) * 100)}%`,
                    }}
                  />
                </div>
                <p className="text-[10px] text-zinc-700 mt-1.5 text-center">
                  {nextTier.min - completedCount} quests para evoluir
                </p>
              </div>
            )}
          </div>

          {/* Métricas de Performance */}
          <div className="rounded-xl border border-rose-900/30 bg-[#110d14] p-5">
            <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4">Métricas</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-400">Quests Concluídas</span>
                <span className="text-sm font-bold text-rose-400">{completedCount}/{totalQuests}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-400">Submissões Aceitas</span>
                <span className="text-sm font-bold text-pink-400">{progress.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-400">Início da Jornada</span>
                <span className="text-xs text-zinc-300">{joinDate}</span>
              </div>
              {daysOnPlatform > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-xs text-zinc-400">Dias na Plataforma</span>
                  <span className="text-sm font-bold text-white">{daysOnPlatform}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ─── COLUNA DIREITA: Achievements Registry ─── */}
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-rose-900/30 bg-[#110d14] p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-bold text-white">🏆 Conquistas</h3>
              <span className="text-[10px] font-mono text-zinc-600">
                {unlockedAchievements.filter((a) => a.unlocked).length}/{achievements.length} desbloqueadas
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {unlockedAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`relative rounded-xl border p-4 text-center transition-all duration-300 ${
                    achievement.unlocked
                      ? "bg-[#1a1118] border-pink-500/20 hover:border-pink-400/40 hover:shadow-[0_0_15px_rgba(244,114,182,0.08)] hover:scale-[1.02]"
                      : "bg-[#0c0a0e] border-zinc-800/30 opacity-40 grayscale select-none"
                  }`}
                >
                  {/* Glow para desbloqueados */}
                  {achievement.unlocked && (
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-pink-400/[0.03] to-transparent pointer-events-none" />
                  )}

                  <div className={`text-2xl mb-2 ${achievement.unlocked ? "" : "blur-[2px]"}`}>
                    {achievement.icon}
                  </div>
                  <p className={`text-[11px] font-semibold leading-tight ${
                    achievement.unlocked ? "text-white" : "text-zinc-600"
                  }`}>
                    {achievement.title}
                  </p>
                  <p className={`text-[9px] mt-1 leading-tight ${
                    achievement.unlocked ? "text-zinc-500" : "text-zinc-700"
                  }`}>
                    {achievement.unlocked ? achievement.description : "???"}
                  </p>

                  {/* Lock icon */}
                  {!achievement.unlocked && (
                    <div className="absolute top-2 right-2 text-[10px] text-zinc-700">🔒</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
