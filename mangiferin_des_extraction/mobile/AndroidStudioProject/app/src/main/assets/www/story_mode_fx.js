/*
 * Story Mode visual FX
 * Lightweight, dependency-free canvas ambience, pointer parallax, chapter sweeps,
 * and answer/character celebration effects. Decorative only; no lab logic lives here.
 */
(() => {
  'use strict';

  const reduceMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const raf = window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : (fn) => window.setTimeout(() => fn(performance.now()), 33);
  const caf = window.cancelAnimationFrame ? window.cancelAnimationFrame.bind(window) : window.clearTimeout.bind(window);
  const introAccent = [190, 236, 162];
  const palakAccent = [244, 195, 111];
  const chapterAccents = [
    [190, 236, 162], [96, 209, 184], [237, 192, 113], [151, 212, 179],
    [230, 184, 114], [91, 193, 173], [152, 193, 230], [214, 192, 241],
    [213, 226, 146], [244, 194, 116], [186, 229, 164]
  ];
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const random = (min, max) => min + Math.random() * (max - min);

  class AmbientField {
    constructor(host, variant) {
      this.host = host;
      this.variant = variant;
      this.canvas = document.createElement('canvas');
      this.canvas.className = 'story-fx-canvas';
      this.canvas.setAttribute('aria-hidden', 'true');
      this.host.prepend(this.canvas);
      try {
        this.ctx = this.canvas.getContext('2d', { alpha: true, desynchronized: true });
      } catch (_) {
        this.ctx = null;
      }
      if (!this.ctx) {
        this.canvas.remove();
        return;
      }

      this.width = 0;
      this.height = 0;
      this.dpr = 1;
      this.particles = [];
      this.accent = introAccent.slice();
      this.pointer = { x: 0.5, y: 0.5, active: false };
      this.visible = true;
      this.rafId = 0;
      this.lastFrame = 0;
      this.destroyed = false;
      this.onPointerMove = this.onPointerMove.bind(this);
      this.onPointerLeave = this.onPointerLeave.bind(this);
      this.onResize = this.onResize.bind(this);
      this.tick = this.tick.bind(this);

      this.host.addEventListener('pointermove', this.onPointerMove, { passive: true });
      this.host.addEventListener('pointerleave', this.onPointerLeave, { passive: true });
      window.addEventListener('resize', this.onResize, { passive: true });
      document.addEventListener('visibilitychange', this.onResize);

      if ('ResizeObserver' in window) {
        this.resizeObserver = new window.ResizeObserver(this.onResize);
        this.resizeObserver.observe(this.host);
      }
      if ('IntersectionObserver' in window) {
        this.intersectionObserver = new window.IntersectionObserver((entries) => {
          this.visible = entries.some((entry) => entry.isIntersecting);
          if (this.visible) this.start();
          else this.stop();
          if (reduceMotion && this.visible) this.paint(performance.now(), 0);
        }, { threshold: 0.02 });
        this.intersectionObserver.observe(this.host);
      }

      this.resize();
      this.start();
    }

    onResize() {
      this.resize();
      if (reduceMotion && this.visible) this.paint(performance.now(), 0);
      else this.start();
    }

    resize() {
      const rect = this.host.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) {
        this.width = 0;
        this.height = 0;
        this.visible = false;
        this.stop();
        return;
      }
      this.width = rect.width;
      this.height = rect.height;
      this.dpr = clamp(window.devicePixelRatio || 1, 1, 2);
      this.canvas.width = Math.round(this.width * this.dpr);
      this.canvas.height = Math.round(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      const count = clamp(Math.round((this.width * this.height) / 9400), 24, 58);
      if (this.particles.length !== count) this.seedParticles(count);
      this.visible = true;
      if (reduceMotion) this.paint(performance.now(), 0);
    }

    seedParticles(count) {
      this.particles = Array.from({ length: count }, (_, index) => ({
        x: Math.random(),
        y: Math.random(),
        vx: random(-0.009, 0.009),
        vy: random(-0.018, -0.004),
        radius: random(0.65, index % 6 === 0 ? 2.25 : 1.45),
        phase: random(0, Math.PI * 2),
        drift: random(0.25, 1),
        kind: index % 11 === 0 ? 'leaf' : (index % 5 === 0 ? 'spark' : 'dot'),
        tone: index % 4
      }));
    }

    setAccent(rgb) {
      this.accent = rgb.slice();
    }

    onPointerMove(event) {
      const rect = this.host.getBoundingClientRect();
      if (!rect.width || !rect.height || event.pointerType === 'touch') return;
      this.pointer.x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      this.pointer.y = clamp((event.clientY - rect.top) / rect.height, 0, 1);
      this.pointer.active = true;
      const shiftX = (this.pointer.x - 0.5) * 11;
      const shiftY = (this.pointer.y - 0.5) * 8;
      this.host.style.setProperty('--fx-shift-x', `${shiftX.toFixed(1)}px`);
      this.host.style.setProperty('--fx-shift-y', `${shiftY.toFixed(1)}px`);
    }

    onPointerLeave() {
      this.pointer.active = false;
      this.host.style.setProperty('--fx-shift-x', '0px');
      this.host.style.setProperty('--fx-shift-y', '0px');
    }

    start() {
      if (reduceMotion || this.rafId || this.destroyed || !this.width || !this.height) return;
      this.rafId = raf(this.tick);
    }

    stop() {
      if (this.rafId) caf(this.rafId);
      this.rafId = 0;
    }

    tick(timestamp) {
      this.rafId = 0;
      if (this.destroyed || reduceMotion) return;
      if (this.visible && !document.hidden && this.width && this.height) {
        const dt = this.lastFrame ? clamp((timestamp - this.lastFrame) / 1000, 0, 0.05) : 0.016;
        this.paint(timestamp, dt);
        this.lastFrame = timestamp;
      }
      this.start();
    }

    drawLeaf(ctx, x, y, radius, rotation, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(-radius, 0);
      ctx.quadraticCurveTo(-radius * 0.18, -radius * 0.86, radius, 0);
      ctx.quadraticCurveTo(radius * 0.12, radius * 0.72, -radius, 0);
      ctx.fill();
      ctx.globalAlpha = alpha * 0.8;
      ctx.beginPath();
      ctx.moveTo(-radius * 0.72, 0);
      ctx.quadraticCurveTo(0, 0, radius * 0.72, 0);
      ctx.stroke();
      ctx.restore();
    }

    paint(timestamp, dt) {
      if (!this.ctx || !this.width || !this.height) return;
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;
      const time = timestamp / 1000;
      const pointerX = this.pointer.active ? this.pointer.x : 0.68;
      const pointerY = this.pointer.active ? this.pointer.y : 0.42;
      ctx.clearRect(0, 0, w, h);

      const halo = ctx.createRadialGradient(pointerX * w, pointerY * h, 0, pointerX * w, pointerY * h, Math.max(w, h) * 0.48);
      halo.addColorStop(0, `rgba(${this.accent[0]},${this.accent[1]},${this.accent[2]},${this.pointer.active ? 0.11 : 0.045})`);
      halo.addColorStop(1, 'rgba(67,180,164,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Fine orbital arcs and a drifting molecule network add a layered HUD-like depth.
      ctx.save();
      ctx.setLineDash([2, 8]);
      ctx.lineWidth = 0.75;
      ctx.strokeStyle = `rgba(${this.accent[0]},${this.accent[1]},${this.accent[2]},0.12)`;
      ctx.beginPath();
      ctx.ellipse(w * 0.76, h * 0.53, w * 0.14, h * 0.35, -0.28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      const nodes = Array.from({ length: 7 }, (_, i) => ({
        x: w * (0.63 + (i % 4) * 0.087) + Math.sin(time * 0.34 + i) * 6,
        y: h * (0.22 + Math.floor(i / 4) * 0.34 + (i % 3) * 0.07) + Math.cos(time * 0.29 + i * 1.7) * 5
      }));
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const distance = Math.hypot(dx, dy);
          if (distance < Math.min(w * 0.16, 128)) {
            ctx.strokeStyle = `rgba(${this.accent[0]},${this.accent[1]},${this.accent[2]},${0.14 * (1 - distance / Math.min(w * 0.16, 128))})`;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }
      nodes.forEach((node, i) => {
        ctx.beginPath();
        ctx.fillStyle = i % 2 ? 'rgba(126,224,202,.48)' : `rgba(${this.accent[0]},${this.accent[1]},${this.accent[2]},.58)`;
        ctx.shadowBlur = 11;
        ctx.shadowColor = ctx.fillStyle;
        ctx.arc(node.x, node.y, i % 3 === 0 ? 2.2 : 1.45, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      this.particles.forEach((particle) => {
        if (dt && !reduceMotion) {
          particle.x += particle.vx * dt;
          particle.y += particle.vy * dt;
          if (particle.y < -0.06) { particle.y = 1.06; particle.x = Math.random(); }
          if (particle.x < -0.04) particle.x = 1.04;
          if (particle.x > 1.04) particle.x = -0.04;
        }
        const parallax = (particle.drift - 0.4) * 12;
        const x = particle.x * w + (pointerX - 0.5) * parallax;
        const y = particle.y * h + Math.sin(time * 0.55 + particle.phase) * particle.drift * 3 + (pointerY - 0.5) * parallax * 0.35;
        const twinkle = 0.42 + (Math.sin(time * 1.5 + particle.phase) + 1) * 0.24;
        const radius = particle.radius * (0.82 + twinkle * 0.32);
        const alpha = twinkle * (0.2 + particle.drift * 0.38);
        const color = particle.tone === 1
          ? '112,218,198'
          : (particle.tone === 2 ? '255,207,133' : `${this.accent[0]},${this.accent[1]},${this.accent[2]}`);
        ctx.fillStyle = `rgba(${color},${alpha})`;
        ctx.strokeStyle = `rgba(${color},${alpha * 0.62})`;
        ctx.shadowBlur = radius * 5;
        ctx.shadowColor = `rgba(${color},${alpha})`;
        if (particle.kind === 'leaf') {
          this.drawLeaf(ctx, x, y, radius * 4.2, Math.sin(time * 0.28 + particle.phase) * 0.55, alpha * 0.8);
        } else if (particle.kind === 'spark') {
          ctx.beginPath();
          ctx.moveTo(x - radius * 2.2, y);
          ctx.lineTo(x + radius * 2.2, y);
          ctx.moveTo(x, y - radius * 2.2);
          ctx.lineTo(x, y + radius * 2.2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(x, y, radius * 0.72, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.shadowBlur = 0;
    }
  }

  const ambientFields = [];

  function refreshAmbient() {
    ambientFields.forEach((field) => {
      field.resize();
      if (reduceMotion) field.paint(performance.now(), 0);
      else field.start();
    });
  }

  function burstAt(target, options = {}) {
    if (!target || !target.getBoundingClientRect) return;
    const rect = target.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    const x = rect.left + rect.width * (options.x ?? 0.5);
    const y = rect.top + rect.height * (options.y ?? 0.45);
    const layer = document.createElement('div');
    layer.className = 'story-fx-burst';
    layer.setAttribute('aria-hidden', 'true');
    const count = reduceMotion ? 5 : (options.count || 16);
    const palette = options.warm
      ? ['#ffe0a0', '#f3bd64', '#fff7d6', '#b9e27e']
      : ['#d9f29c', '#a9efd9', '#fff0b4', '#77d7c5'];
    for (let i = 0; i < count; i++) {
      const spark = document.createElement('i');
      spark.className = `fx-burst-spark${i % 3 === 0 ? ' star' : ''}`;
      const angle = (Math.PI * 2 * i) / count + random(-0.22, 0.22);
      const distance = random(25, options.distance || 92);
      spark.style.setProperty('--origin-x', `${x}px`);
      spark.style.setProperty('--origin-y', `${y}px`);
      spark.style.setProperty('--spark-size', `${random(4, i % 3 === 0 ? 9 : 6)}px`);
      spark.style.setProperty('--spark-color', palette[i % palette.length]);
      spark.style.setProperty('--spark-dx', `${Math.cos(angle) * distance}px`);
      spark.style.setProperty('--spark-dy', `${Math.sin(angle) * distance}px`);
      spark.style.setProperty('--spark-rot', `${Math.round(random(-160, 160))}deg`);
      spark.style.setProperty('--spark-delay', `${random(0, 0.12).toFixed(2)}s`);
      layer.appendChild(spark);
    }
    if (options.label) {
      const label = document.createElement('span');
      label.className = 'fx-burst-label';
      label.textContent = options.label;
      label.style.setProperty('--origin-x', `${x}px`);
      label.style.setProperty('--origin-y', `${y - 9}px`);
      layer.appendChild(label);
    }
    document.body.appendChild(layer);
    window.setTimeout(() => layer.remove(), 1150);
  }

  function pulse(element, className, duration = 820) {
    if (!element) return;
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
    window.setTimeout(() => element.classList.remove(className), duration);
  }

  function animateScene(detail = {}) {
    const card = document.getElementById('sceneCard');
    const hero = document.getElementById('missionHero');
    const index = Number.isFinite(detail.index) ? detail.index : 0;
    const accent = chapterAccents[index % chapterAccents.length];
    if (hero) {
      hero.dataset.chapter = String(index + 1);
      hero.style.setProperty('--fx-accent-rgb', accent.join(','));
    }
    ambientFields.forEach((field) => field.setAccent(accent));
    if (!card) return;
    card.classList.remove('fx-enter');
    void card.offsetWidth;
    card.classList.add('fx-enter');
    const sweep = document.createElement('span');
    sweep.className = 'fx-scene-sweep';
    sweep.setAttribute('aria-hidden', 'true');
    card.appendChild(sweep);
    window.setTimeout(() => {
      sweep.remove();
      card.classList.remove('fx-enter');
    }, 850);
  }

  function showGuidePopout(detail = {}) {
    const feedback = document.getElementById('feedback');
    if (!feedback) return null;
    document.getElementById('guidePopout')?.remove();

    const correct = Boolean(detail.correct);
    const name = detail.guideName || 'Your guide';
    const popout = document.createElement('aside');
    popout.id = 'guidePopout';
    popout.className = `guide-popout ${correct ? 'is-correct' : 'is-retry'}`;
    popout.setAttribute('role', 'status');
    popout.setAttribute('aria-live', 'polite');
    popout.setAttribute('aria-atomic', 'true');

    const portrait = document.createElement('div');
    portrait.className = 'popout-character';
    portrait.setAttribute('aria-hidden', 'true');
    const orbit = document.createElement('span');
    orbit.className = 'popout-orbit';
    const image = document.createElement('img');
    image.src = detail.expressionImage || detail.guideImage || 'assets/bhumika-3d.png';
    image.alt = '';
    image.width = 848;
    image.height = 1264;
    image.decoding = 'async';
    const expression = document.createElement('span');
    expression.className = 'popout-expression';
    expression.setAttribute('aria-hidden', 'true');
    expression.textContent = correct ? '😊' : '🤔';
    portrait.append(orbit, image, expression);

    const copy = document.createElement('div');
    copy.className = 'popout-copy';
    const kicker = document.createElement('span');
    kicker.className = 'popout-kicker';
    kicker.textContent = `${name} · FIELD GUIDE`;
    const heading = document.createElement('h3');
    heading.className = 'popout-heading';
    heading.textContent = correct ? 'That’s the right call!' : 'Let’s rethink that move.';
    const message = document.createElement('p');
    message.className = 'popout-message';
    message.textContent = detail.feedback || (correct ? 'Checkpoint cleared.' : 'Review the field lesson, then try again.');
    const guideNote = document.createElement('p');
    guideNote.className = 'popout-guide-note';
    const prompt = correct ? 'NEXT MOVE' : 'WATCH OUT';
    const note = correct ? (detail.action || detail.guideLine) : (detail.avoid || detail.guideLine);
    guideNote.textContent = note ? `${prompt} · ${note}` : prompt;
    copy.append(kicker, heading, message, guideNote);

    const badge = document.createElement('span');
    badge.className = 'popout-xp';
    badge.textContent = correct ? `+${detail.points || 10} XP` : 'RETRY';

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'popout-close';
    close.setAttribute('aria-label', 'Dismiss guide message');
    close.textContent = '×';
    close.addEventListener('click', () => {
      popout.classList.add('is-dismissed');
      window.setTimeout(() => popout.remove(), 260);
    }, { once: true });

    const flare = document.createElement('span');
    flare.className = 'popout-flare';
    flare.setAttribute('aria-hidden', 'true');
    popout.append(flare, portrait, copy, badge, close);
    feedback.insertAdjacentElement('afterend', popout);
    raf(() => popout.classList.add('is-visible'));
    return popout;
  }

  function bindCardTilt() {
    if (reduceMotion || (window.matchMedia && !window.matchMedia('(pointer:fine)').matches)) return;
    document.querySelectorAll('.character-choice').forEach((card) => {
      card.classList.add('fx-tilt');
      card.addEventListener('pointermove', (event) => {
        if (event.pointerType === 'touch') return;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty('--tilt-x', `${((x - 0.5) * 5.5).toFixed(2)}deg`);
        card.style.setProperty('--tilt-y', `${((0.5 - y) * 4.2).toFixed(2)}deg`);
        card.style.setProperty('--spot-x', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--spot-y', `${(y * 100).toFixed(1)}%`);
      }, { passive: true });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
        card.style.setProperty('--spot-x', '50%');
        card.style.setProperty('--spot-y', '50%');
      }, { passive: true });
    });
  }

  function init() {
    const intro = document.querySelector('.cinematic-hero');
    const missionHero = document.getElementById('missionHero');
    if (intro) ambientFields.push(new AmbientField(intro, 'intro'));
    if (missionHero) ambientFields.push(new AmbientField(missionHero, 'mission'));
    bindCardTilt();
    refreshAmbient();

    window.addEventListener('story:character', (event) => {
      const id = event.detail && event.detail.id;
      const card = document.querySelector(`.character-choice[data-character="${id}"]`);
      const accent = id === 'palak' ? palakAccent : introAccent;
      document.documentElement.style.setProperty('--guide-accent', `rgb(${accent.join(',')})`);
      ambientFields.forEach((field) => field.setAccent(accent));
      pulse(card, 'fx-selected-pulse');
      burstAt(card, { label: 'GUIDE READY', count: 15, warm: id === 'palak', distance: 74 });
    });

    window.addEventListener('story:start', () => {
      refreshAmbient();
      burstAt(missionHero, { label: 'MISSION LIVE', count: 20, distance: 115 });
    });

    window.addEventListener('story:chapter', (event) => {
      animateScene(event.detail || {});
      refreshAmbient();
    });

    window.addEventListener('story:answer', (event) => {
      const detail = event.detail || {};
      const target = detail.target;
      const popout = showGuidePopout(detail);
      if (detail.correct) {
        pulse(target, 'fx-correct-pop', 520);
        burstAt(target, { label: `+${detail.points || 10} XP`, count: 18, distance: 88 });
        burstAt(popout, { count: 13, distance: 70 });
      } else {
        pulse(target, 'fx-incorrect-shake', 440);
        burstAt(popout, { label: 'CHECK THE CLUE', count: 16, warm: true, distance: 74 });
      }
    });

    window.addEventListener('story:complete', () => {
      const medal = document.querySelector('.badge-medal');
      burstAt(medal, { label: 'FIELD SCIENTIST', count: 28, warm: true, distance: 145 });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
