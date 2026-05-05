// ===== MORSE CODE DATA =====
const morseCode = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".",
  F: "..-.", G: "--.", H: "....", I: "..", J: ".---",
  K: "-.-", L: ".-..", M: "--", N: "-.", O: "---",
  P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-",
  U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--.."
};

const reverseMorseCode = Object.fromEntries(
  Object.entries(morseCode).map(([letter, code]) => [code, letter])
);

const practiceWords = [
  "HELLO", "WORLD", "MORSE", "CODE", "LEARN", "PRACTICE", "SIGNAL", "RADIO",
  "MESSAGE", "TRANSMIT", "RECEIVE", "DOT", "DASH", "ALPHABET", "COMMUNICATION",
  "TELEGRAPH", "WIRELESS", "FREQUENCY", "ANTENNA", "BROADCAST", "CHANNEL",
  "DIGITAL", "ANALOG", "NETWORK", "PROTOCOL", "ENCRYPTION", "DECODE", "ENCODE",
  "SYMBOL", "PATTERN", "RHYTHM", "SPEED", "ACCURACY", "TRAINING", "SKILL",
  "EXPERT", "BEGINNER", "ADVANCED", "MASTER", "CHALLENGE", "TEST", "QUIZ"
];

// ===== GAME STATE =====
let currentMode = 'morse-to-english';
let currentMorseWord = "";
let currentEnglishWord = "";
let currentCorrectMorse = "";

let score = 0;
let streak = 0;
let hintUsed = false;

let dailyProgress = 0;
let dailyGoal = 10;

// ===== UTILITY FUNCTIONS =====
function textToMorse(text) {
  return text.toUpperCase().split('').map(char => {
    if (char === ' ') return '/';
    return morseCode[char] || '';
  }).filter(code => code !== '').join(' ');
}

function morseToText(morse) {
  return morse.split(' ').map(code => {
    if (code === '/') return ' ';
    return reverseMorseCode[code] || '';
  }).join('');
}

function updateStats() {
  document.getElementById('streak-value').textContent = streak;
  document.getElementById('score-value').textContent = score;
  updateDailyProgress();
}

function updateDailyProgress() {
  const progressPercent = (dailyProgress / dailyGoal) * 100;
  document.getElementById('daily-progress').style.width = `${progressPercent}%`;
  document.getElementById('progress-text').textContent = `${dailyProgress}/${dailyGoal}`;
}

function showFeedback(elementId, message, type) {
  const feedback = document.getElementById(elementId);
  feedback.textContent = message;
  feedback.className = `feedback-section ${type}`;
}

// ===== MORSE TO ENGLISH FUNCTIONS =====
function generateMorseToEnglish() {
  const randomWord = practiceWords[Math.floor(Math.random() * practiceWords.length)];
  currentMorseWord = randomWord;
  currentEnglishWord = textToMorse(randomWord);
  hintUsed = false;
  
  document.getElementById('morse-display').textContent = currentEnglishWord;
  document.getElementById('english-input').value = '';
  showFeedback('english-feedback', '', '');
  
  document.getElementById('english-input').focus();
}

function checkEnglishAnswer() {
  const userAnswer = document.getElementById('english-input').value.toUpperCase().trim();
  
  if (!userAnswer) {
    showFeedback('english-feedback', 'Please enter an answer', 'incorrect');
    return;
  }
  
  if (userAnswer === currentMorseWord) {
    score += hintUsed ? 5 : 10;
    streak++;
    dailyProgress = Math.min(dailyProgress + 1, dailyGoal);
    updateStats();
    showFeedback('english-feedback', `Excellent! "${currentMorseWord}" is correct! +${hintUsed ? 5 : 10} points`, 'correct');
    setTimeout(() => generateMorseToEnglish(), 2000);
  } else {
    streak = 0;
    updateStats();
    showFeedback('english-feedback', `Not quite right. The answer was "${currentMorseWord}". Try the next one!`, 'incorrect');
    setTimeout(() => generateMorseToEnglish(), 3000);
  }
}

function showEnglishHint() {
  if (!hintUsed) {
    hintUsed = true;
    const hint = currentMorseWord.substring(0, Math.ceil(currentMorseWord.length / 3));
    showFeedback('english-feedback', `Hint: The word starts with "${hint}"... (using hint reduces points to 5)`, 'hint');
  } else {
    showFeedback('english-feedback', 'Hint already used for this word', 'hint');
  }
}

// ===== ENGLISH TO MORSE FUNCTIONS =====
function generateEnglishToMorse() {
  const randomWord = practiceWords[Math.floor(Math.random() * practiceWords.length)];
  currentEnglishWord = randomWord;
  currentCorrectMorse = textToMorse(randomWord);
  hintUsed = false;
  
  document.getElementById('english-display').textContent = currentEnglishWord;
  document.getElementById('morse-input').value = '';
  showFeedback('morse-feedback', '', '');
  
  document.getElementById('morse-input').focus();
}

function checkMorseAnswer() {
  const userAnswer = document.getElementById('morse-input').value.trim();
  
  if (!userAnswer) {
    showFeedback('morse-feedback', 'Please enter Morse code', 'incorrect');
    return;
  }
  
  if (userAnswer === currentCorrectMorse) {
    score += hintUsed ? 5 : 10;
    streak++;
    dailyProgress = Math.min(dailyProgress + 1, dailyGoal);
    updateStats();
    showFeedback('morse-feedback', `Perfect! "${currentCorrectMorse}" is correct! +${hintUsed ? 5 : 10} points`, 'correct');
    setTimeout(() => generateEnglishToMorse(), 2000);
  } else {
    streak = 0;
    updateStats();
    showFeedback('morse-feedback', `Not quite right. The correct Morse code was "${currentCorrectMorse}". Try the next one!`, 'incorrect');
    setTimeout(() => generateEnglishToMorse(), 3000);
  }
}

function showMorseHint() {
  if (!hintUsed) {
    hintUsed = true;
    const hint = currentCorrectMorse.substring(0, Math.ceil(currentCorrectMorse.length / 3));
    showFeedback('morse-feedback', `Hint: The Morse code starts with "${hint}..." (using hint reduces points to 5)`, 'hint');
  } else {
    showFeedback('morse-feedback', 'Hint already used for this word', 'hint');
  }
}

// ===== MODE SWITCHING =====
function switchToMorseToEnglish() {
  currentMode = 'morse-to-english';
  document.getElementById('morse-to-english-section').classList.add('active');
  document.getElementById('english-to-morse-section').classList.remove('active');
  document.getElementById('morse-to-english-mode').classList.add('active');
  document.getElementById('english-to-morse-mode').classList.remove('active');
  generateMorseToEnglish();
}

function switchToEnglishToMorse() {
  currentMode = 'english-to-morse';
  document.getElementById('english-to-morse-section').classList.add('active');
  document.getElementById('morse-to-english-section').classList.remove('active');
  document.getElementById('english-to-morse-mode').classList.add('active');
  document.getElementById('morse-to-english-mode').classList.remove('active');
  generateEnglishToMorse();
}

// ===== SHARED FUNCTIONS =====
function skipCurrent() {
  streak = 0;
  updateStats();
  
  if (currentMode === 'morse-to-english') {
    showFeedback('english-feedback', `Skipped! The answer was "${currentMorseWord}"`, 'incorrect');
    setTimeout(() => generateMorseToEnglish(), 2000);
  } else {
    showFeedback('morse-feedback', `Skipped! The correct Morse code was "${currentCorrectMorse}"`, 'incorrect');
    setTimeout(() => generateEnglishToMorse(), 2000);
  }
}

function showHintForCurrent() {
  if (currentMode === 'morse-to-english') {
    showEnglishHint();
  } else {
    showMorseHint();
  }
}

function nextChallenge() {
  if (currentMode === 'morse-to-english') {
    generateMorseToEnglish();
  } else {
    generateEnglishToMorse();
  }
}

// ===== EVENT LISTENERS =====
document.addEventListener('DOMContentLoaded', function() {
  // Mode switchers
  document.getElementById('morse-to-english-mode').addEventListener('click', switchToMorseToEnglish);
  document.getElementById('english-to-morse-mode').addEventListener('click', switchToEnglishToMorse);
  
  // Morse to English
  document.getElementById('check-english-btn').addEventListener('click', checkEnglishAnswer);
  document.getElementById('english-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      checkEnglishAnswer();
    }
  });
  
  // English to Morse
  document.getElementById('check-morse-btn').addEventListener('click', checkMorseAnswer);
  document.getElementById('morse-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      checkMorseAnswer();
    }
  });
  
  // Shared buttons
  document.getElementById('skip-btn').addEventListener('click', skipCurrent);
  document.getElementById('hint-btn').addEventListener('click', showHintForCurrent);
  document.getElementById('next-btn').addEventListener('click', nextChallenge);
  
  // Initialize
  updateStats();
  generateMorseToEnglish();
});
