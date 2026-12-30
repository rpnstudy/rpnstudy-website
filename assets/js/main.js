// RPN Study: mobile navigation, date and interactive sample quiz.
'use strict';

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuToggle.textContent = open ? '×' : '☰';
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open menu');
      menuToggle.textContent = '☰';
    });
  });
}

const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = String(new Date().getFullYear());

const questions = [
  {
    question: 'What is 8 × 7?',
    options: ['54', '56', '64', '48'],
    answer: '56',
    explanation: '8 groups of 7 make 56. Well done!'
  },
  {
    question: 'What is 125 + 75?',
    options: ['175', '190', '200', '210'],
    answer: '200',
    explanation: '125 + 75 = 200. Great work!'
  },
  {
    question: 'What is half of 3/4?',
    options: ['3/8', '2/4', '1/4', '3/2'],
    answer: '3/8',
    explanation: 'Half of 3/4 means 3/4 ÷ 2 = 3/8.'
  }
];

const questionText = document.getElementById('questionText');
const answerList = document.getElementById('answerList');
const feedback = document.getElementById('quizFeedback');
const nextButton = document.getElementById('nextQuestion');
const questionCount = document.getElementById('quizCount');

let currentQuestion = 0;
let score = 0;
let hasAnswered = false;
let quizComplete = false;

function renderQuestion() {
  if (!questionText || !answerList || !feedback || !nextButton || !questionCount) return;

  const question = questions[currentQuestion];
  hasAnswered = false;
  quizComplete = false;
  questionText.textContent = question.question;
  questionCount.textContent = `QUESTION ${currentQuestion + 1} / ${questions.length}`;
  feedback.textContent = 'Choose one answer to check your understanding.';
  feedback.style.color = '#64738b';
  nextButton.style.display = 'none';
  nextButton.textContent = currentQuestion === questions.length - 1
    ? 'See my result →'
    : 'Next question →';
  answerList.replaceChildren();

  question.options.forEach((option) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    button.textContent = option;
    button.dataset.answer = option;
    answerList.appendChild(button);
  });
}

function selectAnswer(selectedButton) {
  if (hasAnswered || quizComplete) return;
  hasAnswered = true;

  const question = questions[currentQuestion];
  const selectedAnswer = selectedButton.dataset.answer;

  answerList.querySelectorAll('.answer').forEach((button) => {
    button.disabled = true;
    if (button.dataset.answer === question.answer) button.classList.add('correct');
  });

  if (selectedAnswer === question.answer) {
    score += 1;
    feedback.textContent = `Correct! ${question.explanation}`;
    feedback.style.color = '#087b63';
  } else {
    selectedButton.classList.add('wrong');
    feedback.textContent = `Good try. ${question.explanation}`;
    feedback.style.color = '#a94a35';
  }

  nextButton.style.display = 'inline-flex';
}

function showResult() {
  quizComplete = true;
  questionText.textContent = `You scored ${score} out of ${questions.length}!`;
  questionCount.textContent = 'QUIZ COMPLETE';
  answerList.replaceChildren();
  feedback.textContent = score === questions.length
    ? 'Excellent work! Keep that learning momentum going.'
    : 'Nice effort. Review the explanations and try again to improve your score.';
  feedback.style.color = '#087b63';
  nextButton.textContent = 'Try again ↻';
  nextButton.style.display = 'inline-flex';
}

if (answerList && nextButton) {
  answerList.addEventListener('click', (event) => {
    const button = event.target.closest('button.answer');
    if (button && answerList.contains(button)) selectAnswer(button);
  });

  nextButton.addEventListener('click', () => {
    if (quizComplete) {
      currentQuestion = 0;
      score = 0;
      renderQuestion();
      return;
    }
    if (!hasAnswered) return;
    if (currentQuestion < questions.length - 1) {
      currentQuestion += 1;
      renderQuestion();
    } else {
      showResult();
    }
  });

  renderQuestion();
}
