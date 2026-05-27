/* Hero Cycling Typewriter */
const heroCycleSlot = document.getElementById("hero-cycle-slot");
const cycleTexts = [
  "Seamless SSH passthrough",
  "Interactive remote TTY",
  "Zsh, Bash & Fish completion",
  "Lightweight local wrapper",
];

(function initCycle() {
  if (!heroCycleSlot) return;
  heroCycleSlot.textContent = cycleTexts[0];

  let phraseIdx = 0;
  let charIdx = cycleTexts[0].length;
  let isDeleting = true;
  let cycleTimeout = null;
  const typeSpeed = 60;
  const deleteSpeed = 30;
  const pauseAfterType = 2000;
  const pauseAfterDelete = 400;

  function tick() {
    if (document.hidden) return; // Halt recursive execution if page is inactive
    const current = cycleTexts[phraseIdx];
    if (!isDeleting) {
      heroCycleSlot.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx >= current.length) {
        isDeleting = true;
        cycleTimeout = setTimeout(tick, pauseAfterType);
        return;
      }
      cycleTimeout = setTimeout(tick, typeSpeed);
    } else {
      heroCycleSlot.textContent = current.slice(0, charIdx);
      charIdx--;
      if (charIdx < 0) {
        isDeleting = false;
        charIdx = 0;
        phraseIdx = (phraseIdx + 1) % cycleTexts.length;
        cycleTimeout = setTimeout(tick, pauseAfterDelete);
        return;
      }
      cycleTimeout = setTimeout(tick, deleteSpeed);
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      clearTimeout(cycleTimeout);
      tick();
    }
  });

  cycleTimeout = setTimeout(tick, pauseAfterType);
})();

/* Glass Glow System */
document.querySelectorAll(".action-card, .terminal, .setup-card").forEach((card) => {
  card.addEventListener("mouseenter", (e) => {
    const rect = card.getBoundingClientRect();
    const ex = ((e.clientX - rect.left) / rect.width) * 100;
    const ey = ((e.clientY - rect.top) / rect.height) * 100;

    card.style.setProperty("--entry-x", `${ex}%`);
    card.style.setProperty("--entry-y", `${ey}%`);
    card.style.setProperty("--follow-opacity", "0");

    let size = 0;
    const maxBloom = Math.max(rect.width, rect.height) * 1.5;

    const expand = () => {
      size += (maxBloom - size) * 0.08 + 2; // Physics-based easing expansion
      card.style.setProperty("--glow-size", `${size}px`);


      if (size > maxBloom * 0.3) {
        const followOpacity = Math.min(0.08, (size / maxBloom) * 0.08);
        card.style.setProperty("--follow-opacity", followOpacity);
      }

      if (size < maxBloom) requestAnimationFrame(expand);
    };
    requestAnimationFrame(expand);
  });

  card.addEventListener("mouseleave", () => {
    card.style.setProperty("--glow-size", "0px");
    card.style.setProperty("--follow-opacity", "0");
  });

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--glow-x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    card.style.setProperty("--glow-y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  });
});

const siteHeader = document.querySelector("[data-site-header]");

if (siteHeader) {
  const getPageScrollY = () =>
    window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;

  let lastProgress = -1;
  let lastTheme = null;

  const syncHeaderState = () => {
    const scrollY = getPageScrollY();
    const maxScroll = 60; // Morph starts at scrollY = 0px and is fully complete at 60px
    const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);
    const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";


    if (progress === lastProgress && currentTheme === lastTheme) return;
    lastProgress = progress;
    lastTheme = currentTheme;


    const isLightTheme = currentTheme === "light";
    const borderAlpha = (isLightTheme ? 0.1 : 0.08) * progress;
    const borderBottomAlpha = (isLightTheme ? 0.15 : 0.08) * (1 - progress);
    const finalBorderBottomAlpha = Math.max(borderAlpha, borderBottomAlpha);


    const screenWidth = window.innerWidth;
    const topbarWidth = Math.min(screenWidth - 64 - 38 * progress, 1568 - 526 * progress);

    let paddingDiff = 19 * progress;
    if (screenWidth >= 1080) {
      if (topbarWidth < 1080) {
        const targetPadding = topbarWidth / 2 - 508;
        paddingDiff = 32 - targetPadding;
      } else {
        paddingDiff = 0;
      }
    }

    siteHeader.style.setProperty("--header-width-diff", `${38 * progress}px`);
    siteHeader.style.setProperty("--header-max-width-diff", `${526 * progress}px`);
    siteHeader.style.setProperty("--header-radius", `${25 * progress}px`);
    siteHeader.style.setProperty("--header-padding-diff", `${paddingDiff}px`);
    siteHeader.style.setProperty("--header-border-opacity", borderAlpha);
    siteHeader.style.setProperty("--header-border-bottom-opacity", finalBorderBottomAlpha);


    const isFullyMorphed = progress === 1;
    siteHeader.classList.toggle("is-floating", isFullyMorphed);
  };

  window.addEventListener("scroll", syncHeaderState, { passive: true });
  document.addEventListener("scroll", syncHeaderState, { passive: true, capture: true });


  const themeObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.attributeName === "data-theme") {
        syncHeaderState();
      }
    });
  });
  themeObserver.observe(document.documentElement, { attributes: true });

  syncHeaderState();
}

const terminalRoot = document.querySelector(".terminal");
const terminalFlow = document.querySelector("[data-terminal-flow]");
const terminalTabIndicator = document.querySelector(".terminal-tab-indicator");
const terminalProgressBar = document.querySelector(".terminal-progress-bar");
const statusPane = document.querySelector("[data-status-pane]");
const statusScrollArea = document.querySelector("[data-status-scroll]");
const statusCommandText = document.querySelector("[data-status-command-text]");
const statusHud = document.querySelector("[data-status-key-hud]");
const statusCompletion = document.querySelector("[data-status-completion]");
const statusOutput = document.querySelector("[data-status-output]");
const modelPane = document.querySelector("[data-model-pane]");
const modelScrollArea = document.querySelector("[data-model-scroll]");
const modelOutput = document.querySelector("[data-model-output]");
const modelCommandText = document.querySelector("[data-model-command-text]");
const modelHud = document.querySelector("[data-model-key-hud]");
const modelCommandRow = document.querySelector(".model-command-row");
const modelCursor = document.querySelector(".model-cursor");
const chatPane = document.querySelector("[data-chat-pane]");
const chatScrollArea = document.querySelector("[data-chat-scroll]");
const chatCommandRow = document.querySelector(".chat-command-row");
const chatCommandText = document.querySelector("[data-chat-command-text]");
const chatCursor = document.querySelector(".chat-cursor");
const chatHud = document.querySelector("[data-chat-key-hud]");
const chatOutput = document.querySelector("[data-chat-output]");
const logsPane = document.querySelector("[data-logs-pane]");
const logsScrollArea = document.querySelector("[data-logs-scroll]");
const logsCommandRow = document.querySelector(".logs-command-row");
const logsCommandText = document.querySelector("[data-logs-command-text]");
const logsCursor = document.querySelector(".logs-cursor");
const logsHud = document.querySelector("[data-logs-key-hud]");
const logsOutput = document.querySelector("[data-logs-output]");
// tabOrder must match the HTML button order exactly
const tabOrder = ["status", "model", "chat", "logs"];
const SLIDE_DURATION = 500; // ms — keep in sync with CSS transition
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const mobileViewport = window.matchMedia("(max-width: 768px)");

let activeTerminalIndex = 0;
let terminalTimer;
let slideTimeout = null;
let statusRunId = 0;
let statusTimeouts = [];
let statusCompletionRows = [];
let statusScrollFrame = null;
let statusAutoScrollLocked = false;
let statusAutoScrollUnlockTimer = null;
let statusOutputScrollListenerAttached = false;

let modelRunId = 0;
let modelTimeouts = [];
let modelOutputRows = [];


let chatRunId = 0;
let chatTimeouts = [];
let chatOutputRows = [];


let logsRunId = 0;
let logsTimeouts = [];
let logsOutputRows = [];


let terminalPauseResumeTimer = null;
let terminalAdvancePaused = false;
let terminalAdvanceStartedAt = 0;
let terminalAdvanceTotalDurationMs = 0;
let terminalAdvanceDurationMs = 0;
let terminalAdvanceRemainingMs = 0;

const STATUS_OUTPUT_PRE_SCROLL_PAUSE_MS = 350;
const STATUS_OUTPUT_SCROLL_DURATION_MS = 5200;
const STATUS_OUTPUT_POST_SCROLL_HOLD_MS = 2600;

const statusDemo = {
  initialCommand: "HERMES_HOST=almas@devbox hermes s",
  finalCommand: "HERMES_HOST=almas@devbox hermes status",
  completionRows: [
    { label: "sessions", description: "Manage session history (list, rename, export, prune, delete)", selected: false },
    { label: "setup", description: "Interactive setup wizard", selected: false },
    { label: "skills", description: "Search, install, configure, and manage skills", selected: false },
    { label: "slack", description: "Slack integration helpers (manifest generation, etc.)", selected: false },
    { label: "status", description: "Show status of all components", selected: true },
  ],
  outputLines: [
    "┌─────────────────────────────────────────────────────────┐",
    "│                 ⚕ Hermes Agent Status                  │",
    "└─────────────────────────────────────────────────────────┘",
    "",
    "◆ Environment",
    "  Project:      /usr/local/lib/hermes-agent",
    "  Python:       3.11.15",
    "  .env file:    ✓ exists",
    "  Model:        qwen3.6-plus",
    "  Provider:     Alibaba Cloud (Coding Plan)",
    "",
    "◆ API Keys",
    "  OpenRouter    ✗ (not set)",
    "  OpenAI        ✗ (not set)",
    "  Google / Gemini  ✗ (not set)",
    "  DeepSeek      ✗ (not set)",
    "  xAI / Grok    ✗ (not set)",
    "  NVIDIA NIM    ✗ (not set)",
    "  Z.AI / GLM    ✗ (not set)",
    "  Kimi          ✗ (not set)",
    "  StepFun Step Plan  ✗ (not set)",
    "  MiniMax       ✗ (not set)",
    "  Firecrawl     ✗ (not set)",
    "",
    "◆ Auth Providers",
    "  Nous Portal   ✗ not logged in (run: hermes auth add nous --type oauth)",
    "  OpenAI Codex  ✗ not logged in (run: hermes model)",
    "  Qwen OAuth    ✗ not logged in (run: qwen auth qwen-oauth)",
    "  MiniMax OAuth  ✗ not logged in (run: hermes auth add minimax-oauth)",
    "  xAI OAuth     ✗ not logged in (run: hermes auth add xai-oauth)",
    "",
    "◆ Terminal Backend",
    "  Backend:      local",
    "  Sudo:         ✗ disabled",
    "",
    "◆ Messaging Platforms",
    "  WeCom         ✓ configured (home: notifications)",
    "",
    "◆ Gateway Service",
    "  Status:       ✓ running",
    "  Manager:      systemd (system)",
    "  Service:      installed but not managing the current running gateway",
    "",
    "◆ Scheduled Jobs",
    "  Jobs:         0",
    "",
    "◆ Sessions",
    "  Active:       5 session(s)",
    "",
    "─────────────────────────────────────────────────────────",
    "  Run 'hermes doctor' for detailed diagnostics",
    "  Run 'hermes setup' to configure",
    "",
  ],
};

const modelDemo = {
  initialCommand: 'HERMES_HOST=almas@devbox hermes mo',
  completedCommand: 'HERMES_HOST=almas@devbox hermes model',
  providerIntro: [
    { text: "Select provider:", options: { title: true } },
    { text: "  ↑↓ navigate  ENTER/SPACE select  ESC cancel", options: { help: true } },
    { text: "" },
  ],
  providerLines: [
    { text: "   (○) Nous Portal (Nous Research subscription)" },
    { text: "   (○) OpenRouter (100+ models, pay-per-use)" },
    { text: "   (○) NovitaAI (AI-native cloud: Model API, Agent Sandbox, GPU Cloud)" },
    { text: "   (○) LM Studio (local desktop app with built-in model server)" },
    { text: "   (○) Anthropic (Claude models — API key or Claude Code)" },
    { text: "   (○) OpenAI Codex" },
    { text: "   (○) Qwen Cloud / DashScope Coding (Qwen + multi-provider)" },
    { text: "   (○) xAI Grok OAuth (SuperGrok Subscription)" },
    { text: "   (○) Xiaomi MiMo (MiMo-V2.5 and V2 models — pro, omni, flash)" },
    { text: "   (○) Tencent TokenHub (Hy3 Preview — direct API via tokenhub.tencentmaas.com)" },
    { text: "   (○) NVIDIA NIM (Nemotron models — build.nvidia.com or local NIM)" },
    { text: "   (○) GitHub Copilot (uses GITHUB_TOKEN or gh auth token)" },
    { text: "   (○) GitHub Copilot ACP (spawns `copilot --acp --stdio`)" },
    { text: "   (○) Hugging Face Inference Providers (20+ open models)" },
    { text: "   (○) Google AI Studio (Gemini models — native Gemini API)" },
    { text: "   (○) Google Gemini via OAuth + Code Assist (free tier supported; no API key needed)" },
    { text: "   (○) DeepSeek (DeepSeek-V3, R1, coder — direct API)" },
    { text: "   (○) xAI (Grok models — direct API)" },
    { text: "   (○) Z.AI / GLM (Zhipu AI direct API)" },
    { text: "   (○) Kimi Coding Plan (api.kimi.com) & Moonshot API" },
    { text: "   (○) Kimi / Moonshot China (Moonshot CN direct API)" },
    { text: "   (○) StepFun Step Plan (agent/coding models via Step Plan API)" },
    { text: "   (○) MiniMax (global direct API)" },
    { text: "   (○) MiniMax via OAuth browser login (Coding Plan, minimax.io)" },
    { text: "   (○) MiniMax China (domestic direct API)" },
    { text: "   (○) Ollama Cloud (cloud-hosted open models — ollama.com)" },
    { text: "   (○) Arcee AI (Trinity models — direct API)" },
    { text: "   (○) GMI Cloud (multi-model direct API)" },
    { text: "   (○) Kilo Code (Kilo Gateway API)" },
    { text: "   (○) OpenCode Zen (35+ curated models, pay-as-you-go)" },
    { text: "   (○) OpenCode Go (open models, $10/month subscription)" },
    { text: "   (○) AWS Bedrock (Claude, Nova, Llama, DeepSeek — IAM or API key)" },
    { text: "   (○) Azure Foundry (OpenAI-style or Anthropic-style endpoint — your Azure AI deployment)" },
    { text: "   (○) Vercel AI Gateway" },
    { text: "   (○) Qwen OAuth (reuses local Qwen CLI login)" },
    { text: "-> (●) Alibaba Cloud Coding Plan — dedicated coding tier", options: { active: true, selected: true, selectorType: "provider" } },
    { text: "   (○) custom (direct API)" },
    { text: "   (○) gemma (178.109.129.11:8008/v1) — Gemma-4-26B" },
    { text: "   (○) Custom endpoint (enter URL manually)" },
    { text: "   (○) Remove a saved custom provider" },
    { text: "   (○) Configure auxiliary models..." },
    { text: "   (○) Leave unchanged" },
    { text: "" },
  ],
  apiKeyScreen: [
    { text: "  Alibaba Cloud (Coding Plan) API key: sk-sp-9f... ✓" },
    { text: "  [K]eep / [R]eplace / [C]lear (default K):", options: { prompt: true } },
    { text: "" },
  ],
  baseUrlScreen: [
    { text: "Base URL [https://coding.dashscope.aliyuncs.com/v1]:", options: { prompt: true } },
  ],
  modelSelectIntro: [
    { text: '  Showing 8 curated models — use "Enter custom model name" for others.' },
    { text: "Select default model:" },
  ],
  modelSelectLines: [
    { text: "->   glm-5  ← currently in use", options: { active: true, selected: true, selectorType: "model" } },
    { text: "     qwen3.6-plus", options: { selectorType: "model" } },
    { text: "     qwen3.5-plus", options: { selectorType: "model" } },
    { text: "     qwen3-coder-plus", options: { selectorType: "model" } },
    { text: "     qwen3-coder-next", options: { selectorType: "model" } },
    { text: "     kimi-k2.5", options: { selectorType: "model" } },
    { text: "     glm-4.7", options: { selectorType: "model" } },
    { text: "     MiniMax-M2.5", options: { selectorType: "model" } },
    { text: "     Enter custom model name", options: { selectorType: "model" } },
    { text: "     Skip (keep current)", options: { selectorType: "model" } },
    { text: "     Choice [1-10] (default: skip):", options: { prompt: true } },
  ],
  finalScreenLines: [
    { text: "" },
    { text: "  Current model:    glm-5" },
    { text: "  Active provider:  Alibaba Cloud (Coding Plan)" },
    { text: "" },
    { text: "" },
    { text: "  Alibaba Cloud (Coding Plan) API key: sk-sp-9f... ✓" },
    { text: "  [K]eep / [R]eplace / [C]lear (default K):" },
    { text: "" },
    { text: "Base URL [https://coding.dashscope.aliyuncs.com/v1]:" },
    { text: "Select default model: qwen3.6-plus" },
    { text: "" },
    { text: "Default model set to: qwen3.6-plus (via Alibaba Cloud (Coding Plan))" },
    { text: "" },
    { text: "$ " },
  ],
};

const chatDemo = {
  initialCommand: "HERMES_HOST=almas@devbox hermes chat",
  welcomeLines: [
    "",
    {
      type: "ascii-logo",
      lines: [
        "██╗  ██╗███████╗██████╗ ███╗   ███╗███████╗███████╗       █████╗  ██████╗ ███████╗███╗   ██╗████████╗",
        "██║  ██║██╔════╝██╔══██╗████╗ ████║██╔════╝██╔════╝      ██╔══██╗██╔════╝ ██╔════╝████╗  ██║╚══██╔══╝",
        "███████║█████╗  ██████╔╝██╔████╔██║█████╗  ███████╗█████╗███████║██║  ███╗█████╗  ██╔██╗ ██║   ██║",
        "██╔══██║██╔══╝  ██╔══██╗██║╚██╔╝██║██╔══╝  ╚════██║╚════╝██╔══██║██║   ██║██╔══╝  ██║╚██╗██║   ██║",
        "██║  ██║███████╗██║  ██║██║ ╚═╝ ██║███████╗███████║      ██║  ██║╚██████╔╝███████╗██║ ╚████║   ██║",
        "╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝     ╚═╝╚══════╝╚══════╝      ╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝  ╚═══╝   ╚═╝"
      ]
    },
    {
      type: "tty-ascii-border",
      title: "Hermes Agent v0.14.0 (2026.5.16)",
      lines: [
        "                                       Available Tools",
        "  ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣀⡀⠀⣀⣀⠀⢀⣀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀   browser: browser_back, browser_click, ...",
        "  ⠀⠀⠀⠀⠀⠀⢀⣠⣴⣾⣿⣿⣇⠸⣿⣿⠇⣸⣿⣿⣷⣦⣄⡀⠀⠀⠀⠀⠀⠀   browser-cdp: browser_cdp, browser_dialog",
        "  ⠀⢀⣠⣴⣶⠿⠋⣩⡿⣿⡿⠻⣿⡇⢠⡄⢸⣿⠟⢿⣿⢿⣍⠙⠿⣶⣦⣄⡀⠀   clarify: clarify",
        "  ⠀⠀⠉⠉⠁⠶⠟⠋⠀⠉⠀⢀⣈⣁⡈⢁⣈⣁⡀⠀⠉⠀⠙⠻⠶⠈⠉⠉⠀⠀   code_execution: execute_code",
        "  ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣴⣿⡿⠛⢁⡈⠛⢿⣿⣦⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀   computer_use: computer_use",
        "  ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠿⣿⣦⣤⣈⠁⢠⣴⣿⠿⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀   cronjob: cronjob",
        "  ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠉⻻⢿⣿⣦⡉⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀   delegation: delegate_task",
        "  ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠘⢷⣦⣈⠛⠃⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀   discord: discord",
        "  ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⣴⠦⠈⠙⠿⣦⡄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀   (and 19 more toolsets...)",
        "  ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠸⣿⣤⡈⠁⢤⣿⠇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀",
        "  ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠉⠛⠷⠄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀   Available Skills",
        "  ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣀⠑⢶⣄⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀   internal: log-trace, docker-triage",
        "  ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣿⠁⢰⡆⠈⡿⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀   autonomous-ai-agents: kanban-codex-lane",
        "  ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠳⠈⣡⠞⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀   creative: baoyu-article-illustrator",
        "  ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀   devops: kanban-orchestrator, kanban-worker, webhook-sub...",
        "                                       general: apikey-image-gen, grok-image-to-video, hyperfra...",
        "   qwen3.6-plus · Nous Research",
        "               /root                   29 tools · 12 skills · /help for commands",
        "  Session: 20260525_152119_5f5f74"
      ]
    },
    "",
    "Welcome to Hermes Agent! Type your message or /help for commands.",
    "⚠  Secret redaction is DISABLED (HERMES_REDACT_SECRETS=false). API keys and tokens may appear verbatim",
    "in chat output, session JSONs, and logs. Set security.redact_secrets: true in config.yaml to ",
    "re-enable.",
    "✦ Tip: MCP subprocesses receive a filtered environment — only safe system vars pass through.",
    "",
    " ⚕ qwen3.6-plus │ ctx -- │ [░░░░░░░░░░] -- │ 2s │ ⏲ 0s ",
    "",
  ],
  userQuery: "summarize current workspace",
  thinkingSteps: [
    { type: "status", text: "  Initializing agent...", duration: 0.8 },
    { type: "status", text: "  ( ˘⌣˘)♡ computing...", duration: 1.2 },
    { type: "log", text: "  ┊ 💻 preparing terminal…", duration: 0.5 },
    { type: "log", text: "  ┊ 🔎 preparing search_files…", duration: 0.5 },
    { type: "command", text: "  ┊ 💻 $  pwd", duration: 0.8 },
    { type: "command", text: "  ┊ 🔎 find      *", duration: 3.2 },
    { type: "status", text: "  (｡•́︿•̀｡) ruminating...", duration: 1.8 },
    { type: "command", text: "  ┊ 💻 rtk ls -la /root/workspace/", duration: 0.0 },
    { type: "status", text: "  (¬‿¬) processing..." }
  ]
};

const logsDemo = {
  initialCommand: "HERMES_HOST=almas@devbox hermes logs",
  outputLines: [
    { raw: true, text: "--- ~/.hermes/logs/agent.log (last 50) ---" },
    { text: "2026-05-25 18:00:03,365 INFO hermes_cli.plugins: Plugin 'web-searxng' registered web provider: searxng", level: "INFO" },
    { text: "2026-05-25 18:00:03,366 INFO hermes_cli.plugins: Plugin 'web-tavily' registered web provider: tavily", level: "INFO" },
    { text: "2026-05-25 18:00:03,367 INFO hermes_cli.plugins: Plugin 'web-xai' registered web provider: xai", level: "INFO" },
    { text: "2026-05-25 18:00:03,674 INFO hermes_cli.plugins: Plugin discovery complete: 31 found, 27 enabled", level: "INFO" },
    { text: "2026-05-25 18:00:04,556 WARNING hermes_cli.skin_engine: Skin 'system' not found, using default", level: "WARN" },
    { text: "2026-05-25 18:00:06,008 INFO agent.auxiliary_client: Vision auto-detect: using main provider alibaba-coding-plan (qwen3.6-plus)", level: "INFO" },
    { text: "2026-05-25 18:00:06,067 INFO agent.auxiliary_client: Vision auto-detect: using main provider alibaba-coding-plan (qwen3.6-plus)", level: "INFO" },
    { text: "2026-05-25 18:00:06,108 INFO agent.auxiliary_client: Vision auto-detect: using main provider alibaba-coding-plan (qwen3.6-plus)", level: "INFO" },
    { text: "2026-05-25 18:00:06,124 INFO agent.auxiliary_client: Vision auto-detect: using main provider alibaba-coding-plan (qwen3.6-plus)", level: "INFO" },
    { text: "2026-05-25 18:00:06,259 INFO agent.auxiliary_client: Vision auto-detect: using main provider alibaba-coding-plan (qwen3.6-plus)", level: "INFO" },
    { text: "2026-05-25 18:00:06,275 INFO agent.auxiliary_client: Vision auto-detect: using main provider alibaba-coding-plan (qwen3.6-plus)", level: "INFO" },
    { text: "2026-05-25 18:00:08,039 INFO run_agent: Loaded environment variables from /root/.hermes/.env", level: "INFO" },
    { text: "2026-05-25 18:00:09,282 INFO run_agent: OpenAI client created (agent_init, shared=True) thread=Thread-3 (process_loop):139889537893952 provider=alibaba-coding-plan base_url=https://coding.dashscope.aliyuncs.com/v1 model=qwen3.6-plus", level: "INFO" },
    { text: "2026-05-25 18:00:09,460 INFO [20260525_180004_576e17] agent.conversation_loop: conversation turn: session=20260525_180004_576e17 model=qwen3.6-plus provider=alibaba-coding-plan platform=cli history=0 msg='summarize current workspace'", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:09,680 INFO run_agent: OpenAI client created (chat_completion_stream_request, shared=False) thread=Thread-5 (_call):139889509570112 provider=alibaba-coding-plan base_url=https://coding.dashscope.aliyuncs.com/v1 model=qwen3.6-plus", level: "INFO" },
    { text: "2026-05-25 18:00:15,487 INFO run_agent: OpenAI client closed (stream_request_complete, shared=False, tcp_force_closed=0) thread=Thread-5 (_call):139889509570112 provider=alibaba-coding-plan base_url=https://coding.dashscope.aliyuncs.com/v1 model=qwen3.6-plus", level: "INFO" },
    { text: "2026-05-25 18:00:15,487 INFO [20260525_180004_576e17] agent.conversation_loop: API call #1: model=qwen3.6-plus provider=alibaba-coding-plan in=15144 out=112 total=15256 latency=5.8s", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:15,855 INFO [20260525_180004_576e17] tools.terminal_tool: Creating new local environment for task default...", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:18,446 INFO [20260525_180004_576e17] tools.environments.base: Session snapshot created (session=6bff17998e7d, cwd=/root)", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:18,447 INFO [20260525_180004_576e17] tools.terminal_tool: local environment ready for task default", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:19,493 INFO [20260525_180004_576e17] agent.tool_executor: tool terminal completed (3.64s, 411 chars)", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:21,536 INFO [20260525_180004_576e17] agent.tool_executor: tool terminal completed (1.03s, 50 chars)", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:21,563 INFO run_agent: OpenAI client created (chat_completion_stream_request, shared=False) thread=Thread-10 (_call):139889159960128 provider=alibaba-coding-plan base_url=https://coding.dashscope.aliyuncs.com/v1 model=qwen3.6-plus", level: "INFO" },
    { text: "2026-05-25 18:00:26,128 INFO run_agent: OpenAI client closed (stream_request_complete, shared=False, tcp_force_closed=0) thread=Thread-10 (_call):139889159960128 provider=alibaba-coding-plan base_url=https://coding.dashscope.aliyuncs.com/v1 model=qwen3.6-plus", level: "INFO" },
    { text: "2026-05-25 18:00:26,129 INFO [20260525_180004_576e17] agent.conversation_loop: API call #2: model=qwen3.6-plus provider=alibaba-coding-plan in=15482 out=154 total=15636 latency=4.6s", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:27,204 INFO [20260525_180004_576e17] agent.tool_executor: tool terminal completed (1.04s, 52 chars)", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:29,308 INFO [20260525_180004_576e17] agent.tool_executor: tool terminal completed (1.05s, 80 chars)", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:31,399 INFO [20260525_180004_576e17] agent.tool_executor: tool terminal completed (1.05s, 69 chars)", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:31,429 INFO run_agent: OpenAI client created (chat_completion_stream_request, shared=False) thread=Thread-14 (_call):139889159960128 provider=alibaba-coding-plan base_url=https://coding.dashscope.aliyuncs.com/v1 model=qwen3.6-plus", level: "INFO" },
    { text: "2026-05-25 18:00:41,468 INFO run_agent: OpenAI client closed (stream_request_complete, shared=False, tcp_force_closed=0) thread=Thread-14 (_call):139889159960128 provider=alibaba-coding-plan base_url=https://coding.dashscope.aliyuncs.com/v1 model=qwen3.6-plus", level: "INFO" },
    { text: "2026-05-25 18:00:41,470 INFO [20260525_180004_576e17] agent.conversation_loop: API call #3: model=qwen3.6-plus provider=alibaba-coding-plan in=15735 out=213 total=15948 latency=10.1s", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:42,546 INFO [20260525_180004_576e17] agent.tool_executor: tool terminal completed (1.04s, 59 chars)", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:44,616 INFO [20260525_180004_576e17] agent.tool_executor: tool terminal completed (1.03s, 713 chars)", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:46,707 INFO [20260525_180004_576e17] agent.tool_executor: tool terminal completed (1.04s, 1661 chars)", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:48,779 INFO [20260525_180004_576e17] agent.tool_executor: tool terminal completed (1.03s, 349 chars)", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:48,805 INFO run_agent: OpenAI client created (chat_completion_stream_request, shared=False) thread=Thread-19 (_call):139889159960128 provider=alibaba-coding-plan base_url=https://coding.dashscope.aliyuncs.com/v1 model=qwen3.6-plus", level: "INFO" },
    { text: "2026-05-25 18:00:51,601 INFO run_agent: OpenAI client closed (stream_request_complete, shared=False, tcp_force_closed=0) thread=Thread-19 (_call):139889159960128 provider=alibaba-coding-plan base_url=https://coding.dashscope.aliyuncs.com/v1 model=qwen3.6-plus", level: "INFO" },
    { text: "2026-05-25 18:00:51,602 INFO [20260525_180004_576e17] agent.conversation_loop: API call #4: model=qwen3.6-plus provider=alibaba-coding-plan in=16800 out=93 total=16893 latency=2.8s", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:52,681 INFO [20260525_180004_576e17] agent.tool_executor: tool terminal completed (1.04s, 216 chars)", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:00:52,711 INFO run_agent: OpenAI client created (chat_completion_stream_request, shared=False) thread=Thread-21 (_call):139889159960128 provider=alibaba-coding-plan base_url=https://coding.dashscope.aliyuncs.com/v1 model=qwen3.6-plus", level: "INFO" },
    { text: "2026-05-25 18:01:06,334 INFO run_agent: OpenAI client closed (stream_request_complete, shared=False, tcp_force_closed=0) thread=Thread-21 (_call):139889159960128 provider=alibaba-coding-plan base_url=https://coding.dashscope.aliyuncs.com/v1 model=qwen3.6-plus", level: "INFO" },
    { text: "2026-05-25 18:01:06,334 INFO [20260525_180004_576e17] agent.conversation_loop: API call #5: model=qwen3.6-plus provider=alibaba-coding-plan in=17008 out=429 total=17437 latency=13.6s", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:01:06,372 INFO [20260525_180004_576e17] agent.conversation_loop: Turn ended: reason=text_response(finish_reason=stop) model=qwen3.6-plus api_calls=5/90 budget=5/90 tool_turns=4 last_msg_role=assistant response_len=1375 session=20260525_180004_576e17", level: "INFO", session: "20260525_180004_576e17" },
    { text: "2026-05-25 18:01:06,568 INFO agent.auxiliary_client: Auxiliary auto-detect: using main provider alibaba-coding-plan (qwen3.6-plus)", level: "INFO" },
    { text: "2026-05-25 18:01:06,568 INFO agent.auxiliary_client: Auxiliary title_generation: using auto (qwen3.6-plus) at https://coding.dashscope.aliyuncs.com/v1/", level: "INFO" },
    { text: "2026-05-25 18:04:41,893 INFO gateway.memory_monitor: [MEMORY] rss=127MB gc=(35, 2, 0) threads=6 uptime=28200s", level: "INFO" },
    { text: "2026-05-25 18:06:15,913 INFO tools.terminal_tool: Cleaned up inactive environment for task: default", level: "INFO" },
    { text: "2026-05-25 18:09:41,893 INFO gateway.memory_monitor: [MEMORY] rss=127MB gc=(299, 2, 0) threads=6 uptime=28500s", level: "INFO" },
    { text: "2026-05-25 18:14:41,894 INFO gateway.memory_monitor: [MEMORY] rss=127MB gc=(371, 2, 0) threads=6 uptime=28800s", level: "INFO" },
    { text: "2026-05-25 18:19:41,895 INFO gateway.memory_monitor: [MEMORY] rss=127MB gc=(427, 2, 0) threads=6 uptime=29100s", level: "INFO" }
  ]
};

function clearStatusTimers() {
  statusTimeouts.forEach((timer) => clearTimeout(timer));
  statusTimeouts = [];
}

function clearStatusPane() {
  if (!statusCommandText || !statusCompletion || !statusOutput || !statusHud) return;
  setCommandHtml(statusCommandText, "");
  statusCompletion.innerHTML = "";
  statusOutput.innerHTML = "";
  statusHud.innerHTML = "";
  statusCompletionRows = [];
  hudStates.status.chip = null;
  if (hudStates.status.timer !== null) {
    clearTimeout(hudStates.status.timer);
    hudStates.status.timer = null;
  }
  if (statusScrollArea) {
    statusScrollArea.scrollTop = 0;
  }
}

function stopStatusDemo() {
  statusRunId += 1;
  clearStatusTimers();
  if (statusScrollFrame !== null) {
    cancelAnimationFrame(statusScrollFrame);
    statusScrollFrame = null;
  }
  if (scrollFrames.status !== null) {
    cancelAnimationFrame(scrollFrames.status);
    scrollFrames.status = null;
  }
  clearStatusAutoScrollLock();
  clearStatusPane();
}

function clearStatusAutoScrollLock() {
  if (statusAutoScrollUnlockTimer !== null) {
    clearTimeout(statusAutoScrollUnlockTimer);
    statusAutoScrollUnlockTimer = null;
  }
  statusAutoScrollLocked = false;
}

function clearModelTimers() {
  modelTimeouts.forEach((timer) => clearTimeout(timer));
  modelTimeouts = [];
}

function clearModelPane() {
  if (!modelCommandText || !modelHud || !modelScrollArea || !modelOutput) {
    return;
  }
  setCommandHtml(modelCommandText, "");
  if (modelCursor) {
    modelCursor.style.visibility = "";
  }
  modelHud.innerHTML = "";
  modelOutput.innerHTML = "";
  modelOutputRows = [];
  hudStates.model.chip = null;
  if (modelCommandRow) {
    modelCommandRow.classList.remove("is-hidden");
  }
  if (hudStates.model.timer !== null) {
    clearTimeout(hudStates.model.timer);
    hudStates.model.timer = null;
  }
  if (modelScrollArea) {
    modelScrollArea.scrollTop = 0;
  }
  if (scrollFrames.model !== null) {
    cancelAnimationFrame(scrollFrames.model);
    scrollFrames.model = null;
  }
}

function clearChatTimers() {
  chatTimeouts.forEach((timer) => clearTimeout(timer));
  chatTimeouts = [];
}

function clearChatPane() {
  clearChatTimers();
  if (chatHud) {
    chatHud.innerHTML = "";
    chatHud.classList.remove("is-visible");
  }
  if (chatCursor) {
    chatCursor.style.visibility = "";
  }
  setCommandHtml(chatCommandText, "");
  chatOutput.innerHTML = "";
  chatOutputRows = [];
  hudStates.chat.chip = null;
  if (chatCommandRow) {
    chatCommandRow.classList.remove("is-hidden");
  }
  if (hudStates.chat.timer !== null) {
    clearTimeout(hudStates.chat.timer);
    hudStates.chat.timer = null;
  }
  if (chatScrollArea) {
    chatScrollArea.scrollTop = 0;
  }
  if (scrollFrames.chat !== null) {
    cancelAnimationFrame(scrollFrames.chat);
    scrollFrames.chat = null;
  }
}

function stopChatDemo() {
  chatRunId += 1;
  clearChatTimers();
  clearChatPane();
}

const hudStates = {
  chat: { el: chatHud, chip: null, timer: null },
  logs: { el: logsHud, chip: null, timer: null },
  model: { el: modelHud, chip: null, timer: null },
  status: { el: statusHud, chip: null, timer: null },
};

function showHud(state, label, highlight = false, holdMs = 320) {
  if (!state.el) return;
  if (state.timer !== null) { clearTimeout(state.timer); state.timer = null; }
  if (!state.chip) {
    state.el.innerHTML = "";
    state.chip = document.createElement("span");
    state.chip.className = "status-keycap";
    state.el.appendChild(state.chip);
  }
  const chip = state.chip;
  chip.className = "status-keycap";
  if (highlight) chip.classList.add("is-highlight");
  chip.textContent = label;
  chip.classList.remove("is-visible", "is-hiding");
  requestAnimationFrame(() => {
    chip.classList.add("is-visible");
    state.timer = setTimeout(() => {
      if (chip !== state.chip) return;
      chip.classList.remove("is-visible");
      chip.classList.add("is-hiding");
      state.timer = setTimeout(() => {
        if (chip !== state.chip) return;
        chip.classList.remove("is-hiding");
      }, 240);
    }, holdMs);
  });
}

function setChatHud(label, highlight = false, holdMs = 320) { showHud(hudStates.chat, label, highlight, holdMs); }
function setLogsHud(label, highlight = false, holdMs = 320) { showHud(hudStates.logs, label, highlight, holdMs); }

const scrollFrames = { chat: null, model: null, logs: null, status: null };

function smoothScrollToAsync(scrollArea, targetTop, durationMs, easeMix, frameKey, cancelCheck) {
  return new Promise((resolve) => {
    if (!scrollArea) { resolve(); return; }
    const startTop = scrollArea.scrollTop;
    const distance = targetTop - startTop;
    if (Math.abs(distance) <= 1) { scrollArea.scrollTop = targetTop; resolve(); return; }
    if (scrollFrames[frameKey] !== null) {
      cancelAnimationFrame(scrollFrames[frameKey]);
      scrollFrames[frameKey] = null;
    }
    const startTime = performance.now();
    const dur = Math.max(durationMs, 200);
    const linW = easeMix[0], smW = easeMix[1];
    const step = (now) => {
      if (cancelCheck && cancelCheck()) { scrollFrames[frameKey] = null; resolve(); return; }
      const progress = Math.min((now - startTime) / dur, 1);
      const smoothstep = progress * progress * (3 - 2 * progress);
      scrollArea.scrollTop = startTop + distance * (progress * linW + smoothstep * smW);
      if (progress < 1) {
        scrollFrames[frameKey] = requestAnimationFrame(step);
      } else {
        scrollFrames[frameKey] = null;
        scrollArea.scrollTop = targetTop;
        resolve();
      }
    };
    scrollFrames[frameKey] = requestAnimationFrame(step);
  });
}

function scrollChatOutputToRowAsync(rowIndex, durationMs = 1800, runId = chatRunId) {
  if (!chatScrollArea || chatOutputRows.length === 0 || rowIndex < 0) return Promise.resolve();
  const targetRow = chatOutputRows[Math.min(rowIndex, chatOutputRows.length - 1)];
  if (!targetRow) return Promise.resolve();
  return smoothScrollToAsync(chatScrollArea, targetRow.offsetTop, durationMs, [0.6, 0.4], "chat", () => runId !== chatRunId);
}

function scrollChatOutputToBottomAsync(durationMs = 2200, runId = chatRunId) {
  const targetTop = chatScrollArea ? Math.max(chatScrollArea.scrollHeight - chatScrollArea.clientHeight, 0) : 0;
  return smoothScrollToAsync(chatScrollArea, targetTop, durationMs, [0.7, 0.3], "chat", () => runId !== chatRunId);
}

function stopModelDemo() {
  modelRunId += 1;
  clearModelTimers();
  clearModelPane();
}

function scheduleStatusAutoScrollUnlock(runId) {
  if (!statusScrollArea) return;
  if (statusAutoScrollUnlockTimer !== null) {
    clearTimeout(statusAutoScrollUnlockTimer);
    statusAutoScrollUnlockTimer = null;
  }

  statusAutoScrollUnlockTimer = setTimeout(() => {
    if (runId !== statusRunId) return;
    const atBottom = Math.abs(
      statusScrollArea.scrollHeight - statusScrollArea.clientHeight - statusScrollArea.scrollTop
    ) <= 2;
    if (atBottom) {
      statusAutoScrollLocked = false;
      statusAutoScrollUnlockTimer = null;
      return;
    }
    scheduleStatusAutoScrollUnlock(runId);
  }, 180);
}

function scheduleModelStep(delay, fn, runId) {
  const timer = setTimeout(() => {
    if (runId !== modelRunId) return;
    fn();
  }, delay);
  modelTimeouts.push(timer);
}

function ensureStatusOutputScrollListener() {
  if (!statusScrollArea || statusOutputScrollListenerAttached) return;
  statusScrollArea.addEventListener(
    "scroll",
    () => {
      if (!statusAutoScrollLocked) return;
      const atBottom = Math.abs(
        statusScrollArea.scrollHeight - statusScrollArea.clientHeight - statusScrollArea.scrollTop
      ) <= 2;
      if (atBottom) {
        clearStatusAutoScrollLock();
      }
    },
    { passive: true }
  );
  statusOutputScrollListenerAttached = true;
}

function setModelHud(label, highlight = false) { showHud(hudStates.model, label, highlight); }

function appendSelectableRow(container, collection, label, value, selected = false) {
  if (!container) return;
  const row = document.createElement("div");
  if (selected) row.classList.add("is-selected");
  const strong = document.createElement("strong");
  strong.textContent = label;
  const span = document.createElement("span");
  span.textContent = value;
  row.appendChild(strong);
  row.appendChild(span);
  container.appendChild(row);
  collection.push(row);
  return row;
}

function setSelectableSelection(collection, index) {
  collection.forEach((row, rowIndex) => {
    row.classList.toggle("is-selected", rowIndex === index);
  });
}

function appendInfoRow(container, label, value) {
  if (!container) return;
  const row = document.createElement("div");
  const strong = document.createElement("strong");
  strong.textContent = label;
  const span = document.createElement("span");
  span.textContent = value;
  row.appendChild(strong);
  row.appendChild(span);
  container.appendChild(row);
  return row;
}

function scheduleStatusStep(delay, fn, runId) {
  const timer = setTimeout(() => {
    if (runId !== statusRunId) return;
    fn();
  }, delay);
  statusTimeouts.push(timer);
}

function setStatusHud(label, highlight = false) { showHud(hudStates.status, label, highlight); }

function appendStatusRow(container, label, value, selected = false) {
  if (!container) return;
  const row = document.createElement("div");
  if (selected) {
    row.classList.add("is-selected");
  }
  const strong = document.createElement("strong");
  strong.textContent = label;
  const span = document.createElement("span");
  span.textContent = value;
  row.appendChild(strong);
  row.appendChild(span);
  container.appendChild(row);
  statusCompletionRows.push(row);
  requestAnimationFrame(() => row.classList.add("is-visible"));
  return row;
}

function setStatusCompletionSelection(index) {
  statusCompletionRows.forEach((row, rowIndex) => {
    row.classList.toggle("is-selected", rowIndex === index);
  });
}

function appendStatusLine(container, text, options = {}) {
  if (!container) return;
  const row = document.createElement("div");
  row.classList.add("status-raw-line");
  if (options.section) row.classList.add("is-section");
  if (options.title) row.classList.add("is-title");
  if (options.help) row.classList.add("is-help");
  if (options.active) row.classList.add("is-active");
  if (options.prompt) row.classList.add("is-prompt");
  if (options.result) row.classList.add("is-result");
  if (options.success) row.classList.add("is-success");
  if (options.error) row.classList.add("is-error");
  if (options.dim) row.classList.add("is-dim");
  if (options.frame) row.classList.add("is-frame");
  if (options.tight) row.classList.add("is-tight");
  if (options.footer) row.classList.add("is-footer");
  if (options.selected) row.classList.add("is-selected");
  if (text === "") row.classList.add("is-blank");
  const span = document.createElement("span");
  span.className = "status-line-content";
  if (options.html) {
    span.innerHTML = text;
  } else if (text) {
    const parts = text.split(/([✓✗])/);
    parts.forEach((part) => {
      if (!part) return;
      if (part === "✓") {
        const mark = document.createElement("span");
        mark.className = "status-mark-success";
        mark.textContent = part;
        span.appendChild(mark);
        return;
      }
      if (part === "✗") {
        const mark = document.createElement("span");
        mark.className = "status-mark-error";
        mark.textContent = part;
        span.appendChild(mark);
        return;
      }
      if (part.startsWith("$ ")) {
        const promptMark = document.createElement("span");
        promptMark.style.color = "var(--green)";
        promptMark.textContent = "$";
        span.appendChild(promptMark);
        span.appendChild(document.createTextNode(part.substring(1)));

        const cursor = document.createElement("span");
        cursor.className = "status-cursor model-cursor";
        cursor.setAttribute("aria-hidden", "true");
        span.appendChild(cursor);
        return;
      }
      if (part.includes("(not set)")) {
        const dimText = document.createElement("span");
        dimText.style.color = "var(--dim)";
        dimText.textContent = part;
        span.appendChild(dimText);
        return;
      }
      span.appendChild(document.createTextNode(part));
    });
  }
  row.appendChild(span);
  if (options.instant) {
    row.classList.add("is-visible");
  }
  container.appendChild(row);
  if (!options.instant) {
    requestAnimationFrame(() => row.classList.add("is-visible"));
  }
  return row;
}

function setCommandHtml(element, text) {
  if (!element) return;
  if (!text) {
    element.textContent = "";
    return;
  }

  const envPrefix = "HERMES_HOST=almas@devbox ";
  const binaryName = "hermes";

  let html = "";
  let remaining = text;

  if (remaining.startsWith(envPrefix)) {
    html += `<span>${envPrefix}</span>`;
    remaining = remaining.substring(envPrefix.length);
  } else {
    if (envPrefix.startsWith(remaining)) {
      html += `<span>${remaining}</span>`;
      element.innerHTML = html;
      return;
    } else {
      html += `<span>${remaining}</span>`;
      element.innerHTML = html;
      return;
    }
  }

  if (remaining.startsWith(binaryName)) {
    html += `<span style="color: var(--green);">${binaryName}</span>`;
    remaining = remaining.substring(binaryName.length);
  } else {
    if (binaryName.startsWith(remaining)) {
      html += `<span style="color: var(--green);">${remaining}</span>`;
      element.innerHTML = html;
      return;
    } else {
      html += `<span>${remaining}</span>`;
      element.innerHTML = html;
      return;
    }
  }

  if (remaining.length > 0) {
    html += `<span>${remaining}</span>`;
  }

  element.innerHTML = html;
}

function appendModelLine(text, options = {}) {
  if (!modelOutput) return null;

  const row = appendStatusLine(modelOutput, text, {
    ...options,
    instant: true,
  });
  if (row) {
    if (options.selectorType) {
      row.classList.add(`is-${options.selectorType}-selector`);
    }
    modelOutputRows.push(row);
  }
  return row;
}

function appendModelLines(lines) {
  if (!modelOutput || !modelScrollArea) return [];
  const startIndex = modelOutputRows.length;

  lines.forEach((entry) => {
    if (typeof entry === "string") {
      appendModelLine(entry);
      return;
    }

    appendModelLine(entry.text, entry.options || {});
  });
  return modelOutputRows.slice(startIndex);
}

function replaceModelOutput(lines) {
  if (!modelOutput) return;
  modelOutput.innerHTML = "";
  modelOutputRows = [];
  appendModelLines(lines);
}

function appendChatLine(text, options = {}) {
  if (!chatOutput) return null;
  const row = appendStatusLine(chatOutput, text, {
    ...options,
    instant: true,
  });
  if (row) {
    chatOutputRows.push(row);
  }
  return row;
}

function appendChatLines(lines) {
  if (!chatOutput || !chatScrollArea) return [];
  const startIndex = chatOutputRows.length;
  lines.forEach((entry) => {
    if (typeof entry === "string") {
      appendChatLine(entry);
      return;
    }
    appendChatLine(entry.text, entry.options || {});
  });
  return chatOutputRows.slice(startIndex);
}

function parseAndColorChatLine(line, index) {
  if (line === "") return "";

  // 1. Giant Logo Rows
  if (line.includes("██") || line.includes("╚═╝")) {
    let escapedLogo = line
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    if (line.includes("███████╗██████╗") || line.includes("██╔════╝██╔══██╗")) {
      return `<span style="display: block; line-height: 1; color: var(--brand-gold); font-weight: bold;">${escapedLogo}</span>`;
    }
    if (line.includes("███████║█████╗") || line.includes("██╔══██║██╔══╝")) {
      return `<span style="display: block; line-height: 1; color: var(--brand-amber);">${escapedLogo}</span>`;
    }
    if (line.includes("██║  ██║███████╗") || line.includes("╚═╝  ╚═╝╚══════╝")) {
      return `<span style="display: block; line-height: 1; color: var(--brand-copper);">${escapedLogo}</span>`;
    }
    return `<span style="display: block; line-height: 1; color: var(--brand-amber);">${escapedLogo}</span>`;
  }

  // Escape HTML characters
  let escaped = line
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // 1.5 Horizontal Divider Lines (starts with ─)
  if (escaped.startsWith("─") && !escaped.includes("╭") && !escaped.includes("╰") && !escaped.includes("│")) {
    return `<span style="color: var(--brand-copper);">${escaped}</span>`;
  }

  // 2. Yellow TTY Status Bar
  if (escaped.includes(" ⚕ qwen3.6-plus") || escaped.startsWith("$ qwen3.6-plus")) {
    let content = escaped
      .replace(" ⚕ ", '<span style="color: var(--brand-amber);"> ⚕ </span>')
      .replace("qwen3.6-plus", '<span style="color: var(--brand-gold); font-weight: bold; margin-right: 4px;">qwen3.6-plus</span>')
      .replace("ctx --", '<span style="color: var(--brand-gold);">ctx --</span>')
      .replace("[░░░░░░░░░░] --", '<span style="color: var(--brand-gold);">[░░░░░░░░░░] --</span>')
      .replace("2s", '<span style="color: var(--brand-gold);">2s</span>')
      .replace("⏲ 0s", '<span style="color: var(--brand-gold);">⏲ 0s</span>')
      .replace(/│/g, '<span style="color: var(--dim);">│</span>');

    return `<span style="color: var(--brand-amber); display: inline-block; width: 100%; box-sizing: border-box; padding: 0 4px;">${content}</span>`;
  }

  // 3. Welcome Messages
  if (escaped.startsWith("Welcome to Hermes Agent!")) {
    return `<span style="color: var(--text);">${escaped}</span>`;
  }
  if (escaped.startsWith("⚠  Secret redaction is DISABLED")) {
    return escaped
      .replace("⚠  Secret redaction is DISABLED", '<span style="color: var(--brand-amber); font-weight: bold;">⚠  Secret redaction is DISABLED</span>')
      .replace("(HERMES_REDACT_SECRETS=false)", '<span style="font-weight: bold;">(<span style="color: var(--brand-gold);">HERMES_REDACT_SECRETS</span>=<span style="color: var(--violet);">false</span>)</span>');
  }
  if (escaped.startsWith("✦ Tip:")) {
    return escaped
      .replace("✦ Tip:", '<span style="color: var(--brand-amber); font-weight: bold;">✦ Tip:</span><span style="color: var(--dim);">') + '</span>';
  }

  // 4. Box Borders and inside contents (starts with ╭, │, ╰)
  if (escaped.startsWith("╭") || escaped.startsWith("│") || escaped.startsWith("╰")) {
    let formatted = escaped;

    // Title in the top border
    formatted = formatted.replace(
      "Hermes Agent v0.14.0 (2026.5.16) · upstream a3abeb59",
      '<span style="color: var(--brand-gold); font-weight: bold;">Hermes Agent v0.14.0 (2026.5.16) · upstream a3abeb59</span>'
    );

    // Section headers inside the box
    formatted = formatted
      .replace("Available Tools", '<span style="color: var(--brand-amber); font-weight: bold;">Available Tools</span>')
      .replace("Available Skills", '<span style="color: var(--brand-amber); font-weight: bold;">Available Skills</span>');

    // Tool/Skill Keys and Values
    // Captures the key, the value, and the trailing spaces before │
    formatted = formatted.replace(
      /(browser|browser-cdp|clarify|code_execution|computer_use|cronjob|delegation|discord|archeros|autonomous-ai-agents|creative|devops|general): ([^│]+?)(\s+)(?=│)/,
      (match, key, val, spaces) => {
        let coloredVal = val
          .replace(/(browser_cdp|browser_dialog|computer_use|discord)/g, '<span style="color: var(--brand-gold);">$1</span>');
        return `<span style="color: var(--brand-amber);">${key}:</span> <span style="color: var(--text);">${coloredVal}</span>${spaces}`;
      }
    );

    // Special items inside the box
    formatted = formatted
      .replace("(and 19 more toolsets...)", '<span style="color: var(--muted);">(and 19 more toolsets...)</span>')
      .replace("qwen3.6-plus · Nous Research", '<span style="color: var(--brand-gold);">qwen3.6-plus · Nous Research</span>')
      .replace("29 tools · 12 skills · /help for commands", '<span style="color: var(--dim);">29 tools · 12 skills · </span><span style="color: var(--brand-gold);">/help for commands</span>')
      .replace(/Session: ([a-z0-9_]+)/, '<span style="color: var(--muted);">Session: $1</span>');

    // Dynamic Vertical Gradient for the Braille Caduceus art!
    let caduceusColor = "var(--brand-amber)"; // Default amber
    if (index === 10 || index === 11 || index === 18 || index === 19) {
      caduceusColor = "var(--brand-copper)"; // Terracotta dark
    } else if (index === 14 || index === 15) {
      caduceusColor = "var(--brand-gold)"; // Bright gold center
    } else if (index >= 20 && index <= 24) {
      caduceusColor = "var(--dim)"; // Dim gold base
    }

    formatted = formatted.replace(
      /([\u2800-\u28ff]+)/g,
      `<span style="color: ${caduceusColor};">$1</span>`
    );

    // Color Box Borders at the end to prevent HTML tag collisions
    formatted = formatted
      .replace(/╭/g, '<span style="color: var(--brand-copper);">╭</span>')
      .replace(/╰/g, '<span style="color: var(--brand-copper);">╰</span>')
      .replace(/╮/g, '<span style="color: var(--brand-copper);">╮</span>')
      .replace(/╯/g, '<span style="color: var(--brand-copper);">╯</span>')
      .replace(/│/g, '<span style="color: var(--brand-copper);">│</span>')
      .replace(/(─+)/g, '<span style="color: var(--brand-copper);">$1</span>');

    return formatted;
  }

  return escaped;
}


function parseAndColorInnerCardLine(line, index) {
  let escaped = line.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // 1. Color tools & skills (run regex FIRST before any HTML is inserted)
  escaped = escaped.replace(/\b([a-z0-9-_]+):/g, '<span style="color: var(--brand-amber);">$1:</span>');
  escaped = escaped.replace("Available Tools", '<span style="color: var(--brand-amber); font-weight: bold;">Available Tools</span>');
  escaped = escaped.replace("Available Skills", '<span style="color: var(--brand-amber); font-weight: bold;">Available Skills</span>');
  escaped = escaped.replace("(and 19 more toolsets...)", '<span style="color: var(--muted);">(and 19 more toolsets...)</span>');
  escaped = escaped.replace(/Session: ([a-z0-9_]+)/, '<span style="color: var(--muted);">Session: $1</span>');

  // 2. Color Braille logo based on relative row index (0-19)
  if (index <= 14) {
    escaped = escaped.replace(/(⠀|⢀|⣀|⡀|⣠|⣴|⣾|⣿|⣇|⠸|⠇|⣷|⣦|⣄|⡄|⢸|⠟|⢿|⣍|⠙|⠿|⠉|⠶|⠋|⣈|⣁|⡈|⢁|⠻|⠈|⠛|⢁|⡉|⠘|⢷|⠃|⠦|⡄|⠸|⣤|⢤|⠷|⠄|⠑|⢶|⡆|⡿|⠳|⣡|⠞|⠁|⠃)+/, match => {
      if (index <= 2) return `<span style="color: var(--brand-copper); opacity: 0.9;">${match}</span>`;
      if (index <= 6) return `<span style="color: var(--brand-amber); opacity: 0.9;">${match}</span>`;
      if (index <= 10) return `<span style="color: var(--brand-gold); opacity: 0.9;">${match}</span>`;
      return `<span style="color: var(--brand-amber); opacity: 0.8;">${match}</span>`;
    });
  }



  return `<span style="color: var(--text);">${escaped}</span>`;
}

function replaceChatOutput(lines) {
  if (!chatOutput) return;
  chatOutput.innerHTML = "";
  chatOutputRows = [];

  const processedLines = lines.map((line, index) => {
    if (typeof line === "string") {
      return { text: parseAndColorChatLine(line, index), options: { html: true } };
    } else if (line.type === "ascii-logo") {
      const logoHtml = line.lines.map((l, i) => parseAndColorChatLine(l, i + 1)).join("");
      return { text: logoHtml, options: { html: true, tight: true } };
    } else if (line.type === "tty-ascii-border") {
      const titleHtml = line.title
        ? `<legend class="agent-welcome-title">${line.title.replace("Hermes Agent v0.14.0 (2026.5.16)", '<span style="color: #ffd60a; font-weight: bold;">Hermes Agent v0.14.0 (2026.5.16)</span>')}</legend>`
        : '';

      const middleInner = line.lines.map((l, i) => `<div class="status-raw-line"><span class="status-line-content">${parseAndColorInnerCardLine(l, i)}</span></div>`).join("");

      return { text: `<fieldset class="agent-welcome-box">${titleHtml}<div class="agent-welcome-content">${middleInner}</div></fieldset>`, options: { html: true } };
    }
    return line;
  });

  appendChatLines(processedLines);
}

function scrollModelOutputToBottom(durationMs = 2200) {
  if (!modelScrollArea) return;
  const targetTop = Math.max(modelScrollArea.scrollHeight - modelScrollArea.clientHeight, 0);
  smoothScrollToAsync(modelScrollArea, targetTop, Math.max(durationMs, 1200), [0.7, 0.3], "model");
}

function scrollModelOutputToRow(rowIndex, durationMs = 1800) {
  if (!modelScrollArea) return;
  const row = modelOutputRows[rowIndex];
  if (!row) return;
  const targetTop = Math.max(row.offsetTop - modelScrollArea.clientHeight * 0.32, 0);
  smoothScrollToAsync(modelScrollArea, targetTop, Math.max(durationMs, 900), [0.7, 0.3], "model");
}

function scrollStatusOutputToBottom(smooth = true, runId = statusRunId, durationMs = STATUS_OUTPUT_SCROLL_DURATION_MS) {
  if (!statusScrollArea) return;
  const targetTop = Math.max(statusScrollArea.scrollHeight - statusScrollArea.clientHeight, 0);
  if (!smooth || targetTop <= 0) {
    statusScrollArea.scrollTop = targetTop;
    return;
  }
  statusAutoScrollLocked = true;
  smoothScrollToAsync(statusScrollArea, targetTop, Math.max(durationMs, 1800), [0.68, 0.32], "status", () => runId !== statusRunId)
    .then(() => scheduleStatusAutoScrollUnlock(runId));
}

function getStatusTypingDelay(char, index, text) {
  const prev = index > 0 ? text[index - 1] : "";
  const next = index < text.length - 1 ? text[index + 1] : "";
  const prevCode = prev ? prev.charCodeAt(0) : 0;
  const nextCode = next ? next.charCodeAt(0) : 0;
  const seed = (char.charCodeAt(0) + index * 17 + prevCode + nextCode) % 7;

  if (char === " ") return 60 + seed * 3;
  if (char === "=" || char === "_") return 92 + seed * 5;
  if (char === "@") return 110 + seed * 4;
  if (char === "/") return 84 + seed * 4;
  if (char === "-") return 78 + seed * 4;
  if (char === "s") return 96 + seed * 6;
  if (/[A-Z]/.test(char)) return 74 + seed * 4;
  if (/[a-z]/.test(char)) return 52 + seed * 5;
  return 66 + seed * 4;
}

function getStatusPlaybackDuration() {
  const typedDuration = [...statusDemo.initialCommand].reduce(
    (total, char, index, text) => total + getStatusTypingDelay(char, index, text),
    0
  );
  const completionDuration = 180 + 140 + (statusDemo.completionRows.length - 1) * 220 + 280 + 240 + 320;
  const outputDuration =
    160 +
    STATUS_OUTPUT_PRE_SCROLL_PAUSE_MS +
    STATUS_OUTPUT_SCROLL_DURATION_MS +
    STATUS_OUTPUT_POST_SCROLL_HOLD_MS;
  return typedDuration + completionDuration + outputDuration;
}

function clearTerminalPauseState() {
  if (terminalPauseResumeTimer !== null) {
    clearTimeout(terminalPauseResumeTimer);
    terminalPauseResumeTimer = null;
  }
  terminalAdvancePaused = false;
}

function playStatusDemo() {
  if (!statusPane || !statusScrollArea || !statusCommandText || !statusCompletion || !statusOutput || !statusHud) return;

  const runId = ++statusRunId;
  clearStatusTimers();
  clearStatusPane();
  ensureStatusOutputScrollListener();

  let elapsed = 0;
  const inputText = statusDemo.initialCommand;

  for (const [index, char] of [...inputText].entries()) {
    elapsed += getStatusTypingDelay(char, index, inputText);
    scheduleStatusStep(elapsed, () => {
      setCommandHtml(statusCommandText, statusCommandText.textContent + char);
    }, runId);
  }

  elapsed += 180;
  scheduleStatusStep(elapsed, () => {
    setStatusHud("Tab");
  }, runId);

  elapsed += 140;
  scheduleStatusStep(elapsed, () => {
    statusDemo.completionRows.forEach((row) => {
      appendStatusRow(statusCompletion, row.label, row.description);
    });
    setStatusCompletionSelection(0);
  }, runId);

  const selectionPause = 220;
  statusDemo.completionRows.forEach((_, index) => {
    if (index === 0) return;
    elapsed += selectionPause;
    scheduleStatusStep(elapsed, () => {
      setStatusCompletionSelection(index);
    }, runId);
  });

  elapsed += 280;
  scheduleStatusStep(elapsed, () => {
    setStatusHud("Enter");
    setCommandHtml(statusCommandText, statusDemo.finalCommand);
  }, runId);
  elapsed += 420;
  scheduleStatusStep(elapsed, () => {
    setStatusHud("Enter");
  }, runId);
  elapsed += 340;
  scheduleStatusStep(elapsed, () => {
    statusCompletion.innerHTML = "";
    statusHud.innerHTML = "";
  }, runId);

  const outputStartDelay = 160;
  const outputPauseBeforeScroll = STATUS_OUTPUT_PRE_SCROLL_PAUSE_MS;
  scheduleStatusStep(elapsed + outputStartDelay, () => {
    clearStatusAutoScrollLock();
    statusDemo.outputLines.forEach((line) => {
      const isDivider = line === "─────────────────────────────────────────────────────────";
      appendStatusLine(statusOutput, line, {
        section: line.startsWith("◆ "),
        frame: (line.startsWith("┌") || line.startsWith("└") || line.startsWith("│") || line.includes("─")) && !isDivider,
        success: line.includes("✓"),
        error: line.includes("✗"),
        dim: line.startsWith("  Run 'hermes") || isDivider,
        tight: line.startsWith("┌") || line.startsWith("└") || line.startsWith("│") || line.includes("─"),
        footer: line.startsWith("  Run 'hermes"),
        instant: true,
      });
    });
    scheduleStatusStep(outputPauseBeforeScroll, () => {
      scrollStatusOutputToBottom(true, runId, STATUS_OUTPUT_SCROLL_DURATION_MS);
    }, runId);
  }, runId);

}

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function typeCommand(element, text, runId, mode = "model") {
  const runIdChecks = { status: () => statusRunId, model: () => modelRunId, chat: () => chatRunId, logs: () => logsRunId };
  const getRunId = runIdChecks[mode];
  setCommandHtml(element, "");
  let typed = "";
  for (let i = 0; i < text.length; i++) {
    if (getRunId && runId !== getRunId()) return false;
    typed += text[i];
    setCommandHtml(element, typed);
    const delayMs = mode === "status" ? getStatusTypingDelay(text[i], i, text) : getModelTypingDelay(text[i], i, text);
    await delay(delayMs);
  }
  return true;
}

function scrollModelOutputToRowAsync(rowIndex, durationMs = 1800, runId = modelRunId) {
  if (!modelScrollArea) return Promise.resolve();
  const row = modelOutputRows[rowIndex];
  if (!row) return Promise.resolve();
  const targetTop = Math.max(row.offsetTop - modelScrollArea.clientHeight * 0.32, 0);
  return smoothScrollToAsync(modelScrollArea, targetTop, Math.max(durationMs, 900), [0.7, 0.3], "model", () => runId !== modelRunId);
}

function scrollModelOutputToBottomAsync(durationMs = 2200, runId = modelRunId) {
  if (!modelScrollArea) return Promise.resolve();
  const targetTop = Math.max(modelScrollArea.scrollHeight - modelScrollArea.clientHeight, 0);
  return smoothScrollToAsync(modelScrollArea, targetTop, Math.max(durationMs, 1200), [0.7, 0.3], "model", () => runId !== modelRunId);
}

function getModelTypingDelay(char, index, text) {
  const prev = index > 0 ? text[index - 1] : "";
  const next = index < text.length - 1 ? text[index + 1] : "";
  const prevCode = prev ? prev.charCodeAt(0) : 0;
  const nextCode = next ? next.charCodeAt(0) : 0;
  const seed = (char.charCodeAt(0) + index * 19 + prevCode + nextCode) % 7;

  if (char === " ") return 62 + seed * 4;
  if (char === "=" || char === "_") return 104 + seed * 5;
  if (char === "@") return 118 + seed * 4;
  if (char === "/") return 88 + seed * 4;
  if (char === "-") return 80 + seed * 4;
  if (char === "s") return 100 + seed * 6;
  if (/[A-Z]/.test(char)) return 76 + seed * 4;
  if (/[a-z]/.test(char)) return 56 + seed * 5;
  return 68 + seed * 4;
}

function getModelPlaybackDuration() {
  const inputText = modelDemo.initialCommand;
  const typedDuration = [...inputText].reduce(
    (total, char, index, text) => total + getModelTypingDelay(char, index, text),
    0
  );

  const stepsDuration = 300 + 400 + 430 + 1200 + 2500 + 1000 + 1100 + 1100 + 1600 + 600 + 1000 + 800 + 900;
  return typedDuration + stepsDuration;
}

async function playModelDemo() {
  if (!modelPane || !modelScrollArea || !modelOutput || !modelCommandText || !modelHud) return;

  const runId = ++modelRunId;
  clearModelTimers();
  clearModelPane();
  if (modelCommandRow) {
    modelCommandRow.classList.remove("is-hidden", "is-hud-only");
  }

  const inputText = modelDemo.initialCommand;

  // 1. 打字输入阶段
  const typeOk = await typeCommand(modelCommandText, inputText, runId, "model");
  if (!typeOk || runId !== modelRunId) return;

  // 2. Tab 键触发及补全 (停顿 300ms 触发 Tab HUD)
  await delay(300);
  if (runId !== modelRunId) return;
  setModelHud("Tab");
  setCommandHtml(modelCommandText, modelDemo.completedCommand);

  // 3. Enter 键触发 (停顿 400ms 触发 Enter HUD 提交)
  await delay(400);
  if (runId !== modelRunId) return;
  setModelHud("Enter");
  if (modelCursor) {
    modelCursor.style.visibility = "hidden"; // 回车时立即隐藏命令行尾端的光标
  }

  // 4. 系统挂起过渡阶段 (留白 430ms，模拟系统启动响应延迟)
  await delay(430);
  if (runId !== modelRunId) return;

  // 5. Provider 列表加载并在平滑滚动前停顿阶段
  if (modelCommandRow) {
    modelCommandRow.classList.add("is-hidden");
  }
  replaceModelOutput(modelDemo.providerIntro);
  appendModelLines(modelDemo.providerLines);

  await delay(1200); // 1. 在 provider list 做 scroll 前再稍微停留会儿
  if (runId !== modelRunId) return;

  const providerActiveIndex = modelOutputRows.findIndex((row) =>
    row.textContent?.includes("Alibaba Cloud Coding Plan — dedicated coding tier")
  );
  if (providerActiveIndex >= 0) {
    await scrollModelOutputToRowAsync(providerActiveIndex, 2500, runId);
  }
  if (runId !== modelRunId) return;

  // 6. Provider 列表确认折叠阶段 (停留 1000ms 触发 Enter 折叠)
  await delay(1000);
  if (runId !== modelRunId) return;
  setModelHud("Enter");

  // 物理折叠 Provider 列表，恢复真实的命令行，并输出 Current model / Active provider 状态
  if (modelCommandRow) {
    modelCommandRow.classList.remove("is-hidden");
  }
  replaceModelOutput([
    { text: "" },
    { text: "  Current model:    glm-5" },
    { text: "  Active provider:  Alibaba Cloud (Coding Plan)" },
    { text: "" },
    { text: "" }
  ]);
  modelScrollArea.scrollTop = 0; // 折叠后将滚动条瞬间置顶

  // 7. API Key 停留与追加阶段 (使用 appendModelLines 保持一屏内连续输出)
  await delay(500);
  if (runId !== modelRunId) return;
  appendModelLines(modelDemo.apiKeyScreen);
  await scrollModelOutputToBottomAsync(600, runId);
  if (runId !== modelRunId) return;

  await delay(500);
  if (runId !== modelRunId) return;
  setModelHud("Enter");

  // 8. Base URL 停留与追加阶段 (使用 appendModelLines 保持一屏内连续输出)
  await delay(500);
  if (runId !== modelRunId) return;
  appendModelLines(modelDemo.baseUrlScreen);
  await scrollModelOutputToBottomAsync(600, runId);
  if (runId !== modelRunId) return;

  await delay(500);
  if (runId !== modelRunId) return;
  setModelHud("Enter");

  // 9. Model 列表选择准备追加阶段 (使用 appendModelLines 保持一屏内连续输出)
  await delay(400);
  if (runId !== modelRunId) return;
  appendModelLines(modelDemo.modelSelectIntro);
  appendModelLines(modelDemo.modelSelectLines);
  const modelStartIndex = modelOutputRows.findIndex((row) =>
    row.textContent?.includes("Choice [1-10] (default: skip):")
  );
  if (modelStartIndex >= 0) {
    await scrollModelOutputToRowAsync(modelStartIndex, 1200, runId);
  }
  if (runId !== modelRunId) return;

  // 10. Model 列表按向下键平滑移动选择阶段 (物理改写文本前缀，100% 对齐)
  await delay(600);
  if (runId !== modelRunId) return;
  setModelHud("↓");

  const currentLineIndex = modelOutputRows.findIndex((row) => row.textContent?.includes("glm-5  ← currently in use"));
  const nextLineIndex = modelOutputRows.findIndex((row) => row.textContent?.includes("qwen3.6-plus"));
  if (currentLineIndex >= 0) {
    modelOutputRows[currentLineIndex].classList.remove("is-selected", "is-active");
    const contentSpan = modelOutputRows[currentLineIndex].querySelector(".status-line-content");
    if (contentSpan) {
      contentSpan.textContent = contentSpan.textContent.replace("->   ", "     ");
    }
  }
  if (nextLineIndex >= 0) {
    modelOutputRows[nextLineIndex].classList.add("is-selected", "is-active");
    const contentSpan = modelOutputRows[nextLineIndex].querySelector(".status-line-content");
    if (contentSpan) {
      contentSpan.textContent = contentSpan.textContent.replace("     ", "->   ");
    }
    await scrollModelOutputToRowAsync(nextLineIndex, 1000, runId);
  }
  if (runId !== modelRunId) return;

  // 11. Model 选中确认与最终折叠阶段
  await delay(800);
  if (runId !== modelRunId) return;
  setModelHud("Enter");
  replaceModelOutput(modelDemo.finalScreenLines);
  await scrollModelOutputToBottomAsync(900, runId);
}

function getChatPlaybackDuration() {
  const commandText = chatDemo.initialCommand;
  const typedCommandDuration = [...commandText].reduce(
    (total, char, index, text) => total + getModelTypingDelay(char, index, text),
    0
  );
  const queryText = chatDemo.userQuery;
  const typedQueryDuration = [...queryText].reduce(
    (total, char, index, text) => total + getModelTypingDelay(char, index, text),
    0
  );
  const stepsDuration = 400 + 400 + 1200 + 500 + typedQueryDuration + 500 + 300 + chatDemo.thinkingSteps.reduce((total, step, index) => {
    let stepWait = 0;
    if (step.type === "status") {
      stepWait += (index === 0 ? 400 : 0); // scroll
      stepWait += step.duration ? step.duration * 1000 : 0;
    } else if (step.type === "log") {
      stepWait += 300; // scroll
      stepWait += step.duration ? step.duration * 1000 : 0;
    } else if (step.type === "command") {
      stepWait += 300; // scroll
      stepWait += step.duration ? step.duration * 1000 : 0;
    }
    return total + stepWait;
  }, 0) + 2400;
  return typedCommandDuration + stepsDuration;
}

async function playChatDemo() {
  if (!chatPane || !chatScrollArea || !chatOutput || !chatCommandText || !chatHud) return;
  const runId = ++chatRunId;
  clearChatTimers();
  clearChatPane();

  if (chatCommandRow) {
    chatCommandRow.classList.remove("is-hidden");
  }

  // 1. 打字输入阶段 (输入 HERMES_TERM=xterm-256color ./hermes chat)
  const inputText = chatDemo.initialCommand;
  const typeOk = await typeCommand(chatCommandText, inputText, runId, "chat");
  if (!typeOk || runId !== chatRunId) return;

  // 2. Enter 键触发 (停顿 400ms 触发 Enter HUD 提交)
  await delay(400);
  if (runId !== chatRunId) return;
  setChatHud("Enter");
  if (chatCursor) {
    chatCursor.style.visibility = "hidden"; // 回车时立即隐藏命令行尾端的光标
  }

  // 3. 系统挂起过渡阶段 (留白 400ms，模拟系统启动响应延迟)
  await delay(400);
  if (runId !== chatRunId) return;

  // 4. 清屏式开局渲染 Logo 与 CADUCEUS 框
  // 将 chat-command-row 滚动出视野（即滚动 chatCommandRow 的高度）
  replaceChatOutput(chatDemo.welcomeLines);
  if (chatScrollArea && chatCommandRow) {
    chatScrollArea.scrollTop = chatCommandRow.offsetHeight + 4;
  }

  // 停顿 1200ms 后，在下方展示输入行，进行指令输入
  await delay(1200);
  if (runId !== chatRunId) return;

  appendChatLine('<span style="color: #d7875f;">' + "─".repeat(102) + "</span>", { html: true });
  const queryPromptRow = appendChatLine("❯ ");
  const queryPromptSpan = queryPromptRow.querySelector(".status-line-content");
  if (queryPromptSpan) {
    queryPromptSpan.innerHTML = '<span style="color: var(--text); font-weight: bold;">❯ </span><span class="chat-query-text" style="color: var(--text);"></span><span class="status-cursor chat-query-cursor"></span>';
  }
  appendChatLine('<span style="color: var(--brand-copper);">' + "─".repeat(102) + "</span>", { html: true });
  appendChatLine(""); // Empty line between divider and thinking area
  await scrollChatOutputToBottomAsync(500, runId);
  if (runId !== chatRunId) return;

  const queryText = chatDemo.userQuery;
  const querySpan = queryPromptSpan.querySelector(".chat-query-text");
  const queryCursor = queryPromptSpan.querySelector(".chat-query-cursor");
  let typedQuery = "";
  for (let i = 0; i < queryText.length; i++) {
    if (runId !== chatRunId) return;
    typedQuery += queryText[i];
    if (querySpan) querySpan.textContent = typedQuery;
    const delayMs = getModelTypingDelay(queryText[i], i, queryText);
    await delay(delayMs);
  }
  if (runId !== chatRunId) return;

  await delay(500);
  if (runId !== chatRunId) return;
  setChatHud("Enter");
  if (queryCursor) {
    queryCursor.style.visibility = "hidden";
  }
  await delay(300);
  if (runId !== chatRunId) return;
  let mullingRow = null;
  for (const step of chatDemo.thinkingSteps) {
    if (runId !== chatRunId) return;
    const options = { dim: true };

    if (step.type === "status") {
      if (!mullingRow) {
        mullingRow = appendChatLine(step.text, options);
        await scrollChatOutputToBottomAsync(400, runId);
      } else {
        const mSpan = mullingRow.querySelector(".status-line-content");
        if (mSpan) mSpan.textContent = step.text;
      }
      if (step.duration) await delay(step.duration * 1000);
    } else if (step.type === "log") {
      appendChatLine(step.text, options);
      await scrollChatOutputToBottomAsync(300, runId);
      if (step.duration) await delay(step.duration * 1000);
    } else if (step.type === "command") {
      const isTimer = step.duration > 0;
      const initialText = isTimer ? `${step.text}  0.0s` : step.text;
      const row = appendChatLine(initialText, options);
      await scrollChatOutputToBottomAsync(300, runId);

      if (isTimer) {
        const span = row.querySelector(".status-line-content");
        const start = performance.now();
        const durationMs = step.duration * 1000;

        await new Promise((resolve) => {
          const animate = () => {
            if (chatRunId !== runId) return resolve();
            const elapsed = performance.now() - start;
            if (elapsed >= durationMs) {
              if (span) span.textContent = `${step.text}  ${step.duration.toFixed(1)}s`;
              resolve();
            } else {
              if (span) span.textContent = `${step.text}  ${(elapsed / 1000).toFixed(1)}s`;
              requestAnimationFrame(animate);
            }
          };
          requestAnimationFrame(animate);
        });
      }
    }
  }


  await delay(2400);
}

function clearLogsTimers() {
  logsTimeouts.forEach((timer) => clearTimeout(timer));
  logsTimeouts = [];
}

function clearLogsPane() {
  if (!logsCommandText || !logsOutput || !logsHud) return;
  setCommandHtml(logsCommandText, "");
  logsOutput.innerHTML = "";
  logsHud.innerHTML = "";
  logsOutputRows = [];
  hudStates.logs.chip = null;
  if (hudStates.logs.timer !== null) {
    clearTimeout(hudStates.logs.timer);
    hudStates.logs.timer = null;
  }
  if (logsScrollArea) {
    logsScrollArea.scrollTop = 0;
  }
}

function stopLogsDemo() {
  logsRunId += 1;
  clearLogsTimers();
  if (scrollFrames.logs !== null) {
    cancelAnimationFrame(scrollFrames.logs);
    scrollFrames.logs = null;
  }
}

function scrollLogsOutputToBottomAsync(durationMs = 200, runId = logsRunId) {
  const targetTop = logsScrollArea ? Math.max(logsScrollArea.scrollHeight - logsScrollArea.clientHeight, 0) : 0;
  return smoothScrollToAsync(logsScrollArea, targetTop, durationMs, [0.7, 0.3], "logs", () => runId !== logsRunId);
}

function getLogsScrollDurationMs() {
  return mobileViewport.matches ? 9800 : 5200;
}

function getLogsPlaybackDuration() {
  const typingCommand = "HERMES_HOST=almas@devbox hermes log";
  const typedCommandDuration = [...typingCommand].reduce(
    (total, char, index, text) => total + getModelTypingDelay(char, index, text),
    0
  );

  return typedCommandDuration + 1900 + 800 + getLogsScrollDurationMs() + 1200;
}

function renderLogsOutput() {
  const levelClassMap = { INFO: "log-level-info", WARN: "log-level-warn", ERROR: "log-level-error" };
  const logFragments = [];
  for (const line of logsDemo.outputLines) {
    if (line.raw) {
      logFragments.push(`<div class="log-line"><span class="log-msg">${line.text}</span></div>`);
      continue;
    }
    const parsed = line.text.match(/^(\S+\s+\S+)\s+(INFO|WARNING|WARN|ERROR)\s+(.*)$/);
    const timeText = parsed?.[1] || line.text.substring(0, 19);
    const levelText = parsed?.[2] === "WARNING" ? "WARN" : (parsed?.[2] || line.level);
    const timeHtml = `<span class="log-time">${timeText}</span>`;
    const levelClass = levelClassMap[levelText] || "log-level-info";
    const levelHtml = `<strong class="${levelClass}">[${levelText}]</strong>`;
    let msgStr = parsed?.[3] || line.text.substring(19 + 2 + line.level.length + 2);
    let sessionHtml = "";
    if (line.session) {
      sessionHtml = `<span class="log-session">[${line.session}]</span>`;
      msgStr = msgStr.replace(`[${line.session}] `, "");
    }
    logFragments.push(`<div class="log-line">${timeHtml}${levelHtml}${sessionHtml}<span class="log-msg">${msgStr}</span></div>`);
  }
  logsOutput.innerHTML = logFragments.join("");
}

async function playLogsDemo() {
  const runId = ++logsRunId;
  clearLogsTimers();
  clearLogsPane();

  if (logsCommandRow) {
    logsCommandRow.classList.remove("is-hidden");
  }

  const typingCommand = "HERMES_HOST=almas@devbox hermes log";
  const typeOk = await typeCommand(logsCommandText, typingCommand, runId, "logs");
  if (!typeOk || runId !== logsRunId) return;

  await delay(300);
  if (runId !== logsRunId) return;
  setLogsHud("Tab");
  setCommandHtml(logsCommandText, logsDemo.initialCommand);

  await delay(400);
  if (runId !== logsRunId) return;
  setLogsHud("Enter");
  if (logsCursor) {
    logsCursor.style.visibility = "hidden";
  }

  await delay(400);
  if (runId !== logsRunId) return;
  if (logsCommandRow) {
    logsCommandRow.classList.add("is-hidden");
  }

  await delay(800);
  if (runId !== logsRunId) return;

  renderLogsOutput();

  // Pre-scroll pause
  await delay(800);
  if (runId !== logsRunId) return;

  await scrollLogsOutputToBottomAsync(getLogsScrollDurationMs(), runId);
  if (runId !== logsRunId) return;

  // Post scroll hold
  await delay(1200);
}

function getTabHoldDuration(tab) {
  if (tab === "status") {
    return getStatusPlaybackDuration() + 1800;
  }
  if (tab === "model") return getModelPlaybackDuration() + 1200;
  if (tab === "chat") return getChatPlaybackDuration() + 1800;
  if (tab === "logs") return getLogsPlaybackDuration();
  return 5200;
}

function getTabButton(tab) {
  return document.querySelector(`.terminal-tab[data-tab="${tab}"]`);
}

function freezeTerminalProgressBar(progressFraction) {
  if (!terminalRoot || !terminalProgressBar) return;
  const currentX =
    terminalFlow?.style.getPropertyValue("--terminal-tab-indicator-x") ||
    getComputedStyle(terminalFlow).getPropertyValue("--terminal-tab-indicator-x") ||
    "0px";
  terminalProgressBar.style.transition = "none";
  terminalRoot.classList.remove("is-playing");
  terminalProgressBar.style.opacity = "1";
  terminalProgressBar.style.transform = `translateX(${currentX}) scaleX(${progressFraction}) translateZ(0)`;
  terminalProgressBar.style.webkitTransform = `translateX(${currentX}) scaleX(${progressFraction}) translateZ(0)`;
  void terminalProgressBar.offsetWidth;
}

function resumeTerminalProgressBar(durationMs, progressFraction) {
  if (!terminalRoot || !terminalProgressBar) return;
  terminalRoot.style.setProperty("--terminal-progress-duration", `${durationMs}ms`);
  terminalProgressBar.style.transition = "none";
  terminalProgressBar.style.opacity = "1";
  const currentX =
    terminalFlow?.style.getPropertyValue("--terminal-tab-indicator-x") ||
    getComputedStyle(terminalFlow).getPropertyValue("--terminal-tab-indicator-x") ||
    "0px";
  terminalProgressBar.style.transform = `translateX(${currentX}) scaleX(${progressFraction}) translateZ(0)`;
  terminalProgressBar.style.webkitTransform = `translateX(${currentX}) scaleX(${progressFraction}) translateZ(0)`;
  void terminalProgressBar.offsetWidth;
  requestAnimationFrame(() => {
    terminalProgressBar.style.transition = "";
    terminalProgressBar.style.opacity = "";
    terminalProgressBar.style.transform = "";
    terminalProgressBar.style.webkitTransform = "";
    terminalRoot.classList.add("is-playing");
  });
}

function resetTerminalAdvanceTimer(durationMs) {
  if (!terminalRoot) return;
  clearTimeout(terminalTimer);
  terminalAdvancePaused = false;
  terminalAdvanceStartedAt = performance.now();
  terminalAdvanceTotalDurationMs = durationMs;
  terminalAdvanceDurationMs = durationMs;
  terminalAdvanceRemainingMs = durationMs;
  terminalRoot.style.setProperty("--terminal-progress-duration", `${durationMs}ms`);
  terminalTimer = setTimeout(() => {
    const next = tabOrder[(activeTerminalIndex + 1) % tabOrder.length];
    setTerminalTab(next, false);
    scheduleTerminalTabs();
  }, durationMs);
}

function pauseTerminalAdvanceForWheel() {
  if (!terminalRoot || terminalAdvancePaused) {
    if (terminalPauseResumeTimer !== null) clearTimeout(terminalPauseResumeTimer);
    terminalPauseResumeTimer = setTimeout(() => {
      if (terminalAdvancePaused && isTabActive) {
        resumeTerminalAdvanceAfterWheelIdle();
      }
    }, 2400);
    return;
  }

  const now = performance.now();
  const elapsed = Math.max(0, now - terminalAdvanceStartedAt);
  const totalDuration = Math.max(terminalAdvanceTotalDurationMs || terminalAdvanceDurationMs, 0);
  let progress = totalDuration > 0 ? Math.min(elapsed / totalDuration, 1) : 0;

  if (terminalProgressBar) {
    const computedStyle = window.getComputedStyle(terminalProgressBar);
    const transformValue = computedStyle.transform === "none" ? "" : computedStyle.transform;
    if (transformValue) {
      const matrix = new DOMMatrix(transformValue);
      if (Number.isFinite(matrix.a) && matrix.a >= 0 && matrix.a <= 1) {
        progress = matrix.a;
      }
    }
  }

  terminalAdvanceRemainingMs = Math.max(totalDuration * (1 - progress), 0);

  clearTimeout(terminalTimer);
  terminalAdvancePaused = true;
  freezeTerminalProgressBar(progress);

  if (terminalPauseResumeTimer !== null) clearTimeout(terminalPauseResumeTimer);
  terminalPauseResumeTimer = setTimeout(() => {
    if (terminalAdvancePaused && isTabActive) {
      resumeTerminalAdvanceAfterWheelIdle();
    }
  }, 2400);
}

function resumeTerminalAdvanceAfterWheelIdle() {
  if (!terminalAdvancePaused || !terminalRoot) return;
  if (terminalPauseResumeTimer !== null) {
    clearTimeout(terminalPauseResumeTimer);
    terminalPauseResumeTimer = null;
  }

  const remaining = Math.max(terminalAdvanceRemainingMs, 0);
  const totalDuration = Math.max(terminalAdvanceTotalDurationMs || remaining, 0);
  const progress = totalDuration > 0 ? Math.min((totalDuration - remaining) / totalDuration, 1) : 0;

  terminalAdvancePaused = false;
  terminalAdvanceStartedAt = performance.now();
  terminalAdvanceDurationMs = remaining;
  terminalAdvanceRemainingMs = remaining;

  if (remaining <= 0) {
    restartProgressAnimation();
    return;
  }

  resumeTerminalProgressBar(remaining, progress);
  clearTimeout(terminalTimer);
  terminalTimer = setTimeout(() => {
    const next = tabOrder[(activeTerminalIndex + 1) % tabOrder.length];
    setTerminalTab(next, false);
    scheduleTerminalTabs();
  }, remaining);
}

function keepTabVisibleInFlow(targetBtn, isManual = false) {
  if (!terminalFlow || !targetBtn) return;
  const targetLeft = targetBtn.offsetLeft;
  const targetRight = targetLeft + targetBtn.offsetWidth;
  const viewLeft = terminalFlow.scrollLeft;
  const viewRight = viewLeft + terminalFlow.clientWidth;

  if (targetLeft >= viewLeft && targetRight <= viewRight) return;

  const nextLeft = Math.max(0, targetLeft - (terminalFlow.clientWidth - targetBtn.offsetWidth) / 2);
  terminalFlow.scrollTo({
    left: nextLeft,
    behavior: isManual ? "smooth" : "auto",
  });
}

function updateTerminalIndicator(activeSegment, animate) {
  if (!terminalFlow || !terminalTabIndicator || !activeSegment) return;

  // Use offsetLeft and offsetWidth for stable positioning inside a scrollable container.
  // This avoids issues with getBoundingClientRect() when the container is scrolled.
  const left = activeSegment.offsetLeft;
  const width = activeSegment.offsetWidth;

  terminalFlow.style.setProperty("--terminal-tab-indicator-x", `${left}px`);
  terminalFlow.style.setProperty("--terminal-tab-indicator-width", `${width}px`);
}

function syncTerminalTabA11y(activeTab) {
  document.querySelectorAll(".terminal-tab").forEach((tab) => {
    const isActive = tab.dataset.tab === activeTab;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.setAttribute("tabindex", isActive ? "0" : "-1");
  });
}

function restartProgressAnimation() {
  if (!terminalRoot || !terminalProgressBar) return;
  clearTerminalPauseState();

  const duration = getTabHoldDuration(tabOrder[activeTerminalIndex]);
  terminalRoot.style.setProperty("--terminal-progress-duration", `${duration}ms`);
  terminalAdvanceStartedAt = performance.now();
  terminalAdvanceTotalDurationMs = duration;
  terminalAdvanceDurationMs = duration;
  terminalAdvanceRemainingMs = duration;

  // 1. Instantly reset to start state
  terminalProgressBar.style.transition = "none";
  terminalRoot.classList.remove("is-playing");

  const currentX = terminalFlow.style.getPropertyValue("--terminal-tab-indicator-x") ||
    getComputedStyle(terminalFlow).getPropertyValue("--terminal-tab-indicator-x") ||
    "0px";

  terminalProgressBar.style.transform = `translateX(${currentX}) scaleX(0) translateZ(0)`;
  terminalProgressBar.style.webkitTransform = `translateX(${currentX}) scaleX(0) translateZ(0)`;
  terminalProgressBar.style.opacity = "0";

  // 2. Force reflow
  void terminalProgressBar.offsetWidth;

  // 3. Re-enable transitions and start
  requestAnimationFrame(() => {
    terminalProgressBar.style.transition = "";
    terminalProgressBar.style.opacity = "";
    terminalProgressBar.style.transform = ""; // Let CSS take over
    terminalProgressBar.style.webkitTransform = "";
    terminalRoot.classList.add("is-playing");
  });
}

const demoStoppers = { status: stopStatusDemo, model: stopModelDemo, chat: stopChatDemo, logs: stopLogsDemo };
const demoPlayers = { status: playStatusDemo, model: playModelDemo, chat: playChatDemo, logs: playLogsDemo };

function switchPanel(nextTab) {
  document.querySelectorAll(".terminal-pane").forEach((p) =>
    p.classList.toggle("is-active", p.dataset.pane === nextTab)
  );
  syncTerminalTabA11y(nextTab);
  for (const [name, stop] of Object.entries(demoStoppers)) {
    if (name !== nextTab) stop();
  }
  demoPlayers[nextTab]?.();
}

function setTerminalTab(nextTab, isManual = false) {
  const nextIndex = tabOrder.indexOf(nextTab);
  if (nextIndex < 0 || !terminalRoot) return;
  if (nextIndex === activeTerminalIndex) return; // no-op

  // Cancel any in-flight slide
  if (slideTimeout !== null) {
    clearTimeout(slideTimeout);
    slideTimeout = null;
    terminalRoot.classList.remove("is-sliding");
    terminalProgressBar.style.transform = "";
    terminalProgressBar.style.transition = "";
  }
  clearTerminalPauseState();

  const isForward = isManual && nextIndex > activeTerminalIndex;
  const targetBtn = getTabButton(nextTab);

  if (isForward && terminalProgressBar && !reduceMotion.matches) {
    // --- Forward: slide indicator, drain the progress bar ---

    const computedStyle = window.getComputedStyle(terminalProgressBar);
    const transformValue = computedStyle.transform === "none" ? "" : computedStyle.transform;
    const matrix = new DOMMatrix(transformValue);
    const liveScale = Number.isFinite(matrix.a) ? matrix.a : 0;
    const liveTranslateX = Number.isFinite(matrix.e) ? matrix.e : 0;

    terminalRoot.classList.remove("is-playing");
    terminalProgressBar.style.transition = "none";
    terminalProgressBar.style.opacity = "1";
    terminalProgressBar.style.transform = `translateX(${liveTranslateX}px) scaleX(${liveScale}) translateZ(0)`;
    terminalProgressBar.style.webkitTransform = `translateX(${liveTranslateX}px) scaleX(${liveScale}) translateZ(0)`;

    // 3. Force a reflow so the browser registers the pinned state
    void terminalProgressBar.offsetHeight;

    // 4. Engage sliding state.
    //    We must use rAF so the browser paints the pinned frame first,
    //    then the CSS transition can animate from that value → scaleX(0).
    terminalRoot.classList.add("is-sliding");

    // 5. Move indicator (CSS transition active under .is-sliding)
    updateTerminalIndicator(targetBtn, true);
    switchPanel(nextTab);
    keepTabVisibleInFlow(targetBtn, true);
    activeTerminalIndex = nextIndex;

    // Release the inline pin inside rAF so the compositor has committed
    // the pinned scaleX as the transition start-point before we let go.
    requestAnimationFrame(() => {
      terminalProgressBar.style.transition = "";
      terminalProgressBar.style.transform = "";
      terminalProgressBar.style.webkitTransform = "";
      terminalProgressBar.style.opacity = "";
    });

    // 6. After slide completes, clean up and start fresh progress
    slideTimeout = setTimeout(() => {
      slideTimeout = null;
      terminalRoot.classList.remove("is-sliding");
      restartProgressAnimation();
    }, SLIDE_DURATION);

  } else {
    // --- Backward or Auto: instant snap, reset progress ---
    terminalRoot.classList.remove("is-playing", "is-sliding");

    // Snap indicator immediately (no CSS transition)
    // We temporarily suppress the transition by NOT having is-sliding
    updateTerminalIndicator(targetBtn, false);
    switchPanel(nextTab);
    keepTabVisibleInFlow(targetBtn, isManual);
    activeTerminalIndex = nextIndex;
    restartProgressAnimation();
  }
}

let isTabActive = true;

function scheduleTerminalTabs() {
  if (!terminalRoot) return;
  clearTimeout(terminalTimer);
  if (!isTabActive || terminalAdvancePaused) return; // Do not schedule timer if page is hidden or paused

  const currentTab = tabOrder[activeTerminalIndex];
  const duration = getTabHoldDuration(currentTab);
  terminalAdvanceStartedAt = performance.now();
  terminalAdvanceTotalDurationMs = duration;
  terminalAdvanceDurationMs = duration;
  terminalAdvanceRemainingMs = duration;
  terminalRoot.style.setProperty("--terminal-progress-duration", `${duration}ms`);
  terminalTimer = setTimeout(() => {
    const next = tabOrder[(activeTerminalIndex + 1) % tabOrder.length];
    setTerminalTab(next, false); // auto = not manual
    scheduleTerminalTabs();
  }, duration);
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    isTabActive = false;
    clearTimeout(terminalTimer);
    clearTerminalPauseState();
    if (terminalRoot) {
      terminalRoot.classList.remove("is-playing");
    }
    for (const stop of Object.values(demoStoppers)) stop();
  } else {
    isTabActive = true;
    scheduleTerminalTabs();
    demoPlayers[tabOrder[activeTerminalIndex]]?.();
    restartProgressAnimation();
  }
});

// Attach click listeners to all terminal tab buttons
document.querySelectorAll(".terminal-tab").forEach((segment) => {
  segment.addEventListener("click", () => {
    setTerminalTab(segment.dataset.tab, true);
    scheduleTerminalTabs(); // Reset auto-cycle timer on manual click
  });

  segment.addEventListener("keydown", (event) => {
    const currentIndex = tabOrder.indexOf(segment.dataset.tab);
    if (currentIndex < 0) return;

    let nextIndex = currentIndex;
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabOrder.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabOrder.length) % tabOrder.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabOrder.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextTab = tabOrder[nextIndex];
    setTerminalTab(nextTab, true);
    getTabButton(nextTab)?.focus();
    scheduleTerminalTabs();
  });
});

if (terminalRoot) {
  terminalRoot.addEventListener(
    "wheel",
    (event) => {
      if (Math.abs(event.deltaY) === 0) return;

      if (statusAutoScrollLocked) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      pauseTerminalAdvanceForWheel();
    },
    { passive: false, capture: true }
  );
}

const completionRoot = document.querySelector(".completion-tabs");
const completionPanels = [...document.querySelectorAll("[data-completion-panel]")];

if (completionRoot) {
  completionRoot.querySelectorAll("[data-shell]").forEach((button) => {
    button.addEventListener("click", () => {
      const shell = button.dataset.shell;

      completionRoot.querySelectorAll("[data-shell]").forEach((tab) => {
        const isActive = tab === button;
        tab.classList.toggle("is-active", isActive);
        tab.setAttribute("aria-selected", String(isActive));
      });

      completionPanels.forEach((panel) => {
        panel.classList.toggle("is-active", panel.dataset.completionPanel === shell);
      });
    });
  });
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const text = button.dataset.copy || "";
    try {
      await navigator.clipboard.writeText(text);
      button.classList.add("is-copied");
      button.setAttribute("aria-label", "Copied");
      window.setTimeout(() => {
        button.classList.remove("is-copied");
        button.setAttribute("aria-label", "Copy command");
      }, 1400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.append(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
  });
});

reduceMotion.addEventListener("change", () => {
  clearTimeout(terminalTimer);
  clearTerminalPauseState();
  for (const stop of Object.values(demoStoppers)) stop();
  demoPlayers[tabOrder[activeTerminalIndex]]?.();
  scheduleTerminalTabs();
  restartProgressAnimation();
});

// Boot: initialise to the first tab
const initialTab = tabOrder[0];
const initialBtn = getTabButton(initialTab);
updateTerminalIndicator(initialBtn, false);
switchPanel(initialTab);
restartProgressAnimation();

window.addEventListener("resize", () => {
  const currentBtn = getTabButton(tabOrder[activeTerminalIndex]);
  updateTerminalIndicator(currentBtn, false);
});

scheduleTerminalTabs();

/* Theme Toggle Logic */
const themeToggle = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;
const sunIcon = document.querySelector(".sun-icon");
const moonIcon = document.querySelector(".moon-icon");

// Check for saved theme
const savedTheme = localStorage.getItem("theme") || "dark";
applyTheme(savedTheme);

function applyTheme(theme) {
  htmlElement.setAttribute("data-theme", theme);
  htmlElement.style.colorScheme = theme;
  localStorage.setItem("theme", theme);
  updateThemeIcons(theme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    if (!document.startViewTransition) {
      applyTheme(newTheme);
      return;
    }

    const transition = document.startViewTransition(() => {
      applyTheme(newTheme);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: ["inset(0 0 100% 0)", "inset(0 0 0 0)"] },
        {
          duration: 600,
          easing: "cubic-bezier(0.85, 0, 0.15, 1)",
          pseudoElement: "::view-transition-new(root)"
        }
      );
    });
  });
}

function updateThemeIcons(theme) {
  if (!sunIcon || !moonIcon) return;
  if (theme === "light") {
    sunIcon.style.display = "block";
    moonIcon.style.display = "none";
  } else {
    sunIcon.style.display = "none";
    moonIcon.style.display = "block";
  }
}
