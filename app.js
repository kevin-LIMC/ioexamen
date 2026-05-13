/* ─────────────────────────────────────────────────────────
   TUTOR IO — app.js
   ───────────────────────────────────────────────────────── */

// ── STATE ─────────────────────────────────────────────────
const state = {
  topic: 'inventarios',
  mode: 'ejercicio',
  currentQuestion: '',
  scoreCorrect: 0,
  scoreTotal: 0,
  sidebarOpen: window.innerWidth > 680,
};

// ── TOPIC DATA ─────────────────────────────────────────────
const TOPICS = {
  inventarios: {
    label: 'Inventarios',
    title: 'Inventarios',
    context: `Modelos de Inventarios:

EOQ (Cantidad Económica a Pedir):
  Q* = sqrt(2*D*Co / Ch)
  TC = (Q*/2)*Ch + (D/Q*)*Co
  r = d * m  (punto de reorden)
  T = (t * Q*) / D  (tiempo del ciclo)
  Ch = I*C  (costo de posesión)

Descuentos por cantidad:
  TC = (Q*/2)*Ch + (D/Q*)*Co + D*C

Inventario con escasez planeada:
  Q* = sqrt(2DCo/Ch * (Ch+Cb)/Cb)
  S* = Q* * (Ch/(Ch+Cb))
  TC = (Q*-S*)²Ch/(2Q*) + DCo/Q* + S*²Cb/(2Q*)

Lote Económico de Producción:
  Q* = sqrt(2DCo / ((1-D/P)*Ch))
  Nivel máx = (1-D/P)*Q*

Modelo un periodo (probabilístico):
  P(demanda ≤ Q*) = Cu / (Cu + Co)
  Si P ≤ 0.5: Q* = μ - zσ
  Si P > 0.5: Q* = μ + zσ

Punto de pedido probabilístico:
  r = μ + z*σ
  Existencia de seguridad = r - μ`,
    formulas: [
      { title: 'EOQ básico', code: 'Q* = √(2·D·Co / Ch)\nTC = Q*/2·Ch + D/Q*·Co\nr = d·m  (punto de reorden)\nT = t·Q* / D  (ciclo)' },
      { title: 'Escasez planeada', code: 'Q* = √(2DCo/Ch · (Ch+Cb)/Cb)\nS* = Q* · Ch/(Ch+Cb)' },
      { title: 'Lote de producción', code: 'Q* = √(2DCo / ((1-D/P)·Ch))\nNivel máx = (1-D/P)·Q*' },
      { title: 'Probabilístico', code: 'P(X ≤ Q*) = Cu/(Cu+Co)\nQ* = μ ± zσ\nr = μ + zσ' },
    ]
  },
  sensibilidad: {
    label: 'Análisis de Sensibilidad',
    title: 'Análisis de Sensibilidad',
    context: `Análisis de Sensibilidad (Método Simplex):

Solución óptima revisada:
  XB = B⁻¹ · b*  ≥ 0  →  sigue siendo óptima

Donde:
  B⁻¹ = matriz base de la última iteración del Simplex
  b*   = nuevos valores del lado derecho (RHS)
  XB   = valores de las variables básicas

Z óptima = sustituir XB en la función objetivo

Uso práctico:
- Cambiar coeficientes de la FO sin resolver de cero
- Cambiar valores de restricciones (RHS)
- Analizar rangos de optimalidad y factibilidad
- Si XB < 0 para algún valor → la solución dejó de ser factible`,
    formulas: [
      { title: 'Revisión de optimalidad', code: 'XB = B⁻¹ · b*  ≥  0' },
      { title: 'Nueva función objetivo', code: 'Z* = c_B · XB\ndonde c_B = coeficientes FO de\nvariables básicas' },
    ]
  },
  nolineal: {
    label: 'Prog. No Lineal',
    title: 'Programación No Lineal',
    context: `Programación No Lineal — Maximización de ganancia:

Ganancia:  G(x,y) = Ingreso - Costo
           = Px·x + Py·y - C(x,y)

Condiciones de primer orden (CPO):
  ∂G/∂x = 0   →   ecuación 1
  ∂G/∂y = 0   →   ecuación 2

Resolver el sistema lineal resultante para (x*, y*)

Verificar máximo (condición de segundo orden):
  Hessiana H = [∂²G/∂x²    ∂²G/∂x∂y ]
               [∂²G/∂y∂x   ∂²G/∂y²  ]
  
  Es máximo si:
    ∂²G/∂x² < 0   y   det(H) > 0

Ganancia máxima:  G* = G(x*, y*)`,
    formulas: [
      { title: 'Ganancia', code: 'G(x,y) = Px·x + Py·y - C(x,y)' },
      { title: 'Condiciones de 1er orden', code: '∂G/∂x = 0\n∂G/∂y = 0\n→ Resolver sistema' },
      { title: 'Condición de 2do orden', code: 'Hessiana: ∂²G/∂x² < 0\ny det(H) > 0 → máximo' },
    ]
  },
  espera: {
    label: 'Líneas de Espera',
    title: 'Líneas de Espera',
    context: `Modelos de Líneas de Espera:

═══ M/M/1 — Un solo canal ═══
  Condición: μ > λ
  P₀ = 1 - λ/μ               (sistema vacío)
  Lq = λ²/[μ(μ-λ)]           (clientes en cola)
  L  = Lq + λ/μ              (clientes en sistema)
  Wq = Lq/λ                  (tiempo en cola)
  W  = Wq + 1/μ              (tiempo en sistema)
  Pw = λ/μ                   (prob. de esperar)
  Pn = (λ/μ)ⁿ · P₀           (n clientes en sistema)

═══ M/M/k — Canales múltiples ═══
  Condición: k·μ > λ
  P₀ = 1 / [Σ(λ/μ)ⁿ/n! + (λ/μ)ᵏ/k! · kμ/(kμ-λ)]
  Lq = (λ/μ)ᵏ·λμ / [(k-1)!·(kμ-λ)²] · P₀
  L  = Lq + λ/μ
  Wq = Lq/λ
  W  = Wq + 1/μ
  Pw = 1/k! · (λ/μ)ᵏ · kμ/(kμ-λ) · P₀

═══ Análisis Económico ═══
  TC = Cw·L + Cs·k
  Elegir k que minimice TC`,
    formulas: [
      { title: 'M/M/1 — Un canal', code: 'P₀=1-λ/μ\nLq=λ²/[μ(μ-λ)]\nL=Lq+λ/μ\nWq=Lq/λ\nW=Wq+1/μ\nPw=λ/μ' },
      { title: 'M/M/k — Multi canal', code: 'Lq=(λ/μ)ᵏ·λμ/[(k-1)!(kμ-λ)²]·P₀\nL=Lq+λ/μ\nPw=1/k!·(λ/μ)ᵏ·kμ/(kμ-λ)·P₀' },
      { title: 'Costo total', code: 'TC = Cw·L + Cs·k\n→ minimizar sobre k' },
    ]
  },
  markov: {
    label: 'Procesos de Markov',
    title: 'Procesos de Markov',
    context: `Procesos de Markov — Cadenas de Markov:

Matriz de transición P:
  - Filas = estado origen
  - Columnas = estado destino
  - Cada fila suma 1

Estado en n periodos:
  π(n) = π(0) · Pⁿ

Estado estable (fórmula directa, 2 estados):
  π₁ = p₂₁ / (p₁₂ + p₂₁)
  π₂ = p₁₂ / (p₁₂ + p₂₁)
  donde p₁₂ = prob. de pasar del estado 1 al 2

Estado estable (sistema de ecuaciones):
  π·P = π
  Σπᵢ = 1
  Resolver el sistema sustituyendo πₙ = 1 - Σπᵢ

Efecto de campaña:
  Nueva P' → nuevo estado estable π'
  Si π'₁ > π₁ → campaña exitosa para estado 1`,
    formulas: [
      { title: 'Estado en n periodos', code: 'π(n) = π(0) · Pⁿ' },
      { title: 'Estado estable (2 estados)', code: 'π₁ = p₂₁ / (p₁₂ + p₂₁)\nπ₂ = p₁₂ / (p₁₂ + p₂₁)' },
      { title: 'Sistema general', code: 'πP = π\nΣπᵢ = 1\n→ resolver sistema' },
    ]
  },
  proyectos: {
    label: 'Adm. de Proyectos',
    title: 'Adm. de Proyectos (PERT/CPM)',
    context: `Administración de Proyectos — PERT / CPM:

Red de actividades:
  - Nodos = eventos (inicio/fin de actividades)
  - Arcos = actividades con duración

Tiempos:
  Tiempo temprano (TE): más pronto que puede ocurrir un evento
  Tiempo tardío (TT): más tarde que puede ocurrir sin retrasar el proyecto

Holgura total de una actividad:
  H = TT(j) - TE(i) - duración(i→j)

Ruta crítica:
  Camino más largo de inicio a fin
  Actividades con H = 0 son críticas

PERT — 3 estimaciones de tiempo:
  t_e = (a + 4m + b) / 6
  σ²  = ((b - a) / 6)²
  donde a=optimista, m=más probable, b=pesimista

Probabilidad de cumplir fecha T:
  Z = (T - Σt_e_ruta_crítica) / √(Σσ²_ruta_crítica)
  Buscar P(Z) en tabla normal estándar`,
    formulas: [
      { title: 'Tiempo esperado PERT', code: 'tₑ = (a + 4m + b) / 6\nσ² = ((b-a)/6)²' },
      { title: 'Holgura', code: 'H = TT(j) - TE(i) - dur(i→j)\nH = 0 → actividad crítica' },
      { title: 'Probabilidad de cumplimiento', code: 'Z = (T - ΣtₑRC) / √(Σσ²RC)\n→ buscar en tabla Z' },
    ]
  },
};

// ── MOTOR LOCAL (sin API externa) ──────────────────────────
function rndInt(lo, hi) {
  return lo + Math.floor(Math.random() * (hi - lo + 1));
}

function fmt(n, d = 2) {
  const p = 10 ** d;
  return String(Math.round(n * p) / p);
}

function fact(n) {
  if (n <= 1) return 1;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function genInventarios() {
  const D = rndInt(1500, 9000);
  const Co = rndInt(35, 180);
  const Ch = rndInt(2, 12) / 4;
  const Q = Math.sqrt((2 * D * Co) / Ch);
  const TC = (Q / 2) * Ch + (D / Q) * Co;
  const enun = `Un almacén tiene demanda anual D = ${fmt(D, 0)} unidades, costo por pedido Co = $${fmt(Co, 0)} y costo anual de mantener una unidad Ch = $${fmt(Ch, 2)} por unidad y año (modelo EOQ clásico, sin faltantes ni descuentos). Calcula la cantidad económica de pedido Q* y el costo total anual relevante TC de esa política.`;
  const sol = `Datos: D=${D}, Co=${Co}, Ch=${Ch}.
Q* = √(2·D·Co/Ch) = √(2·${D}·${Co}/${fmt(Ch, 2)}) = ${fmt(Q, 2)} unidades por pedido.
TC = (Q*/2)·Ch + (D/Q*)·Co = (${fmt(Q, 2)}/2)·${fmt(Ch, 2)} + (${D}/${fmt(Q, 2)})·${Co} = $${fmt(TC, 2)} al año (aprox.).`;
  return `${enun}\n\nSOLUCION:\n${sol}`;
}

function genSensibilidad() {
  const b1 = rndInt(80, 200);
  const delta = rndInt(-15, 20);
  const inv05 = rndInt(20, 60) / 100;
  const xb = b1 + inv05 * delta;
  const enun = `En la última tabla simplex, el RHS revisado de una fila se escribe b*₁ = ${b1} + ${fmt(inv05, 2)}·Δ (Δ en unidades de variación). Si Δ = ${delta}, calcula el valor numérico de XB₁ en esa fila.`;
  const sol = `Sustitución: XB₁ = ${b1} + ${fmt(inv05, 2)}·(${delta}) = ${fmt(xb, 2)}. Si todas las variables básicas revisadas siguen ≥ 0, la base actual sigue siendo factible; si alguna pasa a negativa, conviene dual simplex o nuevos pivoteos.`;
  return `${enun}\n\nSOLUCION:\n${sol}`;
}

function genNolineal() {
  const a = rndInt(20, 60);
  const b = rndInt(16, 48);
  const xs = a / 2;
  const ys = b / 2;
  const Gs = a * xs + b * ys - xs * xs - ys * ys;
  const enun = `La ganancia (miles de $) es G(x,y) = ${a}x + ${b}y - x² - y², con x,y ≥ 0. Halla el punto estacionario (x*, y*) por condiciones de primer orden y el valor G*.`;
  const sol = `∂G/∂x = ${a} - 2x = 0 → x* = ${fmt(xs, 2)}.
∂G/∂y = ${b} - 2y = 0 → y* = ${fmt(ys, 2)}.
G* = ${a}·${fmt(xs, 2)} + ${b}·${fmt(ys, 2)} - ${fmt(xs, 2)}² - ${fmt(ys, 2)}² = ${fmt(Gs, 2)} (miles $). En problemas de examen conviene verificar con la Hessiana si es máximo.`;
  return `${enun}\n\nSOLUCION:\n${sol}`;
}

function genEspera() {
  const lam = rndInt(2, 7);
  const mu = lam + rndInt(2, 8);
  const Lq = (lam * lam) / (mu * (mu - lam));
  const L = Lq + lam / mu;
  const Wq = Lq / lam;
  const W = Wq + 1 / mu;
  const P0 = 1 - lam / mu;
  const enun = `Cola M/M/1 con λ = ${lam} clientes/hora y μ = ${mu} clientes/hora. Calcula P₀, Lq, L, Wq y W (tiempos en horas).`;
  const sol = `P₀ = 1 - λ/μ = ${fmt(P0, 4)}.
Lq = λ²/(μ(μ-λ)) = ${fmt(Lq, 4)} clientes en cola.
L = Lq + λ/μ = ${fmt(L, 4)} en el sistema.
Wq = Lq/λ = ${fmt(Wq, 4)} h.
W = Wq + 1/μ = ${fmt(W, 4)} h.`;
  return `${enun}\n\nSOLUCION:\n${sol}`;
}

function genMarkov() {
  const p12 = rndInt(15, 45) / 100;
  const p21 = rndInt(10, 40) / 100;
  const pi1 = p21 / (p12 + p21);
  const pi2 = p12 / (p12 + p21);
  const enun = `Cadena de 2 estados: de 1 a 2 con probabilidad ${fmt(p12, 2)} y de 2 a 1 con probabilidad ${fmt(p21, 2)} por periodo. Calcula las probabilidades de estado estable π₁ y π₂.`;
  const sol = `π₁ = p₂₁/(p₁₂+p₂₁) = ${fmt(pi1, 4)}.
π₂ = p₁₂/(p₁₂+p₂₁) = ${fmt(pi2, 4)} (comprueba que suman 1).`;
  return `${enun}\n\nSOLUCION:\n${sol}`;
}

function genProyectos() {
  const a = rndInt(2, 8);
  const m = rndInt(6, 14);
  const b = rndInt(14, 28);
  const te = (a + 4 * m + b) / 6;
  const varPERT = ((b - a) / 6) ** 2;
  const enun = `Actividad PERT: optimista a = ${a} sem., más probable m = ${m} sem., pesimista b = ${b} sem. Calcula el tiempo esperado tₑ y la varianza σ².`;
  const sol = `tₑ = (a + 4m + b)/6 = (${a}+4·${m}+${b})/6 = ${fmt(te, 2)} semanas.
σ² = ((b-a)/6)² = ${fmt(varPERT, 4)} sem².`;
  return `${enun}\n\nSOLUCION:\n${sol}`;
}

function generateLocalExercise(topic) {
  switch (topic) {
    case 'inventarios': return genInventarios();
    case 'sensibilidad': return genSensibilidad();
    case 'nolineal': return genNolineal();
    case 'espera': return genEspera();
    case 'markov': return genMarkov();
    case 'proyectos': return genProyectos();
    default: return genInventarios();
  }
}

function generateLocalExplanation(topic) {
  const t = TOPICS[topic];
  return `${t.title} — guía de estudio (modo local)\n\n${t.context}\n\nSugerencia: alterna Ejercicio y Formulario en este tema para practicar con números y repasar fórmulas.`;
}

function generateLocalFlashcard(topic) {
  const t = TOPICS[topic];
  const f = pick(t.formulas);
  return `FRENTE: En ${t.label}, ¿qué resume "${f.title}" y cuándo lo aplicarías?
REVERSO:
${f.code}
EJEMPLO: Genera un ejercicio numérico y contrasta tu procedimiento con la solución de referencia.
RECUERDA: Escribe la fórmula de memoria y comprueba con el modo Formulario.`;
}

function buildLocalContent() {
  if (state.mode === 'ejercicio' || state.mode === 'formulario') {
    return generateLocalExercise(state.topic);
  }
  if (state.mode === 'explicacion') {
    return generateLocalExplanation(state.topic);
  }
  if (state.mode === 'flashcard') {
    return generateLocalFlashcard(state.topic);
  }
  return generateLocalExercise(state.topic);
}

const LOCAL_HINTS = {
  inventarios: 'En EOQ: identifica D, Co y Ch; luego Q* = √(2·D·Co/Ch) y TC = (Q*/2)·Ch + (D/Q*)·Co.',
  sensibilidad: 'Sustituye Δ (o el nuevo RHS) en la expresión de la fila básica y revisa si el resultado sigue siendo factible.',
  nolineal: 'Deriva G respecto a cada variable, iguala a cero y resuelve el sistema resultante.',
  espera: 'Comprueba λ < μ; usa P₀ = 1 - λ/μ y Lq = λ²/(μ(μ-λ)).',
  markov: 'Estado estable (2 estados): π₁ = p₂₁/(p₁₂+p₂₁), π₂ = 1 - π₁.',
  proyectos: 'PERT: tₑ = (a+4m+b)/6 y σ² = ((b-a)/6)².',
};

function extractNumbers(str) {
  const m = str.match(/-?\d+(?:[.,]\d+)?/g);
  if (!m) return [];
  return m.map(s => parseFloat(s.replace(',', '.'))).filter(n => !Number.isNaN(n));
}

function numbersClose(a, s) {
  if (s === 0) return Math.abs(a) < 0.25;
  return Math.abs(a - s) <= Math.max(0.05 * Math.abs(s), 0.35);
}

function localGrade(studentAns, fullText) {
  const solPart = fullText.split('SOLUCION:')[1]?.trim() || '';
  const solNums = extractNumbers(solPart);
  const ansNums = extractNumbers(studentAns);
  if (!ansNums.length) {
    return {
      cls: 'info',
      text: 'Añade valores numéricos en tu respuesta para compararlos automáticamente con la referencia.\n\nSolución de referencia:\n' + solPart,
    };
  }
  const matches = solNums.filter(s => ansNums.some(a => numbersClose(a, s)));
  const need = Math.max(1, Math.ceil(solNums.length * 0.45));
  const good = solNums.length > 0 && matches.length >= need;
  let cls = 'wrong';
  if (good) cls = 'correct';
  else if (matches.length >= 1) cls = 'info';
  const verdict = good ? 'CORRECTA (coincidencia numérica)' : matches.length ? 'PARCIALMENTE CORRECTA' : 'INCORRECTA o incompleta';
  const fb = `Evaluación automática (sin IA): ${verdict}. Valores cercanos detectados: ${matches.length} de ${solNums.length} números de la solución.\n\nSolución de referencia:\n${solPart}`;
  return { cls, text: fb, good };
}

// ── DOM REFS ───────────────────────────────────────────────
const $ = id => document.getElementById(id);
const sidebar     = $('sidebar');
const overlay     = $('overlay');
const menuBtn     = $('menu-btn');
const sidebarClose = $('sidebar-close');
const topbarTitle = $('topbar-title');
const cardTag     = $('card-tag');
const cardBody    = $('card-body');
const answerSection = $('answer-section');
const answerTA    = $('answer-textarea');
const feedbackBox = $('feedback-box');
const btnGen      = $('btn-gen');
const btnCheck    = $('btn-check');
const btnHint     = $('btn-hint');
const btnNext     = $('btn-next');
const loadingOvl  = $('loading-overlay');
const loaderText  = $('loader-text');
const toastEl     = $('toast');
const scoreCorrect = $('score-correct');
const scoreTotal   = $('score-total');
const formulasPanel = $('formulas-panel');
const formulaContent = $('formula-content');
const contentWrapper = document.querySelector('.content-wrapper');

// ── INIT ───────────────────────────────────────────────────
if (window.innerWidth <= 680) {
  state.sidebarOpen = false;
  sidebar.classList.remove('open');
  document.querySelector('.main').classList.add('full');
}

// ── SIDEBAR TOGGLE ─────────────────────────────────────────
function openSidebar() {
  if (window.innerWidth <= 680) {
    sidebar.classList.add('open');
    overlay.classList.add('visible');
  } else {
    sidebar.classList.remove('hidden');
    document.querySelector('.main').classList.remove('full');
  }
}

function closeSidebar() {
  if (window.innerWidth <= 680) {
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
  } else {
    sidebar.classList.add('hidden');
    document.querySelector('.main').classList.add('full');
  }
}

menuBtn.addEventListener('click', () => {
  const isOpen = window.innerWidth <= 680
    ? sidebar.classList.contains('open')
    : !sidebar.classList.contains('hidden');
  isOpen ? closeSidebar() : openSidebar();
});
sidebarClose.addEventListener('click', closeSidebar);
overlay.addEventListener('click', closeSidebar);

// ── TOPIC SWITCHING ────────────────────────────────────────
document.getElementById('topic-list').addEventListener('click', e => {
  const item = e.target.closest('[data-topic]');
  if (!item) return;
  state.topic = item.dataset.topic;
  document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n === item));
  topbarTitle.textContent = TOPICS[state.topic].title;
  if (state.mode === 'calculadora') {
    updateTag();
    if (window.innerWidth <= 680) closeSidebar();
    return;
  }
  resetCard();
  if (window.innerWidth <= 680) closeSidebar();
});

// ── MODE SWITCHING ─────────────────────────────────────────
document.querySelector('.mode-bar').addEventListener('click', e => {
  const btn = e.target.closest('[data-mode]');
  if (!btn) return;
  state.mode = btn.dataset.mode;
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b === btn));
  resetCard();

  if (state.mode === 'formulario') {
    showFormulas();
  } else if (state.mode !== 'calculadora') {
    formulasPanel.style.display = 'none';
    contentWrapper.classList.remove('with-panel');
  }
});

// ── CARD TAG ───────────────────────────────────────────────
function updateTag() {
  const modeLabels = {
    ejercicio: 'Ejercicio',
    explicacion: 'Explicación',
    flashcard: 'Flashcard',
    formulario: 'Formulario',
    calculadora: 'Calculadoras',
  };
  cardTag.textContent = `${TOPICS[state.topic].label} · ${modeLabels[state.mode]}`;
}

// ── RESET CARD ─────────────────────────────────────────────
function resetCard() {
  state.currentQuestion = '';
  const cardActionsEl = document.querySelector('.card-actions');
  cardActionsEl.style.display = '';
  contentWrapper.classList.remove('calc-mode-wide');

  if (state.mode === 'calculadora') {
    showCalculadora();
    return;
  }

  cardBody.innerHTML = `
    <div class="empty-state">
      <div class="empty-icon">Σ</div>
      <p>Presiona <strong>Generar</strong> para comenzar</p>
    </div>`;
  answerSection.style.display = 'none';
  feedbackBox.style.display = 'none';
  btnCheck.style.display = 'none';
  btnHint.style.display = 'none';
  btnNext.style.display = 'none';
  answerTA.value = '';
  updateTag();
}

// ── FORMULAS PANEL ─────────────────────────────────────────
function showFormulas() {
  const t = TOPICS[state.topic];
  formulaContent.innerHTML = `<h3>${t.title}</h3>` +
    t.formulas.map(f => `
      <div class="formula-block">
        <h4>${f.title}</h4>
        <div class="formula-code">${f.code}</div>
      </div>`).join('');
  formulasPanel.style.display = 'block';
  contentWrapper.classList.add('with-panel');
  cardBody.innerHTML = `<div class="empty-state"><p>Consulta las fórmulas a la derecha</p><p class="empty-hint">Presiona Generar para practicar con ellas</p></div>`;
  btnCheck.style.display = 'none';
  btnHint.style.display = 'none';
  btnNext.style.display = 'none';
  answerSection.style.display = 'none';
  feedbackBox.style.display = 'none';
}

function calcInput(id) {
  const el = document.getElementById(id);
  if (!el) return 0;
  const raw = String(el.value).trim().replace(',', '.');
  if (raw === '' || raw === '-') return 0;
  const n = parseFloat(raw);
  return Number.isFinite(n) ? n : 0;
}

function calcSet(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function refreshCalculadoraOutputs() {
  const D = calcInput('calc-eoq-d');
  const Co = calcInput('calc-eoq-co');
  const Ch = calcInput('calc-eoq-ch');
  if (D > 0 && Co > 0 && Ch > 0) {
    const Q = Math.sqrt((2 * D * Co) / Ch);
    const TC = (Q / 2) * Ch + (D / Q) * Co;
    calcSet('calc-out-eoq', `Q* = ${fmt(Q, 2)} u.\nTC = $${fmt(TC, 2)}`);
  } else {
    calcSet('calc-out-eoq', 'Introduce D, Co y Ch > 0');
  }

  const lam = calcInput('calc-mm1-l');
  const mu = calcInput('calc-mm1-m');
  if (mu > lam && lam > 0 && mu > 0) {
    const P0 = 1 - lam / mu;
    const Lq = (lam * lam) / (mu * (mu - lam));
    const L = Lq + lam / mu;
    const Wq = Lq / lam;
    const W = Wq + 1 / mu;
    calcSet('calc-out-mm1', `P₀ = ${fmt(P0, 4)}\nLq = ${fmt(Lq, 4)}\nL = ${fmt(L, 4)}\nWq = ${fmt(Wq, 4)} h\nW = ${fmt(W, 4)} h`);
  } else {
    calcSet('calc-out-mm1', lam > 0 && mu > 0 ? 'Requiere μ > λ' : 'Introduce λ, μ > 0');
  }

  let k = Math.floor(calcInput('calc-mmk-k'));
  if (!Number.isFinite(k) || k < 1) k = 1;
  if (k > 20) k = 20;
  const lamk = calcInput('calc-mmk-l');
  const muk = calcInput('calc-mmk-m');
  if (k * muk > lamk && lamk > 0 && muk > 0) {
    const rho = lamk / muk;
    let sum = 0;
    for (let n = 0; n < k; n++) sum += Math.pow(rho, n) / fact(n);
    const tail = (Math.pow(rho, k) / fact(k)) * ((k * muk) / (k * muk - lamk));
    const P0k = 1 / (sum + tail);
    const Lqk = P0k * (Math.pow(rho, k) * lamk * muk) / (fact(k - 1) * (k * muk - lamk) ** 2);
    const Lk = Lqk + lamk / muk;
    const Wqk = Lqk / lamk;
    const Wk = Wqk + 1 / muk;
    calcSet('calc-out-mmk', `P₀ = ${fmt(P0k, 5)}\nLq = ${fmt(Lqk, 4)}\nL = ${fmt(Lk, 4)}\nWq = ${fmt(Wqk, 4)} h\nW = ${fmt(Wk, 4)} h`);
  } else {
    calcSet('calc-out-mmk', 'Requiere k·μ > λ y valores > 0');
  }

  const p12 = calcInput('calc-mk-p12');
  const p21 = calcInput('calc-mk-p21');
  if (p12 > 0 && p21 > 0 && p12 < 1 && p21 < 1) {
    const s = p12 + p21;
    const pi1 = p21 / s;
    const pi2 = p12 / s;
    calcSet('calc-out-mk', `π₁ = ${fmt(pi1, 4)}\nπ₂ = ${fmt(pi2, 4)}\nπ₁+π₂ = ${fmt(pi1 + pi2, 4)}`);
  } else {
    calcSet('calc-out-mk', 'p₁₂ y p₂₁ entre 0 y 1 (excl. 0)');
  }

  const a = calcInput('calc-pert-a');
  const m = calcInput('calc-pert-m');
  const b = calcInput('calc-pert-b');
  if (b > a && m >= a && m <= b) {
    const te = (a + 4 * m + b) / 6;
    const va = ((b - a) / 6) ** 2;
    calcSet('calc-out-pert', `tₑ = ${fmt(te, 2)} sem\nσ² = ${fmt(va, 4)} sem²`);
  } else {
    calcSet('calc-out-pert', 'Requiere a ≤ m ≤ b y b > a');
  }

  const na = calcInput('calc-nl-a');
  const nb = calcInput('calc-nl-b');
  if (na > 0 && nb > 0) {
    const xs = na / 2;
    const ys = nb / 2;
    const Gs = na * xs + nb * ys - xs * xs - ys * ys;
    calcSet('calc-out-nl', `x* = ${fmt(xs, 2)}\ny* = ${fmt(ys, 2)}\nG* = ${fmt(Gs, 2)}`);
  } else {
    calcSet('calc-out-nl', 'Introduce a y b > 0\n(G = ax + by − x² − y²)');
  }

  const sb = calcInput('calc-sens-b');
  const sk = calcInput('calc-sens-k');
  const sd = calcInput('calc-sens-d');
  calcSet('calc-out-sens', `XB = ${fmt(sb + sk * sd, 4)}`);
}

function showCalculadora() {
  formulasPanel.style.display = 'none';
  contentWrapper.classList.remove('with-panel');
  contentWrapper.classList.add('calc-mode-wide');
  feedbackBox.style.display = 'none';
  answerSection.style.display = 'none';
  document.querySelector('.card-actions').style.display = 'none';
  btnCheck.style.display = 'none';
  btnHint.style.display = 'none';
  btnNext.style.display = 'none';

  cardBody.innerHTML = `
<div class="calc-hub-intro">Escribe o ajusta los valores: los resultados se recalculan al instante. Úsalas junto a <strong>Ejercicio</strong> o <strong>Formulario</strong>.</div>
<div class="calc-grid">
  <div class="calc-mini">
    <h3 class="calc-mini-title">EOQ</h3>
    <p class="calc-mini-desc">Q* = √(2DC₀/Cₕ), TC = (Q*/2)Cₕ + (D/Q*)C₀</p>
    <div class="calc-field"><label for="calc-eoq-d">D (u/año)</label><input id="calc-eoq-d" type="number" step="any" inputmode="decimal" placeholder="5000" class="calc-inp" /></div>
    <div class="calc-field"><label for="calc-eoq-co">C₀ ($/pedido)</label><input id="calc-eoq-co" type="number" step="any" placeholder="80" class="calc-inp" /></div>
    <div class="calc-field"><label for="calc-eoq-ch">Cₕ ($/u·año)</label><input id="calc-eoq-ch" type="number" step="any" placeholder="2.5" class="calc-inp" /></div>
    <div class="calc-out-block" id="calc-out-eoq"></div>
  </div>
  <div class="calc-mini">
    <h3 class="calc-mini-title">M/M/1</h3>
    <p class="calc-mini-desc">Un servidor, cola infinita (μ > λ)</p>
    <div class="calc-field"><label for="calc-mm1-l">λ</label><input id="calc-mm1-l" type="number" step="any" placeholder="4" class="calc-inp" /></div>
    <div class="calc-field"><label for="calc-mm1-m">μ</label><input id="calc-mm1-m" type="number" step="any" placeholder="7" class="calc-inp" /></div>
    <div class="calc-out-block" id="calc-out-mm1"></div>
  </div>
  <div class="calc-mini">
    <h3 class="calc-mini-title">M/M/k</h3>
    <p class="calc-mini-desc">k servidores idénticos (k·μ > λ)</p>
    <div class="calc-field"><label for="calc-mmk-l">λ</label><input id="calc-mmk-l" type="number" step="any" placeholder="10" class="calc-inp" /></div>
    <div class="calc-field"><label for="calc-mmk-m">μ (c/u)</label><input id="calc-mmk-m" type="number" step="any" placeholder="4" class="calc-inp" /></div>
    <div class="calc-field"><label for="calc-mmk-k">k</label><input id="calc-mmk-k" type="number" step="1" min="1" max="20" placeholder="3" class="calc-inp" /></div>
    <div class="calc-out-block" id="calc-out-mmk"></div>
  </div>
  <div class="calc-mini">
    <h3 class="calc-mini-title">Markov (2 estados)</h3>
    <p class="calc-mini-desc">π₁ = p₂₁/(p₁₂+p₂₁)</p>
    <div class="calc-field"><label for="calc-mk-p12">p₁₂</label><input id="calc-mk-p12" type="number" step="any" placeholder="0.3" class="calc-inp" /></div>
    <div class="calc-field"><label for="calc-mk-p21">p₂₁</label><input id="calc-mk-p21" type="number" step="any" placeholder="0.25" class="calc-inp" /></div>
    <div class="calc-out-block" id="calc-out-mk"></div>
  </div>
  <div class="calc-mini">
    <h3 class="calc-mini-title">PERT</h3>
    <p class="calc-mini-desc">tₑ = (a+4m+b)/6, σ² = ((b−a)/6)²</p>
    <div class="calc-field"><label for="calc-pert-a">a (optimista)</label><input id="calc-pert-a" type="number" step="any" placeholder="5" class="calc-inp" /></div>
    <div class="calc-field"><label for="calc-pert-m">m</label><input id="calc-pert-m" type="number" step="any" placeholder="11" class="calc-inp" /></div>
    <div class="calc-field"><label for="calc-pert-b">b (pesimista)</label><input id="calc-pert-b" type="number" step="any" placeholder="20" class="calc-inp" /></div>
    <div class="calc-out-block" id="calc-out-pert"></div>
  </div>
  <div class="calc-mini">
    <h3 class="calc-mini-title">No lineal (cuadrática)</h3>
    <p class="calc-mini-desc">G = ax + by − x² − y², máximo en x*=a/2, y*=b/2</p>
    <div class="calc-field"><label for="calc-nl-a">a</label><input id="calc-nl-a" type="number" step="any" placeholder="40" class="calc-inp" /></div>
    <div class="calc-field"><label for="calc-nl-b">b</label><input id="calc-nl-b" type="number" step="any" placeholder="32" class="calc-inp" /></div>
    <div class="calc-out-block" id="calc-out-nl"></div>
  </div>
  <div class="calc-mini">
    <h3 class="calc-mini-title">Sensibilidad (RHS)</h3>
    <p class="calc-mini-desc">XB = b + k·Δ (revisión rápida de fila)</p>
    <div class="calc-field"><label for="calc-sens-b">b base</label><input id="calc-sens-b" type="number" step="any" placeholder="120" class="calc-inp" /></div>
    <div class="calc-field"><label for="calc-sens-k">k</label><input id="calc-sens-k" type="number" step="any" placeholder="0.5" class="calc-inp" /></div>
    <div class="calc-field"><label for="calc-sens-d">Δ</label><input id="calc-sens-d" type="number" step="any" placeholder="-10" class="calc-inp" /></div>
    <div class="calc-out-block" id="calc-out-sens"></div>
  </div>
</div>`;

  updateTag();
  refreshCalculadoraOutputs();
}

// ── GENERATE ───────────────────────────────────────────────
btnGen.addEventListener('click', generate);

async function generate() {
  if (state.mode === 'calculadora') return;

  setLoading(true, 'Generando...');
  feedbackBox.style.display = 'none';
  answerTA.value = '';

  try {
    const text = buildLocalContent();
    state.currentQuestion = text;

    if (state.mode === 'ejercicio' || state.mode === 'formulario') {
      const parts = text.split('SOLUCION:');
      cardBody.textContent = parts[0].trim();
      answerSection.style.display = 'block';
      btnCheck.style.display = 'inline-flex';
      btnHint.style.display = 'inline-flex';
      btnNext.style.display = 'none';
    } else if (state.mode === 'flashcard') {
      renderFlashcard(text);
      answerSection.style.display = 'none';
      btnCheck.style.display = 'none';
      btnHint.style.display = 'none';
      btnNext.style.display = 'inline-flex';
    } else {
      cardBody.textContent = text;
      answerSection.style.display = 'none';
      btnCheck.style.display = 'none';
      btnHint.style.display = 'none';
      btnNext.style.display = 'none';
    }
  } catch (err) {
    showToast('Error: ' + err.message);
    cardBody.innerHTML = `<div class="empty-state"><p>❌ ${err.message}</p></div>`;
  }

  setLoading(false);
}

// ── RENDER FLASHCARD ───────────────────────────────────────
function renderFlashcard(text) {
  const get = (tag) => {
    const match = text.match(new RegExp(tag + ':([\\s\\S]*?)(?=FRENTE:|REVERSO:|EJEMPLO:|RECUERDA:|$)'));
    return match ? match[1].trim() : '';
  };
  const frente  = get('FRENTE');
  const reverso = get('REVERSO');
  const ejemplo = get('EJEMPLO');
  const recuerda = get('RECUERDA');

  cardBody.innerHTML = `
    <div class="flashcard">
      <div class="fc-face front">
        <div class="fc-label">Pregunta</div>
        <div class="fc-text">${frente || 'Concepto clave del tema'}</div>
      </div>
      <div class="fc-face">
        <div class="fc-label">Respuesta</div>
        <div class="fc-text">${reverso || ''}</div>
      </div>
    </div>
    ${ejemplo ? `<div class="fc-face" style="margin-top:12px"><div class="fc-label">Ejemplo</div><div class="fc-text">${ejemplo}</div></div>` : ''}
    ${recuerda ? `<div class="fc-face" style="margin-top:12px;border-color:var(--accent);background:var(--accent-bg)"><div class="fc-label" style="color:var(--accent)">Recuerda</div><div class="fc-text">${recuerda}</div></div>` : ''}`;
}

// ── CHECK ANSWER ───────────────────────────────────────────
btnCheck.addEventListener('click', () => {
  const ans = answerTA.value.trim();
  if (!ans) { showToast('Escribe tu respuesta primero'); return; }

  setLoading(true, 'Revisando tu respuesta...');

  try {
    const { cls, text, good } = localGrade(ans, state.currentQuestion);
    feedbackBox.style.display = 'block';
    feedbackBox.className = 'feedback-box ' + cls;
    feedbackBox.textContent = text;
    state.scoreTotal++;
    if (good) state.scoreCorrect++;
    updateScore();
    btnNext.style.display = 'inline-flex';
  } catch (err) {
    showToast('Error: ' + err.message);
  }

  setLoading(false);
});

// ── HINT ───────────────────────────────────────────────────
btnHint.addEventListener('click', () => {
  const hint = LOCAL_HINTS[state.topic] || 'Lista los datos del enunciado y elige la fórmula del tema que corresponda.';
  feedbackBox.style.display = 'block';
  feedbackBox.className = 'feedback-box info';
  feedbackBox.textContent = '💡 Pista: ' + hint;
});

// ── NEXT ───────────────────────────────────────────────────
btnNext.addEventListener('click', generate);

// ── SCORE ──────────────────────────────────────────────────
function updateScore() {
  scoreCorrect.textContent = state.scoreCorrect;
  scoreTotal.textContent = state.scoreTotal;
}

// ── LOADING ────────────────────────────────────────────────
function setLoading(on, text = 'Cargando...') {
  loaderText.textContent = text;
  loadingOvl.style.display = on ? 'flex' : 'none';
  btnGen.disabled = on;
  btnCheck.disabled = on;
  btnHint.disabled = on;
}

// ── TOAST ──────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3500);
}

// ── CALCULADORA: recalcular en vivo ────────────────────────
cardBody.addEventListener('input', () => {
  if (state.mode === 'calculadora') refreshCalculadoraOutputs();
});

// ── KEYBOARD SHORTCUT ──────────────────────────────────────
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    if (state.mode === 'calculadora') return;
    if (btnCheck.style.display !== 'none' && answerTA.value.trim()) {
      btnCheck.click();
    } else {
      btnGen.click();
    }
  }
});

// ── INIT CALL ──────────────────────────────────────────────
updateTag();
updateScore();
