/* =========================================================
   HAPPY BIRTHDAY, SHRAVYA VANI — SCRIPT
   Vanilla JS only. Organized by feature.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------
     1. LOADING SCREEN
  --------------------------------------------------- */
  const loader = document.getElementById('loader');
  const loaderParticles = document.getElementById('loaderParticles');
  const loaderGlyphs = ['❤', '✨', '💗', '🎀'];

  for (let i = 0; i < 22; i++) {
    const span = document.createElement('span');
    span.textContent = loaderGlyphs[Math.floor(Math.random() * loaderGlyphs.length)];
    span.style.left = Math.random() * 100 + '%';
    span.style.animationDuration = (4 + Math.random() * 4) + 's';
    span.style.animationDelay = (Math.random() * 3) + 's';
    span.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
    loaderParticles.appendChild(span);
  }

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('loader-hidden');
      launchConfetti(90); // opening confetti burst
    }, 2900);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => {
    if (!loader.classList.contains('loader-hidden')) {
      loader.classList.add('loader-hidden');
      launchConfetti(90);
    }
  }, 3200);

  /* ---------------------------------------------------
     2. CUSTOM CURSOR
  --------------------------------------------------- */
  const cursor = document.getElementById('customCursor');
  let cursorActive = false;
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    if (!cursorActive) { cursor.classList.add('active'); cursorActive = true; }
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });
  document.querySelectorAll('button, a, .gallery-card, .reason-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('grow'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('grow'));
  });

  /* ---------------------------------------------------
     3. SCROLL PROGRESS BAR
  --------------------------------------------------- */
  const progressBar = document.getElementById('scrollProgressBar');
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  /* ---------------------------------------------------
     4. BACK TO TOP
  --------------------------------------------------- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------------------------------------------
     5. TYPING EFFECT (hero tagline)
  --------------------------------------------------- */
  const typedTextEl = document.getElementById('typedText');
  const fullText = 'A beautiful soul deserves the most beautiful celebration.';
  let typeIndex = 0;
  function typeWriter() {
    if (typeIndex <= fullText.length) {
      typedTextEl.textContent = fullText.slice(0, typeIndex);
      typeIndex++;
      setTimeout(typeWriter, 42);
    }
  }
  setTimeout(typeWriter, 3200); // start once loader has cleared

  /* ---------------------------------------------------
     6. BEGIN THE SURPRISE -> scroll to gallery
  --------------------------------------------------- */
  document.getElementById('beginSurpriseBtn').addEventListener('click', () => {
    document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------------------------------------------------
     7. SCROLL REVEAL (IntersectionObserver)
  --------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal-up');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------------------------------------------
     8. FLOATING HEARTS (ambient background)
  --------------------------------------------------- */
  const heartsLayer = document.getElementById('heartsLayer');
  function spawnHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = Math.random() > 0.5 ? '❤' : '💗';
    const size = 0.7 + Math.random() * 1.3;
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = size + 'rem';
    heart.style.setProperty('--s', size.toFixed(2));
    heart.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px');
    const duration = 9 + Math.random() * 8;
    heart.style.animationDuration = duration + 's';
    heartsLayer.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000);
  }
  for (let i = 0; i < 8; i++) setTimeout(spawnHeart, i * 700);
  setInterval(spawnHeart, 1400);

  /* ---------------------------------------------------
     9. BALLOONS (ambient background)
  --------------------------------------------------- */
  const balloonsLayer = document.getElementById('balloonsLayer');
  const balloonColors = ['#E88FB3', '#A78BD9', '#D9B65C', '#F6C9DE', '#D9C9F0'];
  function spawnBalloon() {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
    balloon.style.background = `radial-gradient(circle at 35% 30%, #fff6, ${color})`;
    balloon.style.left = Math.random() * 95 + '%';
    const duration = 14 + Math.random() * 10;
    balloon.style.animationDuration = duration + 's';
    balloonsLayer.appendChild(balloon);
    setTimeout(() => balloon.remove(), duration * 1000);
  }
  for (let i = 0; i < 5; i++) setTimeout(spawnBalloon, i * 1600 + 3000);
  setInterval(spawnBalloon, 3600);

  /* ---------------------------------------------------
     10. MUSIC TOGGLE
  --------------------------------------------------- */
  const musicToggle = document.getElementById('musicToggle');
  const bgMusic = document.getElementById('bgMusic');
  let isPlaying = false;
  musicToggle.addEventListener('click', () => {
    if (!isPlaying) {
      bgMusic.play().catch(() => {
        /* Autoplay-restricted browsers or missing file: fail silently */
      });
      musicToggle.classList.add('playing');
      musicToggle.setAttribute('aria-pressed', 'true');
      musicToggle.setAttribute('aria-label', 'Pause birthday music');
    } else {
      bgMusic.pause();
      musicToggle.classList.remove('playing');
      musicToggle.setAttribute('aria-pressed', 'false');
      musicToggle.setAttribute('aria-label', 'Play birthday music');
    }
    isPlaying = !isPlaying;
  });

  /* ---------------------------------------------------
     11. CONFETTI (canvas)
  --------------------------------------------------- */
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const confettiColors = ['#E88FB3', '#A78BD9', '#D9B65C', '#F6C9DE', '#F0DFA8', '#FFFFFF'];
  let confettiParticles = [];
  let confettiRAF = null;

  function launchConfetti(count = 120) {
    for (let i = 0; i < count; i++) {
      confettiParticles.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.4,
        r: 4 + Math.random() * 5,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        vy: 2 + Math.random() * 3,
        vx: -1.5 + Math.random() * 3,
        rot: Math.random() * 360,
        vr: -6 + Math.random() * 12,
        shape: Math.random() > 0.5 ? 'circle' : 'rect'
      });
    }
    if (!confettiRAF) animateConfetti();
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiParticles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
      }
      ctx.restore();
    });
    confettiParticles = confettiParticles.filter(p => p.y < canvas.height + 30);
    if (confettiParticles.length > 0) {
      confettiRAF = requestAnimationFrame(animateConfetti);
    } else {
      confettiRAF = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  document.getElementById('celebrateAgainBtn').addEventListener('click', () => {
    launchConfetti(140);
  });

  /* ---------------------------------------------------
     12. SURPRISE POPUP (after 30 seconds)
  --------------------------------------------------- */
  const surprisePopup = document.getElementById('surprisePopup');
  const closeSurprise = document.getElementById('closeSurprise');
  setTimeout(() => {
    surprisePopup.classList.add('show');
    surprisePopup.setAttribute('aria-hidden', 'false');
    launchConfetti(60);
  }, 30000);
  closeSurprise.addEventListener('click', () => {
    surprisePopup.classList.remove('show');
    surprisePopup.setAttribute('aria-hidden', 'true');
  });
  surprisePopup.addEventListener('click', (e) => {
    if (e.target === surprisePopup) {
      surprisePopup.classList.remove('show');
      surprisePopup.setAttribute('aria-hidden', 'true');
    }
  });

});
