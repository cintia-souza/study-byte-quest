// Dados completos do currículo modernizado — todas as fases e quests

export interface PhaseData {
  title: string;
  description: string;
  order: number;
}

export interface QuestData {
  order: number;
  title: string;
  description: string;
  content: string;
  videoUrl?: string;
  instructions: string;
}

// ─── FASE 1: O MOTOR E A ESTÉTICA DA WEB ────────────────────────────────────

export const phase1: PhaseData = {
  title: "Fase 1: O Motor e a Estética da Web",
  description: "Entender a arquitetura de um site moderno e estilizar como os profissionais fazem hoje.",
  order: 1,
};

export const phase1Quests: QuestData[] = [
  {
    order: 1,
    title: "O Terminal e a Internet por Trás dos Panos",
    description: "O que acontece quando digitamos google.com? Clientes, Servidores, DNS e linhas de comando.",
    videoUrl: "https://www.youtube.com/watch?v=uwAqEzhyjtw",
    content: `## Como a Internet Funciona

Quando você digita \`google.com\` no navegador, uma cadeia invisível de eventos acontece em milissegundos:

| Etapa | O que acontece | Analogia |
|-------|---------------|----------|
| **DNS** | Traduz "google.com" para um IP | Como um CEP da internet |
| **Requisição HTTP** | Navegador envia pedido ao servidor | Carta enviada pelo correio |
| **Resposta** | Servidor devolve HTML, CSS e JS | Pacote chega na sua casa |
| **Renderização** | Navegador monta tudo na tela | Você abre e lê a carta |

> 💡 **DICA PRO:** Abra o DevTools (F12) na aba "Network" e recarregue qualquer página. Você vai ver TODAS essas requisições acontecendo em tempo real. É como ter visão de raio-X na internet.

---

## O Terminal

O terminal é a interface direta com o sistema operacional. Em vez de clicar em pastas, você digita comandos.

> ⚠️ **CUIDADO:** No terminal, maiúsculas e minúsculas importam! \`LS\` não é a mesma coisa que \`ls\`. Sempre use minúsculas.

### Comandos Essenciais

| Comando | O que faz | Exemplo |
|---------|-----------|----------|
| \`cd\` | Entrar numa pasta | \`cd Documents\` |
| \`cd ..\` | Voltar uma pasta | \`cd ..\` |
| \`mkdir\` | Criar pasta | \`mkdir meu-projeto\` |
| \`ls\` | Listar arquivos | \`ls\` |
| \`ni\` | Criar arquivo (PowerShell) | \`ni notas.txt\` |
| \`ping\` | Testar conexão | \`ping google.com\` |

### Veja na Prática

<iframe src="https://www.youtube.com/embed/4_-3M_xlWdU" title="Terminal para Iniciantes"></iframe>

> 💡 O terminal é a ferramenta #1 de qualquer dev. Quanto antes você dominar, mais rápido tudo fica. Desenvolvedores sênior vivem no terminal.

### Testando a Internet pelo Terminal

\`\`\`bash
# Testar se você consegue alcançar o Google
ping google.com

# Descobrir o IP real de um domínio
nslookup github.com

# Ver a rota que seus dados percorrem
tracert google.com
\`\`\`

> 💡 **DICA PRO:** O comando \`ping\` mostra a latência em milissegundos (ms). Quanto menor o número, mais rápida é sua conexão com aquele servidor. Servidores no Brasil têm ~20ms, nos EUA ~150ms.`,
    instructions: `### 🎯 Quest: Domine o Terminal e Descubra a Internet

**Parte 1 — Terminal:**
1. Abra o PowerShell (Windows) ou Terminal (Mac/Linux)
2. Navegue até a pasta Documentos usando \`cd\`
3. Crie uma pasta chamada \`study-byte-projects\`
4. Dentro dela, crie uma subpasta \`quest-01-terminal\`
5. Dentro, crie um arquivo \`notas.txt\`
6. Use \`ls\` para verificar que tudo foi criado

**Parte 2 — Descobrindo a Internet:**
1. Execute \`ping google.com\` e anote a latência (ms)
2. Execute \`ping github.com\` e compare
3. Execute \`nslookup google.com\` para ver o IP real do Google
4. Abra o navegador, pressione F12 → aba "Network" → recarregue a página e observe as requisições HTTP acontecendo em tempo real

**Tire um print do terminal mostrando os comandos executados e os resultados dos pings.**

**Cole a URL do repositório com o print para completar esta quest.**`,
  },
  {
    order: 2,
    title: "Git & GitHub — O Teu Backup de Super-Herói",
    description: "Controle de versão, trabalho em equipe e identidade profissional no GitHub.",
    videoUrl: "https://www.youtube.com/watch?v=RGOj5yH7evk",
    content: `## Git & GitHub

**Git** é um sistema de controle de versão — ele fotografa o estado do seu código a cada commit. Se algo quebrar, você volta no tempo.

**GitHub** é a rede social do código. É onde o mercado vê o que você produz.

### Por Que Isso é Poder
- Nunca mais perca código
- Trabalhe em equipe sem conflitos
- Construa um portfólio público que recrutadores olham

### Fluxo de Trabalho
\`\`\`bash
git init                    # Inicializa o rastreamento
git add .                   # Prepara tudo para o commit
git commit -m "mensagem"    # Salva o snapshot
git remote add origin URL   # Conecta ao GitHub
git push -u origin main     # Envia para a nuvem
\`\`\`

### Chave SSH
A chave SSH é como um crachá digital — prova que você é você sem precisar digitar senha toda hora.

<iframe src="https://www.youtube.com/embed/RGOj5yH7evk" title="Git e GitHub para Iniciantes"></iframe>

\`\`\`bash
ssh-keygen -t ed25519 -C "seu@email.com"
\`\`\``,
    instructions: `### 🎯 Quest: Crie Sua Identidade no GitHub

**Parte 1 — Setup:**
1. Crie uma conta no [GitHub](https://github.com)
2. Instale o Git na sua máquina
3. Configure seu nome e email:
   \`\`\`bash
   git config --global user.name "Seu Nome"
   git config --global user.email "seu@email.com"
   \`\`\`
4. Gere uma chave SSH e adicione ao GitHub (Settings → SSH Keys)

**Parte 2 — Primeiro Push:**
1. No terminal, entre na pasta \`study-byte-projects\`
2. Execute \`git init\`
3. Crie um arquivo \`README.md\` com seu nome e uma frase sobre o que está aprendendo
4. Execute \`git add .\` → \`git commit -m "primeiro commit"\`
5. Crie um repositório no GitHub chamado \`study-byte-projects\`
6. Conecte e envie:
   \`\`\`bash
   git remote add origin git@github.com:SEU-USER/study-byte-projects.git
   git push -u origin main
   \`\`\`

**Cole a URL do seu repositório GitHub para completar esta quest.**`,
  },
  {
    order: 3,
    title: "HTML Estrutural + Tailwind CSS",
    description: "Tags essenciais de bloco e estilização moderna com classes utilitárias — sem CSS arcaico.",
    videoUrl: "https://www.youtube.com/watch?v=UB1O30fR-EE",
    content: `## A Web Moderna: HTML + Tailwind CSS

Esquece CSS puro com seletores complexos. O mercado hoje usa **Tailwind CSS** — você estiliza aplicando classes direto no elemento.

<iframe src="https://www.youtube.com/embed/1hKRfmLA_q4" title="Tailwind CSS em 12 minutos"></iframe>

### HTML Essencial (só o que importa)
\`\`\`html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Meu Site</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-950 text-white min-h-screen">
  <main class="max-w-2xl mx-auto p-8">
    <h1 class="text-4xl font-bold">Olá, Mundo!</h1>
  </main>
</body>
</html>
\`\`\`

### Tags de Bloco que Você Vai Usar Sempre
- \`<div>\` — container genérico
- \`<main>\` — conteúdo principal
- \`<section>\` — seção temática
- \`<header>\` / \`<footer>\` — topo e rodapé
- \`<button>\` — botão interativo
- \`<input>\` — campo de entrada
- \`<a>\` — link
- \`<img>\` — imagem

### Tailwind CSS — Superpoderes em Classes
\`\`\`html
<!-- Card com efeito vidro fosco e gradiente neon -->
<div class="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 shadow-[0_0_30px_rgba(244,114,182,0.1)]">
  <h2 class="text-xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
    Título Neon
  </h2>
  <p class="text-zinc-400 mt-2">Descrição com estilo.</p>
</div>
\`\`\`

### Conceitos Tailwind Essenciais
- **Espaçamento:** \`p-4\`, \`m-2\`, \`px-6\`, \`mt-8\`
- **Cores:** \`bg-gray-950\`, \`text-pink-400\`, \`border-rose-400/30\`
- **Layout:** \`flex\`, \`grid\`, \`items-center\`, \`justify-between\`
- **Responsivo:** \`md:text-2xl\`, \`lg:grid-cols-3\`
- **Efeitos:** \`backdrop-blur-md\`, \`shadow-lg\`, \`hover:scale-105\`, \`transition-all\``,
    instructions: `### 🎯 Quest: Landing Page Dark Premium

Crie uma **Landing Page** de um dos temas abaixo (escolha um):
- 🎮 Página de um jogo fictício
- 🔗 Linktree Pessoal estilizado
- 🚀 Página de um produto tech fictício

**Requisitos obrigatórios:**
1. Use apenas HTML + Tailwind CSS (via CDN)
2. Tema **Dark** (fundo escuro, textos claros)
3. Inclua pelo menos:
   - Um título com **gradiente neon** (\`bg-gradient-to-r\` + \`bg-clip-text\`)
   - Um card com **efeito vidro fosco** (\`backdrop-blur-md\` + \`bg-white/5\`)
   - Um botão com **hover animado** (\`hover:scale-105\` + \`transition-all\`)
   - Uma seção com **layout flex ou grid**
4. A página deve ser **responsiva** (funcionar no celular)
5. Suba no GitHub e ative o **GitHub Pages**

**Cole a URL do seu site publicado no GitHub Pages para completar esta quest.**`,
  },
];

// ─── FASE 2: A ENGRENAGEM INTELIGENTE ────────────────────────────────────────

export const phase2: PhaseData = {
  title: "Fase 2: A Engrenagem Inteligente",
  description: "O código ganha cérebro. Manipular dados, reagir a ações e conectar com o mundo exterior.",
  order: 2,
};

export const phase2Quests: QuestData[] = [
  {
    order: 1,
    title: "Variáveis, Estruturas e Algoritmos com TypeScript",
    description: "Memória do programa, decisões, listas de dados e tipagem desde o início.",
    content: `## TypeScript desde o Dia 1

Vamos pular o JavaScript puro e ir direto para **TypeScript** — é o mesmo JS, mas com superpoderes de segurança.

<iframe src="https://www.youtube.com/embed/ppDsxbUNtNQ" title="TypeScript para Iniciantes"></iframe>

### Tipos Básicos
\`\`\`typescript
const nome: string = "Lucas";
const vida: number = 100;
const estaVivo: boolean = true;
const inventario: string[] = ["espada", "poção", "escudo"];
\`\`\`

### Decisões (if/else)
\`\`\`typescript
if (vida <= 0) {
  console.log("Game Over!");
} else if (vida < 30) {
  console.log("⚠️ Vida crítica! Use uma poção.");
} else {
  console.log("Tudo tranquilo.");
}
\`\`\`

### Loops (repetição)
\`\`\`typescript
// Percorrer o inventário
for (const item of inventario) {
  console.log(\`Você tem: \${item}\`);
}

// Contador regressivo
for (let i = 10; i >= 0; i--) {
  console.log(i);
}
\`\`\`

### Interfaces (moldes de dados)
\`\`\`typescript
interface Personagem {
  nome: string;
  classe: "guerreiro" | "mago" | "arqueiro";
  vida: number;
  ataque: number;
}

const heroi: Personagem = {
  nome: "Aldric",
  classe: "guerreiro",
  vida: 120,
  ataque: 25,
};
\`\`\`

> 💡 TypeScript te avisa dos erros ANTES de rodar o código. É como ter um copiloto corrigindo seus erros em tempo real.`,
    instructions: `### 🎯 Quest: Sistema de Combate RPG

Crie um script TypeScript que simula um **sistema de combate por turnos** entre um herói e um monstro.

**Requisitos:**
1. Crie interfaces para \`Personagem\` e \`Monstro\` com: nome, vida, ataque, defesa
2. Implemente uma função \`calcularDano(atacante, defensor)\` que retorna o dano causado
3. Crie um loop que alterna turnos (herói ataca → monstro ataca) até alguém morrer
4. Se a vida do herói ficar abaixo de 30, ele usa uma poção automaticamente (só tem 2)
5. No final, exiba quem venceu e quantos turnos durou a batalha

**Como rodar:**
\`\`\`bash
npm install -g tsx
tsx combate.ts
\`\`\`

**Cole a URL do repositório com o arquivo \`combate.ts\` para completar esta quest.**`,
  },
  {
    order: 2,
    title: "Funções e Interatividade (Manipulando a Tela)",
    description: "Capturar cliques, ler inputs e injetar conteúdo dinâmico na página.",
    content: `## Manipulação do DOM

O **DOM** (Document Object Model) é a representação da página HTML na memória. Com JavaScript/TypeScript, você pode:
- Ler o que o usuário digitou
- Reagir a cliques
- Mudar textos, cores e elementos na tela

<iframe src="https://www.youtube.com/embed/wiozYyXQEVk" title="DOM - Manipulando a Página"></iframe>

### Capturando Elementos
\`\`\`typescript
const botao = document.querySelector("#calcular") as HTMLButtonElement;
const input = document.querySelector("#pessoas") as HTMLInputElement;
const resultado = document.querySelector("#resultado") as HTMLDivElement;
\`\`\`

### Reagindo a Eventos
\`\`\`typescript
botao.addEventListener("click", () => {
  const pessoas = Number(input.value);
  const carne = pessoas * 0.4; // 400g por pessoa
  resultado.textContent = \`Você precisa de \${carne}kg de carne!\`;
});
\`\`\`

### Criando Elementos Dinamicamente
\`\`\`typescript
const card = document.createElement("div");
card.className = "p-4 rounded-xl bg-white/5 border border-pink-400/20";
card.innerHTML = \`<h3 class="font-bold">Novo Item</h3>\`;
document.body.appendChild(card);
\`\`\`

> 💡 A mágica da web é essa: o usuário faz algo → o código reage → a tela muda instantaneamente.`,
    instructions: `### 🎯 Quest: Calculadora de Churrasco/Eventos

Crie uma página web interativa que calcula quanto de comida e bebida comprar para um evento.

**Requisitos:**
1. HTML + Tailwind CSS (tema dark, visual bonito)
2. Inputs para:
   - Número de pessoas
   - Duração do evento (horas)
   - Checkbox: "Vai ter crianças?"
3. Botão "Calcular" que ao ser clicado:
   - Calcula: carne (400g/adulto), pão (2/pessoa), refrigerante (1L/3 pessoas), cerveja (1L/pessoa se > 4h)
   - Exibe o resultado em cards estilizados com animação de entrada
4. Botão "Limpar" que reseta tudo
5. O resultado deve aparecer com uma **transição suave** (opacity + translate)

**Bônus:** Adicione um botão que alterna entre tema claro e escuro.

**Cole a URL do repositório (com GitHub Pages ativo) para completar esta quest.**`,
  },
  {
    order: 3,
    title: "Conectando com o Mundo Exterior (Consumo de APIs)",
    description: "Como o site conversa com servidores, formato JSON, async/await e fetch.",
    content: `## APIs — Seu Site Conversando com o Mundo

Uma **API** (Application Programming Interface) é um endereço na internet que retorna dados em formato JSON quando você faz uma requisição.

<iframe src="https://www.youtube.com/embed/3LHSyha0xN0" title="Consumindo APIs com Fetch"></iframe>

### O que é JSON?
\`\`\`json
{
  "name": "Pikachu",
  "id": 25,
  "types": ["electric"],
  "stats": {
    "hp": 35,
    "attack": 55
  }
}
\`\`\`

### Fetch + Async/Await
\`\`\`typescript
async function buscarPokemon(nome: string) {
  const response = await fetch(\`https://pokeapi.co/api/v2/pokemon/\${nome}\`);
  const data = await response.json();

  console.log(data.name);       // "pikachu"
  console.log(data.stats[0]);   // { base_stat: 35, stat: { name: "hp" } }
}

buscarPokemon("pikachu");
\`\`\`

### APIs Públicas Gratuitas
- 🐱 **PokéAPI:** \`https://pokeapi.co/api/v2/pokemon/{nome}\`
- 🌤️ **OpenWeather:** \`https://api.openweathermap.org/data/2.5/weather?q={cidade}&appid={key}\`
- 💬 **Advice Slip:** \`https://api.adviceslip.com/advice\`
- 🖼️ **Unsplash:** \`https://api.unsplash.com/photos/random\`

> 💡 Toda vez que você abre o Instagram e vê posts novos, o app está fazendo fetch numa API. Agora você vai fazer o mesmo.`,
    instructions: `### 🎯 Quest: Gerador de Cards de Pokémon OU Clima em Tempo Real

Escolha **um** dos projetos:

---

**Opção A — Pokédex Visual:**
1. Use a [PokéAPI](https://pokeapi.co/)
2. Crie um input onde o usuário digita o nome do Pokémon
3. Ao clicar "Buscar", faça um \`fetch\` e monte um **card visual** com:
   - Imagem do Pokémon (sprite)
   - Nome e número
   - Tipos (com cores diferentes por tipo)
   - Barras de status (HP, Attack, Defense) estilizadas
4. Se o Pokémon não existir, mostre uma mensagem de erro estilizada
5. Design dark com Tailwind, cards com \`backdrop-blur\` e bordas neon

---

**Opção B — Clima em Tempo Real:**
1. Crie uma conta gratuita no [OpenWeatherMap](https://openweathermap.org/api) para pegar uma API key
2. Input para o usuário digitar a cidade
3. Ao clicar "Ver Clima", faça o fetch e exiba:
   - Temperatura atual (converter de Kelvin para Celsius)
   - Descrição do clima + ícone
   - Umidade e velocidade do vento
4. Mude o fundo do card baseado no clima (azul para chuva, amarelo para sol, etc.)
5. Design dark premium com Tailwind

---

**Requisitos para ambos:**
- Tratamento de erro (try/catch)
- Loading state enquanto busca (spinner ou skeleton)
- Responsivo (funcionar no celular)
- GitHub Pages ativo

**Cole a URL do site publicado para completar esta quest.**`,
  },
];

// ─── FASE 3: A ESCOLHA DAS ARMAS ────────────────────────────────────────────

export const phase3: PhaseData = {
  title: "Fase 3: A Escolha das Armas",
  description: "Escolha sua especialização: Frontend (React/Next.js) ou Backend (Node/Express).",
  order: 3,
};

export const phase3Quests: QuestData[] = [
  {
    order: 1,
    title: "React.js — Interfaces com Componentes",
    description: "Componentes reutilizáveis, estado, props e o ecossistema moderno do frontend.",
    content: `## React.js

React é a biblioteca mais usada no mundo para construir interfaces. Tudo é dividido em **componentes** independentes.

### Conceitos Core
- **Componentes** — blocos de UI que você monta como LEGO
- **Props** — dados que um componente pai passa para o filho
- **Estado (useState)** — dados que mudam e fazem a tela re-renderizar
- **useEffect** — executar código quando algo muda (fetch, timers)

### Exemplo
\`\`\`tsx
function Card({ titulo, descricao }: { titulo: string; descricao: string }) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-pink-400/20">
      <h3 className="font-bold text-pink-400">{titulo}</h3>
      <p className="text-zinc-400 text-sm">{descricao}</p>
    </div>
  );
}
\`\`\``,
    instructions: `### 🎯 Quest: Clone de Interface

1. Escolha uma plataforma famosa (Netflix, Spotify, Twitter, Discord)
2. Crie um projeto com \`npx create-next-app@latest\` (com Tailwind)
3. Replique a interface principal usando componentes
4. Use TailwindCSS para toda estilização
5. Implemente pelo menos:
   - 3 componentes reutilizáveis
   - Um estado com \`useState\` (ex: toggle de sidebar, modal)
   - Layout responsivo

**Cole a URL do repositório para completar esta quest.**`,
  },
  {
    order: 2,
    title: "Node.js & Express — JavaScript no Servidor",
    description: "Crie APIs REST, rotas, middlewares e conecte a bancos de dados.",
    content: `## Node.js & Express

Node.js permite rodar JavaScript/TypeScript fora do navegador. Express é o framework mais popular para criar APIs.

\`\`\`typescript
import express from "express";
const app = express();
app.use(express.json());

let tarefas = [
  { id: 1, titulo: "Estudar Node", concluida: false }
];

app.get("/tarefas", (req, res) => {
  res.json(tarefas);
});

app.post("/tarefas", (req, res) => {
  const nova = { id: Date.now(), ...req.body, concluida: false };
  tarefas.push(nova);
  res.status(201).json(nova);
});

app.listen(3000, () => console.log("API rodando na porta 3000"));
\`\`\``,
    instructions: `### 🎯 Quest: API REST de Tarefas

1. Crie um projeto Node.js com Express e TypeScript
2. Implemente os endpoints:
   - \`GET /tarefas\` — listar todas
   - \`POST /tarefas\` — criar nova
   - \`PUT /tarefas/:id\` — atualizar
   - \`DELETE /tarefas/:id\` — remover
3. Conecte a um banco PostgreSQL com Prisma
4. Adicione validação básica (título obrigatório, mínimo 3 caracteres)
5. Teste com Insomnia ou Postman (inclua prints no README)

**Cole a URL do repositório para completar esta quest.**`,
  },
  {
    order: 3,
    title: "Banco de Dados & SQL",
    description: "Persista dados de verdade — PostgreSQL, modelagem e queries.",
    content: `## Banco de Dados

Bancos de dados armazenam informações de forma estruturada e persistente.

### SQL Essencial
\`\`\`sql
CREATE TABLE tarefas (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(255) NOT NULL,
  concluida BOOLEAN DEFAULT false,
  criada_em TIMESTAMP DEFAULT NOW()
);

-- Inserir
INSERT INTO tarefas (titulo) VALUES ('Estudar SQL');

-- Buscar
SELECT * FROM tarefas WHERE concluida = false ORDER BY criada_em DESC;

-- Atualizar
UPDATE tarefas SET concluida = true WHERE id = 1;

-- Deletar
DELETE FROM tarefas WHERE id = 1;
\`\`\`

### Relacionamentos
\`\`\`sql
CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100) NOT NULL
);

CREATE TABLE projetos (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(255) NOT NULL,
  usuario_id INTEGER REFERENCES usuarios(id)
);

-- JOIN: buscar projetos com nome do dono
SELECT p.titulo, u.nome
FROM projetos p
JOIN usuarios u ON p.usuario_id = u.id;
\`\`\``,
    instructions: `### 🎯 Quest: Modele e Popule um Banco

1. Crie um banco PostgreSQL (Neon gratuito)
2. Modele pelo menos 3 tabelas relacionadas (ex: usuarios, projetos, tarefas)
3. Insira dados de exemplo (pelo menos 5 registros por tabela)
4. Escreva 5 queries SQL úteis:
   - Um JOIN entre 2 tabelas
   - Um filtro com WHERE + ORDER BY
   - Um COUNT/GROUP BY
   - Um UPDATE condicional
   - Um DELETE com WHERE
5. Documente tudo em um README com as queries e resultados

**Cole a URL do repositório para completar esta quest.**`,
  },
];

// ─── FASE 4: O GRANDE DESAFIO ───────────────────────────────────────────────

export const phase4: PhaseData = {
  title: "Fase 4: O Grande Desafio",
  description: "Conectar todas as pontas — projeto Full-Stack simulando o mercado real.",
  order: 4,
};

export const phase4Quests: QuestData[] = [
  {
    order: 1,
    title: "Planejamento do Projeto",
    description: "Defina escopo, wireframes e arquitetura antes de codar.",
    content: `## Planejamento

Todo projeto profissional começa com planejamento. Codar sem planejar é como construir uma casa sem planta.

### Etapas
1. **Problema** — Que dor esse projeto resolve?
2. **MVP** — Qual o mínimo que funciona? (Minimum Viable Product)
3. **Wireframes** — Rascunhos das telas (Figma, Excalidraw ou papel)
4. **Stack** — Que tecnologias usar?
5. **Banco** — Diagrama ER (entidades e relacionamentos)
6. **Tarefas** — Quebrar em issues pequenas no GitHub`,
    instructions: `### 🎯 Quest: Documente Seu Projeto

Escolha: **Mini E-commerce** ou **Sistema de Agendamentos**

1. Crie um repositório com README detalhado contendo:
   - Descrição do projeto e problema que resolve
   - Lista de funcionalidades do MVP (máximo 5-7 features)
   - Wireframes das telas principais (print do Figma/Excalidraw)
   - Diagrama ER do banco de dados
   - Stack escolhida e justificativa
2. Crie Issues no GitHub para cada funcionalidade
3. Crie um Project Board (Kanban) no GitHub

**Cole a URL do repositório para completar esta quest.**`,
  },
  {
    order: 2,
    title: "Desenvolvimento Full-Stack",
    description: "Frontend + Backend + Banco integrados com deploy em produção.",
    content: `## Desenvolvimento Full-Stack

Hora de colocar tudo junto:
- **Frontend** consumindo sua própria API
- **Backend** com autenticação e CRUD completo
- **Banco de dados** modelado e populado
- **Deploy** funcional (o mundo pode acessar)

### Checklist de Produção
- [ ] Variáveis de ambiente (.env) — nunca commitar senhas
- [ ] Tratamento de erros (try/catch em toda rota)
- [ ] Validação de dados (nunca confiar no input do usuário)
- [ ] Responsividade (testar no celular)
- [ ] README com instruções de como rodar o projeto`,
    instructions: `### 🎯 Quest: Build e Deploy do Projeto

1. Implemente o backend com todas as rotas da API
2. Construa o frontend conectado à sua API
3. Adicione autenticação de usuário (login/registro)
4. Implemente pelo menos um fluxo completo:
   - Cadastro → Login → Criar item → Listar → Editar → Deletar
5. Faça deploy:
   - Frontend: Vercel
   - Banco: Neon
   - (Backend junto no Next.js API Routes ou separado no Railway)
6. Teste o fluxo completo em produção

**Cole a URL do projeto em produção para completar esta quest.**`,
  },
];

// ─── EXPORT COMPLETO ─────────────────────────────────────────────────────────

export const allPhases = [
  { phase: phase1, quests: phase1Quests },
  { phase: phase2, quests: phase2Quests },
  { phase: phase3, quests: phase3Quests },
  { phase: phase4, quests: phase4Quests },
];
