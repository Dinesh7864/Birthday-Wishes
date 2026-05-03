// ===============================
// CUSTOMIZATION PLACEHOLDERS
// ===============================
// Replace with your friend's name.
const FRIEND_NAME = "[Friend Name]";

// Replace with a direct .mp3 link or hosted audio URL.
// Keep empty ("") if you don't want background music yet.
const MUSIC_URL = "";

// Timeline data placeholder (edit years/titles/descriptions).
const timelineData = [
  { year: "2019", title: "First Big Hello", description: "The beginning of a meaningful connection." },
  { year: "2021", title: "Unforgettable Moments", description: "Laughter, adventures, and late-night talks." },
  { year: "2024", title: "Always There", description: "Growing stronger through every life chapter." }
];

const entryScreen = document.getElementById("entry-screen");
const revealSite = document.getElementById("reveal-site");
const form = document.getElementById("secure-form");
const secureUrlsInput = document.getElementById("secure-urls");
const inputError = document.getElementById("input-error");
const loader = document.getElementById("loader");
const galleryGrid = document.getElementById("gallery-grid");
const heroTitle = document.getElementById("hero-title");
const timeline = document.getElementById("timeline");
const musicToggleBtn = document.getElementById("music-toggle");
const bgMusic = document.getElementById("bg-music");
const surpriseBtn = document.getElementById("surprise-btn");
const surpriseMessage = document.getElementById("surprise-message");

heroTitle.textContent = `Happy Birthday ${FRIEND_NAME}`;

if (MUSIC_URL) {
  bgMusic.src = MUSIC_URL;
} else {
  musicToggleBtn.disabled = true;
  musicToggleBtn.textContent = "Add music URL in script.js";
}

renderTimeline();
observeSections();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  inputError.textContent = "";

  const parsedUrls = parseUrls(secureUrlsInput.value);
  if (!parsedUrls.length) {
    inputError.textContent = "Please enter at least one valid Cloudinary image URL.";
    return;
  }

  loader.classList.remove("hidden");

  // Simulated loading for dramatic transition
  setTimeout(() => {
    loader.classList.add("hidden");
    renderGallery(parsedUrls);
    revealExperience();
  }, 1400);
});

musicToggleBtn.addEventListener("click", async () => {
  if (!bgMusic.src) return;

  try {
    if (bgMusic.paused) {
      await bgMusic.play();
      musicToggleBtn.textContent = "❚❚ Pause Music";
    } else {
      bgMusic.pause();
      musicToggleBtn.textContent = "▶ Play Music";
    }
  } catch (error) {
    musicToggleBtn.textContent = "Browser blocked autoplay. Tap to play.";
  }
});

surpriseBtn.addEventListener("click", () => {
  surpriseMessage.classList.remove("hidden");
  fireConfetti();
});

function parseUrls(rawValue) {
  return rawValue
    .split(",")
    .map((url) => url.trim())
    .filter((url) => isCloudinaryImageUrl(url));
}

function isCloudinaryImageUrl(url) {
  try {
    const parsed = new URL(url);
    const isCloudinary = parsed.hostname.includes("cloudinary.com");
    const hasImageExt = /\.(jpg|jpeg|png|webp|avif|gif)(\?.*)?$/i.test(parsed.pathname + parsed.search);
    return isCloudinary && hasImageExt;
  } catch {
    return false;
  }
}

function revealExperience() {
  entryScreen.classList.add("hidden");
  revealSite.classList.remove("hidden");
  document.querySelectorAll(".fade-up").forEach((el, i) => {
    setTimeout(() => el.classList.add("visible"), i * 120);
  });
}

function renderGallery(urls) {
  galleryGrid.innerHTML = "";

  urls.forEach((url, index) => {
    const card = document.createElement("figure");
    card.className = "gallery-item";
    card.style.animationDelay = `${index * 120}ms`;

    const img = document.createElement("img");
    img.src = url;
    img.alt = `Memory photo ${index + 1}`;
    img.loading = "lazy";

    card.appendChild(img);
    galleryGrid.appendChild(card);
  });
}

function renderTimeline() {
  timeline.innerHTML = "";
  timelineData.forEach((item) => {
    const block = document.createElement("article");
    block.className = "timeline-item";
    block.innerHTML = `
      <div class="timeline-year">${item.year}</div>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    `;
    timeline.appendChild(block);
  });
}

function observeSections() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
}

function fireConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;

  const pieces = Array.from({ length: 160 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height,
    size: 4 + Math.random() * 6,
    speed: 1 + Math.random() * 3,
    tilt: Math.random() * Math.PI,
    color: ["#8a6cff", "#27d7ff", "#ff5fd2", "#ffd166"][Math.floor(Math.random() * 4)]
  }));

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.y += p.speed;
      p.x += Math.sin(p.tilt + frame * 0.05);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size * 0.6);
    });

    frame += 1;
    if (frame < 220) {
      requestAnimationFrame(animate);
    }
  }

  animate();
}
