import type { QuestWidgetsProps } from "@/components/quest-widgets";

// Chave: "fase-quest" (ex: "1-1" = Fase 1, Quest 1)
const widgetData: Record<string, QuestWidgetsProps> = {
  "1-1": {
    commands: [
      { label: "Entrar numa pasta", code: "cd Documents" },
      { label: "Criar uma pasta", code: "mkdir meu-projeto" },
      { label: "Listar arquivos", code: "ls" },
      { label: "Voltar uma pasta", code: "cd .." },
      { label: "Testar conexão", code: "ping google.com" },
      { label: "Descobrir IP de domínio", code: "nslookup github.com" },
    ],
    commonErrors: [
      {
        title: "Criar pasta sem estar no diretório certo",
        errorCode: "mkdir: cannot create directory 'projeto': No such file or directory",
        fix: "Use 'cd' para navegar até a pasta desejada antes de criar subpastas. Confirme com 'pwd' onde você está.",
      },
      {
        title: "Digitar 'Is' (i maiúsculo) em vez de 'ls' (L minúsculo)",
        errorCode: "'Is' is not recognized as an internal or external command",
        fix: "O comando é 'ls' (letra L minúscula). No terminal, maiúsculas e minúsculas importam.",
      },
    ],
    flowSteps: ["Teclado", "Terminal", "Sistema de Arquivos", "Rede", "Servidor Remoto"],
  },
  "1-2": {
    commands: [
      { label: "Inicializar repositório", code: "git init" },
      { label: "Preparar todos os arquivos", code: "git add ." },
      { label: "Salvar snapshot", code: 'git commit -m "mensagem"' },
      { label: "Enviar para o GitHub", code: "git push -u origin main" },
      { label: "Ver estado dos arquivos", code: "git status" },
      { label: "Gerar chave SSH", code: 'ssh-keygen -t ed25519 -C "email"' },
    ],
    commonErrors: [
      {
        title: "Push sem remote configurado",
        errorCode: "fatal: No configured push destination.\nEither specify the URL or configure a remote.",
        fix: "Execute primeiro: git remote add origin git@github.com:SEU-USER/repo.git",
      },
      {
        title: "git init dentro de outro repositório",
        errorCode: "warning: adding embedded git repository",
        fix: "Nunca inicialize um git dentro de outro. Navegue para uma pasta limpa antes de rodar 'git init'.",
      },
      {
        title: "Push rejeitado por histórico divergente",
        errorCode: "! [rejected] main -> main (fetch first)\nerror: failed to push some refs",
        fix: "Execute 'git pull --rebase origin main' antes do push para sincronizar.",
      },
    ],
    flowSteps: ["Editar Código", "git add", "git commit", "git push", "GitHub Cloud"],
  },
  "1-3": {
    commands: [
      { label: "Fundo escuro + texto claro", code: 'class="bg-gray-950 text-white"' },
      { label: "Layout horizontal centralizado", code: 'class="flex items-center gap-4"' },
      { label: "Efeito vidro fosco", code: 'class="backdrop-blur-md bg-white/5"' },
      { label: "Texto com gradiente", code: 'class="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent"' },
      { label: "Animação no hover", code: 'class="hover:scale-105 transition-all"' },
      { label: "Card com borda sutil", code: 'class="rounded-2xl border border-white/10 p-6"' },
    ],
    commonErrors: [
      {
        title: "Usar 'className' em HTML puro (fora do React)",
        errorCode: "O estilo simplesmente não aparece. Nenhum erro no console.",
        fix: "Em HTML puro use 'class'. 'className' é exclusivo do React/JSX.",
      },
      {
        title: "Esquecer o CDN do Tailwind no <head>",
        errorCode: "Todas as classes Tailwind são ignoradas. Página sem estilo.",
        fix: 'Adicione <script src="https://cdn.tailwindcss.com"></script> dentro do <head>.',
      },
    ],
    flowSteps: ["HTML Estrutura", "Tailwind Classes", "Browser Render", "GitHub Push", "Pages Deploy"],
  },
  "2-1": {
    commands: [
      { label: "Variável tipada", code: "const nome: string = 'valor'" },
      { label: "Condição", code: "if (vida <= 0) { ... }" },
      { label: "Loop de array", code: "for (const item of lista) { }" },
      { label: "Interface/molde", code: "interface Heroi { nome: string; vida: number }" },
      { label: "Função tipada", code: "function atacar(dano: number): number { }" },
      { label: "Executar TypeScript", code: "npx tsx arquivo.ts" },
    ],
    commonErrors: [
      {
        title: "Atribuir string a variável number",
        errorCode: 'Type \'string\' is not assignable to type \'number\'.\n  let vida: number = "100";',
        fix: "Remova as aspas. Números não têm aspas: let vida: number = 100;",
      },
      {
        title: "tsx não instalado",
        errorCode: "'tsx' is not recognized as an internal or external command",
        fix: "Execute: npm install -g tsx (ou use npx tsx arquivo.ts)",
      },
    ],
    flowSteps: ["Código .ts", "Compilação", "Execução", "Output Terminal"],
  },
  "2-2": {
    commands: [
      { label: "Selecionar elemento", code: 'document.querySelector("#id")' },
      { label: "Ouvir clique", code: 'btn.addEventListener("click", fn)' },
      { label: "Ler valor do input", code: "input.value" },
      { label: "Mudar texto na tela", code: "el.textContent = texto" },
      { label: "Alternar classe CSS", code: 'el.classList.toggle("dark")' },
      { label: "Converter para número", code: "Number(input.value)" },
    ],
    commonErrors: [
      {
        title: "<script> antes do HTML que referencia",
        errorCode: "Uncaught TypeError: Cannot read properties of null\n  (reading 'addEventListener')",
        fix: "Coloque o <script> no final do <body>, ou use defer: <script defer src='app.js'>",
      },
      {
        title: "Esquecer de converter input.value para número",
        errorCode: "Resultado: '55' em vez de 10\n(concatenou strings em vez de somar)",
        fix: "Use Number(input.value) ou parseInt(input.value) antes de fazer cálculos.",
      },
    ],
    flowSteps: ["Usuário Interage", "Evento Dispara", "Função Executa", "DOM Atualiza", "Tela Muda"],
  },
  "2-3": {
    commands: [
      { label: "Fazer requisição HTTP", code: "await fetch(url)" },
      { label: "Converter para JSON", code: "const data = await res.json()" },
      { label: "Função assíncrona", code: "async function nome() { }" },
      { label: "Tratamento de erro", code: "try { ... } catch (err) { }" },
      { label: "Template string na URL", code: "`https://api.com/${variavel}`" },
    ],
    commonErrors: [
      {
        title: "Esquecer 'await' antes do fetch",
        errorCode: "Promise { <pending> }\n— dados nunca chegam, variável fica como Promise",
        fix: "Sempre use 'await' antes de fetch() e .json(). A função precisa ser 'async'.",
      },
      {
        title: "API retorna 401 por falta de key",
        errorCode: '{"cod": 401, "message": "Invalid API key"}',
        fix: "Crie conta no serviço, gere sua API key e passe na URL: ?appid=SUA_KEY",
      },
      {
        title: "Acessar propriedade de undefined",
        errorCode: "Uncaught TypeError: Cannot read properties of undefined\n  (reading 'temp')",
        fix: "Faça console.log(data) para ver a estrutura real. Use optional chaining: data?.main?.temp",
      },
    ],
    flowSteps: ["Input Usuário", "fetch() Request", "API Processa", "JSON Response", "Render Card"],
  },
};

const fallback: QuestWidgetsProps = {
  commands: [
    { label: "Preparar arquivos", code: "git add ." },
    { label: "Salvar progresso", code: "git commit -m 'feat: ...'" },
    { label: "Enviar para GitHub", code: "git push" },
  ],
  commonErrors: [
    {
      title: "Não ler a mensagem de erro",
      errorCode: "Error: [mensagem descritiva que explica o problema]",
      fix: "Leia a mensagem de erro com calma. 90% das vezes ela diz exatamente o que está errado.",
    },
  ],
  flowSteps: ["Código", "Testar", "Commit", "Push"],
};

export function getWidgetData(phaseOrder: number, questOrder: number): QuestWidgetsProps {
  return widgetData[`${phaseOrder}-${questOrder}`] || fallback;
}
