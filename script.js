/* =========================================================
   1. GALAKSI BIMA SAKTI CANVAS (PARALLAX + WARP + BINTANG JATUH)
   ========================================================= */
const canvas = document.getElementById("galaxy-canvas");
const ctx = canvas.getContext("2d");

let width = 0;
let height = 0;
let stars = [];
let shootingStars = [];
let warpSpeed = 0;
let mouseX = 0;
let mouseY = 0;
let targetMouseX = 0;
let targetMouseY = 0;

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  createStars();
}

function createStars() {
  const count = Math.min(260, Math.floor((width * height) / 5200));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: Math.random() * 1.8 + 0.35,
    alpha: Math.random() * 0.75 + 0.25,
    twinkleSpeed: Math.random() * 0.02 + 0.005,
    phase: Math.random() * Math.PI * 2,
    depth: Math.random() * 0.9 + 0.15,
    hue: Math.random() > 0.75 ? "#bae6fd" : Math.random() > 0.5 ? "#fde68a" : "#ffffff",
  }));
}

function spawnShootingStar() {
  shootingStars.push({
    x: Math.random() * width * 0.8,
    y: Math.random() * height * 0.35,
    len: Math.random() * 90 + 70,
    speed: Math.random() * 9 + 8,
    alpha: 1,
  });
}

function renderGalaxy() {
  mouseX += (targetMouseX - mouseX) * 0.04;
  mouseY += (targetMouseY - mouseY) * 0.04;
  warpSpeed *= 0.93;

  // Latar gradien galaksi Bima Sakti
  const bg = ctx.createRadialGradient(
    width * 0.5,
    height * 0.38,
    0,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.85
  );
  bg.addColorStop(0, "#151936");
  bg.addColorStop(0.45, "#090c1f");
  bg.addColorStop(1, "#03040c");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Pita debu nebula diagonal
  ctx.save();
  ctx.translate(width * 0.5 + mouseX * 14, height * 0.5 + mouseY * 14);
  ctx.rotate(-0.38);
  const band = ctx.createLinearGradient(-width, 0, width, 0);
  band.addColorStop(0, "rgba(88, 28, 135, 0)");
  band.addColorStop(0.35, "rgba(56, 189, 248, 0.055)");
  band.addColorStop(0.55, "rgba(167, 139, 250, 0.09)");
  band.addColorStop(0.75, "rgba(251, 191, 36, 0.04)");
  band.addColorStop(1, "rgba(88, 28, 135, 0)");
  ctx.fillStyle = band;
  ctx.fillRect(-width, -height * 0.22, width * 2, height * 0.44);
  ctx.restore();

  // Bintang berkelip + efek warp
  for (const s of stars) {
    s.phase += s.twinkleSpeed;
    const twinkle = 0.65 + Math.sin(s.phase) * 0.35;
    const px = s.x + mouseX * 26 * s.depth;
    const py = s.y + mouseY * 26 * s.depth;

    ctx.globalAlpha = s.alpha * twinkle;
    ctx.fillStyle = s.hue;

    if (warpSpeed > 0.4) {
      const dx = (px - width * 0.5) * 0.03 * warpSpeed;
      const dy = (py - height * 0.5) * 0.03 * warpSpeed;
      ctx.strokeStyle = s.hue;
      ctx.lineWidth = s.size * 0.9;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + dx, py + dy);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(px, py, s.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  // Bintang jatuh
  if (Math.random() < 0.004 && shootingStars.length < 2) {
    spawnShootingStar();
  }
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const st = shootingStars[i];
    st.x += st.speed;
    st.y += st.speed * 0.42;
    st.alpha -= 0.015;

    const grad = ctx.createLinearGradient(
      st.x,
      st.y,
      st.x - st.len,
      st.y - st.len * 0.42
    );
    grad.addColorStop(0, `rgba(255,255,255,${st.alpha})`);
    grad.addColorStop(1, "rgba(255,255,255,0)");

    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(st.x, st.y);
    ctx.lineTo(st.x - st.len, st.y - st.len * 0.42);
    ctx.stroke();

    if (st.alpha <= 0) shootingStars.splice(i, 1);
  }

  requestAnimationFrame(renderGalaxy);
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("pointermove", (e) => {
  targetMouseX = (e.clientX / width - 0.5) * 2;
  targetMouseY = (e.clientY / height - 0.5) * 2;
});

resizeCanvas();
renderGalaxy();

/* =========================================================
   2. SISTEM AUDIO (MP3 + FALLBACK AMBIENT WEB AUDIO API)
   ========================================================= */
const audioEl = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");

let isPlaying = false;
let audioCtx = null;
let padGain = null;

function hasCustomAudio() {
  const src = audioEl.querySelector("source")?.getAttribute("src");
  return Boolean(src && src.trim().length > 0);
}

function startAmbientPad() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();
    padGain = audioCtx.createGain();
    padGain.gain.value = 0.001;
    padGain.connect(audioCtx.destination);

    // Akord lembut luar angkasa (Cmaj9)
    [130.81, 164.81, 196.0, 246.94, 293.66].forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const oscGain = audioCtx.createGain();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.value = freq;
      oscGain.gain.value = idx === 0 ? 0.16 : 0.06;
      osc.connect(oscGain);
      oscGain.connect(padGain);
      osc.start();
    });
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  padGain.gain.cancelScheduledValues(audioCtx.currentTime);
  padGain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 1.8);
}

function stopAmbientPad() {
  if (padGain && audioCtx) {
    padGain.gain.cancelScheduledValues(audioCtx.currentTime);
    padGain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.6);
  }
}

async function playMusic() {
  if (hasCustomAudio()) {
    try {
      await audioEl.play();
    } catch {
      startAmbientPad();
    }
  } else {
    startAmbientPad();
  }
  isPlaying = true;
  musicBtn.classList.add("playing");
  musicLabel.textContent = "Audio On";
}

function pauseMusic() {
  if (hasCustomAudio()) audioEl.pause();
  stopAmbientPad();
  isPlaying = false;
  musicBtn.classList.remove("playing");
  musicLabel.textContent = "Audio Off";
}

musicBtn.addEventListener("click", () => {
  if (isPlaying) pauseMusic();
  else playMusic();
});

/* =========================================================
   3. TYPEWRITER SEQUENCE & NAVIGASI SCENE SINEMATIK
   ========================================================= */
const scenes = Array.from(document.querySelectorAll(".scene"));
const planetNav = document.getElementById("planet-nav");
const navDots = Array.from(document.querySelectorAll(".nav-dot"));
const ufoFlyer = document.getElementById("ufo-flyer");

let currentScene = 0;
let activeTypeRun = 0;

// Simpan teks asli sebelum animasi ketik berjalan
scenes.forEach((scene) => {
  scene.querySelectorAll(".type-target").forEach((el) => {
    el.dataset.fullText = el.textContent.trim().replace(/\s+/g, " ");
    el.textContent = "";
  });
});

function typeText(el, text, speed, runId) {
  return new Promise((resolve) => {
    el.classList.add("typing-cursor");
    el.textContent = "";
    let index = 0;

    function tick() {
      if (runId !== activeTypeRun) {
        el.classList.remove("typing-cursor");
        return resolve(false);
      }

      if (index < text.length) {
        const ch = text[index++];
        el.textContent += ch;
        let delay = speed;
        if (ch === "," || ch === ";") delay += 110;
        if (ch === "." || ch === "!" || ch === "?") delay += 220;
        setTimeout(tick, delay);
      } else {
        el.classList.remove("typing-cursor");
        resolve(true);
      }
    }

    tick();
  });
}

async function runSceneTyping(sceneEl) {
  const runId = ++activeTypeRun;
  const targets = Array.from(sceneEl.querySelectorAll(".type-target"));
  const reveals = Array.from(sceneEl.querySelectorAll(".reveal-after-type"));

  // Sembunyikan tombol / elemen interaktif sampai ketikan selesai
  reveals.forEach((el) => el.classList.remove("is-visible"));
  targets.forEach((el) => {
    el.textContent = "";
    el.classList.remove("typing-cursor");
  });

  // Tunggu sebentar agar transisi masuk scene terasa lembut
  await new Promise((r) => setTimeout(r, 380));
  if (runId !== activeTypeRun) return;

  for (const el of targets) {
    const speed = Number(el.dataset.speed) || 24;
    const finished = await typeText(el, el.dataset.fullText, speed, runId);
    if (!finished) return;
    await new Promise((r) => setTimeout(r, 170));
  }

  // Munculkan tombol Next & elemen tambahan satu per satu
  reveals.forEach((el, idx) => {
    setTimeout(() => {
      if (runId === activeTypeRun) el.classList.add("is-visible");
    }, idx * 180);
  });
}

function triggerUfoTransition() {
  warpSpeed = 12;
  ufoFlyer.classList.remove("zooming");
  void ufoFlyer.offsetWidth;
  ufoFlyer.classList.add("zooming");
}

function goToScene(index) {
  if (index === currentScene || index < 0 || index >= scenes.length) return;

  const prevEl = scenes[currentScene];
  const nextEl = scenes[index];

  // Update warna aksen sesuai planet
  const accent = nextEl.dataset.planetColor || "#67e8f9";
  document.documentElement.style.setProperty("--accent", accent);

  triggerUfoTransition();

  prevEl.classList.remove("active");
  prevEl.classList.add("leaving");
  setTimeout(() => prevEl.classList.remove("leaving"), 900);

  currentScene = index;
  nextEl.classList.add("active");

  // Tampilkan indikator 5 planet mulai dari Planet 1
  if (currentScene >= 1) {
    planetNav.classList.remove("hidden");
  } else {
    planetNav.classList.add("hidden");
  }

  navDots.forEach((dot) => {
    dot.classList.toggle("active", Number(dot.dataset.go) === currentScene);
  });

  runSceneTyping(nextEl);
}

// Event delegation untuk tombol navigasi & interaksi
document.addEventListener("click", (e) => {
  const actionBtn = e.target.closest("[data-action]");
  if (actionBtn) {
    const action = actionBtn.dataset.action;
    if (action === "start") {
      playMusic();
      goToScene(1);
    } else if (action === "next") {
      goToScene(currentScene + 1);
    } else if (action === "prev") {
      goToScene(currentScene - 1);
    } else if (action === "restart") {
      goToScene(0);
    }
    return;
  }

  const dotBtn = e.target.closest("[data-go]");
  if (dotBtn) {
    goToScene(Number(dotBtn.dataset.go));
    return;
  }

  // Jawaban pertanyaan interaktif di Planet 2 & 4
  const pillBtn = e.target.closest(".pill-btn");
  if (pillBtn) {
    const container = pillBtn.closest(".interactive-prompt");
    container.querySelectorAll(".pill-btn").forEach((b) => b.classList.remove("selected"));
    pillBtn.classList.add("selected");
    const feedback = container.querySelector(".prompt-feedback");
    if (feedback) feedback.textContent = pillBtn.dataset.reply || "";
    return;
  }

  // Kartu flip di Planet 3
  const flipCard = e.target.closest(".flip-card");
  if (flipCard) {
    flipCard.classList.toggle("flipped");
  }
});

// Jalankan animasi ketik pada adegan pembuka saat pertama kali dimuat
runSceneTyping(scenes[0]);
