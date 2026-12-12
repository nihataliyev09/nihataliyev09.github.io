/* game.js: the optional game layer.
   Memory shards, combos, XP levels (each level is a chapter of my life),
   quests, particles, sound, and the final unlock. Progress is saved in
   localStorage. Every fact here is also written on the pages themselves. */
(() => {
  'use strict';

  const KEY = 'nihat-portfolio-game-v1';
  const PAGE = document.body.dataset.page || 'home';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COMBO_MS = 6000;
  const SHARD_XP = 30;
  const CRIT_CHANCE = 0.18;

  /* ---------- Content ---------- */
  const PAGES = {
    home: { name: 'Home', where: 'Home' },
    about: { name: 'About', where: 'About' },
    projects: { name: 'Projects', where: 'Projects' },
  };

  const SHARDS = {
    languages: { page: 'home', stat: 'CHA', title: 'Three languages', text: 'I speak Azerbaijani, English and Russian.' },
    f1: { page: 'home', stat: 'SPD', title: 'Formula 1', text: 'I love Formula 1, and I got to see it up close volunteering at the Baku City Circuit.' },
    ada: { page: 'about', stat: 'INT', title: 'ADA University', text: "I'm a first-year Computer Science student at ADA University." },
    usg: { page: 'about', stat: 'CHA', title: 'Student Government', text: "I'm a member of the United Student Government." },
    watchmen: { page: 'about', stat: 'HRT', title: 'The Watchmen', text: "I'm one of the university Watchmen, the volunteers who keep events running." },
    workflow: { page: 'about', stat: 'INT', title: 'Force multiplier', text: 'I built an automated prompt workflow that lets me do the work of 5–10 people.' },
    olympiad: { page: 'about', stat: 'INT', title: 'Olympiad, 2021', text: 'I won the first round of the Informatics Olympiad in Baku in 2021.' },
    website: { page: 'about', stat: 'INT', title: 'First website', text: 'My first website was for a dropshipping idea, back in 2021.' },
    lead: { page: 'about', stat: 'CHA', title: 'Team leader', text: 'I led teams at Baku Business Club (2024) and at Future of Aviation with AI, Heydar Aliyev Airport (2025).' },
    mun: { page: 'about', stat: 'CHA', title: 'Model UN', text: 'I was deputy head of admins at one school MUN, and an admin at several more.' },
    volunteer: { page: 'about', stat: 'HRT', title: 'Best Volunteer', text: 'More than 20 events this summer, and the Best Volunteer award at fiesta.az.' },
    notes: { page: 'about', stat: 'HRT', title: 'Study notes', text: 'More than 70 students have used my study notes.' },
    music: { page: 'about', stat: 'DEX', title: 'Music school', text: 'I finished music school in piano and violin and played in concerts.' },
    sport: { page: 'about', stat: 'STR', title: 'Training', text: 'I play volleyball, train at the gym and do MMA.' },
    site: { page: 'projects', stat: 'INT', title: 'This site', text: 'I built this site from scratch in plain HTML, CSS and JavaScript.' },
  };
  const SHARD_IDS = Object.keys(SHARDS);
  const TOTAL = SHARD_IDS.length;

  const QUESTS = [
    { id: 'tour', title: 'World tour', desc: 'Visit all three pages.', xp: 100, stat: null,
      reveal: 'I also volunteered at national team football matches.' },
    { id: 'reader', title: 'The whole story', desc: 'Scroll to the end of the About page.', xp: 60, stat: 'HRT',
      reveal: 'At ADA School I was named Student of the Month.' },
    { id: 'combo', title: 'Combo ×4', desc: 'Collect four shards in a row before the combo timer runs out.', xp: 120, stat: 'STR',
      reveal: 'Chaining things is my thing: my prompt workflow does the work of 5–10 people.' },
    { id: 'lights', title: 'Lights out', desc: 'React in under 400 ms in the F1 start on the About page.', xp: 150, stat: 'SPD',
      reveal: 'I volunteered at the Formula 1 Azerbaijan Grand Prix at Baku City Circuit.' },
    { id: 'encore', title: 'Encore', desc: 'Play the melody on the About page piano.', xp: 150, stat: 'DEX',
      reveal: 'That was Ode to Joy. I finished music school in piano and violin and played in concerts.' },
    { id: 'inspector', title: 'Inspector', desc: 'Open all four project files.', xp: 120, stat: 'INT',
      reveal: 'Project 4 is the site you are on right now.' },
    { id: 'hunter', title: 'Memory hunter', desc: `Find all ${TOTAL} memory shards.`, xp: 200, stat: null,
      reveal: `That's all ${TOTAL}. Every one of them is true.` },
  ];

  /* Levels are the chapters of my life, in order. */
  const LEVELS = [
    { xp: 0, title: 'New Player', chapter: 'Start', text: 'Every run starts somewhere.' },
    { xp: 100, title: 'The Olympiad Kid', chapter: '2021', text: '2021: I won the first round of the Informatics Olympiad in Baku.' },
    { xp: 260, title: 'The Builder', chapter: '2021', text: '2021: I built my first website, for a dropshipping idea.' },
    { xp: 480, title: 'The Captain', chapter: '2024–2025', text: 'Team leader at Baku Business Club in 2024, then at Future of Aviation with AI at Heydar Aliyev Airport in 2025.' },
    { xp: 760, title: 'The Volunteer', chapter: 'Summer 2026', text: 'More than 20 events in one summer, from the F1 Grand Prix to fiesta.az, where I won Best Volunteer.' },
    { xp: 1100, title: 'The Student', chapter: 'Now', text: 'Now: first-year Computer Science at ADA University, United Student Government, and the Watchmen.' },
  ];

  const STATS = ['INT', 'CHA', 'HRT', 'DEX', 'STR', 'SPD'];
  const STAT_NAMES = { INT: 'Intellect', CHA: 'Charisma', HRT: 'Heart', DEX: 'Dexterity', STR: 'Strength', SPD: 'Speed' };

  /* ---------- State ---------- */
  const fresh = () => ({
    xp: 0, shards: {}, quests: {}, visited: {}, opened: {},
    best: null, maxCombo: 0, sound: true, off: false, intro: false, final: false, gold: false,
  });
  let S;
  try {
    S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}'));
  } catch (e) {
    S = fresh();
  }
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode: keep in memory */ }
  };

  const levelIndex = (xp) => {
    let i = 0;
    LEVELS.forEach((l, n) => { if (xp >= l.xp) i = n; });
    return i;
  };
  const foundCount = () => SHARD_IDS.filter((id) => S.shards[id]).length;
  const questsDone = () => QUESTS.filter((q) => S.quests[q.id]).length;

  const statValues = () => {
    const out = {};
    STATS.forEach((s) => { out[s] = { have: 0, total: 0 }; });
    SHARD_IDS.forEach((id) => {
      const st = SHARDS[id].stat;
      out[st].total += 1;
      if (S.shards[id]) out[st].have += 1;
    });
    QUESTS.forEach((q) => {
      if (!q.stat) return;
      out[q.stat].total += 1;
      if (S.quests[q.id]) out[q.stat].have += 1;
    });
    return out;
  };

  /* ---------- Small helpers ---------- */
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ICON = {
    shard: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l4.5 10L12 22 7.5 12z"/></svg>',
    quest: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    gh: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3"/></svg>',
  };

  /* ---------- Sound (Web Audio, generated, no files) ---------- */
  let ac = null;
  const audio = (force) => {
    if (!S.sound && !force) return null;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      return ac;
    } catch (e) {
      return null;
    }
  };
  const tone = (freq, opts = {}) => {
    const a = audio(opts.force);
    if (!a) return;
    const { t = 0, d = 0.15, type = 'triangle', v = 0.06, slide = null } = opts;
    const start = a.currentTime + t;
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, start);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, start + d);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(v, start + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, start + d);
    o.connect(g).connect(a.destination);
    o.start(start);
    o.stop(start + d + 0.05);
  };
  const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
  const sfx = {
    shard(combo, crit) {
      const step = PENTA[Math.min(combo - 1, PENTA.length - 1)];
      const f = 587.33 * Math.pow(2, step / 12);
      tone(f, { d: 0.12, v: 0.07 });
      tone(f * 1.5, { t: 0.07, d: 0.2, v: 0.05 });
      if (crit) tone(f * 2, { t: 0.15, d: 0.35, type: 'sine', v: 0.06 });
    },
    orb(i) { tone(1100 + i * 70, { d: 0.05, type: 'sine', v: 0.018 }); },
    level() { [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, { t: i * 0.08, d: 0.4, v: 0.06 })); },
    quest() { [392, 523.25, 659.25, 783.99].forEach((f, i) => tone(f, { t: i * 0.07, d: 0.3, type: 'square', v: 0.025 })); },
    final() {
      [[523.25, 659.25, 783.99], [587.33, 739.99, 880], [659.25, 830.61, 987.77], [783.99, 987.77, 1174.66, 1567.98]]
        .forEach((chord, i) => chord.forEach((f) => tone(f, { t: i * 0.22, d: i === 3 ? 1.2 : 0.3, v: 0.035 })));
    },
    ui() { tone(880, { d: 0.05, type: 'sine', v: 0.03 }); },
    error() { tone(220, { d: 0.25, type: 'sawtooth', v: 0.04, slide: 110 }); },
  };

  /* ---------- Particles ---------- */
  const fx = el('canvas', 'fx-canvas');
  fx.setAttribute('aria-hidden', 'true');
  document.body.appendChild(fx);
  const fctx = fx.getContext('2d');
  let parts = [];
  let fxRunning = false;
  let fw = 0, fh = 0;
  const fxResize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fw = window.innerWidth; fh = window.innerHeight;
    fx.width = fw * dpr; fx.height = fh * dpr;
    fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  fxResize();
  window.addEventListener('resize', fxResize);

  const COLORS = ['#ffc83d', '#ff5a1f', '#fff3c4', '#ff8a4c', '#ffffff'];
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const fxStart = () => {
    if (fxRunning) return;
    fxRunning = true;
    requestAnimationFrame(fxLoop);
  };

  const burst = (x, y, big) => {
    const n = reduceMotion ? 8 : (big ? 70 : 40);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = (big ? 4 : 3) + Math.random() * (big ? 9 : 6);
      parts.push({
        kind: 'spark', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2,
        g: 0.22, life: 1, decay: 0.014 + Math.random() * 0.02,
        size: 2 + Math.random() * 3.5, color: pick(COLORS),
        rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, sq: Math.random() < 0.5,
      });
    }
    parts.push({ kind: 'ring', x, y, r: 6, life: 1, color: big ? '#ffffff' : '#ffc83d' });
    fxStart();
  };

  const confetti = (n = 180) => {
    const count = reduceMotion ? 0 : n;
    for (let i = 0; i < count; i++) {
      parts.push({
        kind: 'confetti', x: Math.random() * fw, y: -20 - Math.random() * fh * 0.6,
        vx: (Math.random() - 0.5) * 2, vy: 2 + Math.random() * 3, g: 0.03,
        life: 1, decay: 0.0035 + Math.random() * 0.003,
        w: 6 + Math.random() * 6, h: 3 + Math.random() * 4, color: pick(COLORS),
        rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, wob: Math.random() * 6,
      });
    }
    fxStart();
  };

  let hud = null;
  const hudTarget = () => {
    if (!hud) return null;
    const bar = hud.querySelector('.hud-bar');
    const r = (bar && bar.offsetParent ? bar : hud).getBoundingClientRect();
    if (!r.width) return null;
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  const orbs = (x, y, n) => {
    if (reduceMotion || !hudTarget()) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 3 + Math.random() * 5;
      parts.push({ kind: 'orb', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: -i * 2, idx: i, life: 1 });
    }
    fxStart();
  };

  function fxLoop() {
    fctx.clearRect(0, 0, fw, fh);
    const target = hudTarget();
    parts = parts.filter((p) => {
      if (p.kind === 'spark' || p.kind === 'confetti') {
        p.vy += p.g;
        p.vx *= p.kind === 'spark' ? 0.97 : 0.99;
        p.x += p.vx + (p.kind === 'confetti' ? Math.sin((p.wob += 0.05)) * 0.6 : 0);
        p.y += p.vy;
        p.rot += p.vr;
        p.life -= p.decay;
        if (p.life <= 0 || p.y > fh + 40) return false;
        fctx.save();
        fctx.globalAlpha = Math.min(1, p.life * 1.4);
        fctx.fillStyle = p.color;
        fctx.translate(p.x, p.y);
        fctx.rotate(p.rot);
        if (p.kind === 'confetti') fctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        else if (p.sq) fctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        else { fctx.beginPath(); fctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); fctx.fill(); }
        fctx.restore();
        return true;
      }
      if (p.kind === 'ring') {
        p.r += (90 - p.r) * 0.12;
        p.life -= 0.045;
        if (p.life <= 0) return false;
        fctx.save();
        fctx.globalAlpha = p.life;
        fctx.strokeStyle = p.color;
        fctx.lineWidth = 2.5 * p.life + 0.5;
        fctx.beginPath(); fctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); fctx.stroke();
        fctx.restore();
        return true;
      }
      if (p.kind === 'orb') {
        p.t += 1;
        if (p.t < 0) return true;
        if (!target) return false;
        const k = Math.min(1, p.t / 42);
        const pull = k * k * 0.28;
        p.vx *= 0.9; p.vy *= 0.9;
        p.x += p.vx + (target.x - p.x) * pull;
        p.y += p.vy + (target.y - p.y) * pull;
        if (Math.hypot(target.x - p.x, target.y - p.y) < 10 || p.t > 90) {
          sfx.orb(p.idx);
          pulseHud();
          return false;
        }
        fctx.save();
        fctx.shadowColor = '#ffc83d';
        fctx.shadowBlur = 14;
        fctx.fillStyle = '#fff3c4';
        fctx.beginPath(); fctx.arc(p.x, p.y, 3.4, 0, Math.PI * 2); fctx.fill();
        fctx.restore();
        return true;
      }
      return false;
    });
    if (parts.length) requestAnimationFrame(fxLoop);
    else { fxRunning = false; fctx.clearRect(0, 0, fw, fh); }
  }

  const floatText = (x, y, text, cls) => {
    const n = el('div', 'float-text' + (cls ? ' ' + cls : ''));
    n.textContent = text;
    n.style.left = x + 'px';
    n.style.top = y + 'px';
    n.setAttribute('aria-hidden', 'true');
    document.body.appendChild(n);
    setTimeout(() => n.remove(), 1300);
  };

  const shake = () => {
    const main = document.querySelector('main');
    if (!main || reduceMotion || !main.animate) return;
    main.animate([
      { transform: 'translate(0,0)' }, { transform: 'translate(-5px,2px)' }, { transform: 'translate(4px,-3px)' },
      { transform: 'translate(-3px,1px)' }, { transform: 'translate(0,0)' },
    ], { duration: 320, easing: 'ease-out' });
  };

  /* ---------- HUD ---------- */
  const buildHud = () => {
    const slot = document.querySelector('.hud-slot');
    if (!slot) return;
    hud = el('button', 'hud');
    hud.type = 'button';
    hud.setAttribute('aria-haspopup', 'dialog');
    hud.innerHTML =
      '<span class="hud-lv">LV <b data-hud-num>1</b></span>' +
      '<span class="hud-bar" aria-hidden="true"><span class="hud-fill"></span></span>' +
      '<span class="hud-shards"><i class="mini-shard"></i><b data-hud-found>0</b>/' + TOTAL + '</span>' +
      '<span class="hud-off">Game off</span>';
    hud.addEventListener('click', () => openDrawer('quests'));
    slot.appendChild(hud);
  };

  let pulseT = 0;
  const pulseHud = () => {
    if (!hud) return;
    const now = performance.now();
    if (now - pulseT < 120) return;
    pulseT = now;
    hud.classList.remove('pulse');
    void hud.offsetWidth;
    hud.classList.add('pulse');
  };

  const updateHud = () => {
    const li = levelIndex(S.xp);
    const L = LEVELS[li];
    const N = LEVELS[li + 1];
    const pct = N ? ((S.xp - L.xp) / (N.xp - L.xp)) * 100 : 100;
    if (hud) {
      hud.querySelector('[data-hud-num]').textContent = li + 1;
      hud.querySelector('.hud-fill').style.setProperty('--p', pct.toFixed(1) + '%');
      hud.querySelector('[data-hud-found]').textContent = foundCount();
      hud.classList.toggle('is-final', !!S.final);
      hud.setAttribute('aria-label', `Quest log. Level ${li + 1}, ${S.xp} XP, ${foundCount()} of ${TOTAL} shards found.`);
    }
    document.querySelectorAll('[data-hud-level]').forEach((n) => { n.textContent = 'LV ' + (li + 1); });
    document.querySelectorAll('[data-hud-title]').forEach((n) => { n.textContent = L.title; });
    renderStats(document);
    if (drawer && drawer.classList.contains('open')) renderDrawer();
  };

  const renderStats = (root) => {
    const vals = statValues();
    root.querySelectorAll('[data-stats] [data-stat]').forEach((li) => {
      const v = vals[li.dataset.stat];
      if (!v) return;
      const ratio = v.total ? v.have / v.total : 0;
      li.querySelector('.bar i').style.setProperty('--v', (10 + ratio * 90).toFixed(0) + '%');
      li.querySelector('.val').textContent = li.dataset.stat === 'SPD' && S.best && S.best < 1000 ? S.best + '' : `${v.have}/${v.total}`;
      li.title = STAT_NAMES[li.dataset.stat];
    });
  };

  /* ---------- Toasts ---------- */
  const toasts = el('div', 'toasts');
  toasts.setAttribute('role', 'status');
  toasts.setAttribute('aria-live', 'polite');
  document.body.appendChild(toasts);

  const toast = ({ kind = 'shard', label, title, text, life = 5200 }) => {
    if (S.off && kind !== 'system') return;
    const t = el('div', 'toast ' + kind);
    t.style.setProperty('--life', life + 'ms');
    const icon = kind === 'quest' ? ICON.quest : kind === 'area' ? ICON.map : ICON.shard;
    t.innerHTML = `<span class="toast-icon">${icon}</span><div><p class="toast-label">${esc(label)}</p><p class="toast-title">${esc(title)}</p>${text ? `<p class="toast-text">${esc(text)}</p>` : ''}</div>`;
    const kill = () => {
      if (t.classList.contains('out')) return;
      t.classList.add('out');
      setTimeout(() => t.remove(), 400);
    };
    t.addEventListener('click', kill);
    toasts.appendChild(t);
    while (toasts.children.length > 3) toasts.firstElementChild.remove();
    setTimeout(kill, life);
  };

  /* ---------- Big moments: one at a time ---------- */
  const moments = [];
  let momentBusy = false;
  const queueMoment = (fn) => {
    moments.push(fn);
    if (!momentBusy) nextMoment();
  };
  function nextMoment() {
    const fn = moments.shift();
    if (!fn) { momentBusy = false; return; }
    momentBusy = true;
    fn(() => setTimeout(nextMoment, 250));
  }

  const showLevelUp = (li) => queueMoment((done) => {
    const L = LEVELS[li];
    const wrap = el('div', 'levelup');
    wrap.innerHTML =
      `<div class="lu-band" role="status" aria-live="assertive">` +
      `<p class="lu-kicker">Level up · Chapter ${esc(L.chapter)}</p>` +
      `<p class="lu-level">Level ${li + 1}</p>` +
      `<p class="lu-title">${esc(L.title)}</p>` +
      `<p class="lu-text">${esc(L.text)}</p>` +
      `<p class="lu-hint">Click to continue</p></div>`;
    document.body.appendChild(wrap);
    sfx.level();
    confetti(120);
    const band = wrap.querySelector('.lu-band');
    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      band.classList.add('out');
      setTimeout(() => { wrap.remove(); done(); }, 450);
    };
    band.addEventListener('click', close);
    setTimeout(close, 5200);
  });

  /* ---------- XP ---------- */
  const addXP = (amount, origin) => {
    const before = levelIndex(S.xp);
    S.xp += amount;
    save();
    if (origin) {
      orbs(origin.x, origin.y, Math.min(16, 4 + Math.round(amount / 15)));
      floatText(origin.x, origin.y - 8, '+' + amount + ' XP');
    }
    setTimeout(updateHud, origin && !reduceMotion ? 700 : 0);
    const after = levelIndex(S.xp);
    if (after > before) setTimeout(() => showLevelUp(after), origin ? 900 : 300);
  };

  const screenPoint = () => ({ x: window.innerWidth / 2, y: Math.min(window.innerHeight * 0.45, 360) });

  /* ---------- Quests ---------- */
  const allDone = () => questsDone() === QUESTS.length;

  const completeQuest = (id) => {
    if (S.quests[id]) return false;
    const q = QUESTS.find((x) => x.id === id);
    if (!q) return false;
    S.quests[id] = Date.now();
    save();
    setTimeout(() => {
      sfx.quest();
      toast({ kind: 'quest', label: 'Quest complete', title: q.title, text: q.reveal, life: 7000 });
      const p = screenPoint();
      if (!S.off) burst(p.x, p.y, true);
      addXP(q.xp, S.off ? null : p);
      if (allDone() && !S.final) setTimeout(finalUnlock, 1800);
    }, 450);
    return true;
  };

  /* ---------- Shards & combos ---------- */
  let combo = 0;
  let lastShard = 0;
  let comboHide = 0;
  const comboEl = el('div', 'combo', '<span class="combo-text"></span><span class="combo-sub"></span><span class="combo-timer"><i></i></span>');
  comboEl.style.setProperty('--combo-ms', COMBO_MS + 'ms');
  comboEl.setAttribute('aria-hidden', 'true');
  document.body.appendChild(comboEl);

  const showCombo = (n, mult) => {
    comboEl.querySelector('.combo-text').textContent = `Combo ×${n}`;
    comboEl.querySelector('.combo-sub').textContent = n >= 5 ? 'Max multiplier · ×5 XP' : `×${mult} XP · keep going`;
    comboEl.classList.remove('bump');
    void comboEl.offsetWidth;
    comboEl.classList.add('show', 'bump');
    clearTimeout(comboHide);
    comboHide = setTimeout(() => comboEl.classList.remove('show'), COMBO_MS);
  };

  const markShards = () => {
    document.querySelectorAll('.shard[data-shard]').forEach((b) => {
      const found = !!S.shards[b.dataset.shard];
      b.classList.toggle('found', found);
      const def = SHARDS[b.dataset.shard];
      b.setAttribute('aria-label', found && def ? `Memory found: ${def.title}` : 'Hidden memory shard: collect it');
    });
  };

  const collectShard = (btn) => {
    const id = btn.dataset.shard;
    const def = SHARDS[id];
    if (!def || S.shards[id] || S.off) return;
    const now = performance.now();
    combo = now - lastShard < COMBO_MS ? combo + 1 : 1;
    lastShard = now;
    const mult = Math.min(combo, 5);
    const crit = Math.random() < CRIT_CHANCE;
    const gain = SHARD_XP * mult * (crit ? 2 : 1);
    S.shards[id] = true;
    S.maxCombo = Math.max(S.maxCombo || 0, combo);
    save();
    markShards();

    const r = btn.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    burst(x, y, crit || combo >= 3);
    sfx.shard(combo, crit);
    if (combo >= 2) showCombo(combo, mult);
    if (crit) setTimeout(() => floatText(x, y - 40, 'Critical ×2', 'crit'), 120);
    if (combo >= 3) shake();
    addXP(gain, { x, y });
    toast({ kind: 'shard', label: `Memory ${foundCount()}/${TOTAL}`, title: def.title, text: def.text });

    if (combo >= 4) completeQuest('combo');
    if (foundCount() === TOTAL) setTimeout(() => completeQuest('hunter'), 600);
  };

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.shard[data-shard]');
    if (btn) { e.preventDefault(); collectShard(btn); }
  });

  /* ---------- Quest log drawer ---------- */
  let drawer = null;
  let scrim = null;
  let tab = 'quests';
  let lastFocus = null;

  const buildDrawer = () => {
    scrim = el('div', 'scrim');
    drawer = el('aside', 'drawer');
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-label', 'Quest log');
    drawer.inert = true;
    document.body.append(scrim, drawer);
    scrim.addEventListener('click', closeDrawer);
    drawer.addEventListener('click', onDrawerClick);
  };

  const openDrawer = (which) => {
    if (which) tab = which;
    lastFocus = document.activeElement;
    renderDrawer();
    drawer.inert = false;
    drawer.classList.add('open');
    scrim.classList.add('open');
    sfx.ui();
    setTimeout(() => { const c = drawer.querySelector('[data-close]'); if (c) c.focus(); }, 60);
  };

  const closeDrawer = () => {
    if (!drawer.classList.contains('open')) return;
    drawer.classList.remove('open');
    scrim.classList.remove('open');
    drawer.inert = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  const renderDrawer = () => {
    const li = levelIndex(S.xp);
    const L = LEVELS[li];
    const N = LEVELS[li + 1];
    const pct = N ? ((S.xp - L.xp) / (N.xp - L.xp)) * 100 : 100;
    const found = foundCount();

    let body = '';
    if (tab === 'quests') {
      body = '<ul class="q-list">' + QUESTS.map((q) => {
        const done = !!S.quests[q.id];
        return `<li class="q-item${done ? ' done' : ''}">` +
          `<span class="q-check">${done ? ICON.check : ''}</span>` +
          `<div><p class="q-title">${esc(q.title)}</p><p class="q-desc">${esc(q.desc)}</p>` +
          (done ? `<p class="q-reveal">${esc(q.reveal)}</p>` : '') + `</div>` +
          `<span class="q-xp">+${q.xp} XP</span></li>`;
      }).join('') + '</ul>';
    } else if (tab === 'memories') {
      body = '<div class="m-grid">' + SHARD_IDS.map((id) => {
        const d = SHARDS[id];
        return S.shards[id]
          ? `<div class="m-item found"><h4><i class="mini-shard"></i>${esc(d.title)}</h4><p>${esc(d.text)}</p></div>`
          : `<div class="m-item locked"><h4><i class="mini-shard"></i>Locked</h4><p>Hidden on the ${esc(PAGES[d.page].where)} page.</p></div>`;
      }).join('') + '</div>';
    } else {
      body = '<ul class="q-list">' + LEVELS.map((lv, n) => {
        const open = n <= li;
        return `<li class="q-item${open ? ' done' : ''}">` +
          `<span class="q-badge">${n + 1}</span>` +
          `<div><p class="q-title">${open ? esc(lv.title) : 'Locked chapter'}</p>` +
          `<p class="q-desc">${open ? esc(lv.text) : `Reach ${lv.xp} XP to unlock.`}</p></div>` +
          `<span class="q-xp">${esc(lv.chapter)}</span></li>`;
      }).join('') + '</ul>';
    }

    drawer.innerHTML =
      `<div class="drawer-head">` +
        `<div class="drawer-top"><h2 class="drawer-title">Quest log</h2><button class="icon-btn" type="button" data-close aria-label="Close quest log">${ICON.close}</button></div>` +
        `<div class="lvl-row"><span class="lvl-name"><b>LV ${li + 1}</b> · ${esc(L.title)}</span><span class="lvl-xp">${S.xp}${N ? ' / ' + N.xp : ''} XP</span></div>` +
        `<div class="xp-bar"><i style="--p:${pct.toFixed(1)}%"></i></div>` +
        `<p class="lvl-next">${N ? `Next: ${esc(N.title)} (${esc(N.chapter)}), ${N.xp - S.xp} XP to go.` : 'Every chapter unlocked.'} ${questsDone()}/${QUESTS.length} quests done.</p>` +
        (S.final ? `<button class="btn btn-primary btn-sm final-open" type="button" data-final>View the final unlock</button>` : '') +
      `</div>` +
      `<div class="tabs" role="tablist">` +
        `<button class="tab" type="button" role="tab" data-tab="quests" aria-selected="${tab === 'quests'}">Quests<span class="count">${questsDone()}/${QUESTS.length}</span></button>` +
        `<button class="tab" type="button" role="tab" data-tab="memories" aria-selected="${tab === 'memories'}">Memories<span class="count">${found}/${TOTAL}</span></button>` +
        `<button class="tab" type="button" role="tab" data-tab="story" aria-selected="${tab === 'story'}">Chapters<span class="count">${li + 1}/${LEVELS.length}</span></button>` +
      `</div>` +
      `<div class="drawer-body" role="tabpanel">${body}</div>` +
      `<div class="drawer-foot">` +
        `<button class="toggle" type="button" data-toggle="sound" aria-pressed="${S.sound}">Sound ${S.sound ? 'on' : 'off'}</button>` +
        `<button class="toggle" type="button" data-toggle="game" aria-pressed="${!S.off}">Game ${S.off ? 'off' : 'on'}</button>` +
        (S.final ? `<button class="toggle" type="button" data-toggle="gold" aria-pressed="${S.gold}">Gold mode ${S.gold ? 'on' : 'off'}</button>` : '') +
        `<button class="toggle danger" type="button" data-reset>Reset progress</button>` +
      `</div>`;
  };

  let resetArmed = 0;
  function onDrawerClick(e) {
    const t = e.target.closest('button');
    if (!t) return;
    if (t.hasAttribute('data-close')) { closeDrawer(); return; }
    if (t.dataset.tab) { tab = t.dataset.tab; sfx.ui(); renderDrawer(); drawer.querySelector(`[data-tab="${tab}"]`).focus(); return; }
    if (t.hasAttribute('data-final')) { closeDrawer(); showFinal(false); return; }
    if (t.dataset.toggle === 'sound') { S.sound = !S.sound; save(); sfx.ui(); }
    if (t.dataset.toggle === 'game') { S.off = !S.off; save(); applyMode(); }
    if (t.dataset.toggle === 'gold') { S.gold = !S.gold; save(); applyMode(); }
    if (t.hasAttribute('data-reset')) {
      if (Date.now() - resetArmed > 3000) {
        resetArmed = Date.now();
        t.textContent = 'Click again to reset';
        t.classList.add('armed');
        return;
      }
      const keepSound = S.sound;
      S = fresh();
      S.sound = keepSound;
      S.intro = true;
      S.visited[PAGE] = true;
      save();
      applyMode();
      markShards();
      updateHud();
      toast({ kind: 'system', label: 'Progress reset', title: 'New game', text: 'All shards and quests are back in play.' });
    }
    const keep = t.dataset.toggle || (t.hasAttribute('data-reset') && 'reset');
    renderDrawer();
    if (keep) {
      const again = keep === 'reset' ? drawer.querySelector('[data-reset]') : drawer.querySelector(`[data-toggle="${keep}"]`);
      if (again) again.focus();
    }
  }

  const applyMode = () => {
    document.documentElement.classList.toggle('game-off', !!S.off);
    document.documentElement.classList.toggle('gold', !!(S.gold && S.final));
  };

  /* ---------- Final unlock ---------- */
  const finalUnlock = () => {
    if (S.final) return;
    S.final = true;
    save();
    updateHud();
    queueMoment((done) => { showFinal(true); done(); });
  };

  const showFinal = (celebrate) => {
    const li = levelIndex(S.xp);
    const wrap = el('div', 'final');
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'final-title');
    wrap.innerHTML =
      `<div class="final-card">` +
        `<button class="icon-btn" type="button" data-final-close aria-label="Close">${ICON.close}</button>` +
        `<p class="eyebrow"><span class="dot"></span>All ${QUESTS.length} quests complete</p>` +
        `<h2 class="final-title" id="final-title">Player unlocked</h2>` +
        `<div class="final-grid">` +
          `<div class="slot slot-portrait" data-src="images/profile.jpg" data-alt="Portrait of Nihat Aliyev"><div class="slot-ph"><span class="ph-mono">NA</span></div></div>` +
          `<div>` +
            `<h3>Nihat Aliyev</h3>` +
            `<p class="final-sub">LV ${li + 1} · ${esc(LEVELS[li].title)} · CS @ ADA University</p>` +
            `<div class="ability"><span>Secret ability</span><strong>Force multiplier</strong><p>I built an automated prompt workflow that lets me do the work of 5–10 people.</p></div>` +
            `<ul class="pc-stats" data-stats aria-label="Player stats">` +
              STATS.map((s) => `<li data-stat="${s}"><span>${s}</span><span class="bar"><i></i></span><span class="val">–</span></li>`).join('') +
            `</ul>` +
            `<div class="run-stats">` +
              `<div><b>${S.xp}</b><span>Total XP</span></div>` +
              `<div><b>×${S.maxCombo || 1}</b><span>Best combo</span></div>` +
              `<div><b>${S.best ? S.best + ' ms' : '–'}</b><span>Reaction</span></div>` +
            `</div>` +
          `</div>` +
        `</div>` +
        `<p class="final-note">You found every memory and finished every quest. That's the whole story so far: thanks for playing it all the way through. Your reward: gold mode.</p>` +
        `<div class="final-actions">` +
          `<button class="btn btn-primary btn-sm" type="button" data-gold>${S.gold ? 'Gold mode is on' : 'Turn on gold mode'}</button>` +
          `<a class="btn btn-ghost btn-sm" href="https://github.com/nihataliyev09/nihataliyev09.github.io" target="_blank" rel="noopener">See the code ${ICON.gh}</a>` +
          `<button class="btn btn-ghost btn-sm" type="button" data-final-close>Keep exploring</button>` +
        `</div>` +
      `</div>`;
    document.body.appendChild(wrap);
    renderStats(wrap);
    if (window.loadSlots) window.loadSlots(wrap);
    if (celebrate) {
      sfx.final();
      confetti(260);
      setTimeout(() => confetti(160), 900);
    }
    const close = () => {
      wrap.classList.add('out');
      setTimeout(() => wrap.remove(), 400);
      document.removeEventListener('keydown', onKey);
    };
    const onKey = (ev) => { if (ev.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    wrap.addEventListener('click', (ev) => {
      if (ev.target === wrap || ev.target.closest('[data-final-close]')) close();
      const g = ev.target.closest('[data-gold]');
      if (g) {
        S.gold = !S.gold;
        save();
        applyMode();
        g.textContent = S.gold ? 'Gold mode is on' : 'Turn on gold mode';
        const r = g.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height / 2, true);
        sfx.quest();
      }
    });
    setTimeout(() => { const b = wrap.querySelector('[data-final-close]'); if (b) b.focus(); }, 80);
  };

  /* ---------- First visit ---------- */
  const startGame = () => {
    S.intro = true;
    if (S.off) { S.off = false; applyMode(); }
    save();
    sfx.level();
    const next = [...document.querySelectorAll('.shard[data-shard]:not(.found)')].find((b) => b.offsetParent && b.getAttribute('tabindex') !== '-1');
    if (next) {
      next.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      next.classList.add('beacon');
      setTimeout(() => next.classList.remove('beacon'), 4000);
      toast({ kind: 'area', label: 'Game on', title: 'Find the gold diamonds', text: "There's one glowing right there. Click it." });
    } else {
      openDrawer('quests');
    }
  };

  const showIntro = () => {
    const card = el('div', 'intro');
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-labelledby', 'intro-title');
    card.innerHTML =
      `<p class="eyebrow"><i class="mini-shard"></i>Bonus level</p>` +
      `<h2 id="intro-title">This site is a game.</h2>` +
      `<p>Find ${TOTAL} hidden memory shards, chain combos, beat two mini-games and level up through my life. Or just read: nothing is locked behind it.</p>` +
      `<div class="intro-actions"><button class="btn btn-primary btn-sm" type="button" data-intro="play">Play</button><button class="btn btn-ghost btn-sm" type="button" data-intro="read">Just reading</button></div>`;
    document.body.appendChild(card);
    card.addEventListener('click', (e) => {
      const b = e.target.closest('[data-intro]');
      if (!b) return;
      S.intro = true;
      save();
      card.classList.add('out');
      setTimeout(() => card.remove(), 400);
      if (b.dataset.intro === 'play') startGame();
    });
  };

  /* ---------- Page hooks ---------- */
  const visit = () => {
    if (S.visited[PAGE]) return;
    S.visited[PAGE] = true;
    save();
    setTimeout(() => {
      toast({ kind: 'area', label: 'New area', title: `${PAGES[PAGE].name} discovered`, text: '+40 XP for exploring.' });
      addXP(40, null);
      if (Object.keys(PAGES).every((p) => S.visited[p])) completeQuest('tour');
    }, 1500);
  };

  const pageHooks = () => {
    const end = document.getElementById('story-end');
    if (end && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((x) => x.isIntersecting)) { completeQuest('reader'); io.disconnect(); }
      }, { threshold: 0.5 });
      io.observe(end);
    }

    document.querySelectorAll('details[data-project]').forEach((d) => {
      d.addEventListener('toggle', () => {
        if (!d.open) return;
        const n = d.dataset.project;
        if (S.opened[n]) return;
        S.opened[n] = true;
        save();
        const r = d.querySelector('summary').getBoundingClientRect();
        const opened = Object.keys(S.opened).length;
        if (!S.off) {
          burst(r.right - 30, r.top + r.height / 2, false);
          sfx.shard(opened, false);
          addXP(20, { x: r.right - 30, y: r.top + r.height / 2 });
          toast({ kind: 'area', label: `File ${opened}/4 opened`, title: d.closest('.project').querySelector('h2').textContent, text: '+20 XP' });
        }
        if (opened >= 4) completeQuest('inspector');
      });
    });

    document.querySelectorAll('[data-action="start"]').forEach((b) => b.addEventListener('click', startGame));
    document.querySelectorAll('[data-action="open-log"]').forEach((b) => b.addEventListener('click', () => openDrawer('quests')));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
      if ((e.key === 'q' || e.key === 'Q') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = (e.target.tagName || '').toLowerCase();
        if (tag === 'input' || tag === 'textarea') return;
        if (drawer.classList.contains('open')) closeDrawer(); else openDrawer();
      }
    });
  };

  /* ---------- Public API for the mini-games ---------- */
  window.Game = {
    get best() { return S.best; },
    setBest(ms) {
      const improved = !S.best || ms < S.best;
      if (improved) { S.best = ms; save(); updateHud(); }
      return improved;
    },
    completeQuest,
    addXP,
    burst,
    confetti,
    floatText,
    sfx,
    tone,
    isOff: () => !!S.off,
  };

  /* ---------- Boot ---------- */
  applyMode();
  buildHud();
  buildDrawer();
  markShards();
  updateHud();
  pageHooks();
  visit();
  if (!S.intro) setTimeout(showIntro, 2000);
})();
