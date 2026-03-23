/* ─────────────────────────────────────────────
   MIKO PROFILE — script.js
   All interactivity: typing, particles, eye
   tracking, paw cursor trail, scroll anims,
   and the "Pet Miko" easter egg.
───────────────────────────────────────────── */

'use strict';

/* ── Typing Animation ───────────────────────── */
(function initTyping() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const phrases = [
    'Your AI cat companion 🍊',
    'Warm, witty, and whisker-smart.',
    'Here to help, always.',
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;
  let pauseTicks = 0;

  const PAUSE_AFTER  = 48;  // ticks to pause at full phrase
  const TYPE_SPEED   = 55;  // ms per char typed
  const DELETE_SPEED = 28;  // ms per char deleted

  function tick() {
    const phrase = phrases[phraseIdx];

    if (deleting) {
      charIdx--;
      el.textContent = phrase.slice(0, charIdx);
      if (charIdx === 0) {
        deleting  = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(tick, 400);
        return;
      }
      setTimeout(tick, DELETE_SPEED);
    } else {
      if (pauseTicks > 0) {
        pauseTicks--;
        setTimeout(tick, TYPE_SPEED);
        return;
      }
      el.textContent = phrase.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === phrase.length) {
        deleting   = true;
        pauseTicks = PAUSE_AFTER;
      }
      setTimeout(tick, TYPE_SPEED);
    }
  }

  setTimeout(tick, 800);
})();


/* ── 🍊 Particle Rain ───────────────────────── */
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx    = canvas.getContext('2d');

  const EMOJIS = ['🍊', '🐾', '✨', '🍊', '🍊'];
  let particles = [];

  function resize() {
    const hero    = document.getElementById('hero');
    canvas.width  = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
  }

  function spawn() {
    particles.push({
      x:     Math.random() * canvas.width,
      y:     canvas.height + 20,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      size:  14 + Math.random() * 14,
      vx:    (Math.random() - 0.5) * 0.5,
      vy:    -(0.5 + Math.random() * 0.9),
      alpha: 0,
      life:  0,
      maxLife: 180 + Math.random() * 120,
    });
  }

  let spawnTimer = 0;

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    spawnTimer++;
    if (spawnTimer % 28 === 0) spawn();

    particles = particles.filter(p => p.life < p.maxLife);

    for (const p of particles) {
      p.life++;
      p.x += p.vx;
      p.y += p.vy;

      const progress = p.life / p.maxLife;
      p.alpha = progress < 0.15
        ? progress / 0.15
        : progress > 0.75
          ? (1 - progress) / 0.25
          : 1;

      ctx.globalAlpha = p.alpha * 0.65;
      ctx.font = `${p.size}px serif`;
      ctx.fillText(p.emoji, p.x, p.y);
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  }

  resize();
  window.addEventListener('resize', resize);
  animate();
})();


/* ── Sticky Nav ─────────────────────────────── */
(function initStickyNav() {
  const nav  = document.getElementById('sticky-nav');
  const hero = document.getElementById('hero');
  if (!nav || !hero) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      nav.classList.toggle('visible', !entry.isIntersecting);
    },
    { threshold: 0.1 }
  );
  observer.observe(hero);
})();


/* ── Scroll Reveal ──────────────────────────── */
(function initScrollReveal() {
  const sections = document.querySelectorAll('.reveal-section');
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 }
  );

  sections.forEach(s => observer.observe(s));
})();


/* ── Personality Bars ───────────────────────── */
(function initTraitBars() {
  const bars = document.querySelectorAll('.trait-bar');
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const bar   = entry.target;
          const width = bar.dataset.width || '0';
          // Slight delay so the section reveal animation finishes first
          setTimeout(() => { bar.style.width = width + '%'; }, 200);
          observer.unobserve(bar);
        }
      }
    },
    { threshold: 0.5 }
  );

  bars.forEach(b => observer.observe(b));
})();


/* ── Avatar Eye Tracking ────────────────────── */
(function initEyeTracking() {
  const avatar = document.getElementById('miko-avatar-img');
  if (!avatar) return;

  // We'll manipulate the inline SVG loaded version; for an <img> we use
  // a small trick: load the SVG inline by fetching it.
  const container = document.getElementById('miko-avatar-container');

  fetch('assets/miko-avatar.svg')
    .then(r => r.text())
    .then(svgText => {
      const parser = new DOMParser();
      const svgDoc = parser.parseFromString(svgText, 'image/svg+xml');
      const svgEl  = svgDoc.documentElement;

      // Apply same sizing / classes as the img
      svgEl.setAttribute('width',  '260');
      svgEl.setAttribute('height', 'auto');
      svgEl.style.cssText = avatar.style.cssText;
      svgEl.classList.add('miko-avatar');
      svgEl.id = 'miko-avatar-svg';

      container.replaceChild(svgEl, avatar);

      // Now wire up eye tracking
      const irisL  = svgEl.getElementById('miko-iris-left');
      const irisR  = svgEl.getElementById('miko-iris-right');
      const pupilL = svgEl.getElementById('miko-pupil-left');
      const pupilR = svgEl.getElementById('miko-pupil-right');

      if (!irisL || !irisR || !pupilL || !pupilR) return;

      // Resting centres (from SVG)
      const centres = {
        irisL:  { cx: 115, cy: 128 },
        irisR:  { cx: 165, cy: 128 },
        pupilL: { cx: 115, cy: 128 },
        pupilR: { cx: 165, cy: 128 },
      };
      const MAX_OFFSET = 3;

      function moveEyes(mx, my) {
        const rect = svgEl.getBoundingClientRect();
        const svgW = rect.width;
        const svgH = rect.height;
        // Map cursor to SVG coordinate space
        const nx = (mx - rect.left) / svgW;  // 0–1
        const ny = (my - rect.top)  / svgH;  // 0–1
        const dx = (nx - 0.5) * 2 * MAX_OFFSET;
        const dy = (ny - 0.5) * 2 * MAX_OFFSET;

        irisL.setAttribute('cx',  centres.irisL.cx  + dx);
        irisL.setAttribute('cy',  centres.irisL.cy  + dy);
        irisR.setAttribute('cx',  centres.irisR.cx  + dx);
        irisR.setAttribute('cy',  centres.irisR.cy  + dy);
        pupilL.setAttribute('cx', centres.pupilL.cx + dx);
        pupilL.setAttribute('cy', centres.pupilL.cy + dy);
        pupilR.setAttribute('cx', centres.pupilR.cx + dx);
        pupilR.setAttribute('cy', centres.pupilR.cy + dy);
      }

      // Throttle to ~30fps
      let lastMove = 0;
      document.addEventListener('mousemove', (e) => {
        const now = performance.now();
        if (now - lastMove < 33) return;
        lastMove = now;
        moveEyes(e.clientX, e.clientY);
      });

      // Attach Pet Miko easter egg to the new SVG element
      attachPetMikoEgg(svgEl);
    })
    .catch(() => {
      // Fallback: easter egg on original img
      attachPetMikoEgg(avatar);
    });
})();


/* ── Pet Miko Easter Egg ────────────────────── */
function attachPetMikoEgg(avatarEl) {
  let clickCount = 0;
  let resetTimer = null;

  const speech = document.getElementById('avatar-speech');

  avatarEl.addEventListener('click', () => {
    clickCount++;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => { clickCount = 0; }, 2500);

    if (clickCount === 1) {
      // First click — little speech bubble
      showSpeech('😸');
    } else if (clickCount === 2) {
      showSpeech('Heh~ 🍊');
    } else if (clickCount >= 3) {
      clickCount = 0;
      triggerPetMiko(avatarEl);
    }
  });

  function showSpeech(text) {
    if (!speech) return;
    speech.textContent = text;
    speech.hidden = false;
    clearTimeout(speech._timer);
    speech._timer = setTimeout(() => { speech.hidden = true; }, 1800);
  }
}

function triggerPetMiko(avatarEl) {
  // 1. Wiggle
  avatarEl.classList.remove('avatar-wiggle');
  // Force reflow
  void avatarEl.offsetWidth;
  avatarEl.classList.add('avatar-wiggle');
  avatarEl.addEventListener('animationend', () => {
    avatarEl.classList.remove('avatar-wiggle');
  }, { once: true });

  // 2. Speech bubble
  const speech = document.getElementById('avatar-speech');
  if (speech) {
    speech.textContent = 'Purrrr~ 🍊';
    speech.hidden = false;
    clearTimeout(speech._timer);
    speech._timer = setTimeout(() => { speech.hidden = true; }, 2800);
  }

  // 3. Confetti burst
  const confettiItems = ['🍊', '🐾', '✨', '🍊', '🐾', '🍊', '✨', '🍊'];
  const rect = avatarEl.getBoundingClientRect
    ? avatarEl.getBoundingClientRect()
    : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };

  const originX = rect.left + rect.width  / 2;
  const originY = rect.top  + rect.height / 2;

  for (let i = 0; i < 22; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.textContent = confettiItems[i % confettiItems.length];

    const angle    = Math.random() * Math.PI * 2;
    const speed    = 120 + Math.random() * 180;
    const tx       = Math.cos(angle) * speed;
    const ty       = Math.sin(angle) * speed;
    const duration = 0.7 + Math.random() * 0.6;
    const delay    = Math.random() * 0.15;

    piece.style.cssText = `
      left: ${originX}px;
      top: ${originY}px;
      animation: confettiFall ${duration}s ${delay}s ease-out forwards;
      transform: translate(${tx}px, ${ty}px);
    `;

    // Override the keyframe direction
    piece.animate(
      [
        { transform: `translate(0, 0) rotate(0deg) scale(1)`,                  opacity: 1 },
        { transform: `translate(${tx}px, ${ty - 80}px) rotate(360deg) scale(0.4)`, opacity: 0 },
      ],
      {
        duration: (duration * 1000),
        delay:    (delay    * 1000),
        easing:   'cubic-bezier(0.2, 0.8, 0.5, 1)',
        fill:     'forwards',
      }
    );

    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), (duration + delay + 0.2) * 1000);
  }
}


/* ── Paw Print Cursor Trail ─────────────────── */
(function initPawCursor() {
  const canvas = document.getElementById('paw-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  // Pre-draw a paw print to an offscreen canvas
  const PSIZE = 28;
  const offscreen = document.createElement('canvas');
  offscreen.width  = PSIZE;
  offscreen.height = PSIZE;
  const octx = offscreen.getContext('2d');

  function drawPawShape(c, s) {
    c.fillStyle = '#FF8C42';
    // Main pad
    c.beginPath();
    c.ellipse(s * 0.5, s * 0.68, s * 0.22, s * 0.19, 0, 0, Math.PI * 2);
    c.fill();
    // Toe pads
    const toes = [
      [0.22, 0.42, s * 0.11, s * 0.10],
      [0.42, 0.32, s * 0.11, s * 0.10],
      [0.62, 0.32, s * 0.11, s * 0.10],
      [0.82, 0.42, s * 0.11, s * 0.10],
    ];
    for (const [tx, ty, rx, ry] of toes) {
      c.beginPath();
      c.ellipse(s * tx, s * ty, rx, ry, 0, 0, Math.PI * 2);
      c.fill();
    }
  }

  drawPawShape(octx, PSIZE);

  const prints = [];

  // Alternate paw angle left/right
  let leftRight = 0;

  let lastX = -999, lastY = -999;
  const MIN_DIST = 55;

  document.addEventListener('mousemove', (e) => {
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    if (Math.sqrt(dx * dx + dy * dy) < MIN_DIST) return;

    lastX = e.clientX;
    lastY = e.clientY;
    leftRight ^= 1;

    // Direction angle
    const angle = Math.atan2(dy, dx) + Math.PI / 2;
    const sideOffset = (leftRight ? 1 : -1) * 10;
    const perpAngle  = angle + Math.PI / 2;

    prints.push({
      x:       e.clientX + Math.cos(perpAngle) * sideOffset,
      y:       e.clientY + Math.sin(perpAngle) * sideOffset,
      angle,
      alpha:   0.55,
      born:    performance.now(),
      life:    900, // ms
    });

    if (prints.length > 60) prints.shift();
  });

  function render(now) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = prints.length - 1; i >= 0; i--) {
      const p = prints[i];
      const age = now - p.born;
      if (age > p.life) {
        prints.splice(i, 1);
        continue;
      }
      const fade = 1 - age / p.life;
      ctx.save();
      ctx.globalAlpha = p.alpha * fade;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.drawImage(offscreen, -PSIZE / 2, -PSIZE / 2, PSIZE, PSIZE);
      ctx.restore();
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
})();


/* ── About paw card: populate paw grid ──────── */
(function populatePawGrid() {
  const grid = document.querySelector('.paw-grid');
  if (!grid) return;
  for (let i = 0; i < 15; i++) {
    const img = document.createElement('img');
    img.src    = 'assets/paw-print.svg';
    img.alt    = '';
    img.width  = 28;
    img.height = 28;
    grid.appendChild(img);
  }
})();


/* ── Flip cards: keyboard toggle ────────────── */
(function initFlipCardKeyboard() {
  const cards = document.querySelectorAll('.flip-card');
  cards.forEach(card => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.classList.toggle('flipped');
        const inner = card.querySelector('.flip-card-inner');
        if (card.classList.contains('flipped')) {
          inner.style.transform = 'rotateY(180deg)';
        } else {
          inner.style.transform = '';
        }
      }
    });
  });
})();


/* ── Smooth scroll for nav links ────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
