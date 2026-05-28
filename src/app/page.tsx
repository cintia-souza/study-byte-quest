import Link from "next/link";

const phases = [
  {
    title: "Fase 1: A Base dos Motores",
    description: "Lógica de Programação, Git/GitHub e HTML/CSS",
    icon: "🧱",
  },
  {
    title: "Fase 2: A Engrenagem Dinâmica",
    description: "JavaScript/TypeScript, DOM, APIs e JSON",
    icon: "⚙️",
  },
  {
    title: "Fase 3: A Escolha das Armas",
    description: "Frontend (React/Next.js) ou Backend (Node/Express)",
    icon: "⚔️",
  },
  {
    title: "Fase 4: O Grande Desafio",
    description: "Integração Full-Stack com projeto real",
    icon: "🏆",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0c0a0e] text-white">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center px-6 py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent">
          Study Byte Quest
        </h1>
        <p className="mt-4 max-w-xl text-zinc-400 text-lg">
          Uma plataforma gamificada para quem quer entrar no mundo da programação
          do zero — aprendendo na prática, quest por quest.
        </p>
        <div className="mt-8 flex gap-4">
          <Link
            href="/login"
            className="px-6 py-3 rounded-lg bg-pink-400/10 text-pink-400 border border-pink-400/30 font-medium hover:bg-pink-400/20 transition-colors"
          >
            Começar Agora
          </Link>
        </div>
      </section>

      {/* Como funciona */}
      <section className="max-w-3xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-center mb-2">Como funciona?</h2>
        <p className="text-zinc-500 text-center mb-10 text-sm">
          Nada de muros de teoria. Cada unidade é uma Quest com exercício prático obrigatório.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          {phases.map((phase) => (
            <div
              key={phase.title}
              className="rounded-xl border border-rose-900/30 bg-[#110d14] p-5"
            >
              <span className="text-2xl">{phase.icon}</span>
              <h3 className="mt-2 font-semibold text-sm">{phase.title}</h3>
              <p className="mt-1 text-xs text-zinc-500">{phase.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
