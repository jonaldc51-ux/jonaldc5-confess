// ===== LETTER CONTENT =====
const letters = {
  1: {
    num: "Letter No. 1 — CLICK THIS FIRST KATH 🌱",
    title: "Hello KATHLEEN😅 ",
    text: `
      <p> I’ve been wanting to say this for a while, but I didn’t really know how..</p>
      <p> I guess I finally found the courage to just be honest. I like you</p>
      <p> more than just a friend. :)🌱</p>
    `
  },
  2: {
    num: "Letter No. 2 — CLICK THIS SECOND KATH 🦋",
    title: "🤭",
    text: `
      <p>There’s just something about you that makes my day better without you even trying.</p>
      <p>You make me smile in the simplest ways, and I catch myself</p>
      <p>thinking about you more than I expected.. 🦋</p>
    `
  },
  3: {
    num: "Letter No. 3 — ETO PA KATH HEHE 🌸",
    title: "Okay, here's the honest part...",
    text: `
      <p>I’m not saying this to make things weird or to pressure you. I just.</p>
      <p>felt like I had to tell you how I really feel. Whatever happens,</p>
      <p>I hope we can still laugh and play together like we always do. 🌸</p>
    `
  },
  4: {
    num: "Letter No. 4 — LAST HEHE🌙",
    title: "If I could wish for one thing...",
    text: `
      <p>G na Valorant hhahahah</p>
      <p>Ano Tara😆</p>
      <p>SANA NA GUSTOHAN MO 😅</p>
    `
  }
};

// ===== STATE =====
let currentCard = null;
let openedCards  = new Set();

// ===== INTRO → APP =====
function startApp() {
  const intro = document.getElementById('intro');
  intro.style.animation = 'fadeOut 0.5s ease forwards';
  setTimeout(() => {
    intro.style.display = 'none';
    document.getElementById('app').classList.remove('hidden');
  }, 500);
}

// Add fadeOut keyframe dynamically
const style = document.createElement('style');
style.textContent = `@keyframes fadeOut { to { opacity: 0; } }`;
document.head.appendChild(style);

// ===== OPEN LETTER =====
function openLetter(num) {
  currentCard = num;
  const data = letters[num];

  document.getElementById('letterNum').textContent   = data.num;
  document.getElementById('letterTitle').textContent = data.title;
  document.getElementById('letterText').innerHTML    = data.text;

  // Show / hide next button
  const nextBtn = document.getElementById('nextBtn');
  if (num < 4) {
    nextBtn.textContent = `Click mo yung X sa 👆💌 💌`;
    nextBtn.style.display = 'block';
  } else {
    nextBtn.textContent = `Finish 💖`;
    nextBtn.style.display = 'block';
  }

  // Open modal
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.add('active');

  // Mark card as opened
  openedCards.add(num);
  document.getElementById(`card${num}`).classList.add('opened');
  updateProgress();
}

// ===== CLOSE LETTER =====
function closeLetter() {
  document.getElementById('modalOverlay').classList.remove('active');
  currentCard = null;
}

function closeLetterOutside(e) {
  if (e.target === document.getElementById('modalOverlay')) closeLetter();
}

// ===== NEXT LETTER =====
function goNext() {
  if (currentCard === 4) {
    closeLetter();
    setTimeout(showFinalScreen, 350);
    return;
  }
  const next = currentCard + 1;
  closeLetter();
  setTimeout(() => openLetter(next), 350);
}

// ===== PROGRESS =====
function updateProgress() {
  const count = openedCards.size;
  document.getElementById('count').textContent = count;
  document.getElementById('progressFill').style.width = (count / 4 * 100) + '%';
}

// ===== FINAL SCREEN =====
function showFinalScreen() {
  document.getElementById('finalScreen').classList.remove('hidden');
}

// ===== PETALS =====
function createPetals() {
  const container = document.getElementById('petals');
  const emojis = ['🌸', '🌷', '💮', '🌺', '✿', '❀'];
  for (let i = 0; i < 20; i++) {
    const petal = document.createElement('span');
    petal.classList.add('petal');
    petal.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    petal.style.left     = Math.random() * 100 + 'vw';
    petal.style.top      = '-40px';
    petal.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
    petal.style.animationDuration  = (6 + Math.random() * 8) + 's';
    petal.style.animationDelay     = (Math.random() * 10) + 's';
    container.appendChild(petal);
  }
}

createPetals();
// Replace your old toggleMusic and autoplay code with this:
let musicStarted = false;

function toggleMusic() {
  const audio = document.getElementById('bgm');
  const btn = document.getElementById('musicBtn');
  if (audio.paused) {
    audio.play();
    btn.textContent = '🔊';
    btn.classList.add('playing');
  } else {
    audio.pause();
    btn.textContent = '🎵';
    btn.classList.remove('playing');
  }
}

document.addEventListener('click', function () {
  if (!musicStarted) {
    const audio = document.getElementById('bgm');
    const btn = document.getElementById('musicBtn');
    audio.volume = 1.0;
    audio.play().then(() => {
      btn.textContent = '🔊';
      btn.classList.add('playing');
      musicStarted = true;
    }).catch(err => {
      console.log('Audio error:', err);
    });
  }
});
