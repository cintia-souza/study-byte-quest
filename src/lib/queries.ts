import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

// Cache das fases e quests — raramente mudam, revalida a cada 1 hora
export const getPhases = unstable_cache(
  async () => {
    return prisma.phase.findMany({
      orderBy: { order: "asc" },
      include: {
        quests: { orderBy: { order: "asc" } },
      },
    });
  },
  ["phases-with-quests"],
  { revalidate: 3600 } // 1 hora
);

// Cache de uma quest específica — revalida a cada 1 hora
export const getQuest = unstable_cache(
  async (questId: string) => {
    return prisma.quest.findUnique({
      where: { id: questId },
      include: { phase: true },
    });
  },
  ["quest-by-id"],
  { revalidate: 3600 }
);

// Progresso do usuário — sem cache longo (muda quando completam quests)
export async function getUserProgress(userId: string) {
  return prisma.userProgress.findMany({
    where: { userId },
    select: { questId: true, completedAt: true, solutionUrl: true },
  });
}
