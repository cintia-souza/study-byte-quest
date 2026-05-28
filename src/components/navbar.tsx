"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const navSections = [
  {
    label: "Principal",
    items: [
      { href: "/dashboard", label: "Home", icon: "📊", exact: true },
      { href: "/dashboard/grade", label: "Grade de Ensino", icon: "🗺️" },
    ],
  },
  {
    label: "Estudo",
    items: [
      { href: "/dashboard/estudo/material", label: "Material & Exercícios", icon: "📖" },
      { href: "/dashboard/grimorio", label: "Grimório de Comandos", icon: "🧰" },
      { href: "/dashboard/debug", label: "Playground de Debug", icon: "🔮" },
      { href: "/dashboard/fluxo", label: "Diagramas de Fluxo", icon: "🗺️" },
    ],
  },
  {
    label: "Ferramentas",
    items: [
      { href: "/dashboard/perfil", label: "Perfil", icon: "👤" },
      { href: "/dashboard/acessibilidade", label: "Acessibilidade", icon: "♿" },
    ],
  },
];

export default function Navbar() {
  const pathname = usePathname();

  function isActive(item: { href: string; exact?: boolean }) {
    if (item.exact) return pathname === item.href;
    return pathname === item.href || pathname.startsWith(item.href + "/");
  }

  return (
    <aside
      className="fixed left-0 top-0 h-full w-56 bg-[#110d14] border-r border-rose-900/30 flex flex-col py-6 px-3 z-50"
      role="navigation"
      aria-label="Menu principal"
    >
      <Link href="/dashboard" className="mb-6 px-3 group" aria-label="Ir para o início">
        <h1 className="text-lg font-bold bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent group-hover:from-pink-300 group-hover:to-rose-300 transition-all duration-300">
          ByteQuest
        </h1>
      </Link>

      <nav className="flex-1 flex flex-col gap-5 overflow-y-auto">
        {navSections.map((section) => (
          <div key={section.label} role="group" aria-label={section.label}>
            <p className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
              {section.label}
            </p>
            <div className="flex flex-col gap-0.5">
              {section.items.map((item) => {
                const active = isActive(item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400/50 ${
                      active
                        ? "bg-pink-400/10 text-pink-400 border border-pink-400/20 shadow-[0_0_12px_rgba(244,114,182,0.08)]"
                        : "text-zinc-400 border border-transparent hover:text-white hover:bg-white/5 hover:translate-x-0.5 active:scale-[0.97]"
                    }`}
                  >
                    <span
                      className={`text-base transition-transform duration-200 ${active ? "scale-110" : "group-hover:scale-110"}`}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    {item.label}
                    {active && (
                      <span className="absolute right-2 w-1.5 h-1.5 rounded-full bg-pink-400 shadow-[0_0_6px_rgba(244,114,182,0.8)] animate-pulse" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <button
        onClick={() => signOut({ callbackUrl: "/" })}
        aria-label="Sair da conta"
        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-zinc-500 hover:text-rose-400 hover:bg-rose-400/5 transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400/50"
      >
        <span className="text-base" aria-hidden="true">🚪</span>
        Sair
      </button>
    </aside>
  );
}
