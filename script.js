// ---------- QUESTION BANK ----------
const questions = [
  {
    q: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: 1
  },
  {
    q: "Who wrote the play 'Romeo and Juliet'?",
    options: ["Charles Dickens", "Mark Twain", "William Shakespeare", "Leo Tolstoy"],
    answer: 2
  },
  {
    q: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: 3
  },
  {
    q: "What is the chemical symbol for Gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    answer: 2
  },
  {
    q: "Which country hosted the 2016 Summer Olympics?",
    options: ["China", "Brazil", "United Kingdom", "Japan"],
    answer: 1
  },
  {
    q: "How many continents are there on Earth?",
    options: ["5", "6", "7", "8"],
    answer: 2
  },
  {
    q: "What is the capital city of Australia?",
    options: ["Sydney", "Melbourne", "Canberra", "Perth"],
    answer: 2
  },
  {
    q: "Which gas do plants primarily absorb from the atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    answer: 2
  },
  {
    q: "Who painted the Mona Lisa?",
    options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"],
    answer: 2
  },
  {
    q: "What is the smallest prime number?",
    options: ["0", "1", "2", "3"],
    answer: 2
  }
];

// ---------- STATE ----------
const TIME_PER_QUESTION = 15;
let currentIndex = 0;
let score = 0;
let timeLeft = TIME_PER_QUESTION;
let timerInterval = null;
let answered = false;

// ---------- DOM ----------
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');

const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const retryBtn = document.getElementById('retryBtn');

const liveScore = document.getElementById('liveScore');
const qIndexEl = document.getElementById('qIndex');
const qTotalEl = document.getElementById('qTotal');
const progressFill = document.getElementById('progressFill');
const timerFill = document.getElementById('timerFill');
const timerValue = document.getElementById('timerValue');
const qStamp = document.getElementById('qStamp');
const questionText = document.getElementById('questionText');
const optionsList = document.getElementById('optionsList');
const feedback = document.getElementById('feedback');

const finalScore = document.getElementById('finalScore');
const resultMessage = document.getElementById('resultMessage');
const ticketCode = document.getElementById('ticketCode');
const ticketDate = document.getElementById('ticketDate');

qTotalEl.textContent = questions.length;

// ---------- FLOW ----------
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', goToNextQuestion);
retryBtn.addEventListener('click', restartQuiz);

function startQuiz(){
  currentIndex = 0;
  score = 0;
  updateLiveScore();
  startScreen.hidden = true;
  resultScreen.hidden = true;
  quizScreen.hidden = false;
  renderQuestion();
}

function renderQuestion(){
  answered = false;
  feedback.textContent = '';
  feedback.className = 'feedback';
  nextBtn.disabled = true;
  nextBtn.textContent = currentIndex === questions.length - 1 ? 'See results' : 'Next question';

  const current = questions[currentIndex];
  qIndexEl.textContent = currentIndex + 1;
  qStamp.textContent = `Q${currentIndex + 1}`;
  questionText.textContent = current.q;
  progressFill.style.width = `${((currentIndex) / questions.length) * 100}%`;

  optionsList.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];
  current.options.forEach((optionText, i) => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.innerHTML = `<span class="option-letter">${letters[i]}</span><span>${optionText}</span>`;
    btn.addEventListener('click', () => selectAnswer(i, btn));
    optionsList.appendChild(btn);
  });

  startTimer();
}

function startTimer(){
  clearInterval(timerInterval);
  timeLeft = TIME_PER_QUESTION;
  timerValue.textContent = timeLeft;
  timerFill.style.width = '100%';
  timerFill.style.background = 'var(--good)';

  timerInterval = setInterval(() => {
    timeLeft--;
    timerValue.textContent = timeLeft;
    timerFill.style.width = `${(timeLeft / TIME_PER_QUESTION) * 100}%`;
    if (timeLeft <= 5) timerFill.style.background = 'var(--bad)';
    else if (timeLeft <= 9) timerFill.style.background = 'var(--gold)';

    if (timeLeft <= 0){
      clearInterval(timerInterval);
      if (!answered) timeUp();
    }
  }, 1000);
}

function selectAnswer(selectedIndex, btnEl){
  if (answered) return;
  answered = true;
  clearInterval(timerInterval);

  const current = questions[currentIndex];
  const allOptionBtns = optionsList.querySelectorAll('.option');
  allOptionBtns.forEach(b => b.disabled = true);

  if (selectedIndex === current.answer){
    btnEl.classList.add('correct');
    score++;
    updateLiveScore();
    feedback.textContent = 'Correct!';
    feedback.classList.add('good');
  } else {
    btnEl.classList.add('incorrect');
    allOptionBtns[current.answer].classList.add('correct');
    feedback.textContent = 'Not quite.';
    feedback.classList.add('bad');
  }
  nextBtn.disabled = false;
}

function timeUp(){
  answered = true;
  const current = questions[currentIndex];
  const allOptionBtns = optionsList.querySelectorAll('.option');
  allOptionBtns.forEach(b => b.disabled = true);
  allOptionBtns[current.answer].classList.add('correct');
  feedback.textContent = "Time's up.";
  feedback.classList.add('bad');
  nextBtn.disabled = false;
}

function goToNextQuestion(){
  currentIndex++;
  if (currentIndex < questions.length){
    renderQuestion();
  } else {
    progressFill.style.width = '100%';
    showResults();
  }
}

function updateLiveScore(){
  liveScore.textContent = score;
}

function showResults(){
  clearInterval(timerInterval);
  quizScreen.hidden = true;
  resultScreen.hidden = false;

  finalScore.textContent = score;

  let message;
  if (score === questions.length) message = 'Perfect score. Flawless.';
  else if (score >= questions.length * 0.7) message = 'Great job, well played.';
  else if (score >= questions.length * 0.4) message = 'Decent effort. Go again?';
  else message = 'Rough round. Try again.';
  resultMessage.textContent = message;

  ticketCode.textContent = `QZ-${Math.floor(1000 + Math.random() * 9000)}`;
  ticketDate.textContent = new Date().toLocaleDateString(undefined, {
    year: 'numeric', month: 'short', day: 'numeric'
  });
}

function restartQuiz(){
  resultScreen.hidden = true;
  startScreen.hidden = false;
}
