
document.addEventListener("DOMContentLoaded", function () {

  // PAGE NAVIGATION
  const navigation = document.getElementById("navigation");
  const menuButton = document.getElementById("menuButton");

  function showPage(pageId) {
    const selectedPage = document.getElementById(pageId);
    if (!selectedPage) return;

    document.querySelectorAll(".page").forEach(page => {
      page.classList.remove("active");
    });

    selectedPage.classList.add("active");

    document.querySelectorAll(".nav-link").forEach(link => {
      link.classList.toggle("active", link.dataset.page === pageId);
    });

    navigation?.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", () => showPage(button.dataset.page));
  });

  document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => showPage(button.dataset.go));
  });

  menuButton?.addEventListener("click", () => {
    navigation?.classList.toggle("open");
  });


  // MEMORY PHOTO PREVIEW
  document.querySelectorAll('input[type="file"][data-target]').forEach(input => {
    input.addEventListener("change", function () {
      const file = this.files && this.files[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        alert("Please select an image file.");
        return;
      }

      const reader = new FileReader();

      reader.onload = function (event) {
        const photo = document.getElementById(input.dataset.target);
        if (photo) {
          photo.src = event.target.result;
        }
      };

      reader.readAsDataURL(file);
    });
  });


  // REASONS CARDS
  document.querySelectorAll(".reason-card").forEach(card => {
    card.addEventListener("click", function () {
      const alreadyOpen = this.classList.contains("open");

      document.querySelectorAll(".reason-card").forEach(item => {
        item.classList.remove("open");
      });

      if (!alreadyOpen) {
        this.classList.add("open");
      }
    });
  });


  // LOVE LETTER OPEN BUTTON
  const openLetterBtn = document.getElementById("openLetterBtn");
  const letterCard = document.getElementById("letterCard");
  const envelope = document.getElementById("envelope");

  openLetterBtn?.addEventListener("click", function () {
    if (!letterCard) return;

    letterCard.hidden = false;
    envelope?.classList.add("opened");

    this.textContent = "Your Letter Is Open ♡";
    this.disabled = true;
    this.style.opacity = "0.7";

    setTimeout(() => {
      letterCard.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }, 150);
  });


  // SURPRISE OPEN BUTTON
  const openSurpriseBtn = document.getElementById("openSurpriseBtn");
  const surpriseMessage = document.getElementById("surpriseMessage");
  const gift = document.getElementById("gift");

  openSurpriseBtn?.addEventListener("click", function () {
    if (!surpriseMessage || !gift) return;

    gift.classList.add("opened");
    surpriseMessage.hidden = false;

    this.textContent = "Surprise Opened ♡";
    this.disabled = true;
    this.style.opacity = "0.7";

    launchSideFireworks();

    setTimeout(() => {
      surpriseMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }, 200);
  });


  // CLOSE SURPRISE MESSAGE
  document.getElementById("closeSurpriseBtn")?.addEventListener("click", function () {
    if (!surpriseMessage || !gift || !openSurpriseBtn) return;

    surpriseMessage.hidden = true;
    gift.classList.remove("opened");

    openSurpriseBtn.disabled = false;
    openSurpriseBtn.style.opacity = "1";
    openSurpriseBtn.textContent = "Open Your Surprise ♡";

    document.getElementById("surprise").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });


  // FLOATING HEART ANIMATION
  const heartContainer = document.getElementById("floating-hearts");

  function createFloatingHeart() {
    if (!heartContainer) return;

    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (13 + Math.random() * 19) + "px";
    heart.style.animationDuration = (8 + Math.random() * 8) + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 17000);
  }

  // Hearts start immediately and keep floating.
  for (let i = 0; i < 12; i++) {
    setTimeout(createFloatingHeart, i * 350);
  }

  setInterval(createFloatingHeart, 850);


  // SIDE FIREWORK ANIMATION
  const canvas = document.getElementById("fireworks");
  const ctx = canvas ? canvas.getContext("2d") : null;

  let particles = [];
  let animationRunning = false;
  let animationFrame = null;

  function resizeCanvas() {
    if (!canvas || !ctx) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);


  function createBurst(x, y, direction) {
    const colors = [
      "#ffc3dc",
      "#f28ab8",
      "#e8c48d",
      "#d8b8ff",
      "#ffffff",
      "#ff8cc4"
    ];

    // Large bright burst
    for (let i = 0; i < 90; i++) {
      const angle = (Math.PI * 2 * i) / 90 + Math.random() * 0.12;
      const speed = 2 + Math.random() * 5.2;

      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed + direction * 1.1,
        vy: Math.sin(angle) * speed,
        life: 65 + Math.random() * 25,
        maxLife: 90,
        size: 1.8 + Math.random() * 3.2,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    // Tiny glitter particles
    for (let i = 0; i < 25; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 3;

      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 35 + Math.random() * 20,
        maxLife: 55,
        size: 1 + Math.random() * 2,
        color: "#fff0fa"
      });
    }
  }


  function animateFireworks() {
    if (!ctx) return;

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles = particles.filter(p => p.life > 0);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      p.vx *= 0.985;
      p.vy *= 0.985;
      p.vy += 0.018;

      p.life--;

      const opacity = Math.max(0, p.life / p.maxLife);

      ctx.globalAlpha = opacity;
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 12;
      ctx.shadowColor = p.color;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    if (particles.length > 0) {
      animationFrame = requestAnimationFrame(animateFireworks);
    } else {
      animationRunning = false;
      cancelAnimationFrame(animationFrame);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }


  function launchSideFireworks() {
    if (!ctx) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    // Multiple bursts from the left and right edges
    const positions = [
      { y: height * 0.28, delay: 0 },
      { y: height * 0.52, delay: 250 },
      { y: height * 0.72, delay: 500 },
      { y: height * 0.40, delay: 800 },
      { y: height * 0.62, delay: 1050 }
    ];

    positions.forEach(position => {
      setTimeout(() => {
        createBurst(width * 0.07, position.y, 1);
        createBurst(width * 0.93, position.y, -1);

        if (!animationRunning) {
          animationRunning = true;
          animateFireworks();
        }
      }, position.delay);
    });
  }


  document.getElementById("fireworksBtn")?.addEventListener("click", function () {
    launchSideFireworks();
    this.textContent = "More Magic ✧";

    setTimeout(() => {
      this.textContent = "Light Up The Sky ✧";
    }, 1800);
  });


  // LITTLE SPARKLES ON HOME
  function createSparkle() {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.textContent = Math.random() > 0.5 ? "✧" : "✦";
    sparkle.style.left = (10 + Math.random() * 80) + "vw";
    sparkle.style.top = (15 + Math.random() * 70) + "vh";
    sparkle.style.fontSize = (10 + Math.random() * 14) + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 1000);
  }

  setInterval(() => {
    if (document.getElementById("home")?.classList.contains("active")) {
      createSparkle();
    }
  }, 1200);

});
