import fx from './assets/effects/fx.js';
import './assets/moments/moments.js';

// Mount dealt ambient canvas effect ([data-fx="gradient-mesh"] in hero)
fx.mountAll(document);

// ─── I18N Dictionary ───
const dict = {
  pt: {
    'nav.skip': 'Pular para o conteúdo',
    'nav.journey': 'Trajetória',
    'nav.projects': 'Projetos',
    'nav.extras': 'IA e Modelos',
    'nav.personal': 'Perfil',
    'nav.exp': 'Experiência',
    'exp.title': 'Experiência profissional',
    'exp.sub': 'Trabalho para negócios reais, além dos projetos acadêmicos.',
    'exp.c1_meta': '2020 – atual · Campina Grande, PB',
    'exp.c1_title': 'Scrub Up · Loja online e operação',
    'exp.c1_desc': 'Empresa de moda médica (scrubs para profissionais de saúde) que vende pela internet. Montei e mantenho a loja scrubup.com.br em Shopify, com Google Tag Manager, pixels da Meta e do TikTok e Hotjar, e atuo na operação: compras com fornecedores, estoque, pedidos e fluxo de caixa.',
    'exp.c1_link': 'Visitar scrubup.com.br',
    'exp.c2_meta': 'Em andamento · Cliente',
    'exp.c2_title': 'Leite Farias · Site institucional',
    'exp.c2_desc': 'Estou desenvolvendo o site institucional do escritório de advocacia Leite Farias, como projeto para cliente.',
    'exp.c2_note': 'Em desenvolvimento · link em breve',
    'nav.cta': 'Baixar currículo',

    'hero.cat': 'Ciência da Computação · UFCG',
    'hero.title': 'Software, dados e agentes de IA.',
    'hero.lead': 'Sou Raphael Ramos, formado em Ciência da Computação pela UFCG (Out 2026). Construo pipelines de dados em Python e PostgreSQL, sistemas de telemetria em tempo real e agentes de IA com validação de saída.',
    'hero.cta': 'Baixar currículo',
    'hero.alt': 'Ver projetos interativos',
    'hero.flow_status': 'Pipeline do TCC · 105.582 registros no PostgreSQL',
    'pool.title': 'Uma volta na piscina',
    'pool.sub': 'Fora do código, treino natação competitiva. Clique na água para fazer ondas, vire na parede ou pause o nado.',
    'hero.pool_status': 'Raia central (25m)',
    'hero.pool_turn': 'Inverter direção',
    'hero.pool_pause': 'Pausar nado',
    'hero.pool_resume': 'Retomar nado',
    'link.repo': 'Ver código no GitHub',
    'link.prospector': 'Prospector no GitHub',
    'proj.c1_note': 'Código privado · colaboração internacional de radioastronomia',

    'stmt.title': 'Do problema ao código',
    'stmt.sub': 'Construo sistemas, pipelines de dados e agentes de IA que eliminam trabalho manual e transformam informação dispersa em operação confiável.',
    'fact.f1_lbl': 'Radiotelescópio BINGO',
    'fact.f1_val': '113 testes automatizados',
    'fact.f2_lbl': 'Base PostgreSQL',
    'fact.f2_val': '105.582 registros',
    'fact.f3_lbl': 'Pipeline de dados',
    'fact.f3_val': '33 relatórios em PDF',
    'fact.f4_lbl': 'Monitoria UFCG',
    'fact.f4_val': '75+ alunos orientados',

    'journey.title': 'Da Engenharia na USP aos agentes de IA',
    'journey.sub': 'Quatro etapas que explicam como a engenharia, quatro anos em operação comercial e a graduação na UFCG moldaram meu código.',
    'journey.prev': 'Capítulo anterior',
    'journey.next': 'Próximo capítulo',

    'proj.title': 'Engenharia de software e dados na prática',
    'proj.sub': 'Interaja com os diagramas abaixo para ver como cada sistema lida com carga em tempo real e validação de dados.',
    'proj.c1_title': 'Telemetria em Tempo Real · BINGO',
    'proj.c1_desc': 'O console do radiotelescópio recebia sinais contínuos que travavam a interface durante os cálculos. Desacoplei o processamento numérico para workers isolados por sessão em segundo plano, mantendo a operação responsiva e coberta por 113 testes automatizados.',
    'proj.c2_title': 'Pipeline ETL e Base Analítica · PostgreSQL',
    'proj.c2_desc': 'Para transformar 33 relatórios extensos em PDF em uma base consultável, construí um pipeline em Python com máquina de estados, remoção de duplicatas por chave composta e suíte de qualidade — consolidando 105.582 registros no PostgreSQL.',

    'ext.title': 'Agentes de IA e modelagem probabilística',
    'ext.sub': 'Sistemas que combinam validação determinística, integração com APIs e inferência estatística.',
    'ext.c1_title': 'Preditor Estatístico · Copa 2026',
    'ext.c1_desc': 'Escolha duas seleções e a distância de deslocamento até a sede. O modelo cruza histórico ofensivo e defensivo com o desgaste de viagem para estimar as probabilidades da partida em tempo real.',
    'ext.c2_title': 'Agentes de IA e Automação de Fluxos',
    'ext.c2_desc': 'Projeto agentes que validam esquemas de saída e seguem rotas de fallback quando um modelo falha — além de ferramentas como o Prospector, que coleta e filtra vagas via APIs REST para um painel local.',

    'pers.title': 'Natação competitiva, monitoria e idiomas',
    'pers.sub': 'Consistência diária fora das telas e comunicação direta com times técnicos e de produto.',
    'pers.swim_title': 'Natação Competitiva (25m)',
    'pers.swim_desc': 'Pratico natação competitiva pela paixão pelo esporte e pela precisão das séries em piscina de 25 metros. Controlar ritmo, respiração e viradas todo dia mantém a calma para depurar problemas difíceis.',
    'pers.swim_btn': 'Ver outra série',
    'pers.lang_title': 'Monitoria UFCG (75+ alunos) e 4 Idiomas',
    'pers.lang_desc': 'Na UFCG fui monitor de Algoritmos (40+ alunos) e Administração de Sistemas (35+ alunos), conduzindo revisões de código e laboratórios práticos. Colaboro em Português, Inglês avançado, Francês e Espanhol.',

    'close.title': 'Aberto a oportunidades em Software, Dados e IA',
    'close.sub': 'Ciência da Computação pela UFCG (Out 2026) · Campina Grande, PB.',
    'close.cta': 'Baixar currículo',
    'close.copy': 'Copiar e-mail',
    'close.copied': 'Copiado',
    'close.copy_failed': 'Falha ao copiar',
    'close.github': 'GitHub',
    'close.linkedin': 'LinkedIn',
    'close.colophon': 'HTML, CSS, JavaScript e SVGs interativos · GitHub Pages'
  },
  en: {
    'nav.skip': 'Skip to content',
    'nav.journey': 'Journey',
    'nav.projects': 'Projects',
    'nav.extras': 'AI & Models',
    'nav.personal': 'Profile',
    'nav.exp': 'Experience',
    'exp.title': 'Professional experience',
    'exp.sub': 'Work for real businesses, beyond academic projects.',
    'exp.c1_meta': '2020 – present · Campina Grande, Brazil',
    'exp.c1_title': 'Scrub Up · Online store and operations',
    'exp.c1_desc': 'A medical apparel brand (scrubs for healthcare professionals) that sells online. I built and maintain the scrubup.com.br store on Shopify, with Google Tag Manager, Meta and TikTok pixels and Hotjar, and I work in operations: supplier purchasing, inventory, orders and cash flow.',
    'exp.c1_link': 'Visit scrubup.com.br',
    'exp.c2_meta': 'In progress · Client',
    'exp.c2_title': 'Leite Farias · Firm website',
    'exp.c2_desc': 'I am building the website for the Leite Farias law firm as a client project.',
    'exp.c2_note': 'In development · link coming soon',
    'nav.cta': 'Download resume',

    'hero.cat': 'Computer Science · UFCG',
    'hero.title': 'Software, data and AI agents.',
    'hero.lead': 'I am Raphael Ramos, Computer Science graduate from UFCG (Oct 2026). I build data pipelines in Python and PostgreSQL, real-time telemetry systems, and AI agents with validated outputs.',
    'hero.cta': 'Download resume',
    'hero.alt': 'Explore interactive work',
    'hero.flow_status': 'Thesis pipeline · 105,582 records in PostgreSQL',
    'pool.title': 'A lap in the pool',
    'pool.sub': 'Away from code, I train competitive swimming. Click the water to make ripples, flip at the wall, or pause the swim.',
    'hero.pool_status': 'Center lane (25m)',
    'hero.pool_turn': 'Flip turn',
    'hero.pool_pause': 'Pause swim',
    'hero.pool_resume': 'Resume swim',
    'link.repo': 'View code on GitHub',
    'link.prospector': 'Prospector on GitHub',
    'proj.c1_note': 'Private code · international radio astronomy collaboration',

    'stmt.title': 'Clarity from problem to code',
    'stmt.sub': 'I build software systems, data pipelines, and AI agents that eliminate manual overhead and turn fragmented information into dependable operations.',
    'fact.f1_lbl': 'BINGO Radio Telescope',
    'fact.f1_val': '113 automated tests',
    'fact.f2_lbl': 'PostgreSQL Warehouse',
    'fact.f2_val': '105,582 verified records',
    'fact.f3_lbl': 'Data Pipeline',
    'fact.f3_val': '33 PDF reports parsed',
    'fact.f4_lbl': 'UFCG Mentoring',
    'fact.f4_val': '75+ students mentored',

    'journey.title': 'From USP Engineering to AI agents',
    'journey.sub': 'Four chapters showing how engineering fundamentals, four years in commercial operations, and Computer Science at UFCG shaped how I build software.',
    'journey.prev': 'Previous chapter',
    'journey.next': 'Next chapter',

    'proj.title': 'Software and data engineering in practice',
    'proj.sub': 'Interact with the diagrams below to inspect how each system handles live load and data integrity.',
    'proj.c1_title': 'Real-Time Telemetry · BINGO',
    'proj.c1_desc': 'The radio telescope console received continuous signal streams that blocked the UI during numerical processing. I moved heavy computation into isolated per-session background workers, keeping the interface responsive and covered by 113 automated tests.',
    'proj.c2_title': 'ETL Pipeline & Analytics Warehouse · PostgreSQL',
    'proj.c2_desc': 'To turn 33 complex PDF reports into a queryable dataset, I built a Python pipeline with a state-machine parser, composite-key deduplication, and integrity tests — loading 105,582 records into PostgreSQL.',

    'ext.title': 'AI agents and probabilistic modeling',
    'ext.sub': 'Systems combining deterministic validation, API integrations, and statistical inference.',
    'ext.c1_title': 'Statistical Predictor · World Cup 2026',
    'ext.c1_desc': 'Select two national teams and travel distance to the host venue. The model blends historical attacking and defensive strength with travel fatigue to estimate match odds live.',
    'ext.c2_title': 'AI Agents & Workflow Automation',
    'ext.c2_desc': 'I design agents that enforce output schemas and deterministic fallback paths when a model fails — alongside tools like Prospector, which aggregates and filters roles via REST APIs into a local board.',

    'pers.title': 'Competitive swimming, mentoring, and languages',
    'pers.sub': 'Daily consistency outside the editor and direct collaboration across engineering and business teams.',
    'pers.swim_title': 'Competitive Swimming (25m)',
    'pers.swim_desc': 'I train competitive swimming out of genuine love for the sport and the precision of 25-meter sets. Managing pace, breathing, and wall turns daily keeps me steady when debugging complex systems.',
    'pers.swim_btn': 'Next training set',
    'pers.lang_title': 'UFCG Mentoring (75+ students) & 4 Languages',
    'pers.lang_desc': 'At UFCG I mentored 40+ Algorithms students and 35+ Systems Administration students through weekly code reviews and Linux labs. I collaborate in Portuguese, advanced English, French, and Spanish.',

    'close.title': 'Open to Software, Data, and AI roles',
    'close.sub': 'B.Sc. in Computer Science, UFCG (Oct 2026) · Campina Grande, Brazil.',
    'close.cta': 'Download resume',
    'close.copy': 'Copy email',
    'close.copied': 'Copied',
    'close.copy_failed': 'Copy failed',
    'close.github': 'GitHub',
    'close.linkedin': 'LinkedIn',
    'close.colophon': 'Built with vanilla HTML, CSS, JS, and interactive SVGs · GitHub Pages'
  }
};

let currentLang = 'pt';
const htmlEl = document.documentElement;

function syncBackgroundMode(mode) {
  htmlEl.dataset.mode = mode;
  htmlEl.dataset.tone = mode;
}

function applyTheme(theme) {
  const isLight = theme === 'light';
  if (isLight) {
    htmlEl.dataset.theme = 'light';
    syncBackgroundMode('light');
  } else {
    delete htmlEl.dataset.theme;
    syncBackgroundMode('dark');
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', isLight ? '#eef0f3' : '#0a0d14');
  const toggleBtn = document.getElementById('themeToggle');
  if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(isLight));
  try { localStorage.setItem('portfolio_theme', theme); } catch {}
}

function applyLanguage(lang) {
  currentLang = lang;
  htmlEl.lang = lang === 'en' ? 'en' : 'pt-BR';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const txt = dict[lang][key];
    if (txt) el.textContent = txt;
  });

  const cvHref = lang === 'en' ? 'assets/Curriculo_Raphael_Ramos_EN.pdf' : 'assets/Curriculo_Raphael_Ramos_PT.pdf';
  document.querySelectorAll('.js-cv-link').forEach((link) => {
    link.setAttribute('href', cvHref);
  });

  const langBtn = document.getElementById('langToggle');
  if (langBtn) {
    langBtn.textContent = lang === 'pt' ? 'EN' : 'PT';
    langBtn.setAttribute('aria-label', lang === 'pt' ? 'Switch to English' : 'Mudar para Português');
  }
  const langBtnMob = document.getElementById('langToggleMobile');
  if (langBtnMob) {
    langBtnMob.textContent = lang === 'pt' ? 'English' : 'Português';
  }

  renderStoryChapter(activeStoryIdx);
  renderSwimNote(true);
  renderBingoState();
  renderEtlState();
  renderCopaMini();
  renderAiState();
}

const themeToggle = document.getElementById('themeToggle');
const themeToggleMobile = document.getElementById('themeToggleMobile');
[themeToggle, themeToggleMobile].filter(Boolean).forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = htmlEl.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(next);
  });
});

const langToggle = document.getElementById('langToggle');
const langToggleMobile = document.getElementById('langToggleMobile');
[langToggle, langToggleMobile].filter(Boolean).forEach((btn) => {
  btn.addEventListener('click', () => {
    applyLanguage(currentLang === 'pt' ? 'en' : 'pt');
  });
});

// ─── Interactive 25m Swimming Pool ───
const poolMedia = document.getElementById('heroPoolFrame');
const poolSvg = document.getElementById('heroPoolSvg');
const swimmerGroup = document.getElementById('swimmerGroup');
const swimmerRig = document.getElementById('swimmerRig');
const rippleLayer = document.getElementById('poolRipples');
const btnFlipTurn = document.getElementById('btnFlipTurn');
const btnPoolPause = document.getElementById('btnPoolPause');
const poolStatusEl = document.getElementById('poolStatusText');

const POOL_LEFT_WALL = 74;
const POOL_RIGHT_WALL = 306;
let swimX = 110;
let swimDir = 1;
let swimPaused = false;
let lapCount = 1;
let lastFrameTime = null;
const SWIM_SPEED_PX_SEC = 58;

function setSwimmerOrientation(dir) {
  if (!poolMedia) return;
  poolMedia.classList.toggle('is-flipped', dir < 0);
}

function updateSwimmerPos() {
  if (!swimmerGroup || !swimmerRig) return;
  swimmerGroup.setAttribute('transform', `translate(${swimX.toFixed(2)}, 100)`);
  const bob = Math.sin(swimX * 0.08) * 1.4;
  swimmerRig.setAttribute('transform', `translate(0, ${bob.toFixed(2)})`);
}

function stepPoolAnimation(ts) {
  if (lastFrameTime === null) lastFrameTime = ts;
  const dt = Math.min(0.05, (ts - lastFrameTime) / 1000);
  lastFrameTime = ts;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!swimPaused && !reduced) {
    swimX += swimDir * SWIM_SPEED_PX_SEC * dt;
    if (swimX >= POOL_RIGHT_WALL && swimDir === 1) {
      swimX = POOL_RIGHT_WALL;
      swimDir = -1;
      lapCount += 1;
      setSwimmerOrientation(swimDir);
      spawnPoolRipple(POOL_RIGHT_WALL, 100, 2);
      refreshPoolStatus();
    } else if (swimX <= POOL_LEFT_WALL && swimDir === -1) {
      swimX = POOL_LEFT_WALL;
      swimDir = 1;
      lapCount += 1;
      setSwimmerOrientation(swimDir);
      spawnPoolRipple(POOL_LEFT_WALL, 100, 2);
      refreshPoolStatus();
    }
    updateSwimmerPos();
  }
  requestAnimationFrame(stepPoolAnimation);
}

function refreshPoolStatus() {
  if (!poolStatusEl) return;
  const prefix = dict[currentLang]['hero.pool_status'];
  const lapLabel = currentLang === 'pt' ? `Volta ${lapCount}` : `Lap ${lapCount}`;
  poolStatusEl.textContent = `${prefix} · ${lapLabel}`;
}

function spawnPoolRipple(x, y, count = 3) {
  if (!rippleLayer) return;
  for (let i = 0; i < count; i += 1) {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', '0');
    circle.setAttribute('cy', '0');
    circle.setAttribute('r', '5');
    circle.setAttribute('class', 'pool-ripple-ring');
    circle.style.animationDelay = `${i * 0.14}s`;
    g.appendChild(circle);
    rippleLayer.appendChild(g);
    circle.addEventListener('animationend', () => g.remove(), { once: true });
    setTimeout(() => g.remove(), 1600);
  }
}

if (poolSvg) {
  poolSvg.addEventListener('pointerdown', (e) => {
    const ctm = poolSvg.getScreenCTM();
    if (!ctm) return;
    const pt = poolSvg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgPt = pt.matrixTransform(ctm.inverse());
    const clampedX = Math.max(46, Math.min(334, svgPt.x));
    const clampedY = Math.max(30, Math.min(168, svgPt.y));
    spawnPoolRipple(clampedX, clampedY, 3);
  });
}

if (btnFlipTurn) {
  btnFlipTurn.addEventListener('click', () => {
    swimDir *= -1;
    lapCount += 1;
    setSwimmerOrientation(swimDir);
    spawnPoolRipple(swimX, 100, 3);
    refreshPoolStatus();
  });
}

if (btnPoolPause) {
  btnPoolPause.addEventListener('click', () => {
    swimPaused = !swimPaused;
    if (poolMedia) poolMedia.classList.toggle('is-paused', swimPaused);
    btnPoolPause.textContent = swimPaused ? dict[currentLang]['hero.pool_resume'] : dict[currentLang]['hero.pool_pause'];
  });
}

if (poolSvg) {
  setSwimmerOrientation(swimDir);
  updateSwimmerPos();
  requestAnimationFrame(stepPoolAnimation);
}

// ─── Interactive Story Timeline (USP -> Scrub Up -> UFCG -> Dados e IA) ───
const storyChapters = [
  {
    pt: {
      tag: 'Capítulo 01 · Base em Engenharia',
      period: 'Jan 2018 – Jun 2019 · Poli-USP',
      title: '1. Mecatrônica na USP e a escolha pelo software',
      body: 'Iniciei a graduação em Engenharia Mecatrônica na USP, integrando mecânica, eletrônica e controle. Nos projetos práticos, percebi que meu maior interesse estava na lógica de software por trás dos sistemas.',
      takeaway: 'Ponto de virada: troquei o hardware pela Ciência da Computação para construir produtos inteiramente em código.'
    },
    en: {
      tag: 'Chapter 01 · Engineering Roots',
      period: 'Jan 2018 – Jun 2019 · Poli-USP',
      title: '1. Mechatronics at USP and the shift to software',
      body: 'I started in Mechatronics Engineering at USP, combining mechanics, electronics, and control systems. Through coursework projects, I realized my strongest interest was the software logic driving the machines.',
      takeaway: 'Turning point: transitioned into Computer Science to focus on end-to-end software.'
    }
  },
  {
    pt: {
      tag: 'Capítulo 02 · Operação e Produto',
      period: '2020 – atual · Scrub Up',
      title: '2. Scrub Up: operação e loja online',
      body: 'Atuei na operação comercial, suprimentos e finanças: cotações com fornecedores, atendimento direto e controle de estoque e fluxo de caixa. Também montei e mantenho a loja online scrubup.com.br. Conviver com a pressão do dia a dia mostrou onde sistemas lentos travam uma equipe.',
      takeaway: 'Impacto no código: antes de pensar em arquitetura, olho para quem opera o sistema sob pressão.'
    },
    en: {
      tag: 'Chapter 02 · Operations & Users',
      period: '2020 – present · Scrub Up',
      title: '2. Scrub Up: operations and the online store',
      body: 'I worked across commercial operations, procurement, and finance: vendor quotes, direct customer orders, inventory tracking, and cash-flow control. I also built and maintain the scrubup.com.br online store. Working under daily deadlines revealed how clunky software slows teams down.',
      takeaway: 'Engineering lens: real operational friction taught me to cut complexity before writing code.'
    }
  },
  {
    pt: {
      tag: 'Capítulo 03 · Ciência da Computação',
      period: '2021 – Out 2026 · UFCG',
      title: '3. Graduação na UFCG e monitoria para 75+ alunos',
      body: 'Concluí Ciência da Computação na UFCG em outubro de 2026, consolidando algoritmos, bancos de dados, arquitetura de software e sistemas Linux. Atuei como monitor de 40+ alunos em algoritmos e 35+ em administração de sistemas.',
      takeaway: 'Comunicação técnica: revisar código e destravar dúvidas em laboratório treinou explicar decisões com precisão.'
    },
    en: {
      tag: 'Chapter 03 · CS & Mentoring',
      period: '2021 – Oct 2026 · UFCG',
      title: '3. Computer Science at UFCG & mentoring 75+ peers',
      body: 'Graduated in Computer Science at UFCG in October 2026, building a foundation in algorithms, databases, software architecture, and Linux systems. Mentored 40+ algorithms students and 35+ systems administration students.',
      takeaway: 'Technical clarity: weekly code reviews and lab tutoring sharpened how I communicate trade-offs.'
    }
  },
  {
    pt: {
      tag: 'Capítulo 04 · Sistemas, Dados e IA',
      period: '2025 – 2026 · Hoje',
      title: '4. Telemetria, pipelines em escala e agentes de IA',
      body: 'Levei essa base para produção: desacoplamento em segundo plano no radiotelescópio BINGO, ingestão e validação de dados em PostgreSQL e agentes em LangGraph com validação estruturada e fluxos de fallback.',
      takeaway: 'Foco atual: automação confiável unindo engenharia de software clássica e modelos de linguagem.'
    },
    en: {
      tag: 'Chapter 04 · Systems, Data & AI',
      period: '2025 – 2026 · Today',
      title: '4. Live telemetry, data pipelines, and AI agents',
      body: 'Applied that foundation to production systems: background workers for the BINGO radio telescope, PostgreSQL data ingestion and validation, and LangGraph agents with typed schemas and deterministic fallbacks.',
      takeaway: 'Current focus: dependable automation combining solid software engineering with LLMs.'
    }
  }
];

let activeStoryIdx = 0;
const storyActivePath = document.getElementById('storyActivePath');
const storyNodes = document.querySelectorAll('.story-node');
const storyTabs = document.querySelectorAll('.story-tab');
const storyTag = document.getElementById('storyDetailTag');
const storyPeriod = document.getElementById('storyDetailPeriod');
const storyTitle = document.getElementById('storyDetailTitle');
const storyBody = document.getElementById('storyDetailBody');
const storyTakeaway = document.getElementById('storyDetailTakeaway');
const btnPrevStory = document.getElementById('btnPrevStory');
const btnNextStory = document.getElementById('btnNextStory');

const storyPathTotalLen = storyActivePath && typeof storyActivePath.getTotalLength === 'function'
  ? Math.ceil(storyActivePath.getTotalLength())
  : 520;

if (storyActivePath) {
  storyActivePath.style.strokeDasharray = String(storyPathTotalLen);
}

function renderStoryChapter(idx) {
  if (!storyTitle || !storyBody) return;
  activeStoryIdx = ((idx % storyChapters.length) + storyChapters.length) % storyChapters.length;
  const item = storyChapters[activeStoryIdx][currentLang];
  if (storyTag) storyTag.textContent = item.tag;
  if (storyPeriod) storyPeriod.textContent = item.period;
  storyTitle.textContent = item.title;
  storyBody.textContent = item.body;
  if (storyTakeaway) storyTakeaway.textContent = item.takeaway;

  storyNodes.forEach((node) => {
    const step = Number(node.dataset.step);
    node.classList.toggle('is-active', step === activeStoryIdx);
  });

  storyTabs.forEach((tab) => {
    const step = Number(tab.dataset.step);
    const selected = step === activeStoryIdx;
    tab.setAttribute('aria-selected', String(selected));
    tab.setAttribute('tabindex', selected ? '0' : '-1');
  });

  if (storyActivePath) {
    const progress = activeStoryIdx / (storyChapters.length - 1);
    storyActivePath.style.strokeDashoffset = String(Math.round(storyPathTotalLen * (1 - progress)));
  }
}

const storyTabArr = Array.from(storyTabs);
storyTabArr.forEach((tab, idx) => {
  tab.addEventListener('click', () => renderStoryChapter(Number(tab.dataset.step)));
  tab.addEventListener('keydown', (e) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % storyTabArr.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + storyTabArr.length) % storyTabArr.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = storyTabArr.length - 1;
    if (nextIdx === null) return;
    e.preventDefault();
    const nextTab = storyTabArr[nextIdx];
    renderStoryChapter(Number(nextTab.dataset.step));
    nextTab.focus();
  });
});

storyNodes.forEach((node) => {
  const activate = () => renderStoryChapter(Number(node.dataset.step));
  node.addEventListener('click', activate);
  node.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') activate();
    if (e.key === ' ') e.preventDefault();
  });
  node.addEventListener('keyup', (e) => {
    if (e.key === ' ') activate();
  });
});

if (btnPrevStory) btnPrevStory.addEventListener('click', () => renderStoryChapter(activeStoryIdx - 1));
if (btnNextStory) btnNextStory.addEventListener('click', () => renderStoryChapter(activeStoryIdx + 1));

// Track active nav section on scroll (nav-current)
const navSectionIds = ['jornada', 'projetos', 'sistemas', 'pessoal'];
if ('IntersectionObserver' in window) {
  const navLinks = document.querySelectorAll('.nav__links .nav__link');
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = entry.target.id;
        navLinks.forEach((a) => {
          if (a.getAttribute('href') === `#${id}`) a.setAttribute('aria-current', 'page');
          else a.removeAttribute('aria-current');
        });
      }
    },
    { threshold: 0.45 }
  );
  navSectionIds.forEach((id) => {
    const sec = document.getElementById(id);
    if (sec) io.observe(sec);
  });
}

// ─── Interactive Project 1: BINGO Async Toggle ───
let bingoAsync = true;
const btnBingoToggle = document.getElementById('btnBingoToggle');
const bingoReadout = document.getElementById('bingoReadout');
const bingoWire2 = document.getElementById('bingoWire2');
const bingoMidBox = document.getElementById('bingoMidBox');
const bingoMidTitle = document.getElementById('bingoMidTitle');
const bingoMidSub = document.getElementById('bingoMidSub');
const bingoEndBox = document.getElementById('bingoEndBox');
const bingoEndSub = document.getElementById('bingoEndSub');

function renderBingoState() {
  if (!btnBingoToggle || !bingoReadout) return;
  if (bingoAsync) {
    btnBingoToggle.textContent = currentLang === 'pt' ? 'Simular bloqueio na UI' : 'Simulate blocking UI';
    bingoReadout.textContent = currentLang === 'pt'
      ? 'Modo atual: worker ativo (interface fluida)'
      : 'Current: background worker active (responsive UI)';
    if (bingoMidBox) { bingoMidBox.classList.add('schema-box--accent'); bingoMidBox.classList.remove('schema-box--warn'); }
    if (bingoEndBox) bingoEndBox.classList.remove('schema-box--warn');
    if (bingoWire2) bingoWire2.classList.remove('schema-wire--warn');
    if (bingoMidTitle) bingoMidTitle.textContent = 'Worker';
    if (bingoMidSub) bingoMidSub.textContent = currentLang === 'pt' ? 'Sessão isolada' : 'Isolated session';
    if (bingoEndSub) bingoEndSub.textContent = currentLang === 'pt' ? '113 testes OK' : '113 tests OK';
  } else {
    btnBingoToggle.textContent = currentLang === 'pt' ? 'Ativar worker em 2º plano' : 'Enable background worker';
    bingoReadout.textContent = currentLang === 'pt'
      ? 'Sem fila: cálculo bloqueia a interface'
      : 'Blocking mode: heavy math freezes UI';
    if (bingoMidBox) { bingoMidBox.classList.remove('schema-box--accent'); bingoMidBox.classList.add('schema-box--warn'); }
    if (bingoEndBox) bingoEndBox.classList.add('schema-box--warn');
    if (bingoWire2) bingoWire2.classList.add('schema-wire--warn');
    if (bingoMidTitle) bingoMidTitle.textContent = currentLang === 'pt' ? 'Thread Principal' : 'Main Thread';
    if (bingoMidSub) bingoMidSub.textContent = currentLang === 'pt' ? 'Sem fila' : 'No queue';
    if (bingoEndSub) bingoEndSub.textContent = currentLang === 'pt' ? 'UI bloqueada' : 'UI frozen';
  }
}

if (btnBingoToggle) {
  btnBingoToggle.addEventListener('click', () => {
    bingoAsync = !bingoAsync;
    renderBingoState();
  });
}

// ─── Interactive Project 2: PDF Extractor & PostgreSQL Stepper ───
let etlStepIdx = 0;
const btnEtlStep = document.getElementById('btnEtlStep');
const etlReadout = document.getElementById('etlReadout');
const etlSteps = [
  document.getElementById('etlStep0'),
  document.getElementById('etlStep1'),
  document.getElementById('etlStep2')
];

function renderEtlState() {
  if (!etlReadout) return;
  if (btnEtlStep) {
    btnEtlStep.textContent = currentLang === 'pt' ? 'Simular próxima etapa' : 'Simulate next step';
  }
  const labelsPt = [
    'Etapa 1/3: Leitura de 33 relatórios PDF',
    'Etapa 2/3: Deduplicação por chave composta',
    'Etapa 3/3: 105.582 registros no PostgreSQL'
  ];
  const labelsEn = [
    'Step 1/3: Parsing 33 PDF reports',
    'Step 2/3: Composite-key deduplication',
    'Step 3/3: 105,582 rows in PostgreSQL'
  ];
  etlReadout.textContent = currentLang === 'pt' ? labelsPt[etlStepIdx] : labelsEn[etlStepIdx];
  etlSteps.forEach((el, idx) => {
    if (!el) return;
    el.classList.toggle('is-dim', idx !== etlStepIdx);
    const rect = el.querySelector('rect');
    if (rect) rect.classList.toggle('schema-box--accent', idx === etlStepIdx);
  });
}

if (btnEtlStep) {
  btnEtlStep.addEventListener('click', () => {
    etlStepIdx = (etlStepIdx + 1) % 3;
    renderEtlState();
  });
}

// ─── Interactive Copa 2026 Predictor ───
const teamData = {
  BRA: { name: 'Brasil', att: 1.55, def: 0.72 },
  ARG: { name: 'Argentina', att: 1.48, def: 0.70 },
  FRA: { name: 'França', att: 1.52, def: 0.75 },
  ESP: { name: 'Espanha', att: 1.44, def: 0.78 },
  ENG: { name: 'Inglaterra', att: 1.38, def: 0.79 },
  GER: { name: 'Alemanha', att: 1.40, def: 0.84 }
};

const selTeamA = document.getElementById('teamA');
const selTeamB = document.getElementById('teamB');
const travelRange = document.getElementById('travelDist');
const travelReadout = document.getElementById('travelDistVal');
const copaSvgTitle = document.getElementById('copaSvgTitle');
const copaSvgSub = document.getElementById('copaSvgSub');
const copaBarA = document.getElementById('copaBarA');
const copaBarB = document.getElementById('copaBarB');

function poisson(k, lambda) {
  let fact = 1;
  for (let i = 2; i <= k; i += 1) fact *= i;
  return (Math.pow(lambda, k) * Math.exp(-lambda)) / fact;
}

function renderCopaMini() {
  if (!selTeamA || !selTeamB || !copaSvgTitle) return;
  const a = teamData[selTeamA.value] || teamData.BRA;
  const b = teamData[selTeamB.value] || teamData.ARG;
  const km = Number(travelRange ? travelRange.value : 1500);
  if (travelReadout) travelReadout.textContent = `${km} km`;

  const fatiguePenalty = 1 - Math.min(0.18, (km / 10000) * 0.14);
  const lamA = Math.max(0.25, a.att * b.def * 1.15);
  const lamB = Math.max(0.25, b.att * a.def * fatiguePenalty);

  let winA = 0;
  let draw = 0;
  let winB = 0;
  for (let ga = 0; ga <= 4; ga += 1) {
    for (let gb = 0; gb <= 4; gb += 1) {
      const p = poisson(ga, lamA) * poisson(gb, lamB);
      if (ga > gb) winA += p;
      else if (ga === gb) draw += p;
      else winB += p;
    }
  }
  const tot = winA + draw + winB || 1;
  const pA = Math.round((winA / tot) * 100);
  const pD = Math.round((draw / tot) * 100);
  const pB = 100 - pA - pD;

  const drawLabel = currentLang === 'pt' ? 'Empate' : 'Draw';
  copaSvgTitle.textContent = `${a.name} ${pA}% · ${drawLabel} ${pD}% · ${b.name} ${pB}%`;
  if (copaSvgSub) {
    copaSvgSub.textContent = currentLang === 'pt'
      ? `Força histórica e ${km} km de deslocamento`
      : `Historical strength and ${km} km travel`;
  }
  const totalW = 380;
  const wA = Math.round((pA / 100) * totalW);
  const wB = Math.round((pB / 100) * totalW);
  if (copaBarA) copaBarA.setAttribute('width', String(wA));
  if (copaBarB) {
    copaBarB.setAttribute('x', String(40 + totalW - wB));
    copaBarB.setAttribute('width', String(wB));
  }
}

if (selTeamA && selTeamB && travelRange) {
  selTeamA.addEventListener('change', renderCopaMini);
  selTeamB.addEventListener('change', renderCopaMini);
  travelRange.addEventListener('input', renderCopaMini);
}

// ─── Interactive AI Agents & Jobs Stepper ───
let aiStepIdx = 0;
const btnAiStep = document.getElementById('btnAiStep');
const aiReadout = document.getElementById('aiReadout');
const aiSteps = [
  document.getElementById('aiStep0'),
  document.getElementById('aiStep1'),
  document.getElementById('aiStep2')
];

function renderAiState() {
  if (!aiReadout) return;
  if (btnAiStep) {
    btnAiStep.textContent = currentLang === 'pt' ? 'Avançar etapa' : 'Run next step';
  }
  const labelsPt = [
    'Etapa 1/3: Coleta de entrada e APIs',
    'Etapa 2/3: LangGraph valida regras e fallback',
    'Etapa 3/3: Entrega estruturada no painel'
  ];
  const labelsEn = [
    'Step 1/3: Ingests API feeds or request',
    'Step 2/3: LangGraph checks schema & fallback',
    'Step 3/3: Outputs verified action board'
  ];
  aiReadout.textContent = currentLang === 'pt' ? labelsPt[aiStepIdx] : labelsEn[aiStepIdx];
  aiSteps.forEach((el, idx) => {
    if (!el) return;
    el.classList.toggle('is-dim', idx !== aiStepIdx);
    const rect = el.querySelector('rect');
    if (rect) rect.classList.toggle('schema-box--accent', idx === aiStepIdx);
  });
}

if (btnAiStep) {
  btnAiStep.addEventListener('click', () => {
    aiStepIdx = (aiStepIdx + 1) % 3;
    renderAiState();
  });
}

// ─── Personal Cards: Swimming & Language Passport ───
const swimNotes = {
  pt: [
    '50m Livre · Piscina 25m · Foco em saída limpa e ritmo constante.',
    '100m Livre · Controle de respiração e virada rápida na parede.',
    '8x100m aeróbico · Consistência diária aplicada à engenharia.'
  ],
  en: [
    '50m Freestyle · 25m pool · Clean start and steady pace focus.',
    '100m Freestyle · Breathing rhythm and tight wall flip turns.',
    '8x100m aerobic set · Daily consistency carried into engineering.'
  ]
};
let swimNoteIdx = 0;
const btnSwimMood = document.getElementById('btnSwimMood');
const swimMoodDisplay = document.getElementById('swimMoodDisplay');

if (btnSwimMood && swimMoodDisplay) {
  btnSwimMood.addEventListener('click', () => {
    swimNoteIdx = (swimNoteIdx + 1) % swimNotes[currentLang].length;
    swimMoodDisplay.textContent = swimNotes[currentLang][swimNoteIdx];
  });
}

function renderSwimNote(skipIncrement) {
  if (!swimMoodDisplay) return;
  if (!skipIncrement) swimNoteIdx = 0;
  swimMoodDisplay.textContent = swimNotes[currentLang][swimNoteIdx];
}

const passportQuotes = {
  pt: 'Português (Nativo): Comunicação clara para alinhar requisitos e conduzir revisões técnicas.',
  en: 'English (Advanced): Fluent technical discussions, writing specs, and collaborating with global teams.',
  fr: 'Français (Intermédiaire): Lecture de documentation technique et échanges professionnels.',
  es: 'Español (Intermedio): Comunicación diaria y colaboración fluida con equipos hispanohablantes.'
};

const stampBtns = document.querySelectorAll('.stamp-btn');
const passportQuoteEl = document.getElementById('passportQuote');
stampBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    stampBtns.forEach((b) => {
      b.classList.remove('is-active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('is-active');
    btn.setAttribute('aria-pressed', 'true');
    if (passportQuoteEl) passportQuoteEl.textContent = passportQuotes[btn.dataset.lang] || passportQuotes.pt;
  });
});

// ─── Copy Email Action (live region + repeat announcement support) ───
const copyEmailBtn = document.getElementById('copyEmailBtn');
const copyEmailStatus = document.getElementById('copyEmailStatus');
let copyTimer = null;
let lastCopyAnnouncement = '';

function showCopyFeedback(ok) {
  if (!copyEmailBtn) return;
  clearTimeout(copyTimer);
  copyEmailBtn.removeAttribute('data-copied');
  copyEmailBtn.removeAttribute('data-failed');
  let msg = ok ? dict[currentLang]['close.copied'] : dict[currentLang]['close.copy_failed'];
  if (msg === lastCopyAnnouncement) msg += '\u00A0';
  lastCopyAnnouncement = msg;
  copyEmailBtn.setAttribute(ok ? 'data-copied' : 'data-failed', '');
  if (copyEmailStatus) {
    copyEmailStatus.textContent = '';
    requestAnimationFrame(() => {
      copyEmailStatus.textContent = msg;
    });
  }
  copyTimer = setTimeout(() => {
    copyEmailBtn.removeAttribute('data-copied');
    copyEmailBtn.removeAttribute('data-failed');
    if (copyEmailStatus) copyEmailStatus.textContent = '';
  }, 2200);
}

if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('raphaelramosc@gmail.com');
      showCopyFeedback(true);
    } catch {
      showCopyFeedback(false);
    }
  });
}

// Initial state
try {
  const savedTheme = localStorage.getItem('portfolio_theme');
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');
} catch {
  applyTheme('dark');
}
applyLanguage('pt');
document.documentElement.dataset.appReady = '1';
