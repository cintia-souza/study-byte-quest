import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import dotenv from "dotenv";
import { allPhases } from "../../src/lib/seed-data";

dotenv.config();

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Iniciando seed...\n");

  // Limpa dados existentes (ordem importa por causa das foreign keys)
  await prisma.userProgress.deleteMany();
  await prisma.quest.deleteMany();
  await prisma.phase.deleteMany();

  console.log("🗑️  Dados antigos removidos.\n");

  for (const { phase, quests } of allPhases) {
    const createdPhase = await prisma.phase.create({
      data: {
        title: phase.title,
        description: phase.description,
        order: phase.order,
      },
    });

    console.log(`✅ ${createdPhase.title} (${quests.length} quests)`);

    for (const quest of quests) {
      await prisma.quest.create({
        data: {
          title: quest.title,
          description: quest.description,
          content: quest.content,
          videoUrl: quest.videoUrl,
          instructions: quest.instructions,
          order: quest.order,
          phaseId: createdPhase.id,
        },
      });
    }
  }

  const totalPhases = await prisma.phase.count();
  const totalQuests = await prisma.quest.count();

  console.log(`\n🎉 Seed concluído! ${totalPhases} fases e ${totalQuests} quests inseridas.`);
}

main()
  .catch((e) => {
    console.error("❌ Erro no seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
