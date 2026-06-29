/**
 * ==========================================================================
 * EDITABLE CONFIGURATION SETTINGS
 * ==========================================================================
 * Customize the details below to personalize the birthday website.
 */
const CONFIG = {
  // Target birthday celebration date for the countdown timer (YYYY-MM-DDTHH:MM:SS)
  // EDIT THIS
  celebrationDate: "2026-07-18T18:00:00",

  // Save the Date Details (.ics calendar file generation)
  // EDIT THESE
  eventTitle: "Bubu's Birthday Date Surprise! 🎂",
  eventDescription: "Official birthday date invitation. Datang dengan mood happy, saya settle yang lain hehe.",
  eventVenue: "Our favorite cozy restaurant",
  eventStartDate: "20260718T180000", // Format: YYYYMMDDTHHMMSS
  eventEndDate: "20260718T230000"   // Format: YYYYMMDDTHHMMSS
};


/**
 * ==========================================================================
 * BACKGROUND PARTICLES ENGINE (Hearts & Confetti)
 * ==========================================================================
 */
const canvas = document.getElementById("bg-particles-canvas");
const ctx = canvas.getContext("2d");

let particlesArray = [];
let windowWidth = window.innerWidth;
let windowHeight = window.innerHeight;

// Set canvas sizing
canvas.width = windowWidth;
canvas.height = windowHeight;

window.addEventListener("resize", () => {
  windowWidth = window.innerWidth;
  windowHeight = window.innerHeight;
  canvas.width = windowWidth;
  canvas.height = windowHeight;
});

// Particle Class
class Particle {
  constructor(x, y, size, color, speedX, speedY, type = "heart") {
    this.x = x;
    this.y = y;
    this.size = size;
    this.color = color;
    this.speedX = speedX;
    this.speedY = speedY;
    this.type = type; // "heart" or "confetti"
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 0.05;
    this.opacity = 1;
    this.decay = Math.random() * 0.015 + 0.005;
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;

    if (this.type === "heart") {
      // Draw a perfect vector heart shape on canvas
      ctx.beginPath();
      ctx.moveTo(0, -this.size / 4);
      ctx.bezierCurveTo(-this.size / 2, -this.size * 0.75, -this.size, -this.size / 3, -this.size, this.size / 4);
      ctx.bezierCurveTo(-this.size, this.size * 0.8, -this.size / 4, this.size * 1.1, 0, this.size * 1.5);
      ctx.bezierCurveTo(this.size / 4, this.size * 1.1, this.size, this.size * 0.8, this.size, this.size / 4);
      ctx.bezierCurveTo(this.size, -this.size / 3, this.size / 2, -this.size * 0.75, 0, -this.size / 4);
      ctx.closePath();
      ctx.fill();
    } else {
      // Draw Confetti (rectangle or circle)
      ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
    }
    
    ctx.restore();
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotationSpeed;

    // Apply drift/gravity
    if (this.type === "confetti") {
      this.speedY += 0.08; // gravity
      this.speedX *= 0.99; // air resistance
    }

    // Shrink & Fade
    this.opacity -= this.decay;
  }
}

// Spark a burst of particles
function triggerBurst(x, y, count = 50, type = "heart") {
  const colors = [
    "#ff4d6d", "#ff758f", "#ff85a1", "#f7aef8", "#b388ff", 
    "#ffe5ec", "#ffccd5", "#ffb6c1", "#ffccd5"
  ];
  
  for (let i = 0; i < count; i++) {
    const size = Math.random() * 15 + 8;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 8 + 2;
    const speedX = Math.cos(angle) * velocity;
    const speedY = Math.sin(angle) * velocity - (type === "confetti" ? 3 : 0);

    particlesArray.push(new Particle(x, y, size, color, speedX, speedY, type));
  }
}

// Gentle ambient floating hearts generator
function spawnAmbientHeart() {
  if (particlesArray.length < 150) {
    const size = Math.random() * 10 + 6;
    const x = Math.random() * windowWidth;
    const y = windowHeight + size;
    const speedX = (Math.random() - 0.5) * 1;
    const speedY = -(Math.random() * 1.5 + 0.5);
    const colors = ["#ffccd5", "#ffb6c1", "#ffe5ec", "#ff4d6d"];
    const color = colors[Math.floor(Math.random() * colors.length)];

    const p = new Particle(x, y, size, color, speedX, speedY, "heart");
    p.decay = 0.002; // Slower fade
    particlesArray.push(p);
  }
}

// Animation loop
function animateParticles() {
  ctx.clearRect(0, 0, windowWidth, windowHeight);
  
  // Slower frequency of ambient hearts
  if (Math.random() < 0.05) spawnAmbientHeart();

  for (let i = 0; i < particlesArray.length; i++) {
    particlesArray[i].update();
    particlesArray[i].draw();

    // Remove dead particles
    if (particlesArray[i].opacity <= 0 || particlesArray[i].y < -20 || particlesArray[i].x < -20 || particlesArray[i].x > windowWidth + 20) {
      particlesArray.splice(i, 1);
      i--;
    }
  }
  requestAnimationFrame(animateParticles);
}

// Start Particle Loop
animateParticles();


/**
 * ==========================================================================
 * AUDIO MUSIC CONTROLLER
 * ==========================================================================
 */
const audio = document.getElementById("birthday-audio");
const musicToggleBtn = document.getElementById("music-toggle-btn");
const musicTooltipText = document.getElementById("music-tooltip-text");
const playIcon = document.getElementById("play-icon");
const pauseIcon = document.getElementById("pause-icon");

let isMusicPlaying = false;

musicToggleBtn.addEventListener("click", () => {
  if (isMusicPlaying) {
    audio.pause();
    isMusicPlaying = false;
    musicToggleBtn.classList.remove("playing");
    playIcon.style.display = "block";
    pauseIcon.style.display = "none";
    musicTooltipText.textContent = "Play Our Song";
  } else {
    // Attempt play
    audio.play().then(() => {
      isMusicPlaying = true;
      musicToggleBtn.classList.add("playing");
      playIcon.style.display = "none";
      pauseIcon.style.display = "block";
      musicTooltipText.textContent = "Pause Music";
    }).catch(err => {
      console.warn("Audio file may be missing, empty, or format not supported. Path: assets/music/our-song.mp3", err);
      // Soft UI toggle fallback even if sound fails (e.g. empty file placeholder)
      isMusicPlaying = true;
      musicToggleBtn.classList.add("playing");
      playIcon.style.display = "none";
      pauseIcon.style.display = "block";
      musicTooltipText.textContent = "Playing Silence (No Audio File)";
    });
  }
});


/**
 * ==========================================================================
 * INTERACTION LOGIC
 * ==========================================================================
 */

// 1. Scroll to Main Content & Particle Trigger on Welcome Button Click
const openSurpriseBtn = document.getElementById("open-surprise-btn");
const gallerySection = document.getElementById("gallery");

openSurpriseBtn.addEventListener("click", (e) => {
  // Trigger particle burst at the button coordinate
  const rect = openSurpriseBtn.getBoundingClientRect();
  const burstX = rect.left + rect.width / 2 + window.scrollX;
  const burstY = rect.top + rect.height / 2 + window.scrollY;
  
  triggerBurst(burstX, burstY, 60, "heart");
  
  // Smooth scroll
  gallerySection.scrollIntoView({ behavior: "smooth" });

  // Autoplay music if not already playing (since user interaction is registered here)
  if (!isMusicPlaying) {
    audio.play().then(() => {
      isMusicPlaying = true;
      musicToggleBtn.classList.add("playing");
      playIcon.style.display = "none";
      pauseIcon.style.display = "block";
      musicTooltipText.textContent = "Pause Music";
    }).catch(() => {});
  }
});

// 2. Birthday Flip Wish Card Action
const wishCardContainer = document.getElementById("wish-card-container");
const wishCard = document.getElementById("wish-card");

wishCardContainer.addEventListener("click", (e) => {
  wishCard.classList.toggle("flipped");
  
  // Trigger tiny hearts burst around card
  const rect = wishCardContainer.getBoundingClientRect();
  const burstX = rect.left + rect.width / 2 + window.scrollX;
  const burstY = rect.top + rect.height / 2 + window.scrollY;
  triggerBurst(burstX, burstY, 20, "heart");
});

// 3. Mini Love Notes Click Handler
const loveNotes = document.querySelectorAll(".love-note");

loveNotes.forEach(note => {
  note.addEventListener("click", (e) => {
    note.classList.toggle("opened");
    
    if (note.classList.contains("opened")) {
      const rect = note.getBoundingClientRect();
      const burstX = rect.left + rect.width / 2 + window.scrollX;
      const burstY = rect.top + rect.height / 2 + window.scrollY;
      triggerBurst(burstX, burstY, 15, "heart");
    }
  });

  // Support accessibility Enter/Space keys
  note.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      note.click();
    }
  });
});

// 4. Final Surprise Section Logic
const finalSurpriseBtn = document.getElementById("final-surprise-btn");
const finalSurpriseBox = document.getElementById("final-surprise-box");

finalSurpriseBtn.addEventListener("click", () => {
  finalSurpriseBox.classList.add("show");
  
  // Trigger huge confetti celebration!
  const rect = finalSurpriseBtn.getBoundingClientRect();
  const burstX = rect.left + rect.width / 2 + window.scrollX;
  const burstY = rect.top + rect.height / 2 + window.scrollY;
  
  // Multiple burst locations
  triggerBurst(burstX, burstY, 80, "confetti");
  setTimeout(() => triggerBurst(burstX - 100, burstY - 50, 40, "heart"), 200);
  setTimeout(() => triggerBurst(burstX + 100, burstY - 50, 40, "heart"), 400);

  // Smoothly scroll down to show photo
  setTimeout(() => {
    finalSurpriseBox.scrollIntoView({ behavior: "smooth", block: "end" });
  }, 100);
});

// 5. Scroll Reveal Setup (using Intersection Observer)
const revealElements = document.querySelectorAll(".reveal");

const observerOptions = {
  root: null,
  threshold: 0.15,
  rootMargin: "0px"
};

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      // Once revealed, no need to keep observing
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

revealElements.forEach(el => {
  revealObserver.observe(el);
});


/**
 * ==========================================================================
 * COUNTDOWN TIMER LOGIC
 * ==========================================================================
 */
const countdownTimer = document.getElementById("countdown-timer");
const celebrationMessage = document.getElementById("celebration-message");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown() {
  const targetTime = new Date(CONFIG.celebrationDate).getTime();
  const now = new Date().getTime();
  const timeDifference = targetTime - now;

  if (timeDifference <= 0) {
    countdownTimer.style.display = "none";
    celebrationMessage.style.display = "block";
    return;
  }

  // Calculate times
  const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);

  // Add leading zeros
  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

// Run immediately and then tick every second
updateCountdown();
setInterval(updateCountdown, 1000);


/**
 * ==========================================================================
 * SAVE THE DATE CALENDAR FILE (.ICS) GENERATION
 * ==========================================================================
 */
const saveDateBtn = document.getElementById("save-date-btn");

saveDateBtn.addEventListener("click", () => {
  // Generate valid iCalendar format file content
  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Birthday surprise website//EN",
    "BEGIN:VEVENT",
    `UID:${new Date().getTime()}@birthdaywebsite.local`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
    `DTSTART:${CONFIG.eventStartDate}`,
    `DTEND:${CONFIG.eventEndDate}`,
    `SUMMARY:${CONFIG.eventTitle}`,
    `DESCRIPTION:${CONFIG.eventDescription}`,
    `LOCATION:${CONFIG.eventVenue}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  // Create a Blob and initiate download
  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  
  link.href = url;
  link.download = "birthday-celebration.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
});
