/* main.js: layout, motion and image slots.
   The game layer lives in game.js; this file works without it. */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Split headings into letters for the entrance ---------- */
  document.querySelectorAll('[data-split]').forEach((el) => {
    const text = el.textContent.trim();
    const offset = parseInt(el.dataset.splitOffset, 10) || 0;
    el.textContent = '';
    const label = document.createElement('span');
    label.className = 'sr-only';
    label.textContent = text;
    const chars = document.createElement('span');
    chars.setAttribute('aria-hidden', 'true');
    [...text].forEach((ch, i) => {
      const s = document.createElement('span');
      s.className = 'char';
      s.style.setProperty('--i', i + offset);
      s.textContent = ch === ' ' ? ' ' : ch;
      chars.appendChild(s);
    });
    el.append(label, chars);
  });

  /* ---------- Header state on scroll ---------- */
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  /* ---------- Count-up numbers ---------- */
  const runCount = (el) => {
    const end = Number(el.dataset.count);
    if (reduceMotion) { el.textContent = end; return; }
    const start = performance.now();
    const dur = 1500;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    requestAnimationFrame(step);
  };
  const counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { runCount(entry.target); cio.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => cio.observe(el));
  }

  /* ---------- Pointer effects: tilt, glow, magnetic ---------- */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('[data-tilt]').forEach((el) => {
      const max = Number(el.dataset.tilt) || 10;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--rx', ((0.5 - y) * max).toFixed(2) + 'deg');
        el.style.setProperty('--ry', ((x - 0.5) * max).toFixed(2) + 'deg');
        el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });

    document.querySelectorAll('.card, .t-card, .path-tile').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });

    document.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * 0.22}px, ${y * 0.32}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    /* Cursor ring that trails the pointer */
    const ring = document.createElement('div');
    ring.className = 'cursor';
    ring.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ring);
    let mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener('pointermove', (e) => {
      mx = e.clientX; my = e.clientY;
      ring.classList.add('visible');
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => ring.classList.remove('visible'));
    document.addEventListener('pointerover', (e) => {
      const t = e.target.closest('a, button, summary, [data-cursor], .lights-rig');
      ring.classList.toggle('hover', !!t);
      ring.classList.toggle('gold', !!(t && t.matches('.shard:not(.found)')));
    });
    window.addEventListener('pointerdown', () => ring.classList.add('down'));
    window.addEventListener('pointerup', () => ring.classList.remove('down'));
    const follow = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(follow);
    };
    requestAnimationFrame(follow);
  }

  /* ---------- Page transitions ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.protocol !== location.protocol || url.host !== location.host) return;
    if (url.pathname === location.pathname) return;
    if (reduceMotion) return;
    e.preventDefault();
    const wipe = document.createElement('div');
    wipe.className = 'wipe';
    wipe.innerHTML = '<span class="wipe-mark">NA</span>';
    document.body.appendChild(wipe);
    setTimeout(() => { location.href = a.href; }, 480);
  });
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) document.querySelectorAll('.wipe').forEach((w) => w.remove());
  });

  /* ---------- Background: a dot grid that bends around the pointer ---------- */
  const canvas = document.querySelector('.bg-canvas');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    const GAP = 34;
    const RADIUS = 170;
    let w = 0, h = 0, dots = [], raf = 0;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = GAP / 2; y < h + GAP; y += GAP) {
        for (let x = GAP / 2; x < w + GAP; x += GAP) dots.push(x, y);
      }
      if (reduceMotion) draw(0);
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < dots.length; i += 2) {
        let x = dots[i];
        let y = dots[i + 1];
        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < RADIUS * RADIUS) {
          const d = Math.sqrt(d2) || 1;
          const f = 1 - d / RADIUS;
          x += (dx / d) * f * 20;
          y += (dy / d) * f * 20;
          const r = 1.1 + f * 1.8;
          ctx.fillStyle = `rgba(255, ${Math.round(90 + f * 90)}, 31, ${0.12 + f * 0.6})`;
          ctx.fillRect(x - r, y - r, r * 2, r * 2);
        } else {
          const wave = Math.sin(x * 0.011 + y * 0.007 + t * 0.0007) * 0.5 + 0.5;
          ctx.fillStyle = `rgba(255, 255, 255, ${0.035 + wave * 0.06})`;
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      }
    };

    const loop = (t) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('resize', resize);
    resize();
    if (!reduceMotion) {
      window.addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
      document.addEventListener('visibilitychange', () => {
        cancelAnimationFrame(raf);
        if (!document.hidden) raf = requestAnimationFrame(loop);
      });
      raf = requestAnimationFrame(loop);
    }
  }

  /* ---------- Image slots ----------
     Each .slot names the picture it expects (data-src). If the file exists it
     fades in; if not, the styled placeholder stays. Inside a gallery, optional
     slots are only tried once the slot before them has loaded. */
  const loadSlot = (slot) => new Promise((resolve) => {
    if (slot.classList.contains('has-img')) { resolve(true); return; }
    const src = slot.dataset.src;
    const tries = [src, src.replace(/\.jpe?g$/i, '.png')].filter((v, i, arr) => arr.indexOf(v) === i);
    const attempt = (i) => {
      if (i >= tries.length) { slot.classList.add('is-missing'); resolve(false); return; }
      const img = new Image();
      img.alt = slot.dataset.alt || '';
      img.decoding = 'async';
      img.onload = () => { slot.appendChild(img); slot.classList.add('has-img'); resolve(true); };
      img.onerror = () => attempt(i + 1);
      img.src = tries[i];
    };
    attempt(0);
  });

  const loadSlots = async (root = document) => {
    const groups = new Map();
    root.querySelectorAll('.slot[data-src]').forEach((slot) => {
      const group = slot.closest('.gallery') || slot;
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(slot);
    });
    groups.forEach(async (slots) => {
      for (const slot of slots) {
        const ok = await loadSlot(slot);
        if (!ok) {
          slots.slice(slots.indexOf(slot) + 1).forEach((s) => s.classList.add('is-missing'));
          break;
        }
      }
    });
  };
  window.loadSlots = loadSlots;
  loadSlots();

  /* ---------- Lightbox for loaded pictures ---------- */
  document.addEventListener('click', (e) => {
    const img = e.target.closest('.slot.has-img img');
    if (!img) return;
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', img.alt || 'Image');
    const big = new Image();
    big.src = img.src;
    big.alt = img.alt;
    box.appendChild(big);
    const close = () => { box.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = (ev) => { if (ev.key === 'Escape') close(); };
    box.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    document.body.appendChild(box);
  });

  /* ---------- Project videos: sound toggle, pause when off screen ---------- */
  document.querySelectorAll('.video-slot').forEach((box) => {
    const video = box.querySelector('video');
    const btn = box.querySelector('.video-sound');
    if (!video) return;
    if (reduceMotion) { video.removeAttribute('autoplay'); video.pause(); video.controls = true; }
    if (btn) {
      btn.addEventListener('click', () => {
        video.muted = !video.muted;
        if (!video.muted) { video.currentTime = 0; video.play().catch(() => {}); }
        btn.setAttribute('aria-pressed', String(!video.muted));
        btn.setAttribute('aria-label', video.muted ? 'Turn sound on' : 'Turn sound off');
      });
    }
    if ('IntersectionObserver' in window && !reduceMotion) {
      new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) video.play().catch(() => {});
          else video.pause();
        });
      }, { threshold: 0.25 }).observe(box);
    }
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
