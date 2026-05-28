"use client";

import { useState } from "react";

export default function AcessibilidadePage() {
  const [fontSize, setFontSize] = useState(16);
  const [highContrast, setHighContrast] = useState(false);

  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-bold mb-8">Acessibilidade</h1>

      <div className="space-y-6">
        <div className="rounded-xl border border-rose-900/30 bg-[#110d14] p-5">
          <label className="text-sm font-medium mb-3 block">Tamanho da Fonte</label>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setFontSize((s) => Math.max(12, s - 2))}
              className="w-10 h-10 rounded-lg bg-[#1a1118] border border-rose-900/30 text-lg hover:border-pink-400/30 transition-colors"
            >
              A-
            </button>
            <span className="text-sm font-mono text-zinc-400">{fontSize}px</span>
            <button
              onClick={() => setFontSize((s) => Math.min(24, s + 2))}
              className="w-10 h-10 rounded-lg bg-[#1a1118] border border-rose-900/30 text-lg hover:border-pink-400/30 transition-colors"
            >
              A+
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-rose-900/30 bg-[#110d14] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Alto Contraste</p>
              <p className="text-xs text-zinc-500 mt-0.5">Aumenta a diferença entre cores</p>
            </div>
            <button
              onClick={() => setHighContrast(!highContrast)}
              className={`w-12 h-6 rounded-full transition-colors relative ${
                highContrast ? "bg-pink-400" : "bg-zinc-700"
              }`}
            >
              <span
                className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                  highContrast ? "translate-x-6" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-rose-900/30 bg-[#110d14] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Reduzir Animações</p>
              <p className="text-xs text-zinc-500 mt-0.5">Remove efeitos de movimento</p>
            </div>
            <button className="w-12 h-6 rounded-full bg-zinc-700 relative">
              <span className="absolute top-0.5 translate-x-0.5 w-5 h-5 rounded-full bg-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
