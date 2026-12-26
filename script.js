const PLANET_DATA = [
  {
    step: 1,
    title: "Planet of Gratitude",
    intro: "UFO kita mendarat di Planet of Gratitude! Agum mau nyampein rasa terima kasih buat hal-hal berharga yang udah kamu kasih.",
    afterAction: "Surat holografiknya sudah terbuka. Siap lanjut ke planet berikutnya bareng Agum?",
    gratitudeMessage:
      "Terima kasih atas kehadiran, waktu, perhatian, dan hal-hal sederhana yang selalu punya arti besar di sepanjang perjalanan ini.",
    autoContinue: false
  },
  {
    step: 2,
    title: "Planet of Memories",
    intro: "Sekarang kita di Planet of Memories. Agum nemuin foto kalian berdua di samping mobil yang penuh cerita.",
    afterAction: "",
    memoryText:
      "Momen santai di samping mobil yang sederhana, tapi selalu hangat setiap kali diingat kembali.",
    autoContinue: true
  },
  {
    step: 3,
    title: "Planet of Little Things",
    intro: "Selamat datang di Planet of Little Things! Sentuh tiga bintang kecil di bawah biar Agum bukain pesannya satu per satu.",
    afterAction: "Ketiga bintang kecil sudah menyala! Agum siap bawa kamu ke planet berikutnya.",
    starMessages: [
      "Obrolan ringan dan hal kecil yang kelihatannya biasa sering kali paling bikin kangen.",
      "Momen-momen kecil yang terlewat sekilas justru menyimpan banyak kesan.",
      "Hal sederhana bareng kamu selalu bikin perjalanan ini terasa lebih hidup."
    ],
    autoContinue: false
  },
  {
    step: 4,
    title: "Planet of You",
    intro: "Kita sampai di Planet of You. Suasananya lebih tenang, khusus buat apresiasi dan penyemangat buat Biyya.",
    afterAction: "Kartu kecilnya sudah kebuka. Semoga pesan ini bikin hari Biyya makin hangat.",
    biyyaText:
      "Biyya punya warna tersendiri yang bikin banyak hal terasa lebih bermakna. Terima kasih sudah jadi diri kamu sendiri.",
    biyyaCardText:
      "Pesan kecil dari Agum: semoga Biyya selalu dikelilingi hal-hal baik, langkah yang ringan, dan rasa tenang.",
    autoContinue: false
  },
  {
    step: 5,
    title: "Planet of Forever Memories",
    intro: "Ini perhentian terakhir kita, Planet of Forever Memories. Sentuh bintang terakhir di bawah buat lihat pesan penutup dari Agum.",
    afterAction: "Semua lima planet sudah dijelajahi. Terima kasih sudah ikut berpetualang bareng Agum!",
    summaryText:
      "Dari rasa terima kasih, kenangan, hal-hal kecil, sampai apresiasi untuk Biyya—semuanya jadi bagian dari perjalanan ini.",
    closingText:
      "Semoga segala harapan baik, tawa, dan kenangan indah selalu menyertai Biyya. Sampai jumpa di cerita-cerita baik berikutnya!",
    autoContinue: false
  }
];

const openingScene = document.getElementById("openingScene");
const journeyScene = document.getElementById("journeyScene");
const sceneTag = document.getElementById("sceneTag");
const startJourneyBtn = document.getElementById("startJourneyBtn");
const ufoCraft = document.getElementById("ufoCraft");
const agumChar = document.getElementById("agumChar");
const agumDock = document.getElementById("agumDock");
const agumSpeech = document.getElementById("agumSpeech");
const planetCounterTag = document.getElementById("planetCounterTag");
const planetHeading = document.getElementById("planetHeading");
const continueJourneyBtn = document.getElementById("continueJourneyBtn");

const bgMusic = document.getElementById("bgMusic");
const musicToggleBtn = document.getElementById("musicToggleBtn");
const sfxToggleBtn = document.getElementById("sfxToggleBtn");

let activePlanet = 0;
let sfxOn = true;
let busy = false;
const openedStars = new Set();
let audioCtx = null;

function playSfx(freq = 540, length = 0.14) {
  if (!sfxOn) return;
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.07, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + length);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + length);
  } catch {
    // Abaikan jika audio diblokir browser
  }
}

async function ensureMusicPlaying() {
  if (!bgMusic.paused) return;
  try {
    await bgMusic.play();
    musicToggleBtn.textContent = "Music: On";
  } catch {
    musicToggleBtn.textContent = "Music: Off";
  }
}

musicToggleBtn.addEventListener("click", async () => {
  if (bgMusic.paused) {
    await ensureMusicPlaying();
  } else {
    bgMusic.pause();
    musicToggleBtn.textContent = "Music: Off";
  }
});

sfxToggleBtn.addEventListener("click", () => {
  sfxOn = !sfxOn;
  sfxToggleBtn.textContent = sfxOn ? "SFX: On" : "SFX: Off";
  if (sfxOn) playSfx(660, 0.1);
});

function moveAgumToDock() {
  if (agumChar.parentElement !== agumDock) {
    agumDock.appendChild(agumChar);
  }
}

function showContinue() {
  if (activePlanet < PLANET_DATA.length - 1) {
    continueJourneyBtn.classList.remove("hidden-box");
  } else {
    continueJourneyBtn.classList.add("hidden-box");
  }
}

function loadPlanet(index) {
  const data = PLANET_DATA[index];
  activePlanet = index;
  openedStars.clear();

  sceneTag.textContent = `PLANET ${data.step} OF 5`;
  planetCounterTag.textContent = `PLANET ${data.step} OF 5`;
  planetHeading.textContent = data.title;
  agumSpeech.textContent = data.intro;
  continueJourneyBtn.classList.add("hidden-box");

  document.querySelectorAll(".planet-view").forEach((view) => {
    view.classList.remove("active");
    if (Number(view.dataset.step) === data.step) {
      view.classList.add("active");
    }
  });

  if (data.step === 1) {
    document.getElementById("p1Message").textContent = "";
    document.getElementById("p1ActionBtn").disabled = false;
  } else if (data.step === 2) {
    document.getElementById("p2Caption").textContent = data.memoryText;
    showContinue();
  } else if (data.step === 3) {
    document.getElementById("p3StarNote").textContent = "Belum ada bintang yang disentuh.";
    document.querySelectorAll(".star-trigger").forEach((btn) => btn.classList.remove("active-star"));
  } else if (data.step === 4) {
    document.getElementById("p4IntroText").textContent = data.biyyaText;
    const cardNote = document.getElementById("p4CardNote");
    cardNote.textContent = "";
    cardNote.classList.add("hidden-box");
    document.getElementById("p4CardBtn").disabled = false;
  } else if (data.step === 5) {
    document.getElementById("p5SummaryText").textContent = data.summaryText;
    const closingBox = document.getElementById("p5ClosingText");
    closingBox.textContent = "";
    closingBox.classList.add("hidden-box");
    document.getElementById("p5FinaleBtn").disabled = false;
  }
}

function goToPlanet(nextIndex) {
  if (busy) return;
  busy = true;
  playSfx(440, 0.18);

  journeyScene.classList.remove("visible");
  setTimeout(() => {
    loadPlanet(nextIndex);
    journeyScene.classList.add("visible");
    busy = false;
  }, 420);
}

startJourneyBtn.addEventListener("click", async () => {
  if (busy) return;
  busy = true;
  await ensureMusicPlaying();
  playSfx(587.33, 0.2);

  ufoCraft.classList.add("launching");
  openingScene.classList.remove("visible");

  setTimeout(() => {
    openingScene.classList.remove("active");
    journeyScene.classList.add("active");
    moveAgumToDock();
    loadPlanet(0);

    requestAnimationFrame(() => {
      journeyScene.classList.add("visible");
      busy = false;
    });
  }, 620);
});

document.getElementById("p1ActionBtn").addEventListener("click", (e) => {
  playSfx(659.25, 0.15);
  document.getElementById("p1Message").textContent = PLANET_DATA[0].gratitudeMessage;
  e.currentTarget.disabled = true;
  agumSpeech.textContent = PLANET_DATA[0].afterAction;
  showContinue();
});

document.querySelectorAll(".star-trigger").forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.star);
    playSfx(523.25 + idx * 95, 0.14);
    btn.classList.add("active-star");
    openedStars.add(idx);
    document.getElementById("p3StarNote").textContent = PLANET_DATA[2].starMessages[idx];

    if (openedStars.size === PLANET_DATA[2].starMessages.length) {
      agumSpeech.textContent = PLANET_DATA[2].afterAction;
      showContinue();
    }
  });
});

document.getElementById("p4CardBtn").addEventListener("click", (e) => {
  playSfx(587.33, 0.16);
  const cardNote = document.getElementById("p4CardNote");
  cardNote.textContent = PLANET_DATA[3].biyyaCardText;
  cardNote.classList.remove("hidden-box");
  e.currentTarget.disabled = true;
  agumSpeech.textContent = PLANET_DATA[3].afterAction;
  showContinue();
});

document.getElementById("p5FinaleBtn").addEventListener("click", (e) => {
  playSfx(783.99, 0.25);
  const closingBox = document.getElementById("p5ClosingText");
  closingBox.textContent = PLANET_DATA[4].closingText;
  closingBox.classList.remove("hidden-box");
  e.currentTarget.disabled = true;
  agumSpeech.textContent = PLANET_DATA[4].afterAction;
});

continueJourneyBtn.addEventListener("click", () => {
  if (activePlanet < PLANET_DATA.length - 1) {
    goToPlanet(activePlanet + 1);
  }
});

const nebulaA = document.getElementById("nebulaA");
const nebulaB = document.getElementById("nebulaB");
window.addEventListener("pointermove", (e) => {
  const dx = (e.clientX / window.innerWidth - 0.5) * 20;
  const dy = (e.clientY / window.innerHeight - 0.5) * 20;
  nebulaA.style.transform = `translate(${dx * 0.7}px, ${dy * 0.7}px)`;
  nebulaB.style.transform = `translate(${-dx * 0.8}px, ${-dy * 0.8}px)`;
});

const starCanvas = document.getElementById("starCanvas");
const starCtx = starCanvas.getContext("2d");
let starList = [];

function buildStars() {
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
  const total = Math.min(110, Math.floor((starCanvas.width * starCanvas.height) / 9500));
  starList = Array.from({ length: total }, () => ({
    x: Math.random() * starCanvas.width,
    y: Math.random() * starCanvas.height,
    r: Math.random() * 1.6 + 0.5,
    vy: Math.random() * 0.22 + 0.05,
    alpha: Math.random() * 0.7 + 0.25,
    dAlpha: (Math.random() * 0.015 + 0.004) * (Math.random() > 0.5 ? 1 : -1)
  }));
}

function renderStars() {
  starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
  for (const st of starList) {
    st.y += st.vy;
    if (st.y > starCanvas.height) {
      st.y = -4;
      st.x = Math.random() * starCanvas.width;
    }
    st.alpha += st.dAlpha;
    if (st.alpha >= 1 || st.alpha <= 0.2) st.dAlpha *= -1;

    starCtx.beginPath();
    starCtx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
    starCtx.fillStyle = `rgba(246, 248, 255, ${st.alpha.toFixed(2)})`;
    starCtx.fill();
  }
  requestAnimationFrame(renderStars);
}

window.addEventListener("resize", buildStars);
buildStars();
renderStars();
