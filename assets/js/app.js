
import { startMatrix } from './matrix.js';

const loadingScreen = document.getElementById('loading-screen');
const appShell = document.getElementById('app-shell');
const floatingEmblem = document.getElementById('floating-emblem');

const coreButtons = document.querySelectorAll('.core-btn');
const levelButtons = document.querySelectorAll('.level-btn');
const studyView = document.getElementById('study-view');
const levelView = document.getElementById('level-view');
const backHomeBtn = document.getElementById('back-home');
const backHomeLevelBtn = document.getElementById('back-home-level');
const studyTitle = document.getElementById('study-title');
const studyBody = document.getElementById('study-body');
const levelTitle = document.getElementById('level-title');
const levelBody = document.getElementById('level-body');

function showHome() {
  studyView.classList.add('hidden');
  levelView.classList.add('hidden');
}

function enterStudy(label) {
  studyTitle.textContent = label;
  studyBody.textContent =
    'Framework ready for ' + label + '. Your exact book-aligned questions, flashcards, and exams will be injected here for HVACR CORE.';
  studyView.classList.remove('hidden');
  levelView.classList.add('hidden');
}

function enterLevel(label) {
  levelTitle.textContent = label;
  levelBody.textContent =
    'INVADeR GiR NOTICE: ' + label.toUpperCase() + ' MODULES WILL BE ACTIVATED SOON.';
  levelView.classList.remove('hidden');
  studyView.classList.add('hidden');
}

// Hook up buttons
coreButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    enterStudy(btn.textContent.trim());
  });
});

levelButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    enterLevel(btn.textContent.trim());
  });
});

backHomeBtn.addEventListener('click', () => {
  showHome();
});

backHomeLevelBtn.addEventListener('click', () => {
  showHome();
});

// LOADING → HOME FLOW
window.addEventListener('load', () => {
  setTimeout(() => {
    loadingScreen.style.opacity = '0';
    setTimeout(() => {
      loadingScreen.style.display = 'none';
      floatingEmblem.style.display = 'block';
      appShell.style.opacity = '1';
      startMatrix();
    }, 500);
  }, 5000);
});

// CREATOR HUD TOGGLE (simple placeholder)
let devConsoleOpen = false;
let longPressTimer = null;

function openDevConsole() {
  devConsoleOpen = true;
  alert('INVADER CREATOR HUD ONLINE');
}

function closeDevConsole() {
  if (devConsoleOpen) {
    devConsoleOpen = false;
    alert('INVADER CREATOR HUD OFFLINE');
  }
}

let tapCount = 0;
let lastTapTime = 0;

document.addEventListener('click', (e) => {
  const now = Date.now();
  if (now - lastTapTime < 500) {
    tapCount += 1;
  } else {
    tapCount = 1;
  }
  lastTapTime = now;

  if (tapCount === 3) {
    openDevConsole();
    tapCount = 0;
  }
});

document.addEventListener('touchstart', () => {
  longPressTimer = setTimeout(() => {
    closeDevConsole();
  }, 5000);
}, { passive: true });

document.addEventListener('touchend', () => {
  if (longPressTimer) {
    clearTimeout(longPressTimer);
    longPressTimer = null;
  }
});
