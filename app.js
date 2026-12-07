const topics = [...document.querySelectorAll('.topic-link')];
const notePanels = [...document.querySelectorAll('.note-panel')];
const searchInput = document.querySelector('#note-search');
const searchEmpty = document.querySelector('#search-empty');
const notesCount = document.querySelector('.notes-count');
const views = {
  home: document.querySelector('#home-view'),
  notes: document.querySelector('#notes-view'),
  quiz: document.querySelector('#quiz-view')
};
const navLinks = [...document.querySelectorAll('.nav-link')];

function showView(name, updateHash = true) {
  if (!views[name]) name = 'home';
  Object.entries(views).forEach(([key, view]) => {
    view.classList.toggle('active-view', key === name);
    view.setAttribute('aria-hidden', String(key !== name));
  });
  navLinks.forEach(link => {
    const active = link.dataset.view === name;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.querySelector('.main-nav').classList.remove('menu-open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
  if (updateHash) history.replaceState(null, '', name === 'home' ? '#home' : `#${name}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showTopic(topic) {
  searchInput.value = '';
  topics.forEach(button => button.classList.toggle('active', button.dataset.topic === topic));
  notePanels.forEach(panel => panel.classList.toggle('active', panel.dataset.note === topic));
  notePanels.forEach(panel => panel.hidden = panel.dataset.note !== topic);
  searchEmpty.hidden = true;
  notesCount.textContent = '7 TOPICS';
}

function filterNotes(query) {
  const normalized = query.trim().toLocaleLowerCase();
  if (!normalized) {
    const selected = document.querySelector('.topic-link.active')?.dataset.topic || 'exam';
    showTopic(selected);
    return;
  }
  const matching = notePanels.filter(panel => panel.textContent.toLocaleLowerCase().includes(normalized));
  notePanels.forEach(panel => {
    const match = matching.includes(panel);
    panel.hidden = !match;
    panel.classList.toggle('active', match);
  });
  topics.forEach(button => button.classList.toggle('active', false));
  searchEmpty.hidden = matching.length > 0;
  notesCount.textContent = `${matching.length} MATCH${matching.length === 1 ? '' : 'ES'}`;
}

topics.forEach(button => button.addEventListener('click', () => showTopic(button.dataset.topic)));
searchInput.addEventListener('input', () => filterNotes(searchInput.value));
navLinks.forEach(link => link.addEventListener('click', () => showView(link.dataset.view)));
document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', event => {
  event.preventDefault();
  showView(button.dataset.go);
}));
document.querySelector('.menu-toggle').addEventListener('click', event => {
  const nav = document.querySelector('.main-nav');
  const open = nav.classList.toggle('menu-open');
  event.currentTarget.setAttribute('aria-expanded', String(open));
  event.currentTarget.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});

const bank = [
  { tag: 'VERBS', q: 'Mis primos y yo ______ en una casa grande.', a: ['vivo', 'vivimos', 'viven', 'vives'], correct: 1, why: '“Mis primos y yo” means “my cousins and I,” so use nosotros: vivimos.' },
  { tag: 'AGE & IDENTITY', q: 'Mi padre ______ cincuenta y tres años.', a: ['hace', 'es', 'tiene', 'está'], correct: 2, why: 'Use tener for age: Mi padre tiene cincuenta y tres años.' },
  { tag: 'GUSTAR', q: 'A Laura ______ gusta leer novelas.', a: ['le', 'la', 'me', 'les'], correct: 0, why: 'For “she likes,” use the indirect object pronoun le: A Laura le gusta…' },
  { tag: 'LOCATION', q: '¿Dónde ______ la cocina? — Está al lado de la sala.', a: ['hay', 'es', 'está', 'son'], correct: 2, why: 'Estar is used for location. La cocina is singular: está.' },
  { tag: 'NUMBERS', q: 'Hay siete días en una ______.', a: ['hora', 'semana', 'mañana', 'fecha'], correct: 1, why: 'A week is una semana; it has siete días.' },
  { tag: 'TIME', q: '¿Qué hora es? — 3:30', a: ['Son las tres y cuarto.', 'Es la tres y media.', 'Son las tres y media.', 'A las tres y media.'], correct: 2, why: 'For half past, say y media. For three o’clock and other plural hours, use son las.' },
  { tag: 'NATIONALITIES', q: 'María es de Panamá. Ella es ______.', a: ['panameño', 'panameña', 'panameños', 'panameñas'], correct: 1, why: 'Nationality adjectives agree with the person. María is feminine singular: panameña.' },
  { tag: 'FAMILY', q: 'El hermano de mi madre es mi ______.', a: ['primo', 'abuelo', 'tío', 'nieto'], correct: 2, why: 'Your mother’s brother is your uncle: el tío.' },
  { tag: 'GUSTAR', q: 'A ellos les ______ las novelas.', a: ['gusta', 'gustan', 'gustar', 'gusto'], correct: 1, why: 'Las novelas is plural, so use gustan.' },
  { tag: 'PROFESSIONS', q: 'El médico trabaja en un ______.', a: ['hospital', 'mercado', 'estadio', 'museo'], correct: 0, why: 'A doctor works in a hospital: el hospital.' },
  { tag: 'INFINITIVES', q: 'Quiero ______ al cine con mis amigos.', a: ['voy', 'vas', 'ir', 'va'], correct: 2, why: 'After querer, use the infinitive: quiero ir.' },
  { tag: 'TIME & DATE', q: 'Hay treinta días en el ______ de junio.', a: ['mes', 'año', 'día', 'número'], correct: 0, why: 'June is a month: el mes de junio.' },
  { tag: 'PLACES', q: 'La farmacia está ______ del hospital. (beside)', a: ['al lado', 'debajo', 'detrás', 'entre'], correct: 0, why: 'Al lado de means “beside.” Full phrase: al lado del hospital.' },
  { tag: 'QUESTION WORDS', q: '¿______ se llama tu hermano? — Se llama Carlos.', a: ['Dónde', 'Cuándo', 'Cómo', 'Cuántos'], correct: 2, why: '¿Cómo se llama? asks for a person’s name.' },
  { tag: 'VERBS', q: 'Mis hermanas ______ leche por la mañana.', a: ['bebo', 'bebes', 'bebe', 'beben'], correct: 3, why: 'Mis hermanas is third-person plural; beber becomes beben.' },
  { tag: 'SENTENCE BUILDING', q: 'Me gusta bailar y ______ música.', a: ['escucho', 'escuchar', 'escuchan', 'escuchas'], correct: 1, why: 'After gustar, activities use the infinitive: bailar y escuchar.' },
  { tag: 'VERBS', q: 'Nosotros ______ español en la universidad.', a: ['estudio', 'estudian', 'estudias', 'estudiamos'], correct: 3, why: 'Nosotros takes the -amos ending for regular -ar verbs: estudiamos.' },
  { tag: 'SER & ESTAR', q: 'Mi profesora ______ muy inteligente.', a: ['está', 'es', 'hay', 'están'], correct: 1, why: 'Use ser for a characteristic: Mi profesora es inteligente.' },
  { tag: 'FOOD', q: '¿Qué bebida es “lemonade” en español?', a: ['el café', 'la leche', 'la limonada', 'el pescado'], correct: 2, why: 'Lemonade is la limonada.' },
  { tag: 'AGREEMENT', q: 'Mi madre es trabajadora ______ inteligente.', a: ['y', 'de', 'e', 'pero'], correct: 2, why: 'Y changes to e before a word beginning with the i sound: trabajadora e inteligente.' }
];

const quizCard = document.querySelector('#quiz-card');
const questionTag = document.querySelector('#question-tag');
const questionMark = document.querySelector('#question-mark');
const questionText = document.querySelector('#question-text');
const answerList = document.querySelector('#answer-list');
const feedbackBox = document.querySelector('#feedback-box');
const nextButton = document.querySelector('#next-button');
const skipButton = document.querySelector('#skip-button');
const progressFill = document.querySelector('#progress-fill');
const questionCount = document.querySelector('#question-count');
const progressPercent = document.querySelector('#progress-percent');
const scoreLive = document.querySelector('#score-live');
const quizResult = document.querySelector('#quiz-result');
let round = [];
let position = 0;
let score = 0;
let locked = false;
let selected = null;

function startRound() {
  round = [...bank].sort(() => Math.random() - 0.5).slice(0, 10);
  position = 0;
  score = 0;
  locked = false;
  selected = null;
  quizCard.hidden = false;
  quizResult.hidden = true;
  document.querySelector('.quiz-progress').hidden = false;
  document.querySelector('.quiz-footer-note').hidden = false;
  renderQuestion();
}

function renderQuestion() {
  const item = round[position];
  locked = false;
  selected = null;
  feedbackBox.hidden = true;
  feedbackBox.className = 'feedback-box';
  nextButton.disabled = true;
  nextButton.innerHTML = 'Check answer <span>→</span>';
  skipButton.hidden = false;
  questionTag.textContent = item.tag;
  questionMark.textContent = String(position + 1).padStart(2, '0');
  questionText.textContent = item.q;
  questionCount.textContent = `Question ${position + 1} of ${round.length}`;
  progressPercent.textContent = `${Math.round(position / round.length * 100)}%`;
  progressFill.style.width = `${position / round.length * 100}%`;
  scoreLive.textContent = `${score} correct`;
  answerList.replaceChildren();
  item.a.forEach((answer, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-option';
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span></span>`;
    button.lastElementChild.textContent = answer;
    button.addEventListener('click', () => selectAnswer(index));
    answerList.append(button);
  });
}

function selectAnswer(index) {
  if (locked) return;
  selected = index;
  [...answerList.children].forEach((button, i) => button.classList.toggle('selected', i === index));
  nextButton.disabled = false;
}

function checkAnswer() {
  if (locked || selected === null) return;
  locked = true;
  const item = round[position];
  const correct = selected === item.correct;
  if (correct) score++;
  [...answerList.children].forEach((button, index) => {
    button.disabled = true;
    if (index === item.correct) button.classList.add('correct');
    else if (index === selected) button.classList.add('incorrect');
  });
  feedbackBox.hidden = false;
  feedbackBox.classList.add(correct ? 'good' : 'needs-work');
  feedbackBox.innerHTML = `<strong>${correct ? '¡Muy bien! That is correct.' : 'Not quite—here is the pattern.'}</strong><span></span>`;
  feedbackBox.lastElementChild.textContent = item.why;
  scoreLive.textContent = `${score} correct`;
  nextButton.innerHTML = position === round.length - 1 ? 'See your results <span>→</span>' : 'Next question <span>→</span>';
  nextButton.disabled = false;
  skipButton.hidden = true;
  questionCount.textContent = `Question ${position + 1} of ${round.length} · answered`;
  progressPercent.textContent = `${Math.round((position + 1) / round.length * 100)}%`;
  progressFill.style.width = `${(position + 1) / round.length * 100}%`;
}

function advance() {
  if (position < round.length - 1) {
    position++;
    renderQuestion();
  } else {
    showResults();
  }
}

function skipQuestion() {
  if (locked) return;
  if (position < round.length - 1) {
    position++;
    renderQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  quizCard.hidden = true;
  document.querySelector('.quiz-progress').hidden = true;
  document.querySelector('.quiz-footer-note').hidden = true;
  const percent = score / round.length * 100;
  let title = 'Good work showing up.';
  let message = 'Use the notes to revisit any tricky patterns, then come back for another round.';
  if (percent >= 90) {
    title = '¡Excelente! You are on a roll.';
    message = 'Your foundations are looking strong. Keep practising to make them stick.';
  } else if (percent >= 70) {
    title = 'Nice progress.';
    message = 'You have a good base. Review the explanations for anything you missed.';
  }
  quizResult.innerHTML = `<div class="result-score">${score}<span style="font-size:25px;color:#91a0ad"> / ${round.length}</span></div><h3 class="result-title">${title}</h3><p class="result-message">${message}</p><div class="result-actions"><button class="button button-blue" id="restart-quiz">Try another round <span>↻</span></button><button class="button button-outline-dark" id="review-notes">Review the notes <span>→</span></button></div>`;
  quizResult.hidden = false;
  document.querySelector('#restart-quiz').addEventListener('click', startRound);
  document.querySelector('#review-notes').addEventListener('click', () => {
    showView('notes');
    showTopic('verbs');
  });
}

nextButton.addEventListener('click', () => locked ? advance() : checkAnswer());
skipButton.addEventListener('click', skipQuestion);
startRound();
showTopic('exam');
const initial = location.hash.replace('#', '');
if (views[initial]) showView(initial, false);
window.addEventListener('hashchange', () => {
  const name = location.hash.replace('#', '');
  if (views[name]) showView(name, false);
});
