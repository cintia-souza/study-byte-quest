"use client";

import { useState, useTransition } from "react";
import { completeQuest } from "@/lib/actions";

interface Props {
  questId: string;
  alreadyCompleted: boolean;
  existingUrl?: string;
}

export default function QuestSubmitForm({ questId, alreadyCompleted, existingUrl }: Props) {
  const [url, setUrl] = useState(existingUrl || "");
  const [isPending, startTransition] = useTransition();
  const [success, setSuccess] = useState(alreadyCompleted);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    startTransition(async () => {
      try {
        await completeQuest(questId, url);
        setSuccess(true);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erro ao enviar");
      }
    });
  }

  if (success) {
    return (
      <div className="rounded-xl border border-rose-400/30 bg-[#110d14] p-6 animate-[slide-up_0.4s_ease-out]">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-rose-400/20 flex items-center justify-center animate-[glow-pulse_2s_ease-in-out_infinite]">
            <span className="text-rose-400 text-lg">🎉</span>
          </div>
          <div>
            <h3 className="font-bold text-rose-400">Quest Concluída!</h3>
            <p className="text-[11px] text-zinc-600">+1 XP adicionado ao seu perfil</p>
          </div>
        </div>
        <p className="text-sm text-zinc-400">
          Sua entrega foi registrada. Volte para a{" "}
          <a href="/dashboard/grade" className="text-pink-400 hover:underline hover:text-pink-300 transition-colors">
            Grade de Ensino
          </a>{" "}
          — a próxima quest já está pulsando.
        </p>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 mt-3 text-xs text-zinc-500 hover:text-pink-400 transition-all hover:translate-x-0.5"
          >
            {url} <span className="text-[10px]">↗</span>
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-pink-400/30 bg-[#0e0b12] overflow-hidden hover:border-pink-400/50 transition-all duration-300">
      {/* Header estilo terminal */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#110d14] border-b border-pink-400/10">
        <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
        <div className="w-2.5 h-2.5 rounded-full bg-pink-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
        <span className="ml-2 text-xs font-mono text-zinc-600">terminal://entrega</span>
      </div>

      {/* Formulário */}
      <form onSubmit={handleSubmit} className="p-5">
        <p className="text-sm text-zinc-300 mb-4">
          Cole abaixo o link do seu repositório GitHub com a solução:
        </p>

        <div className="flex gap-2">
          <div className="flex-1 relative group">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400/60 text-sm font-mono group-focus-within:text-pink-400 transition-colors">
              $
            </span>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://github.com/seu-usuario/repositorio"
              required
              className="w-full pl-7 pr-3 py-3 rounded-lg bg-[#1a1118] border border-rose-900/30 text-sm text-white font-mono placeholder:text-zinc-700 focus:outline-none focus:border-pink-400/50 focus:shadow-[0_0_15px_rgba(244,114,182,0.1)] transition-all duration-200"
            />
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="px-5 py-3 rounded-lg bg-pink-400/10 text-pink-400 border border-pink-400/30 text-sm font-bold hover:bg-pink-400/20 hover:shadow-[0_0_20px_rgba(244,114,182,0.2)] hover:scale-[1.02] active:scale-[0.97] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 whitespace-nowrap"
          >
            {isPending ? (
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 border-2 border-pink-400/30 border-t-pink-400 rounded-full animate-spin" />
                Enviando...
              </span>
            ) : (
              "Concluir Quest ⚡"
            )}
          </button>
        </div>

        {error && (
          <p className="mt-3 text-xs text-red-400 animate-[slide-up_0.2s_ease-out]">{error}</p>
        )}
      </form>
    </div>
  );
}
