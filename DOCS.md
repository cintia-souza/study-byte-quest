# 📚 Study Byte Quest — Documentação do Projeto

Plataforma gamificada de aprendizado em programação para iniciantes absolutos.
Aprenda na prática, quest por quest.

---

## 🛠️ Stack Tecnológica

| Tecnologia | Versão | Função |
|------------|--------|--------|
| Next.js | 16.2.6 | Framework fullstack (App Router) |
| React | 19.2.4 | UI Library |
| TypeScript | 5.x | Tipagem estática |
| Tailwind CSS | 4.x | Estilização utility-first |
| Prisma ORM | 7.8.0 | Acesso ao banco de dados |
| PostgreSQL (Neon) | — | Banco de dados serverless |
| NextAuth v5 | beta.31 | Autenticação (credentials) |
| bcryptjs | 3.x | Hash de senhas |

---

## 📁 Estrutura de Pastas

```
study-byte-quest/
├── prisma/
│   └── schema.prisma          # Modelos do banco de dados
├── prisma.config.ts           # Configuração do Prisma CLI (Prisma 7)
├── src/
│   ├── app/
│   │   ├── page.tsx           # Landing page (pública)
│   │   ├── layout.tsx         # Layout raiz (fonts, metadata)
│   │   ├── globals.css        # Estilos globais + tema dark rosa
│   │   ├── login/
│   │   │   └── page.tsx       # Página de login/registro
│   │   ├── dashboard/
│   │   │   ├── layout.tsx     # Layout protegido (auth check + navbar)
│   │   │   ├── page.tsx       # Home — progresso analítico
│   │   │   ├── grade/
│   │   │   │   └── page.tsx   # Grade de ensino (timeline de quests)
│   │   │   ├── estudo/
│   │   │   │   ├── material/
│   │   │   │   │   └── page.tsx  # Material didático (texto/markdown)
│   │   │   │   └── videos/
│   │   │   │       └── page.tsx  # Videoaulas (YouTube embed)
│   │   │   ├── atividades/
│   │   │   │   └── page.tsx   # Exercícios práticos
│   │   │   ├── perfil/
│   │   │   │   └── page.tsx   # Dados do usuário
│   │   │   └── acessibilidade/
│   │   │       └── page.tsx   # Configurações de acessibilidade
│   │   └── api/
│   │       ├── auth/
│   │       │   └── [...nextauth]/
│   │       │       └── route.ts  # Handlers do NextAuth
│   │       └── register/
│   │           └── route.ts   # Endpoint de criação de conta
│   ├── components/
│   │   └── navbar.tsx         # Sidebar de navegação
│   └── lib/
│       ├── auth.ts            # Configuração do NextAuth
│       ├── prisma.ts          # Singleton do PrismaClient
│       └── seed-data.ts       # Dados do currículo (4 fases)
├── .env                       # Variáveis de ambiente
├── package.json
├── tsconfig.json
└── prisma.config.ts
```

---

## 🗄️ Banco de Dados (Prisma Schema)

### Modelos

```
User ──────────── UserProgress ──────────── Quest ──────────── Phase
 │                     │                      │                  │
 id (cuid)            userId                 id (cuid)          id (cuid)
 name?                questId                title              title
 email (unique)       completedAt            description        description
 password             solutionUrl?           content            order (unique)
 createdAt                                   videoUrl?
                                             instructions
                                             order
                                             phaseId
```

### Relacionamentos

- **Phase** 1:N **Quest** — Uma fase contém várias quests
- **User** 1:N **UserProgress** — Um usuário tem vários registros de progresso
- **Quest** 1:N **UserProgress** — Uma quest pode ser completada por vários usuários
- **UserProgress** é a tabela pivô `[userId, questId]` (unique)

---

## 🔐 Autenticação

| Aspecto | Implementação |
|---------|---------------|
| Provider | Credentials (email + senha) |
| Hash | bcryptjs (10 rounds) |
| Sessão | JWT (stateless) |
| Proteção | `dashboard/layout.tsx` verifica sessão via `auth()` |
| Redirect | Usuário não autenticado → `/login` |

### Fluxo

1. **Registro** → `POST /api/register` → hash da senha → salva no Neon
2. **Login** → NextAuth Credentials → valida email/senha → gera JWT
3. **Acesso** → `dashboard/layout.tsx` chama `auth()` → redireciona se null

---

## 🎨 Design System

### Tema: Dark Rosa/Vermelho Neon

| Token | Valor | Uso |
|-------|-------|-----|
| Background base | `#0c0a0e` | Body, fundo geral |
| Surface/Cards | `#110d14` | Cards, sidebar, containers |
| Inner backgrounds | `#1a1118` | Inputs, barras de progresso |
| Bordas | `rose-900/30` | Bordas sutis com tom vinho |
| Cor primária | `pink-400` | Elementos ativos, CTAs, links |
| Cor de sucesso | `rose-400` | Quests concluídas, métricas |
| Gradientes | `rose-400 → pink-400` | Títulos, avatares, barras |
| Glow/Shadow | `rgba(251,113,133, 0.1)` | Sombras neon nos cards |
| Texto principal | `#f5f0f5` | Corpo de texto |
| Texto secundário | `zinc-400/500` | Descrições, labels |
| Texto muted | `zinc-600` | Elementos desabilitados |

### Status das Quests

| Status | Cor | Efeito |
|--------|-----|--------|
| Concluída | `rose-400` | Glow rosa, dot sólido |
| Ativa | `pink-400` | Glow pink, dot pulsante |
| Bloqueada | `zinc-700` | Opacidade reduzida (60%) |

---

## 📖 Currículo (4 Fases)

### Fase 1: A Base dos Motores (Fundação)
> Perder o medo da tela preta.

| Quest | Tema | Entrega |
|-------|------|---------|
| 1 | Lógica de Programação | 5 desafios de lógica |
| 2 | Git & GitHub | Primeiro repositório |
| 3 | HTML & CSS | Portfólio no GitHub Pages |

### Fase 2: A Engrenagem Dinâmica (JavaScript/TypeScript)
> Dar vida e inteligência ao código.

| Quest | Tema | Entrega |
|-------|------|---------|
| 1 | JavaScript Essencial | Manipulação de DOM |
| 2 | TypeScript | Refatoração com tipos |
| 3 | Consumo de APIs | App de clima ou gerador de conselhos |

### Fase 3: A Escolha das Armas (Especialização)
> Frontend ou Backend — o usuário escolhe.

| Quest | Tema | Entrega |
|-------|------|---------|
| 1 | React.js Fundamentos | Clone de interface |
| 2 | Node.js & Express | API REST de tarefas |
| 3 | Banco de Dados & SQL | Modelagem + queries |

### Fase 4: O Grande Desafio (Full-Stack)
> Conectar todas as pontas.

| Quest | Tema | Entrega |
|-------|------|---------|
| 1 | Planejamento do Projeto | README + wireframes + diagrama ER |
| 2 | Desenvolvimento Full-Stack | Projeto em produção (deploy) |

---

## 🚀 Como Rodar

### Pré-requisitos
- Node.js 20+
- Conta no [Neon](https://console.neon.tech) (banco PostgreSQL)

### Setup

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente
# Edite o .env com sua DATABASE_URL real do Neon e um AUTH_SECRET

# 3. Sincronizar banco
npx prisma db push

# 4. Gerar client
npx prisma generate

# 5. Rodar em desenvolvimento
npm run dev
```

### Variáveis de Ambiente (.env)

```env
DATABASE_URL="postgresql://user:pass@ep-xxx.neon.tech/dbname?sslmode=require"
AUTH_SECRET="sua-chave-secreta-base64"
```

---

## 📍 Rotas da Aplicação

| Rota | Acesso | Tipo | Descrição |
|------|--------|------|-----------|
| `/` | Público | Static | Landing page explicativa |
| `/login` | Público | Static | Login e registro |
| `/dashboard` | Protegido | Dynamic | Progresso analítico |
| `/dashboard/grade` | Protegido | Dynamic | Timeline de fases/quests |
| `/dashboard/estudo/material` | Protegido | Dynamic | Conteúdo teórico |
| `/dashboard/estudo/videos` | Protegido | Dynamic | Videoaulas embed |
| `/dashboard/atividades` | Protegido | Dynamic | Exercícios práticos |
| `/dashboard/perfil` | Protegido | Dynamic | Dados do usuário |
| `/dashboard/acessibilidade` | Protegido | Dynamic | Configurações de UX |
| `/api/auth/[...nextauth]` | API | Dynamic | Handlers NextAuth |
| `/api/register` | API | Dynamic | Criação de conta |

---

## 🔮 Próximos Passos

- [ ] Conectar progresso real ao banco (substituir mocks)
- [ ] Seed script para popular fases/quests no banco
- [ ] Marcar quest como concluída (mutation)
- [ ] Upload de URL de solução nas atividades
- [ ] Persistir preferências de acessibilidade
- [ ] Responsividade mobile (navbar colapsável)
- [ ] Deploy na Vercel
