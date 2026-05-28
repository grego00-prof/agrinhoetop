/* ============================================================
   AGRINHO 2026 — script.js
   Quiz interativo, sons, partículas, scroll-reveal, dark mode
   ============================================================ */

'use strict';

/* ─── PERGUNTAS DO QUIZ ─────────────────────────────────────── */
const questions = [
  {
    emoji: '💧',
    text: 'Qual prática agrícola ajuda a conservar água e reduzir o desperdício na irrigação?',
    options: [
      'Irrigação por inundação em toda a lavoura',
      'Irrigação por gotejamento diretamente na raiz',
      'Deixar chover naturalmente sem irrigar',
      'Usar mangueiras abertas no campo'
    ],
    correct: 1,
    explanation: 'A irrigação por gotejamento entrega água diretamente na raiz da planta, reduzindo o desperdício em até 60% comparado à inundação.'
  },
  {
    emoji: '🌱',
    text: 'O que é a agricultura orgânica?',
    options: [
      'Agricultura que usa muitos agrotóxicos para aumentar a produção',
      'Cultivo que depende de sementes geneticamente modificadas',
      'Produção de alimentos sem uso de agroquímicos sintéticos, respeitando o equilíbrio natural',
      'Plantar apenas em hortas dentro de cidades'
    ],
    correct: 2,
    explanation: 'A agricultura orgânica evita agroquímicos sintéticos, utilizando práticas naturais que preservam o solo, a água e a biodiversidade.'
  },
  {
    emoji: '🌳',
    text: 'O que é o desmatamento e qual o seu principal impacto?',
    options: [
      'Plantar novas árvores para reflorestamento',
      'A remoção de florestas, causando perda de biodiversidade e agravando o aquecimento global',
      'Um processo natural de renovação das florestas',
      'A colheita controlada de madeira para construção'
    ],
    correct: 1,
    explanation: 'O desmatamento destrói habitats naturais, reduz a biodiversidade, aumenta emissões de CO₂ e acelera as mudanças climáticas.'
  },
  {
    emoji: '♻️',
    text: 'Qual é o objetivo principal da compostagem?',
    options: [
      'Queimar resíduos orgânicos para gerar energia',
      'Transformar resíduos orgânicos em adubo natural para o solo',
      'Misturar lixo reciclável com orgânico',
      'Eliminar insetos do jardim'
    ],
    correct: 1,
    explanation: 'A compostagem transforma restos de alimentos e resíduos orgânicos em adubo rico em nutrientes, reduzindo lixo e melhorando o solo.'
  },
  {
    emoji: '🔋',
    text: 'Qual fonte de energia é considerada renovável e limpa?',
    options: [
      'Petróleo',
      'Carvão mineral',
      'Energia solar',
      'Gás natural'
    ],
    correct: 2,
    explanation: 'A energia solar é renovável porque vem do sol, que é inesgotável, e sua geração não emite gases poluentes ou de efeito estufa.'
  },
  {
    emoji: '🚜',
    text: 'O que é a agricultura de precisão?',
    options: [
      'Plantar em fileiras exatamente retas',
      'Uso de tecnologias como GPS, drones e sensores para otimizar a produção com menor impacto ambiental',
      'Produzir alimentos somente para consumo próprio',
      'Usar apenas ferramentas manuais no campo'
    ],
    correct: 1,
    explanation: 'A agricultura de precisão usa tecnologia para aplicar insumos na quantidade certa, no lugar certo e na hora certa, aumentando eficiência e reduzindo impactos ambientais.'
  },
  {
    emoji: '🏙️',
    text: 'De que forma o campo e a cidade se relacionam de forma interdependente?',
    options: [
      'Não há relação: campo e cidade são completamente independentes',
      'O campo apenas recebe benefícios da cidade, sem contribuir',
      'O campo produz alimentos e matérias-primas que abastece as cidades, enquanto a cidade gera tecnologia, serviços e mercado para o campo',
      'A cidade alimenta o campo com produtos industrializados'
    ],
    correct: 2,
    explanation: 'Campo e cidade são complementares: o campo alimenta a população urbana, enquanto a cidade oferece tecnologia, serviços de saúde, educação e mercado consumidor ao campo.'
  },
  {
    emoji: '🐝',
    text: 'Por que a presença de polinizadores como as abelhas é essencial para a agricultura?',
    options: [
      'Elas produzem mel que serve de adubo',
      'São responsáveis pela polinização de plantas, essencial para a reprodução de grande parte das culturas alimentícias',
      'Afastam pragas dos campos',
      'Não têm relação direta com a produção de alimentos'
    ],
    correct: 1,
    explanation: 'Cerca de 75% das espécies de plantas cultivadas dependem de polinizadores. Sem abelhas, a produção de frutas, verduras e sementes seria drasticamente reduzida.'
  },
  {
    emoji: '💚',
    text: 'O que significa desenvolvimento sustentável?',
    options: [
      'Desenvolver economicamente sem se preocupar com o ambiente',
      'Parar todo desenvolvimento para proteger a natureza',
      'Atender às necessidades do presente sem comprometer a capacidade das gerações futuras de atenderem às suas próprias necessidades',
      'Usar toda a tecnologia disponível para maximizar a produção'
    ],
    correct: 2,
    explanation: 'Desenvolvimento sustentável busca equilibrar crescimento econômico, bem-estar social e preservação ambiental para que as gerações futuras também tenham recursos suficientes.'
  },
  {
    emoji: '🌾',
    text: 'O que é rotação de culturas e qual seu benefício?',
    options: [
      'Plantar a mesma cultura sempre no mesmo local para maximizar a produção',
      'Alternar diferentes tipos de plantas em uma mesma área ao longo do tempo, melhorando o solo e reduzindo pragas',
      'Girar fisicamente o solo para aumentar sua fertilidade',
      'Importar sementes de diferentes países a cada safra'
    ],
    correct: 1,
    explanation: 'A rotação de culturas diversifica os nutrientes extraídos e repostos no solo, quebra ciclos de pragas e doenças e reduz a necessidade de fertilizantes e pesticidas químicos.'
  }
];

/* ─── ESTADO DO QUIZ ────────────────────────────────────────── */
let currentQuestion = 0;
let score = 0;
let userAnswers = [];
let quizActive = false;

/* ─── ÁUDIO (Web Audio API — sem arquivos externos) ─────────── */
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }
    catch(e) { /* sem suporte */ }
  }
  return audioCtx;
}

function playTone(frequency, type, duration, gainVal) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  try {
    const oscillator = ctx.createOscillator();
    const gainNode   = ctx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    oscillator.type = type || 'sine';
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
    gainNode.gain.setValueAtTime(gainVal || 0.15, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch(e) {}
}

function soundCorrect() {
  playTone(523, 'sine', 0.15, 0.2);
  setTimeout(() => playTone(659, 'sine', 0.15, 0.2), 120);
  setTimeout(() => playTone(784, 'sine', 0.2,  0.2), 240);
}

function soundWrong() {
  playTone(330, 'sawtooth', 0.12, 0.15);
  setTimeout(() => playTone(277, 'sawtooth', 0.18, 0.15), 130);
}

function soundComplete() {
  [523,659,784,1047].forEach((f, i) =>
    setTimeout(() => playTone(f, 'sine', 0.3, 0.18), i * 150)
  );
}

/* ─── PARTÍCULAS ────────────────────────────────────────────── */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const emojis = ['🌿','🍃','🌱','🌾','🍀','🌻','💧','⭐','✨'];
  const count = window.innerWidth < 768 ? 8 : 16;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'particle';
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left    = `${Math.random() * 100}%`;
    el.style.animationDuration  = `${8 + Math.random() * 12}s`;
    el.style.animationDelay    = `-${Math.random() * 12}s`;
    el.style.fontSize = `${0.9 + Math.random() * 1.2}rem`;
    container.appendChild(el);
  }
}

/* ─── NAVBAR ────────────────────────────────────────────────── */
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });

  // Fecha ao clicar em um link
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    });
  });
}

/* ─── DARK MODE ─────────────────────────────────────────────── */
function initDarkMode() {
  const btn  = document.getElementById('darkToggle');
  const icon = btn.querySelector('.toggle-icon');
  const html = document.documentElement;

  const saved = localStorage.getItem('agrinho-theme');
  if (saved) {
    html.setAttribute('data-theme', saved);
    icon.textContent = saved === 'dark' ? '☀️' : '🌙';
  }

  btn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    icon.textContent = next === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('agrinho-theme', next);
  });
}

/* ─── SCROLL REVEAL ─────────────────────────────────────────── */
function initScrollReveal() {
  const targets = document.querySelectorAll('.card, .fact-card, .tema-destaque, .section-header');
  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(el => observer.observe(el));
}

/* ─── QUIZ ──────────────────────────────────────────────────── */
const $ = id => document.getElementById(id);

function showBestScore() {
  const best = localStorage.getItem('agrinho-best-score');
  const el   = $('bestScore');
  if (best !== null) {
    el.innerHTML = `Sua melhor pontuação: <strong>${best} / ${questions.length}</strong>`;
  }
}

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  userAnswers = [];
  quizActive = true;

  $('quizStart').classList.add('hidden');
  $('quizResults').classList.add('hidden');
  $('quizGame').classList.remove('hidden');

  renderQuestion();
}

function renderQuestion() {
  const q   = questions[currentQuestion];
  const pct = ((currentQuestion) / questions.length) * 100;

  $('questionCounter').textContent = `Pergunta ${currentQuestion + 1} de ${questions.length}`;
  $('scoreDisplay').textContent    = `Pontos: ${score}`;
  $('progressBar').style.width     = `${pct}%`;
  $('questionEmoji').textContent   = q.emoji;
  $('questionText').textContent    = q.text;

  // Anima o card
  const card = $('questionCard');
  card.style.animation = 'none';
  void card.offsetWidth; // reflow
  card.style.animation = '';

  // Esconde feedback
  $('quizFeedback').classList.add('hidden');

  // Opções
  const grid = $('optionsGrid');
  grid.innerHTML = '';
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className   = 'option-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => selectAnswer(idx));
    grid.appendChild(btn);
  });
}

function selectAnswer(selectedIdx) {
  if (!quizActive) return;

  const q       = questions[currentQuestion];
  const isRight = selectedIdx === q.correct;
  const buttons = $('optionsGrid').querySelectorAll('.option-btn');

  // Desabilita todos
  buttons.forEach(btn => btn.disabled = true);

  // Marca correto e errado
  buttons[q.correct].classList.add('correct');
  if (!isRight) buttons[selectedIdx].classList.add('wrong');

  if (isRight) {
    score++;
    soundCorrect();
  } else {
    soundWrong();
  }

  // Guarda resposta
  userAnswers.push({ questionIdx: currentQuestion, selected: selectedIdx, correct: isRight });

  // Feedback
  const fb = $('quizFeedback');
  $('feedbackIcon').textContent = isRight ? '✅' : '❌';
  $('feedbackMsg').textContent  = isRight
    ? `Correto! ${q.explanation}`
    : `Ops! A resposta certa é: "${q.options[q.correct]}". ${q.explanation}`;

  fb.classList.remove('hidden');
  $('scoreDisplay').textContent = `Pontos: ${score}`;
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    renderQuestion();
  } else {
    endQuiz();
  }
}

function endQuiz() {
  quizActive = false;

  // Salva recorde
  const prevBest = parseInt(localStorage.getItem('agrinho-best-score') || '0', 10);
  if (score > prevBest) localStorage.setItem('agrinho-best-score', score);

  $('quizGame').classList.add('hidden');
  $('quizResults').classList.remove('hidden');

  // Progresso 100%
  $('progressBar').style.width = '100%';

  // Troféu e título
  const pct = score / questions.length;
  let trophy, title, subtitle, stars;

  if (pct === 1) {
    trophy = '🏆'; title = 'Perfeito! Mestre da Sustentabilidade!';
    subtitle = 'Você acertou todas as questões! Você é um verdadeiro guardião do meio ambiente!';
    stars = '⭐⭐⭐⭐⭐';
  } else if (pct >= 0.8) {
    trophy = '🥇'; title = 'Excelente! Quase perfeito!';
    subtitle = 'Você conhece muito sobre sustentabilidade e agricultura. Continue assim!';
    stars = '⭐⭐⭐⭐';
  } else if (pct >= 0.6) {
    trophy = '🥈'; title = 'Muito Bem! Bom desempenho!';
    subtitle = 'Você tem bons conhecimentos sobre o tema. Explore as curiosidades para aprender mais!';
    stars = '⭐⭐⭐';
  } else if (pct >= 0.4) {
    trophy = '🌱'; title = 'Continue Aprendendo!';
    subtitle = 'Cada pergunta é uma semente de conhecimento. Tente novamente e cresça mais!';
    stars = '⭐⭐';
  } else {
    trophy = '📚'; title = 'Hora de Estudar!';
    subtitle = 'A jornada do aprendizado começa com uma única semente. Tente novamente!';
    stars = '⭐';
  }

  $('resultTrophy').textContent  = trophy;
  $('resultTitle').textContent   = title;
  $('resultSubtitle').textContent = subtitle;
  $('resultScoreBig').textContent = `${score} / ${questions.length}`;
  $('resultStars').textContent   = stars;

  soundComplete();
  buildReview();
}

function buildReview() {
  const list = $('reviewList');
  list.innerHTML = '';

  userAnswers.forEach(ans => {
    const q   = questions[ans.questionIdx];
    const div = document.createElement('div');
    div.className = `review-item ${ans.correct ? 'ok' : 'fail'}`;
    div.innerHTML = `
      <span class="review-icon">${ans.correct ? '✅' : '❌'}</span>
      <div>
        <div class="review-q">${q.text}</div>
        <div class="review-a">${ans.correct
          ? `Sua resposta: <span>${q.options[ans.selected]}</span>`
          : `Correto: <span>${q.options[q.correct]}</span>`
        }</div>
      </div>
    `;
    list.appendChild(div);
  });
}

function initQuiz() {
  showBestScore();

  $('startQuizBtn').addEventListener('click', startQuiz);
  $('nextBtn').addEventListener('click', nextQuestion);
  $('restartBtn').addEventListener('click', () => {
    $('quizResults').classList.add('hidden');
    $('quizStart').classList.remove('hidden');
    showBestScore();
  });
}

/* ─── ACTIVE NAV LINK (scroll spy) ─────────────────────────── */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const target = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (target) target.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
}

/* ─── CARD STAGGER ANIMATION ────────────────────────────────── */
function initCardAnimations() {
  const cards = document.querySelectorAll('.card[data-delay]');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.getAttribute('data-delay'), 10) * 80;
        entry.target.style.animationDelay = `${delay}ms`;
        entry.target.style.animationName  = 'cardReveal';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(c => obs.observe(c));
}

/* ─── INICIALIZAÇÃO ─────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  initNavbar();
  initDarkMode();
  initScrollReveal();
  initCardAnimations();
  initQuiz();
  initScrollSpy();

  // Ativar AudioContext no primeiro toque/clique (mobile)
  document.addEventListener('click', () => getAudioCtx(), { once: true });
});
