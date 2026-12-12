/* minigames.js: the F1 start-lights game and the piano, both on the About page.
   They work on their own; with game.js loaded they also complete quests. */
(() => {
  'use strict';

  const G = () => window.Game || null;

  /* Shared sound for when game.js is missing */
  let ac = null;
  const tone = (freq, opts = {}) => {
    const game = G();
    if (game) { game.tone(freq, opts); return; }
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const { t = 0, d = 0.15, type = 'triangle', v = 0.06 } = opts;
      const s = ac.currentTime + t;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, s);
      g.gain.setValueAtTime(0.0001, s);
      g.gain.exponentialRampToValueAtTime(v, s + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, s + d);
      o.connect(g).connect(ac.destination);
      o.start(s);
      o.stop(s + d + 0.05);
    } catch (e) { /* no audio available */ }
  };

  const centerOf = (node) => {
    const r = node.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  /* ---------- Lights out ---------- */
  const box = document.querySelector('[data-lights]');
  if (box) {
    const cols = [...box.querySelectorAll('.light-col')];
    const btn = box.querySelector('.lights-btn');
    const rig = box.querySelector('.lights-rig');
    const out = box.querySelector('.lights-readout');
    const bestEl = box.querySelector('[data-lights-best]');
    let state = 'idle';
    let timers = [];
    let t0 = 0;
    let localBest = null;

    const best = () => (G() ? G().best : localBest);
    const showBest = () => { bestEl.textContent = best() ? best() + ' ms' : '–'; };
    showBest();

    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    const allOff = () => cols.forEach((c) => c.classList.remove('on'));

    const start = () => {
      clear();
      allOff();
      box.classList.remove('jump');
      state = 'arming';
      btn.textContent = 'Wait for lights out';
      out.textContent = 'Lights coming on…';
      cols.forEach((c, i) => {
        timers.push(setTimeout(() => {
          c.classList.add('on');
          tone(440, { d: 0.12, type: 'square', v: 0.03, force: true });
        }, 600 + i * 800));
      });
      const hold = 600 + 4 * 800 + 500 + Math.random() * 2300;
      timers.push(setTimeout(() => {
        allOff();
        state = 'go';
        t0 = performance.now();
      }, hold));
    };

    const press = () => {
      if (state === 'idle' || state === 'done') { start(); return; }
      if (state === 'arming') {
        clear();
        allOff();
        state = 'done';
        box.classList.add('jump');
        out.textContent = 'Jump start! You went before the lights went out.';
        btn.textContent = 'Try again';
        if (G()) G().sfx.error();
        return;
      }
      if (state === 'go') {
        const ms = Math.round(performance.now() - t0);
        state = 'done';
        btn.textContent = 'Go again';
        const game = G();
        let improved = false;
        if (game) improved = game.setBest(ms);
        else if (!localBest || ms < localBest) { localBest = ms; improved = true; }
        showBest();

        let verdict;
        if (ms < 250) verdict = 'That is F1-driver territory.';
        else if (ms < 400) verdict = 'Clean start.';
        else if (ms < 1000) verdict = 'Decent. Under 400 ms finishes the quest.';
        else verdict = 'Still on the grid? Try again.';
        out.innerHTML = `<span class="ms">${ms} ms</span> &nbsp;${verdict}${improved ? ' New best!' : ''}`;

        if (game && !game.isOff()) {
          const p = centerOf(rig);
          game.burst(p.x, p.y, ms < 400);
          if (improved && ms < 1000) game.floatText(p.x, p.y - 30, 'New best', 'crit');
          game.sfx.shard(ms < 250 ? 8 : ms < 400 ? 5 : 2, ms < 250);
        }
        if (game && ms < 400) game.completeQuest('lights');
      }
    };

    btn.addEventListener('pointerdown', (e) => { if (e.button === 0) { e.preventDefault(); press(); } });
    rig.addEventListener('pointerdown', (e) => { if (e.button === 0 && state !== 'idle' && state !== 'done') press(); });
    btn.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) press(); }
    });
    btn.addEventListener('click', (e) => { if (e.detail === 0) return; e.preventDefault(); });
  }

  /* ---------- Piano ---------- */
  const piano = document.querySelector('[data-piano]');
  if (piano) {
    const FREQ = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25];
    const KEYS = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k'];
    /* Ode to Joy, opening phrase (Beethoven, public domain): E E F G G F E D C C D E E D D */
    const SONG = [2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 1, 2, 2, 1, 1];
    const keys = [...piano.querySelectorAll('.key')];
    const progress = piano.querySelector('.song-progress');
    const msg = piano.querySelector('.piano-msg');
    const countEl = piano.querySelector('[data-song-count]');
    let pos = 0;
    let visible = false;

    progress.innerHTML = SONG.map(() => '<i></i>').join('');
    const dots = [...progress.children];

    const paint = () => {
      keys.forEach((k, i) => k.classList.toggle('next', pos < SONG.length && SONG[pos] === i));
      dots.forEach((d, i) => d.classList.toggle('hit', i < pos));
      countEl.textContent = pos;
    };
    paint();

    const playNote = (i) => {
      const f = FREQ[i];
      tone(f, { d: 1.1, type: 'triangle', v: 0.09, force: true });
      tone(f * 2, { d: 0.6, type: 'sine', v: 0.025, force: true });
      const k = keys[i];
      k.classList.add('down');
      setTimeout(() => k.classList.remove('down'), 140);
    };

    const hit = (i) => {
      playNote(i);
      if (pos >= SONG.length) return;
      if (SONG[pos] === i) {
        pos += 1;
        if (pos === SONG.length) {
          msg.textContent = 'Ode to Joy, by Beethoven. Encore!';
          const game = G();
          if (game) {
            const p = centerOf(piano.querySelector('.piano'));
            if (!game.isOff()) game.burst(p.x, p.y, true);
            game.completeQuest('encore');
          }
          setTimeout(() => { pos = 0; paint(); msg.textContent = 'Play it again, or play anything you like.'; }, 3500);
        } else if (pos === 1) {
          msg.textContent = 'Nice. Keep following the light.';
        } else if (pos === 8) {
          msg.textContent = 'Halfway there.';
        }
      } else if (pos > 0) {
        msg.textContent = 'Not that one. Look for the glowing key.';
      }
      paint();
    };

    keys.forEach((k, i) => {
      k.addEventListener('pointerdown', (e) => { if (e.button === 0) { e.preventDefault(); hit(i); } });
      k.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) hit(i); }
      });
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        visible = entries.some((x) => x.isIntersecting);
      }, { threshold: 0.3 }).observe(piano);
    }
    document.addEventListener('keydown', (e) => {
      if (!visible || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      const i = KEYS.indexOf(e.key.toLowerCase());
      if (i >= 0) { e.preventDefault(); hit(i); }
    });
  }
})();
