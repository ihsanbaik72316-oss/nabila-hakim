const PLANET_DATA = [
  {
    step: 1,
    title: "Planet of Gratitude",
    intro: "UFO kita mendarat di Planet of Gratitude! Agum mau nyampein rasa terima kasih buat hal-hal berharga yang udah kamu kasih.",
    afterAction: "Surat holografiknya sudah terbuka. Siap lanjut ke planet berikutnya bareng Agum?",
    gratitudeMessage:
      "Terima kasih atas kehadiran, waktu, perhatian, dan hal-hal sederhana yang selalu punya arti besar di sepanjang perjalanan ini."
  },
  {
    step: 2,
    title: "Planet of Memories",
    intro: "Sekarang kita di Planet of Memories. Agum nemuin foto kalian berdua di samping mobil yang penuh cerita.",
    memoryText:
      "Momen santai di samping mobil yang sederhana, tapi selalu hangat setiap kali diingat kembali."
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
    ]
  },
  {
    step: 4,
    title: "Planet of You",
    intro: "Kita sampai di Planet of You. Suasananya lebih tenang, khusus buat apresiasi dan penyemangat buat Biyya.",
    afterAction: "Kartu kecilnya sudah kebuka. Semoga pesan ini bikin hari Biyya makin hangat.",
    biyyaText:
      "Biyya punya warna tersendiri yang bikin banyak hal terasa lebih bermakna. Terima kasih sudah jadi diri kamu sendiri.",
    biyyaCardText:
      "Pesan kecil dari Agum: semoga Biyya selalu dikelilingi hal-hal baik, langkah yang ringan, dan rasa tenang."
  },
  {
    step: 5,
    title: "Planet of Forever Memories",
    intro: "Ini perhentian terakhir kita, Planet of Forever Memories. Sentuh bintang terakhir di bawah buat lihat pesan penutup dari Agum.",
    afterAction: "Semua lima planet sudah dijelajahi. Terima kasih sudah ikut berpetualang bareng Agum!",
    summaryText:
      "Dari rasa terima kasih, kenangan, hal-hal kecil, sampai apresiasi untuk Biyya—semuanya jadi bagian dari perjalanan ini.",
    closingText:
      "Semoga segala harapan baik, tawa, dan kenangan indah selalu menyertai Biyya. Sampai jumpa di cerita-cerita baik berikutnya!"
  }
];

const openingScene = document.getElementById("openingScene");
const journeyScene = document.getElementById("journeyScene");
const transitOverlay = document.getElementById("transitOverlay");
const transitText = document.getElementById("transitText");
const sceneTag = document.getElementById("sceneTag");
const startJourneyBtn = document.getElementById("startJourneyBtn");
const ufoCraft = document.getElementById("ufoCraft");
const agumChar = document.getElementById("agumChar");
const openingBay = document.getElementById("openingBay");
const agumDock = document.getElementById("agumDock");
const openingLine = document.getElementById("openingLine");
const agumSpeech = document.getElementById("agumSpeech");
const planetCounterTag = document.getElementById("planetCounterTag");
const planetHeading = document.getElementById("planetHeading");
const continueJourneyBtn = document.getElementById("continueJourneyBtn");
const backToStartBtn = document.getElementById("backToStartBtn");

const bgMusic = document.getElementById("bgMusic");
const musicToggleBtn = document.getElementById("musicToggleBtn");
const sfxToggleBtn = document.getElementById("sfxToggleBtn");

let activePlanet = 0;
let sfxOn = true;
let busy = false;
const openedStars = new Set();
let audioCtx = null;

// Simpan timer aktif agar teks lama tidak tumpang tindih
const activeTimers = new WeakMap();

function clearElementTimer(el) {
  const prev = activeTimers.get(el);
  if (prev) {
    clearTimeout(prev);
    activeTimers.delete(el);
  }
}

/* Efek Ketikan (huruf demi huruf + kursor berkedip) */
function typeText(element, text, charSpeedMs = 46, onDone = null) {
  if (!element) return;
  clearElementTimer(element);
  element.textContent = "";

  const textNode = document.createTextNode("");
  const cursor = document.createElement("span");
  cursor.className = "typewriter-cursor";
  element.appendChild(textNode);
  element.appendChild(cursor);

  let idx = 0;
  function step() {
    if (idx < text.length) {
      textNode.textContent += text.charAt(idx);
      const ch = text.charAt(idx);
      idx += 1;
      const pause = ch === "." || ch === "!" || ch === "?" ? 260 : ch === "," ? 150 : charSpeedMs;
      const id = setTimeout(step, pause);
      activeTimers.set(element, id);
    } else {
      cursor.remove();
      activeTimers.delete(element);
      if (typeof onDone === "function") onDone();
    }
  }
  step();
}

/* Efek Kata demi Kata (lebih lambat + blur lembut) */
function revealWordsSlow(element, text, intervalMs = 175, onDone = null) {
  if (!element) return;
  clearElementTimer(element);
  element.textContent = "";
  const words = text.trim().split(/\s+/).filter(Boolean);

  words.forEach((word, i) => {
    const span = document.createElement("span");
    span.className = "word-token";
    span.style.animationDelay = `${i * intervalMs}ms`;
    span.textContent = word;
    element.appendChild(span);
    if (i < words.length - 1) {
      element.appendChild(document.createTextNode(" "));
    }
  });

  if (typeof onDone === "function") {
    const totalMs = Math.max(0, (words.length - 1) * intervalMs) + 520;
    const id = setTimeout(() => {
      activeTimers.delete(element);
      onDone();
    }, totalMs);
    activeTimers.set(element, id);
  }
}

function showAnimatedButton(btn) {
  btn.classList.remove("hidden-box");
  btn.classList.remove("btn-reveal");
  void btn.offsetWidth;
  btn.classList.add("btn-reveal");
}

function hideButton(btn) {
  btn.classList.add("hidden-box");
  btn.classList.remove("btn-reveal");
}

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
  agumChar.classList.remove("entering-ufo", "agum-float");
  if (agumChar.parentElement !== agumDock) {
    agumDock.appendChild(agumChar);
  }
}

function moveAgumToBay() {
  agumChar.classList.remove("entering-ufo");
  agumChar.classList.add("agum-float");
  if (agumChar.parentElement !== openingBay) {
    openingBay.appendChild(agumChar);
  }
}

/* Adegan Agum naik UFO terbang menuju planet */
function playUfoTransit(label, onArrive) {
  transitText.textContent = label;
  transitOverlay.classList.remove("show");
  void transitOverlay.offsetWidth;
  transitOverlay.classList.add("show");
  playSfx(330, 0.25);

  setTimeout(() => {
    onArrive();
  }, 950);

  setTimeout(() => {
    transitOverlay.classList.remove("show");
    busy = false;
  }, 1700);
}

function loadPlanet(index) {
  const data = PLANET_DATA[index];
  activePlanet = index;
  openedStars.clear();

  sceneTag.textContent = `PLANET ${data.step} OF 5`;
  planetCounterTag.textContent = `PLANET ${data.step} OF 5`;
  planetHeading.textContent = data.title;
  hideButton(continueJourneyBtn);
  hideButton(backToStartBtn);

  // Dialog Agum selalu pakai efek ketikan pelan
  typeText(agumSpeech, data.intro, 44);

  document.querySelectorAll(".planet-view").forEach((view) => {
    view.classList.remove("active");
    if (Number(view.dataset.step) === data.step) {
      view.classList.add("active");
    }
  });

  if (data.step === 1) {
    const p1Msg = document.getElementById("p1Message");
    clearElementTimer(p1Msg);
    p1Msg.textContent = "";
    document.getElementById("p1ActionBtn").disabled = false;
  } else if (data.step === 2) {
    // Planet 2: tombol Next baru muncul setelah kata-kata selesai muncul semua
    revealWordsSlow(document.getElementById("p2Caption"), data.memoryText, 190, () => {
      showAnimatedButton(continueJourneyBtn);
    });
  } else if (data.step === 3) {
    const p3Note = document.getElementById("p3StarNote");
    clearElementTimer(p3Note);
    p3Note.textContent = "Belum ada bintang yang disentuh.";
    document.querySelectorAll(".star-trigger").forEach((btn) => btn.classList.remove("active-star"));
  } else if (data.step === 4) {
    revealWordsSlow(document.getElementById("p4IntroText"), data.biyyaText, 175);
    const cardNote = document.getElementById("p4CardNote");
    clearElementTimer(cardNote);
    cardNote.textContent = "";
    cardNote.classList.add("hidden-box");
    document.getElementById("p4CardBtn").disabled = false;
  } else if (data.step === 5) {
    revealWordsSlow(document.getElementById("p5SummaryText"), data.summaryText, 175);
    const closingBox = document.getElementById("p5ClosingText");
    clearElementTimer(closingBox);
    closingBox.textContent = "";
    closingBox.classList.add("hidden-box");
    document.getElementById("p5FinaleBtn").disabled = false;
  }
}

function goToPlanet(nextIndex) {
  if (busy) return;
  busy = true;
  const target = PLANET_DATA[nextIndex];
  journeyScene.classList.remove("visible");

  playUfoTransit(`Agum terbang ke ${target.title}...`, () => {
    loadPlanet(nextIndex);
    journeyScene.classList.add("visible");
  });
}

function backToOpening() {
  if (busy) return;
  busy = true;
  journeyScene.classList.remove("visible");

  playUfoTransit("Agum kembali ke titik awal...", () => {
    journeyScene.classList.remove("active");
    hideButton(continueJourneyBtn);
    hideButton(backToStartBtn);
    hideButton(startJourneyBtn);
    moveAgumToBay();
    ufoCraft.classList.remove("launching");
    sceneTag.textContent = "OPENING SCENE";
    openingScene.classList.add("active");
    openingScene.classList.add("visible");
    window.scrollTo({ top: 0, behavior: "smooth" });
    typeText(
      openingLine,
      "Halo! Aku Agum, pemandu perjalananmu. Tekan Start Journey biar aku masuk UFO dan mulai meluncur ke galaksi!",
      42,
      () => showAnimatedButton(startJourneyBtn)
    );
  });
}

// Klik Start Journey: Agum masuk UFO dulu -> baru UFO terbang -> masuk adegan transit
startJourneyBtn.addEventListener("click", async () => {
  if (busy) return;
  busy = true;
  await ensureMusicPlaying();
  playSfx(520, 0.16);
  startJourneyBtn.disabled = true;

  // Tahap 1: Agum masuk ke dalam kubah UFO
  agumChar.classList.add("entering-ufo");

  // Tahap 2: Setelah Agum di dalam, UFO lepas landas
  setTimeout(() => {
    playSfx(620, 0.22);
    ufoCraft.classList.add("launching");
    openingScene.classList.remove("visible");
  }, 760);

  // Tahap 3: Masuk adegan transit terbang melewati bintang
  setTimeout(() => {
    playUfoTransit("Agum meluncur ke Planet of Gratitude...", () => {
      openingScene.classList.remove("active");
      journeyScene.classList.add("active");
      moveAgumToDock();
      startJourneyBtn.disabled = false;
      loadPlanet(0);
      journeyScene.classList.add("visible");
    });
  }, 1350);
});

// Planet 1: tombol Next menunggu pesan holografik selesai muncul kata demi kata
document.getElementById("p1ActionBtn").addEventListener("click", (e) => {
  playSfx(659.25, 0.15);
  e.currentTarget.disabled = true;
  typeText(agumSpeech, PLANET_DATA[0].afterAction, 40);
  revealWordsSlow(document.getElementById("p1Message"), PLANET_DATA[0].gratitudeMessage, 185, () => {
    showAnimatedButton(continueJourneyBtn);
  });
});

// Planet 3: 3 bintang interaktif, tombol Next menunggu pesan bintang ke-3 selesai
document.querySelectorAll(".star-trigger").forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.star);
    playSfx(523.25 + idx * 95, 0.14);
    btn.classList.add("active-star");
    openedStars.add(idx);

    const allOpened = openedStars.size === PLANET_DATA[2].starMessages.length;
    revealWordsSlow(
      document.getElementById("p3StarNote"),
      PLANET_DATA[2].starMessages[idx],
      175,
      () => {
        if (allOpened) {
          typeText(agumSpeech, PLANET_DATA[2].afterAction, 42, () => {
            showAnimatedButton(continueJourneyBtn);
          });
        }
      }
    );
  });
});

// Planet 4: tombol Next menunggu kartu kecil selesai diketik/muncul
document.getElementById("p4CardBtn").addEventListener("click", (e) => {
  playSfx(587.33, 0.16);
  const cardNote = document.getElementById("p4CardNote");
  cardNote.classList.remove("hidden-box");
  e.currentTarget.disabled = true;
  typeText(agumSpeech, PLANET_DATA[3].afterAction, 42);
  typeText(cardNote, PLANET_DATA[3].biyyaCardText, 48, () => {
    showAnimatedButton(continueJourneyBtn);
  });
});

// Planet 5: tombol Kembali ke Awal menunggu pesan penutup selesai
document.getElementById("p5FinaleBtn").addEventListener("click", (e) => {
  playSfx(783.99, 0.25);
  const closingBox = document.getElementById("p5ClosingText");
  closingBox.classList.remove("hidden-box");
  e.currentTarget.disabled = true;
  typeText(agumSpeech, PLANET_DATA[4].afterAction, 42);
  revealWordsSlow(closingBox, PLANET_DATA[4].closingText, 190, () => {
    showAnimatedButton(backToStartBtn);
  });
});

continueJourneyBtn.addEventListener("click", () => {
  if (activePlanet < PLANET_DATA.length - 1) {
    goToPlanet(activePlanet + 1);
  }
});

backToStartBtn.addEventListener("click", backToOpening);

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

// Mulai dengan ketikan pelan di Opening Scene; tombol Start Journey muncul setelah teks selesai
typeText(
  openingLine,
  "Halo! Aku Agum, pemandu perjalananmu. Tekan Start Journey biar aku masuk UFO dan mulai meluncur ke galaksi!",
  42,
  () => showAnimatedButton(startJourneyBtn)
);
