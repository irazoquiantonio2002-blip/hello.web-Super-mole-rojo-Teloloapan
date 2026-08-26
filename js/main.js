(function () {
  "use strict";

  /* ============ LOADING SCREEN ============ */
  var loadingScreen = document.getElementById("loading-screen");
  window.addEventListener("load", function () {
    setTimeout(function () {
      if (loadingScreen) loadingScreen.classList.add("is-hidden");
    }, 400);
  });

  /* ============ HEADER SCROLL STATE ============ */
  var header = document.getElementById("site-header");
  function updateHeaderState() {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  }
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  /* ============ MOBILE NAV TOGGLE ============ */
  var navToggle = document.getElementById("nav-toggle");
  var mainNav = document.getElementById("main-nav");
  function closeNav() {
    if (!mainNav || !navToggle) return;
    mainNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-locked");
  }
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.classList.toggle("nav-locked", isOpen);
    });
    mainNav.querySelectorAll(".nav-link, .btn-nav").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
  }

  /* ============ SMOOTH SCROLL OFFSET FOR ANCHORS ============ */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var headerH = header ? header.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.pageYOffset - headerH + 1;
      window.scrollTo({ top: top, behavior: "smooth" });
    });
  });

  /* ============ SCROLL REVEAL ============ */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* ============ TYPEWRITER ============ */
  var typewriterEl = document.getElementById("typewriter");
  var typewriterWords = [
    "mole rojo artesanal",
    "salsas tradicionales",
    "especias selectas",
    "productos gourmet"
  ];
  if (typewriterEl) {
    var wordIndex = 0, charIndex = 0, deleting = false;
    function typeLoop() {
      var word = typewriterWords[wordIndex];
      if (!deleting) {
        charIndex++;
        typewriterEl.textContent = word.slice(0, charIndex);
        if (charIndex === word.length) {
          deleting = true;
          setTimeout(typeLoop, 1600);
          return;
        }
      } else {
        charIndex--;
        typewriterEl.textContent = word.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % typewriterWords.length;
        }
      }
      setTimeout(typeLoop, deleting ? 40 : 75);
    }
    typeLoop();
  }

  /* ============ PARALLAX BANNERS ============ */
  var parallaxBanners = document.querySelectorAll(".parallax-banner");
  function updateParallax() {
    parallaxBanners.forEach(function (banner) {
      var rect = banner.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      var offset = (rect.top - window.innerHeight / 2) * 0.15;
      banner.style.backgroundPositionY = "calc(50% + " + offset + "px)";
    });
  }
  window.addEventListener("scroll", updateParallax, { passive: true });
  updateParallax();

  /* ============ HERO PARTICLES ============ */
  var canvas = document.getElementById("particles-canvas");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var particles = [];
    var particleCount = window.innerWidth < 768 ? 34 : 70;
    var hero = canvas.closest(".hero");

    function resizeCanvas() {
      var rect = hero.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    }

    function createParticles() {
      particles = [];
      for (var i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 1.8 + 0.6,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          a: Math.random() * 0.5 + 0.15
        });
      }
    }

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(201, 162, 39, " + p.a + ")";
        ctx.fill();
      });
      requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    createParticles();
    drawParticles();
    window.addEventListener("resize", function () {
      resizeCanvas();
      createParticles();
    });
  }

  /* ============ FOOTER YEAR ============ */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
