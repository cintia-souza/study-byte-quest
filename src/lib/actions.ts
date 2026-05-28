"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function completeQuest(questId: string, solutionUrl: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Não autenticado");

  if (!solutionUrl.trim()) throw new Error("URL obrigatória");

  await prisma.userProgress.upsert({
    where: {
      userId_questId: {
        userId: session.user.id,
        questId,
      },
    },
    update: { solutionUrl },
    create: {
      userId: session.user.id,
      questId,
      solutionUrl,
    },
  });

  // Revalida todas as páginas que mostram progresso
  revalidatePath("/dashboard", "layout");
}
