"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const email = form.get("email") as string;
    const password = form.get("password") as string;
    const name = form.get("name") as string;

    if (isRegister) {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Erro ao criar conta");
        setLoading(false);
        return;
      }
    }

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);
    if (result?.error) {
      setError("Email ou senha inválidos");
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <main className="min-h-screen bg-[#0c0a0e] flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent mb-8">
          {isRegister ? "Criar Conta" : "Entrar"}
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isRegister && (
            <input
              name="name"
              type="text"
              placeholder="Seu nome"
              className="px-4 py-3 rounded-lg bg-[#110d14] border border-rose-900/30 text-white placeholder:text-zinc-600 text-sm focus:outline-none focus:border-pink-400/50"
            />
          )}
          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            className="px-4 py-3 rounded-lg bg-[#110d14] border border-rose-900/30 text-white placeholder:text-zinc-600 text-sm focus:outline-none focus:border-pink-400/50"
          />
          <input
            name="password"
            type="password"
            placeholder="Senha"
            required
            minLength={6}
            className="px-4 py-3 rounded-lg bg-[#110d14] border border-rose-900/30 text-white placeholder:text-zinc-600 text-sm focus:outline-none focus:border-pink-400/50"
          />

          {error && <p className="text-red-400 text-xs">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="px-4 py-3 rounded-lg bg-pink-400/10 text-pink-400 border border-pink-400/30 font-medium text-sm hover:bg-pink-400/20 transition-colors disabled:opacity-50"
          >
            {loading ? "Carregando..." : isRegister ? "Criar Conta" : "Entrar"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-zinc-600">
          {isRegister ? "Já tem conta?" : "Não tem conta?"}{" "}
          <button
            onClick={() => { setIsRegister(!isRegister); setError(""); }}
            className="text-pink-400 hover:underline"
          >
            {isRegister ? "Fazer login" : "Criar conta"}
          </button>
        </p>
      </div>
    </main>
  );
}
