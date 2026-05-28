import { auth } from "@/lib/auth";
import { getPhases, getUserProgress } from "@/lib/queries";
import Link from "next/link";

type QuestStatus = "completed" | "active" | "locked";

const statusStyles: Record<QuestStatus, { card: string; badge: string; dot: string; line: string; ping: string }> = {
  completed: {
    card: "border-rose-400/40 bg-[#110d14] shadow-[0_0_15px_rgba(251,113,133,0.12)]",
    badge: "bg-rose-400/15 text-rose-400",
    dot: "bg-rose-400 shadow-[0_0_10px_rgba(251,113,133,0.7)]",
    line: "bg-rose-400/50",
    ping: "",
  },
  active: {
    card: "border-pink-400/50 bg-[#13101a] shadow-[0_0_25px_rgba(244,114,182,0.15)]",
    badge: "bg-pink-400/15 text-pink-400",
    dot: "bg-pink-400 shadow-[0_0_14px_rgba(244,114,182,0.8)]",
    line: "bg-zinc-800",
    ping: "animate-ping bg-pink-400/40",
  },
  locked: {
    card: "border-zinc-800/40 bg-[#0c0a0e] opacity-50",
    badge: "bg-zinc-800/40 text-zinc-600",
    dot: "bg-zinc-700",
    line: "bg-zinc-800/60",
    ping: "",
  },
};

const statusLabels: Record<QuestStatus, string> = {
  completed: "✓ Concluída",
  active: "⚡ Fazer Agora",
  locked: "🔒 Bloqueada",
};

export default async function GradePage() {
  const session = await auth();

  // Duas queries paralelas: dados estáticos (cacheados) + progresso do usuário
  const [phases, progress] = await Promise.all([
    getPhases(),
    getUserProgress(session?.user?.id ?? ""),
  ]);

  const completedQuestIds = new Set(progress.map((p) => p.questId));
  const progressMap = new Map(progress.map((p) => [p.questId, p]));

  // Calcula status
  let foundActive = false;
  const phasesWithStatus = phases.map((phase) => ({
    ...phase,
    quests: phase.quests.map((quest) => {
      let status: QuestStatus;
      if (completedQuestIds.has(quest.id)) {
        status = "completed";
      } else if (!foundActive) {
        status = "active";
        foundActive = true;
      } else {
        status = "locked";
      }
      return { ...quest, status };
    }),
  }));

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-2">Grade de Ensino</h1>
      <p className="text-sm text-zinc-500 mb-10">
        Seu mapa de jornada — complete cada quest para desbloquear a próxima.
      </p>

      {phasesWithStatus.map((phase) => (
        <section key={phase.id} className="mb-12">
          <div className="mb-5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center text-xs font-bold text-white shadow-[0_0_12px_rgba(244,114,182,0.3)]">
              {phase.order}
            </div>
            <div>
              <h2 className="text-base font-bold">{phase.title}</h2>
              <p className="text-xs text-zinc-600">{phase.description}</p>
            </div>
          </div>

          <div className="relative flex flex-col ml-4">
            {phase.quests.map((quest, questIndex) => {
              const styles = statusStyles[quest.status];
              const isLast = questIndex === phase.quests.length - 1;
              const progressData = progressMap.get(quest.id);

              return (
                <div key={quest.id} className="relative flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="relative mt-5">
                      {styles.ping && (
                        <div className={`absolute inset-0 w-4 h-4 rounded-full ${styles.ping}`} />
                      )}
                      <div className={`relative w-4 h-4 rounded-full ${styles.dot}`} />
                    </div>
                    {!isLast && <div className={`w-0.5 flex-1 mt-1 ${styles.line}`} />}
                  </div>

                  {quest.status === "locked" ? (
                    <div className={`flex-1 mb-5 rounded-xl border p-5 ${styles.card}`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono text-zinc-600">Quest {quest.order}</span>
                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${styles.badge}`}>
                          {statusLabels[quest.status]}
                        </span>
                      </div>
                      <h3 className="font-bold text-[15px]">{quest.title}</h3>
                      <p className="text-sm text-zinc-400 mt-1 leading-relaxed">{quest.description}</p>
                      <p className="mt-3 text-xs text-zinc-700 italic">
                        Complete a quest anterior para desbloquear.
                      </p>
                    </div>
                  ) : (
                    <Link
                      href={`/dashboard/estudo/material?questId=${quest.id}`}
                      className={`flex-1 mb-5 rounded-xl border p-5 transition-all hover:scale-[1.01] cursor-pointer ${styles.card}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono text-zinc-600">Quest {quest.order}</span>
                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${styles.badge}`}>
                          {statusLabels[quest.status]}
                        </span>
                      </div>
                      <h3 className="font-bold text-[15px]">{quest.title}</h3>
                      <p className="text-sm text-zinc-400 mt-1 leading-relaxed">{quest.description}</p>

                      {quest.status === "active" && (
                        <span className="inline-block mt-4 px-5 py-2.5 rounded-lg bg-pink-400/10 text-pink-400 border border-pink-400/30 text-sm font-semibold">
                          Iniciar Quest →
                        </span>
                      )}

                      {quest.status === "completed" && (
                        <div className="mt-3 flex items-center gap-2">
                          <div className="w-5 h-5 rounded-full bg-rose-400/20 flex items-center justify-center">
                            <span className="text-rose-400 text-xs">✓</span>
                          </div>
                          <span className="text-xs text-zinc-500">
                            Concluída — {progressData?.completedAt
                              ? new Date(progressData.completedAt).toLocaleDateString("pt-BR")
                              : ""}
                          </span>
                        </div>
                      )}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
