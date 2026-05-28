import { auth } from "@/lib/auth";
import { getPhases, getQuest, getUserProgress } from "@/lib/queries";
import { getWidgetData } from "@/lib/widget-data";
import { redirect } from "next/navigation";
import RichContent from "@/components/rich-content";
import QuestSubmitForm from "@/components/quest-submit-form";
import QuestWidgets from "@/components/quest-widgets";

interface Props {
  searchParams: Promise<{ questId?: string }>;
}

export default async function MaterialPage({ searchParams }: Props) {
  const session = await auth();
  const params = await searchParams;
  const questId = params.questId;

  // ─── LISTA DE QUESTS (sem questId) ───────────────────────────────────────

  if (!questId) {
    const [phases, progress] = await Promise.all([
      getPhases(),
      getUserProgress(session?.user?.id ?? ""),
    ]);

    const completedIds = new Set(progress.map((p) => p.questId));

    let activeQuestId: string | null = null;
    for (const phase of phases) {
      for (const quest of phase.quests) {
        if (!completedIds.has(quest.id) && !activeQuestId) {
          activeQuestId = quest.id;
        }
      }
    }

    return (
      <div className="max-w-3xl">
        <h1 className="text-2xl font-bold mb-2">Material Didático</h1>
        <p className="text-sm text-zinc-500 mb-8">
          Selecione uma quest para estudar o conteúdo e entregar o exercício.
        </p>

        {phases.map((phase) => (
          <section key={phase.id} className="mb-8">
            <h2 className="text-base font-bold text-rose-400 mb-3">{phase.title}</h2>
            <div className="grid gap-2">
              {phase.quests.map((quest) => {
                const isCompleted = completedIds.has(quest.id);
                const isActive = quest.id === activeQuestId;

                return (
                  <a
                    key={quest.id}
                    href={`/dashboard/estudo/material?questId=${quest.id}`}
                    className={`flex items-center justify-between rounded-lg border p-4 transition-all duration-200 hover:translate-x-0.5 ${
                      isActive
                        ? "border-pink-400/40 bg-[#13101a] shadow-[0_0_15px_rgba(244,114,182,0.1)] hover:shadow-[0_0_20px_rgba(244,114,182,0.2)]"
                        : isCompleted
                        ? "border-rose-900/30 bg-[#110d14] hover:border-rose-400/30"
                        : "border-zinc-800/40 bg-[#0c0a0e] opacity-50 pointer-events-none"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-zinc-600">Q{quest.order}</span>
                      <span className="text-sm font-medium">{quest.title}</span>
                    </div>
                    {isCompleted && <span className="text-xs text-rose-400">✓</span>}
                    {isActive && (
                      <span className="text-xs text-pink-400 font-semibold">Estudar →</span>
                    )}
                  </a>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    );
  }

  // ─── TELA DE ESTUDO (2 colunas) ───────────────────────────────────────────

  const [quest, progress] = await Promise.all([
    getQuest(questId),
    getUserProgress(session?.user?.id ?? ""),
  ]);

  if (!quest) redirect("/dashboard/estudo/material");

  const userQuestProgress = progress.find((p) => p.questId === questId);
  const isCompleted = !!userQuestProgress;

  return (
    <div className="max-w-7xl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-zinc-600 mb-6">
        <a href="/dashboard/estudo/material" className="hover:text-pink-400 transition-colors">
          Material
        </a>
        <span>›</span>
        <span className="text-zinc-400">{quest.phase.title}</span>
        <span>›</span>
        <span className="text-pink-400">Quest {quest.order}</span>
      </div>

      {/* Header */}
      <header className="mb-8">
        <h1 className="text-2xl font-bold">{quest.title}</h1>
        <p className="text-sm text-zinc-400 mt-1">{quest.description}</p>
      </header>

      {/* ═══ LAYOUT 2 COLUNAS ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* ─── COLUNA ESQUERDA: Teoria + Exercício + Entrega (60%) ─── */}
        <div className="lg:col-span-7 space-y-6">

          {/* Conteúdo Markdown */}
          <section className="rounded-xl border border-rose-900/20 bg-[#110d14] p-6">
            <RichContent content={quest.content} />
          </section>

          {/* Instruções do Exercício */}
          <section className="rounded-xl border border-pink-400/20 bg-[#0e0b12] p-6 shadow-[0_0_20px_rgba(244,114,182,0.05)]">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-md bg-pink-400/15 flex items-center justify-center">
                <span className="text-pink-400 text-xs">🎯</span>
              </div>
              <h2 className="font-bold text-pink-400 text-sm">Exercício Prático</h2>
            </div>
            <RichContent content={quest.instructions} />
          </section>

          {/* Formulário de Entrega */}
          <section>
            <QuestSubmitForm
              questId={quest.id}
              alreadyCompleted={isCompleted}
              existingUrl={userQuestProgress?.solutionUrl ?? undefined}
            />
          </section>
        </div>

        {/* ─── COLUNA DIREITA: Arsenal de Suporte (40%) — Sticky ─── */}
        <aside className="lg:col-span-5 lg:sticky lg:top-6 lg:self-start">
          <QuestWidgets {...getWidgetData(quest.phase.order, quest.order)} />
        </aside>

      </div>
    </div>
  );
}
