const PLANETS = [
  {
    number: 1,
    title: "Planet of Gratitude",
    arrivalLine: "Kita sampai di Planet of Gratitude! Agum mau ngucapin terima kasih buat hal-hal berharga yang udah ada.",
    doneLine: "Pesan terima kasihnya udah kebuka semua. Siap lanjut ke planet berikutnya?",
    gratitudeText:
      "Terima kasih banyak sudah hadir, meluangkan waktu, memberi perhatian, dan membuat hal-hal sederhana terasa jauh lebih berarti.",
    requiresAction: true
  },
  {
    number: 2,
    title: "Planet of Memories",
    arrivalLine: "Di Planet of Memories, Agum nemuin foto kalian berdua di samping mobil. Banyak cerita kecil yang nyangkut di sini.",
    doneLine: "Kenangan di samping mobil ini selalu hangat buat diingat. Yuk lanjut perjalanan!",
    memoryCaption:
      "Momen sederhana di samping mobil yang selalu bikin senyum kalau diingat lagi.",
    requiresAction: false
  },
  {
    number: 3,
    title: "Planet of Little Things",
    arrivalLine: "Selamat datang di Planet of Little Things! Coba sentuh tiga bintang kecil di bawah biar Agum bukain pesannya satu per satu.",
    doneLine: "Semua bintang kecil sudah bersinar! Agum siap bawa kamu ke planet berikutnya.",
    starNotes: [
      "Hal kecil kayak obrolan ringan sering kali jadi bagian paling bikin kangen.",
      "Detail-detail sederhana yang kelihatannya biasa justru paling berkesan.",
      "Senyum dan momen singkat bareng kamu punya arti besar di perjalanan ini."
    ],
    requiresAction: true
  },
  {
    number: 4,
    title: "Planet of You",
    arrivalLine: "Ini Planet of You. Suasananya lebih tenang, khusus buat mengapresiasi sosok Biyya.",
    doneLine: "Kartu kecilnya sudah dibuka. Semoga pesan ini bisa jadi penyemangat buat Biyya.",
    biyyaMessage:
      "Biyya punya cara sendiri buat bikin hari terasa lebih hangat. Terima kasih sudah jadi diri kamu sendiri.",
    biyyaCardNote:
      "Catatan kecil dari Agum: ke mana pun langkahmu pergi, semoga selalu dikelilingi hal-hal baik dan perasaan tenang.",
    requiresAction: true
  },
  {
    number: 5,
    title: "Planet of Forever Memories",
    arrivalLine: "Kita tiba di tujuan terakhir, Planet of Forever Memories. Sentuh bintang terakhir di bawah buat lihat pesan penutup dari Agum.",
    doneLine: "Perjalanan lima planetnya selesai. Terima kasih sudah ikut menjelajah bareng Agum!",
    finalSummary:
      "Dari rasa terima kasih, kenangan, hal-hal kecil, sampai apresiasi untuk Biyya—semuanya tersimpan rapi di galaksi ini.",
    finalClosingNote:
      "Semoga segala hal baik, tawa, dan harapan indah selalu menyertai Biyya. Sampai jumpa di cerita-cerita baik berikutnya!",
    requiresAction: true
  }
];

const openingScene = document.getElementById("openingScene");
const planetScene = document.getElementById("planetScene");
const hudStatus = document.getElementById("hudStatus");
const startJourneyBtn = document.getElementById("startJourneyBtn");
const ufoSvg = document.getElementById("ufoSvg");
const agumSvg = document.getElementById("agumSvg");
const openingShipStage = document.getElementById("openingShipStage");
const planetAgumSlot = document.getElementById("planetAgumSlot");
const agumDialogue = document.getElementById("agumDialogue");
const planetStepLabel = document.getElementById("planetStepLabel");
const planetTitle = document.getElementById("planetTitle");
const continueJourneyBtn = document.getElementById("continueJourneyBtn");

const bgAudio = document.getElementById("bgAudio");
const toggleMusicBtn = document.getElementById("toggleMusicBtn");
const toggleSfxBtn = document.getElementById("toggleSfxBtn");

let currentPlanetIndex = 0;
let sfxEnabled = true;
let isTransitioning = false;
const touchedStars = new Set();
let audioCtx = null;

function playTone(freq = 520, duration = 0.14) {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {
    // Abaikan jika Web Audio diblokir browser
  }
}

async function startBackgroundMusic() {
  if (!bgAudio.paused) return;
  try {
    await bgAudio.play();
    toggleMusicBtn.textContent = "Music: On";
  } catch {
    toggleMusicBtn.textContent = "Music: Off";
  }
}

toggleMusicBtn.addEventListener("click", async () => {
  if (bgAudio.paused) {
    await startBackgroundMusic();
  } else {
    bgAudio.pause();
    toggleMusicBtn.textContent = "Music: Off";
  }
});

toggleSfxBtn.addEventListener("click", () => {
  sfxEnabled = !sfxEnabled;
  toggleSfxBtn.textContent = sfxEnabled ? "SFX: On" : "SFX: Off";
  if (sfxEnabled) playTone(640, 0.1);
});

function dockAgumInPlanet() {
  if (agumSvg.parentElement !== planetAgumSlot) {
    planetAgumSlot.appendChild(agumSvg);
  }
}

function showContinueButton() {
  if (currentPlanetIndex < PLANETS.length - 1) {
    continueJourneyBtn.classList.remove("hidden-btn");
  } else {
    continueJourneyBtn.classList.add("hidden-btn");
  }
}

function renderPlanet(index) {
  const planet = PLANETS[index];
  currentPlanetIndex = index;
  touchedStars.clear();

  hudStatus.textContent = `PLANET ${planet.number} OF 5`;
  planetStepLabel.textContent = `PLANET ${planet.number} OF 5`;
  planetTitle.textContent = planet.title;
  agumDialogue.textContent = planet.arrivalLine;
  continueJourneyBtn.classList.add("hidden-btn");

  document.querySelectorAll(".planet-content").forEach((el) => {
    el.classList.remove("active");
    if (Number(el.dataset.planet) === planet.number) {
      el.classList.add("active");
    }
  });

  if (planet.number === 1) {
    document.getElementById("gratitudeText").textContent = "";
    document.getElementById("gratitudeRevealBtn").disabled = false;
  } else if (planet.number === 2) {
    document.getElementById("memoryCaption").textContent = planet.memoryCaption;
    showContinueButton();
  } else if (planet.number === 3) {
    document.getElementById("planet3Note").textContent = "Belum ada bintang yang disentuh.";
    document.querySelectorAll(".star-node").forEach((btn) => btn.classList.remove("touched"));
  } else if (planet.number === 4) {
    document.getElementById("biyyaMessage").textContent = planet.biyyaMessage;
    const cardEl = document.getElementById("biyyaExtraCard");
    cardEl.textContent = "";
    cardEl.classList.add("hidden-note");
    document.getElementById("openBiyyaCardBtn").disabled = false;
  } else if (planet.number === 5) {
    document.getElementById("finalSummary").textContent = planet.finalSummary;
    const closingEl = document.getElementById("finalClosingNote");
    closingEl.textContent = "";
    closingEl.classList.add("hidden-note");
    document.getElementById("finalStarBtn").disabled = false;
  }
}

function transitionToPlanet(index) {
  if (isTransitioning) return;
  isTransitioning = true;
  playTone(440, 0.18);

  planetScene.classList.remove("scene-visible");
  setTimeout(() => {
    renderPlanet(index);
    planetScene.classList.add("scene-visible");
    isTransitioning = false;
  }, 420);
}

startJourneyBtn.addEventListener("click", async () => {
  if (isTransitioning) return;
  isTransitioning = true;
  await startBackgroundMusic();
  playTone(587.33, 0.2);

  ufoSvg.classList.add("ufo-launch");
  openingScene.classList.remove("scene-visible");

  setTimeout(() => {
    openingScene.classList.remove("scene-active");
    planetScene.classList.add("scene-active");
    dockAgumInPlanet();
    renderPlanet(0);

    requestAnimationFrame(() => {
      planetScene.classList.add("scene-visible");
      isTransitioning = false;
    });
  }, 650);
});

// Interaksi Planet 1
document.getElementById("gratitudeRevealBtn").addEventListener("click", (e) => {
  playTone(659.25, 0.15);
  document.getElementById("gratitudeText").textContent = PLANETS[0].gratitudeText;
  e.currentTarget.disabled = true;
  agumDialogue.textContent = PLANETS[0].doneLine;
  showContinueButton();
});

// Interaksi Planet 3
document.querySelectorAll(".star-node").forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.note);
    playTone(523.25 + idx * 95, 0.14);
    btn.classList.add("touched");
    touchedStars.add(idx);
    document.getElementById("planet3Note").textContent = PLANETS[2].starNotes[idx];

    if (touchedStars.size === PLANETS[2].starNotes.length) {
      agumDialogue.textContent = PLANETS[2].doneLine;
      showContinueButton();
    }
  });
});

// Interaksi Planet 4
document.getElementById("openBiyyaCardBtn").addEventListener("click", (e) => {
  playTone(587.33, 0.16);
  const cardEl = document.getElementById("biyyaExtraCard");
  cardEl.textContent = PLANETS[3].biyyaCardNote;
  cardEl.classList.remove("hidden-note");
  e.currentTarget.disabled = true;
  agumDialogue.textContent = PLANETS[3].doneLine;
  showContinueButton();
});

// Interaksi Planet 5
document.getElementById("finalStarBtn").addEventListener("click", (e) => {
  playTone(783.99, 0.25);
  const closingEl = document.getElementById("finalClosingNote");
  closingEl.textContent = PLANETS[4].finalClosingNote;
  closingEl.classList.remove("hidden-note");
  e.currentTarget.disabled = true;
  agumDialogue.textContent = PLANETS[4].doneLine;
});

continueJourneyBtn.addEventListener("click", () => {
  if (currentPlanetIndex < PLANETS.length - 1) {
    transitionToPlanet(currentPlanetIndex + 1);
  }
});

// Efek parallax lembut
const nebulaOne = document.getElementById("nebulaOne");
const nebulaTwo = document.getElementById("nebulaTwo");
window.addEventListener("pointermove", (e) => {
  const offsetX = (e.clientX / window.innerWidth - 0.5) * 20;
  const offsetY = (e.clientY / window.innerHeight - 0.5) * 20;
  nebulaOne.style.transform = `translate(${offsetX * 0.7}px, ${offsetY * 0.7}px)`;
  nebulaTwo.style.transform = `translate(${-offsetX * 0.8}px, ${-offsetY * 0.8}px)`;
});

// Bintang latar belakang
const starCanvas = document.getElementById("starCanvas");
const starCtx = starCanvas.getContext("2d");
let stars = [];

function setupStars() {
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
  const count = Math.min(110, Math.floor((starCanvas.width * starCanvas.height) / 9500));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * starCanvas.width,
    y: Math.random() * starCanvas.height,
    r: Math.random() * 1.6 + 0.5,
    speedY: Math.random() * 0.22 + 0.05,
    alpha: Math.random() * 0.7 + 0.25,
    deltaA: (Math.random() * 0.015 + 0.004) * (Math.random() > 0.5 ? 1 : -1)
  }));
}

function animateStars() {
  starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
  for (const s of stars) {
    s.y += s.speedY;
    if (s.y > starCanvas.height) {
      s.y = -4;
      s.x = Math.random() * starCanvas.width;
    }
    s.alpha += s.deltaA;
    if (s.alpha >= 1 || s.alpha <= 0.2) s.deltaA *= -1;

    starCtx.beginPath();
    starCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    starCtx.fillStyle = `rgba(245, 247, 255, ${s.alpha.toFixed(2)})`;
    starCtx.fill();
  }
  requestAnimationFrame(animateStars);
}

window.addEventListener("resize", setupStars);
setupStars();
animateStars();
