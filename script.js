
/* =========================================
   THE JOURNEY ACROSS THE MILKY WAY
   SCRIPT.JS

   Semua teks yang bisa lu ubah ditandai:
   EDIT TEXT
========================================= */


/* =========================================
   1. ELEMENT SELECTORS
========================================= */

const openingScene = document.getElementById("opening-scene");
const travelScene = document.getElementById("travel-scene");
const planetScene = document.getElementById("planet-scene");

const startButton = document.getElementById("start-journey");
const continueButton = document.getElementById("continue-journey");

const music = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");
const musicIcon = document.getElementById("music-icon");
const musicVisualizer = document.getElementById("music-visualizer");

const starCount = document.getElementById("star-count");

const planetTitle = document.getElementById("planet-title");
const planetSubtitle = document.getElementById("planet-subtitle");
const planetDescription = document.getElementById("planet-description");

const alienDialogue = document.getElementById("alien-dialogue");

const storyLabel = document.getElementById("story-label");
const storyHeading = document.getElementById("story-heading");
const storyText = document.getElementById("story-text");

const planetPhotoWrapper = document.getElementById("planet-photo-wrapper");
const planetPhoto = document.getElementById("planet-photo");

const interactionArea = document.getElementById("planet-interaction");
const interactionMessage = document.getElementById("interaction-message");

const littleStars = document.getElementById("little-stars");
const revealCard = document.getElementById("reveal-card");
const revealButton = document.getElementById("reveal-message");
const revealContent = document.getElementById("reveal-content");

const finalMessageButton = document.getElementById("read-final-message");
const finalMessageContent = document.getElementById("final-message-content");

const planetReward = document.getElementById("planet-reward");

const travelTitle = document.getElementById("travel-title");
const travelDescription = document.getElementById("travel-description");
const travelLoader = document.getElementById("travel-loader-bar");

const planetObject = document.getElementById("planet-object");


/* =========================================
   2. JOURNEY DATA

   EDIT TEXT:
   Ubah judul, dialog, dan isi pesan
   di bagian ini.
========================================= */

const planets = [

  // PLANET 1
  {
    title: "Planet of Gratitude",
    subtitle: "A PLACE FULL OF APPRECIATION",
    description: "Some things deserve to be said, even if words are never enough.",

    alien: "Biyya, sebelum kita pergi lebih jauh, ada sesuatu yang ingin aku tunjukkan. Coba baca ini, ya!",

    label: "A LETTER FOR YOU",
    heading: "Thank You for Being Here",

    story: `
      Ada banyak hal yang mungkin terlihat sederhana,
      tapi ternyata punya arti yang besar.

      Terima kasih sudah hadir dan menjadi bagian
      dari banyak cerita yang pernah ada.

      Terima kasih untuk waktu, perhatian,
      percakapan, dan hal-hal kecil yang mungkin
      tidak selalu kamu sadari.

      Kehadiran seseorang tidak selalu harus
      melakukan sesuatu yang luar biasa untuk
      bisa berarti.

      Kadang, cukup dengan menjadi dirinya sendiri,
      seseorang sudah bisa membuat dunia terasa
      sedikit lebih hangat.

      Dan hari ini, aku cuma ingin kamu tahu
      kalau kehadiranmu sangat berarti.
    `,

    photo: null,
    activity: "letter"
  },


  // PLANET 2
  {
    title: "Planet of Memories",
    subtitle: "A LITTLE PLACE CALLED MEMORY",
    description: "Some moments are simple, but they stay with us.",

    alien: "Lihat tempat ini! Ada satu kenangan yang kusimpan khusus buat kamu.",

    label: "A MOMENT TO REMEMBER",
    heading: "Little Moments, Big Memories",

    story: `
      Setiap perjalanan punya cerita.
      Ada yang besar, ada juga yang sederhana.

      Tapi justru hal-hal sederhana sering kali
      menjadi bagian yang paling menyenangkan
      untuk diingat kembali.

      Foto ini mungkin hanya satu potongan kecil
      dari banyak momen yang pernah ada.

      Namun, setiap kenangan punya tempatnya
      sendiri. Dan beberapa di antaranya
      akan selalu layak untuk dikenang.

      Semoga saat melihatnya lagi,
      kamu bisa ikut tersenyum.
    `,

    photo: "images/planet2.jpg",
    activity: "memory"
  },


  // PLANET 3
  {
    title: "Planet of Little Things",
    subtitle: "SMALL THINGS, SPECIAL MEANINGS",
    description: "Look closer. There are little things worth remembering.",

    alien: "Di planet ini ada tiga bintang kecil. Coba sentuh semuanya, siapa tahu ada kejutan!",

    label: "THREE LITTLE STARS",
    heading: "Things I Appreciate",

    story: `
      Terkadang, hal yang paling berarti
      bukanlah sesuatu yang besar.

      Ada banyak hal kecil yang membuat
      seseorang terasa istimewa.

      Coba temukan tiga bintang di bawah ini.
      Masing-masing punya pesan kecil untukmu.
    `,

    photo: "images/planet3.jpg",
    activity: "stars",

    notes: [
      "Terima kasih untuk setiap perhatian kecil yang mungkin terlihat biasa, tapi punya arti tersendiri.",

      "Terima kasih untuk setiap percakapan dan tawa yang membuat hari terasa lebih menyenangkan.",

      "Dan terima kasih karena sudah menjadi dirimu sendiri. Itu saja sudah cukup berarti."
    ]
  },


  // PLANET 4
  {
    title: "Planet of You",
    subtitle: "A PLANET THAT CELEBRATES YOU",
    description: "There is something wonderful about simply being yourself.",

    alien: "Nah, sekarang planet ini khusus buat kamu. Ada satu pesan yang harus kamu buka!",

    label: "A MESSAGE JUST FOR YOU",
    heading: "Never Forget Your Own Light",

    story: `
      Biyya, semoga kamu selalu punya alasan
      untuk tersenyum dan menikmati hari-harimu.

      Jangan lupa kalau kamu juga pantas
      mendapatkan hal-hal baik.

      Semoga langkahmu ke depan dipenuhi
      kesempatan baru, pengalaman indah,
      dan orang-orang yang menghargaimu.

      Tetaplah menjadi dirimu sendiri.
      Tidak perlu menjadi orang lain
      untuk bisa berarti.
    `,

    photo: "images/planet4.jpg",
    activity: "reveal",

    reveal: `
      Untuk Biyya,

      Semoga kamu selalu menemukan kebahagiaan
      dalam hal-hal kecil.

      Semoga setiap harapan baikmu menemukan
      jalannya sendiri.

      And wherever life takes you,
      I hope you always remember
      that you deserve good things.
    `
  },


  // PLANET 5
  {
    title: "Planet of Forever Memories",
    subtitle: "THE LAST PLANET OF OUR JOURNEY",
    description: "Every little journey leaves something behind.",

    alien: "Wah, kita sudah sampai di planet terakhir! Ada pesan terakhir yang sudah kusiapkan.",

    label: "OUR FINAL MESSAGE",
    heading: "Before This Journey Ends",

    story: `
      Tidak terasa kita sudah sampai di
      perjalanan terakhir.

      Dari satu planet ke planet lainnya,
      ada banyak hal yang ingin disampaikan.

      Terima kasih sudah menjadi bagian
      dari perjalanan kecil ini.

      Mungkin website ini sederhana,
      tapi setiap bagian di dalamnya dibuat
      dengan maksud yang baik.

      Semoga ada satu atau dua hal
      yang bisa membuatmu tersenyum
      saat mengingat perjalanan ini.
    `,

    photo: "images/planet5.jpg",
    activity: "final",

    finalMessage: `
      Untuk Biyya,

      Terima kasih sudah hadir dan membawa
      banyak cerita dalam perjalanan ini.

      Semoga hari-harimu selalu punya
      hal-hal baik untuk dinantikan.

      Semoga apa pun yang sedang kamu usahakan
      bisa menemukan hasil terbaiknya.

      Jangan lupa menikmati proses,
      menghargai dirimu sendiri,
      dan tetap percaya bahwa masih banyak
      hal indah yang menunggumu di depan.

      This little journey may end here,
      but I hope the good memories
      stay with you for a long time.

      Terima kasih untuk semuanya, Biyya. ✦
    `
  }

];


/* =========================================
   3. JOURNEY VARIABLES
========================================= */

let currentPlanet = 0;
let collectedStars = 0;
let activityCompleted = false;
let noteCount = 0;
let currentTravelTimer = null;


/* =========================================
   4. SCENE MANAGEMENT
========================================= */

function showScene(scene) {

  document.querySelectorAll(".scene").forEach(item => {
    item.classList.remove("active");
  });

  scene.classList.add("active");
}


/* =========================================
   5. OPENING DIALOGUE
========================================= */

const openingMessages = [
  "Hellooo, Biyya! Akhirnya kamu datang juga!",
  "Aku sudah menunggumu. Ada perjalanan kecil yang ingin aku tunjukkan.",
  "Bagaimana kalau kita menjelajahi lima planet di galaksi ini?",
  "Tenang, aku sudah menyiapkan pesawatnya. Siap berangkat?"
];

let openingMessageIndex = 0;

const openingDialogueText = document.getElementById(
  "opening-dialogue-text"
);

const openingDialogue = document.getElementById(
  "opening-dialogue"
);

function nextOpeningMessage() {

  if (openingMessageIndex < openingMessages.length - 1) {

    openingMessageIndex++;

    openingDialogueText.style.opacity = "0";

    setTimeout(() => {

      openingDialogueText.textContent =
        openingMessages[openingMessageIndex];

      openingDialogueText.style.opacity = "1";

    }, 350);

  }

}

openingDialogue.addEventListener("click", nextOpeningMessage);


/* =========================================
   6. MUSIC CONTROL
========================================= */

let musicPlaying = false;

async function toggleMusic() {

  if (!musicPlaying) {

    try {

      await music.play();

      musicPlaying = true;
      musicIcon.textContent = "Ⅱ";
      musicVisualizer.classList.add("playing");

    } catch (error) {

      console.log("Musik belum bisa diputar:", error);

    }

  } else {

    music.pause();

    musicPlaying = false;
    musicIcon.textContent = "♫";
    musicVisualizer.classList.remove("playing");

  }

}

musicToggle.addEventListener("click", toggleMusic);


/* =========================================
   7. START JOURNEY
========================================= */

startButton.addEventListener("click", async () => {

  // Musik dimulai setelah interaksi pengguna
  if (!musicPlaying) {
    try {
      await music.play();
      musicPlaying = true;
      musicIcon.textContent = "Ⅱ";
      musicVisualizer.classList.add("playing");
    } catch (error) {
      console.log("Musik belum bisa diputar:", error);
    }
  }

  startButton.disabled = true;

  const alien = document.getElementById("opening-alien");
  const ufo = document.getElementById("main-ufo");

  alien.style.transition = "1s ease";
  alien.style.opacity = "0";
  alien.style.transform = "translateY(30px)";

  ufo.classList.add("takeoff");

  setTimeout(() => {
    beginTravel(0);
  }, 1200);

});


/* =========================================
   8. UFO TRAVEL
========================================= */

function beginTravel(planetIndex) {

  currentPlanet = planetIndex;

  const isFirstPlanet = planetIndex === 0;

  travelTitle.textContent = isFirstPlanet
    ? "Taking off to the galaxy..."
    : "Traveling to a new world...";

  travelDescription.textContent = isFirstPlanet
    ? "Our little adventure is finally beginning."
    : "Hold on tight. The next destination is waiting.";

  travelLoader.style.transition = "none";
  travelLoader.style.width = "0%";

  showScene(travelScene);

  setTimeout(() => {
    travelLoader.style.transition = "width 3s ease";
    travelLoader.style.width = "100%";
  }, 100);

  if (currentTravelTimer) {
    clearTimeout(currentTravelTimer);
  }

  currentTravelTimer = setTimeout(() => {
    loadPlanet(planetIndex);
  }, 3300);

}


/* =========================================
   9. LOAD PLANET
========================================= */

function loadPlanet(index) {

  const planet = planets[index];

  if (!planet) return;

  showScene(planetScene);

  // Reset planet interaction
  activityCompleted = false;
  noteCount = 0;

  continueButton.classList.remove("visible");
  planetReward.classList.remove("visible");

  littleStars.classList.remove("visible");
  revealCard.classList.remove("visible");
  finalMessageButton.classList.remove("visible");

  revealContent.classList.remove("visible");
  finalMessageContent.classList.remove("visible");

  interactionMessage.textContent = "";

  planetPhotoWrapper.classList.remove("visible");
  planetPhoto.removeAttribute("src");

  // Planet title and description
  planetTitle.textContent = planet.title;
  planetSubtitle.textContent = planet.subtitle;
  planetDescription.textContent = planet.description;

  // Alien dialogue
  alienDialogue.textContent = planet.alien;

  // Story content
  storyLabel.textContent = planet.label;
  storyHeading.textContent = planet.heading;
  storyText.textContent = planet.story.trim();

  // Photo
  if (planet.photo) {

    planetPhoto.src = planet.photo;

    planetPhoto.onload = () => {
      planetPhotoWrapper.classList.add("visible");
    };

    planetPhoto.onerror = () => {
      planetPhotoWrapper.classList.remove("visible");
      console.warn("Foto tidak ditemukan:", planet.photo);
    };

  }

  // Planet visual
  changePlanetAppearance(index);

  // Activity
  setupPlanetActivity(planet);

  // Scroll to top
  planetScene.scrollTop = 0;

}


/* =========================================
   10. PLANET COLORS
========================================= */

function changePlanetAppearance(index) {

  const appearances = [

    {
      color: "#a77ceb",
      background: "radial-gradient(circle at 50% 40%, #593b86, #11132e 75%)"
    },

    {
      color: "#f09ad5",
      background: "radial-gradient(circle at 50% 40%, #75416f, #11132e 75%)"
    },

    {
      color: "#b8d9ff",
      background: "radial-gradient(circle at 50% 40%, #345c91, #11132e 75%)"
    },

    {
      color: "#e8a9ff",
      background: "radial-gradient(circle at 50% 40%, #704d9b, #11132e 75%)"
    },

    {
      color: "#f6c5e9",
      background: "radial-gradient(circle at 50% 40%, #9a548c, #11132e 75%)"
    }

  ];

  const appearance = appearances[index];

  planetObject.style.background = appearance.background;
  planetObject.style.boxShadow =
    `0 0 70px ${appearance.color}66`;

}


/* =========================================
   11. PLANET ACTIVITIES
========================================= */

function setupPlanetActivity(planet) {

  interactionArea.style.display = "block";

  if (planet.activity === "letter") {
    setupLetterActivity();
  }

  else if (planet.activity === "memory") {
    setupMemoryActivity();
  }

  else if (planet.activity === "stars") {
    setupStarActivity(planet);
  }

  else if (planet.activity === "reveal") {
    setupRevealActivity();
  }

  else if (planet.activity === "final") {
    setupFinalActivity(planet);
  }

}


/* =========================================
   12. PLANET 1: LETTER
========================================= */

function setupLetterActivity() {

  const button = createActivityButton(
    "OPEN MY LETTER ✦"
  );

  interactionMessage.textContent =
    "Ada surat kecil yang menunggumu.";

  button.addEventListener("click", () => {

    button.remove();

    interactionMessage.textContent =
      "Terima kasih sudah membaca surat kecil ini.";

    completePlanet();

  });

}


/* =========================================
   13. PLANET 2: MEMORY
========================================= */

function setupMemoryActivity() {

  const button = createActivityButton(
    "REVISIT THIS MEMORY ✦"
  );

  interactionMessage.textContent =
    "Simpan kenangan kecil ini di perjalananmu.";

  button.addEventListener("click", () => {

    button.remove();

    interactionMessage.textContent =
      "Satu kenangan indah berhasil ditemukan!";

    completePlanet();

  });

}


/* =========================================
   14. PLANET 3: THREE LITTLE STARS
========================================= */

function setupStarActivity(planet) {

  littleStars.classList.add("visible");

  const stars = document.querySelectorAll(".memory-star");

  stars.forEach((star, index) => {

    star.classList.remove("collected");
    star.disabled = false;

    star.onclick = () => {

      if (star.classList.contains("collected")) return;

      star.classList.add("collected");
      star.disabled = true;

      noteCount++;

      interactionMessage.textContent =
        planet.notes[index];

      if (noteCount === 3) {

        interactionMessage.textContent +=
          " Semua pesan kecil sudah kamu temukan!";

        completePlanet();

      }

    };

  });

}


/* =========================================
   15. PLANET 4: REVEAL MESSAGE
========================================= */

function setupRevealActivity() {

  revealCard.classList.add("visible");

  revealButton.textContent =
    "A Message Just for You ✦";

  revealContent.classList.remove("visible");

  revealButton.onclick = () => {

    revealContent.textContent =
      planets[currentPlanet].reveal;

    revealContent.classList.add("visible");

    revealButton.disabled = true;

    interactionMessage.textContent =
      "Semoga pesan kecil ini bisa membuatmu tersenyum.";

    completePlanet();

  };

}


/* =========================================
   16. PLANET 5: FINAL MESSAGE
========================================= */

function setupFinalActivity(planet) {

  finalMessageButton.classList.add("visible");

  finalMessageButton.disabled = false;

  finalMessageButton.onclick = () => {

    finalMessageContent.textContent =
      planet.finalMessage;

    finalMessageContent.classList.add("visible");

    finalMessageButton.disabled = true;

    interactionMessage.textContent =
      "Pesan terakhir sudah terbuka. Terima kasih, Biyya.";

    completePlanet();

  };

}


/* =========================================
   17. CREATE ACTIVITY BUTTON
========================================= */

function createActivityButton(label) {

  const button = document.createElement("button");

  button.className = "main-button";
  button.textContent = label;

  interactionArea.appendChild(button);

  return button;

}


/* =========================================
   18. COMPLETE PLANET
========================================= */

function completePlanet() {

  if (activityCompleted) return;

  activityCompleted = true;

  // One collectible star per planet
  collectedStars++;

  starCount.textContent = collectedStars;

  planetReward.classList.add("visible");

  // Final planet: stay on Planet 5
  if (currentPlanet === planets.length - 1) {

    continueButton.textContent =
      "Journey Completed ✦";

    continueButton.classList.add("visible");

    continueButton.onclick = () => {

      continueButton.textContent =
        "Thank You for Exploring ✦";

      continueButton.disabled = true;

      interactionMessage.textContent =
        "Perjalanan lima planet kita sudah selesai. Semoga kenangan kecil ini tetap tersimpan.";

    };

    return;

  }

  // Other planets: continue after a short delay
  setTimeout(() => {

    continueButton.innerHTML =
      'Continue Journey <span>→</span>';

    continueButton.classList.add("visible");

    continueButton.onclick = () => {

      continueButton.classList.remove("visible");

      beginTravel(currentPlanet + 1);

    };

  }, 900);

}


/* =========================================
   19. STAR CANVAS BACKGROUND
========================================= */

const canvas = document.getElementById("star-canvas");
const ctx = canvas.getContext("2d");

let stars = [];
let animationFrame;

function resizeCanvas() {

  canvas.width = window.innerWi
