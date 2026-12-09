/* Business facts confirmed from the public profiles and supplied event details. */
const CONFIG = {
  address: "Plot SC12, Al Hafiz Paradise, Five Star, Main Food Street, Block L, North Nazimabad Town, Karachi, Pakistan",
  games: [
    { name: "GTA 6", category: "gta6", symbol: "VI", description: "Pre-bookings opened 17 Nov 2026; launch night was HOUSE FULL on 19 Nov. Ask about current availability." },
    { name: "PC Gaming", category: "pc", symbol: "300", description: "High-end PCs and 300 Hz monitors, as listed on the official business page." }
  ]
};

const categoryNames = { gta6: "Launch event", pc: "Gaming setup" };

function renderConfig() {
  document.querySelectorAll("[data-config]").forEach((element) => {
    const key = element.dataset.config;
    if (Object.hasOwn(CONFIG, key)) element.textContent = CONFIG[key];
  });
}

function renderGames(filter = "all") {
  const grid = document.querySelector("#games-grid");
  if (!grid) return;
  const games = CONFIG.games.filter((game) => filter === "all" || game.category === filter);
  grid.innerHTML = games.map((game) => `
    <article class="game-card game-card-${game.category}">
      <span class="game-symbol" aria-hidden="true">${game.symbol}</span>
      <h3>${game.name}</h3><p>${categoryNames[game.category]}</p><p class="game-description">${game.description}</p>
    </article>`).join("");
}

function initNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;
  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    links.classList.remove("is-open");
  };
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    toggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    links.classList.toggle("is-open", !expanded);
  });
  links.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });
  const currentPage = location.pathname.split("/").pop() || "index.html";
  links.querySelectorAll("a[data-page]").forEach((link) => {
    if (link.getAttribute("href") === currentPage) link.setAttribute("aria-current", "page");
  });
}

function initScrollEffects() {
  const header = document.querySelector(".site-header");
  const progress = document.querySelector(".scroll-progress");
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", update, { passive: true });
  update();

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal, .specs-content").forEach((element) => observer.observe(element));

  const counters = document.querySelectorAll("[data-count]");
  const countObserver = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      const end = Number(element.dataset.count);
      const start = performance.now();
      const duration = 1100;
      const tick = (now) => {
        const progressValue = Math.min((now - start) / duration, 1);
        element.textContent = Math.round(end * (1 - (1 - progressValue) ** 3));
        if (progressValue < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      currentObserver.unobserve(element);
    });
  }, { threshold: .6 });
  counters.forEach((counter) => countObserver.observe(counter));
}

function initFilters() {
  document.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-button").forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      renderGames(button.dataset.filter);
    });
  });
}

function initBooking() {
  const form = document.querySelector("#booking-form");
  if (!form) return;
  const gameSelect = form.elements.game;
  if (gameSelect) [
    ...CONFIG.games.map((game) => game.name),
    "Ask about current game availability"
  ].forEach((name) => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    gameSelect.append(option);
  });
  const dateInput = form.elements.date;
  const localToday = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = localToday;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      "Hi Devilian'z Gaming! I'd like to book a session:",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Date: ${data.get("date")}`,
      `Time: ${data.get("time")}`,
      `Players: ${data.get("players")}`,
      `Game: ${data.get("game")}`,
      data.get("notes") ? `Notes: ${data.get("notes")}` : ""
    ].filter(Boolean).join("\n");
    document.querySelector(".form-status").textContent = "Your WhatsApp booking request is ready. Send it in WhatsApp to complete your request.";
    window.open(`https://wa.me/923193968535?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });
}

function initTiltAndCursor() {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!finePointer.matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const glow = document.querySelector(".cursor-glow");
  window.addEventListener("pointermove", (event) => {
    if (glow) {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    }
    const hero = document.querySelector(".hero-grid");
    if (hero && event.clientY < window.innerHeight) {
      hero.style.transform = `translate3d(${(event.clientX / window.innerWidth - .5) * -10}px, ${(event.clientY / window.innerHeight - .5) * -8}px, 0)`;
    }
  }, { passive: true });
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.transform = `perspective(700px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-2px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
  document.querySelectorAll(".magnetic").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      button.style.translate = `${(event.clientX - rect.left - rect.width / 2) * .07}px ${(event.clientY - rect.top - rect.height / 2) * .07}px`;
    });
    button.addEventListener("pointerleave", () => { button.style.translate = ""; });
  });
}

function initButtonRipples() {
  document.querySelectorAll(".button").forEach((button) => {
    button.addEventListener("pointerdown", (event) => {
      const rect = button.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "button-ripple";
      ripple.setAttribute("aria-hidden", "true");
      ripple.style.left = `${event.clientX - rect.left - 6}px`;
      ripple.style.top = `${event.clientY - rect.top - 6}px`;
      button.append(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    });
  });
}

function initEmbers() {
  const canvas = document.querySelector(".ember-canvas");
  if (!canvas) return;
  const context = canvas.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;
  let width = 0;
  let height = 0;
  let particles = [];
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    particles = Array.from({ length: Math.min(42, Math.floor(width / 24)) }, () => ({
      x: Math.random() * width, y: Math.random() * height, size: Math.random() * 2 + .6,
      speed: Math.random() * .6 + .2, drift: (Math.random() - .5) * .35, alpha: Math.random() * .55 + .15
    }));
  };
  const draw = () => {
    context.clearRect(0, 0, width, height);
    particles.forEach((particle) => {
      particle.y -= particle.speed;
      particle.x += particle.drift;
      if (particle.y < -5) { particle.y = height + 5; particle.x = Math.random() * width; }
      context.fillStyle = `rgba(255, ${Math.floor(70 + particle.alpha * 60)}, 35, ${particle.alpha})`;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      context.fill();
    });
    requestAnimationFrame(draw);
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });
  requestAnimationFrame(draw);
}

function init() {
  renderConfig();
  renderGames();
  const year = document.querySelector("#current-year");
  if (year) year.textContent = new Date().getFullYear();
  initNavigation();
  initScrollEffects();
  initFilters();
  initBooking();
  initTiltAndCursor();
  initButtonRipples();
  initEmbers();
  const videoSlot = document.querySelector("[data-video-slot]");
  if (videoSlot) videoSlot.addEventListener("click", () => {
    const message = videoSlot.querySelector("small");
    if (message) message.textContent = "Add a promo video URL in the CONFIG section of script.js.";
  });
  const loader = document.querySelector(".page-loader");
  if (loader) {
    const hideLoader = () => loader.classList.add("is-hidden");
    window.addEventListener("load", () => window.setTimeout(hideLoader, 250));
    window.setTimeout(hideLoader, 1500);
  }
  document.querySelectorAll('a[href$=".html"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === "_blank") return;
      const target = new URL(link.href, location.href);
      if (target.origin !== location.origin || target.pathname === location.pathname) return;
      event.preventDefault();
      document.body.classList.add("page-leaving");
      window.setTimeout(() => { location.href = link.href; }, 140);
    });
  });
}

document.addEventListener("DOMContentLoaded", init);