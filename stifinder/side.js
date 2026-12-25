/* Stifinder's page: the language, the theme, the recorded answers, the map and the trail. */
(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (s, from = document) => from.querySelector(s);
  const $$ = (s, from = document) => [...from.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const keep = (key, value) => { try { localStorage.setItem(key, value); } catch (e) {} };

  /* ---------- language: Danish is in the page, English is here ---------- */
  const EN = {
    title: 'Stifinder: ask for a file in plain Danish',
    skip: 'Skip to content',
    h1: 'Find the file, even when you forgot its name.',
    lede: 'Stifinder is a Windows program that understands plain Danish. Write what you are looking for, and it searches names, folders and the text inside.',
    get: 'Get it for Windows',
    code: 'See the code',
    next: 'Next',
    n1: 'The number is in a photo of a receipt.', w1: 'Asked for “the frame number on my bike”. The file is just called IMG_2870.jpg.',
    n2: 'Two of the words are misspelled.', w2: 'Asked for “contract with salon krolle”. It finds the contract with Salon Krølle anyway.',
    n3: 'The manual is called SMV68_da.pdf.', w3: 'Asked “the dishwasher says e15”. Only the text inside gives it away.',
    n4: 'Pjuske is a cat.', w4: 'Asked for “vaccine for the cat”. That Pjuske is a cat is only written inside the file.',
    n5: 'Size and type in one question.', w5: 'Asked for “videos over 1 GB”. Only one takes up that much.',
    n6: 'The file is called overslag_nov.pdf.', w6: 'Asked “when is the wisdom tooth coming out”. The tooth is only mentioned in the text.',
    n7: 'There are none.', w7: 'Asked for “pictures from New York”. It says so instead of guessing.',
    real: 'Real answers from the program, without AI. The people and their files are made up.',
    t_h: 'A messy Downloads folder? Get a plan first.',
    t_p: 'Stifinder suggests where each file should go. Untick what you disagree with, and press the button. Undo puts the moved files back.',
    m_h: 'Open the folder where you work.',
    m_p: 'Right-click a folder and open it in VS Code, IntelliJ or Claude Code. It also works from the menu in Windows’ own File Explorer.',
    q_h: 'How often is the right file at the top?',
    q_p: '45 questions were locked away while the search was made. Each dot is one of them.',
    q_1: 'File names only', q_2: 'Stifinder alone', q_3: 'Stifinder with Claude',
    of1: '1 of 45', of2: '35 of 45', of3: '42 of 45',
    q_n: 'The files and questions are made up and written by Claude, so expect lower numbers on a real computer. <a href="https://github.com/Teksen42/stifinder/tree/main/evals/blind">See the measurement</a>',
    s_h: 'Your files stay yours.',
    s1_h: 'Nothing is deleted for good', s1_p: 'And no file is overwritten. The recycle bin is as far as it goes, and only when you ask.',
    s2_h: 'Claude is off until you switch it on', s2_p: 'Then it sees your question and file names. It only sees some of the text in your files if you say yes to that too.',
    s3_h: 'A broken file cannot take it down', s3_p: 'Files are read in a separate process with a limit on time and memory.',
    e_h: 'Get Stifinder',
    e1: 'Install the <a href="https://dotnet.microsoft.com/download/dotnet/10.0">.NET 10 SDK</a> from Microsoft.',
    e2: 'Download the ZIP file and extract it.',
    e3: 'Double-click <code>Installer.cmd</code>.',
    zip: 'Download ZIP',
    e_n: 'For Windows 11. It is free, and it does not need administrator rights. It starts in Danish, and you can switch to English under Settings.',
    f1: 'Idea and choices by <a href="/">Yasir Lokman Teksen</a>. Built with Claude Code in C#, .NET 10, WPF and SQLite.',
    guide: 'Guide in Danish'
  };
  const DA = { title: document.title };
  $$('[data-t]').forEach((el) => { DA[el.dataset.t] = el.innerHTML; });
  let lang = 'da';
  const setLang = (to) => {
    lang = to;
    const words = to === 'en' ? EN : DA;
    root.lang = to;
    document.title = words.title;
    $$('[data-t]').forEach((el) => { if (words[el.dataset.t] !== undefined) el.innerHTML = words[el.dataset.t]; });
    const button = $('#lang');
    button.textContent = to === 'en' ? 'Dansk' : 'English';
    button.lang = to === 'en' ? 'da' : 'en';
    $('#theme').setAttribute('aria-label', to === 'en' ? 'Switch between light and dark' : 'Skift mellem lys og mørk');
    layTrail();
  };

  /* ---------- the recorded answers ---------- */
  const box = $('.try');
  const asked = $('.asked');
  const asks = $$('.asks button');
  const answers = $$('.answer');
  let now = 0;
  let timer = 0;
  const ask = (i, slowly) => {
    now = (i + asks.length) % asks.length;
    clearTimeout(timer);
    const words = asks[now].textContent;
    asks.forEach((b, k) => b.setAttribute('aria-pressed', String(k === now)));
    answers.forEach((a, k) => a.classList.toggle('on', k === now));
    if (!slowly || still) { box.classList.remove('typing'); asked.textContent = words; return; }
    box.classList.add('typing');
    let n = 0;
    const type = () => {
      asked.textContent = words.slice(0, ++n);
      if (n < words.length) timer = setTimeout(type, 26 + Math.random() * 34);
      else timer = setTimeout(() => box.classList.remove('typing'), 160);
    };
    type();
  };
  asks.forEach((b, i) => b.addEventListener('click', () => ask(i, true)));
  $('.field').addEventListener('click', () => {
    ask(now + 1, true);
    const row = $('.asks');
    row.scrollTo({ left: asks[now].offsetLeft - row.offsetLeft - 14, behavior: still ? 'auto' : 'smooth' });
  });

  /* ---------- the map: the same landscape maker as in the program (Contours.cs), new every day ---------- */
  const COLS = 133, ROWS = 47, LEVELS = 15;
  const randomFrom = (seed) => () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const landscape = (seed, top) => {
    const r = randomFrom(seed);
    const hills = [[top[0], top[1], 0.1, 0.27, 1.6]];
    for (let i = 0; i < 8; i++) hills.push([r(), r(), 0.06 + r() * 0.13, 0.2 + r() * 0.3, 0.25 + r() * 0.4]);
    const tilt = r() * Math.PI * 2;
    const h = new Float64Array(COLS * ROWS);
    let low = Infinity, high = -Infinity, summit = [0, 0];
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const u = x / (COLS - 1), v = y / (ROWS - 1);
      let z = 0.09 * Math.sin(u * 9 + tilt) + 0.07 * Math.cos(v * 5 + u * 4 + tilt);
      for (const [hx, hy, wide, tall, up] of hills) z += up * Math.exp(-0.5 * (((u - hx) / wide) ** 2 + ((v - hy) / tall) ** 2));
      h[y * COLS + x] = z;
      if (z < low) low = z;
      if (z > high) { high = z; summit = [u, v]; }
    }
    const lines = [];
    for (let l = 1; l < LEVELS; l++) trace(h, low + (high - low) * l / LEVELS, (line) => lines.push([l % 5 === 0, line]));
    return { lines, summit };
  };
  const trace = (h, level, found) => {
    const points = new Map(), next = new Map();
    const join = (a, b) => { if (!next.has(a)) next.set(a, []); next.get(a).push(b); };
    for (let y = 0; y < ROWS - 1; y++) for (let x = 0; x < COLS - 1; x++) {
      const hit = [];
      const cross = (ax, ay, bx, by) => {
        const a = h[ay * COLS + ax], b = h[by * COLS + bx];
        if (a < level === b < level) return;
        const id = (ay * COLS + ax) * 2 + (ay === by ? 1 : 2), s = (level - a) / (b - a);
        points.set(id, [(ax + (bx - ax) * s) / (COLS - 1), (ay + (by - ay) * s) / (ROWS - 1)]);
        hit.push(id);
      };
      cross(x, y, x + 1, y); cross(x + 1, y, x + 1, y + 1); cross(x, y + 1, x + 1, y + 1); cross(x, y, x, y + 1);
      for (let i = 0; i + 1 < hit.length; i += 2) { join(hit[i], hit[i + 1]); join(hit[i + 1], hit[i]); }
    }
    const used = new Set();
    for (const start of [...[...next].filter(([, to]) => to.length === 1).map(([id]) => id), ...next.keys()]) {
      if (used.has(start)) continue;
      used.add(start);
      const line = [points.get(start)];
      let here = start;
      for (;;) {
        const step = next.get(here).find((id) => !used.has(id));
        if (step === undefined) break;
        used.add(step); line.push(points.get(step)); here = step;
      }
      if (next.get(here).includes(start) && line.length > 2) line.push(line[0]);
      if (line.length > 5) found(line);
    }
  };
  const day = Math.floor(Date.now() / 864e5);
  const maps = $$('.map').map((el, i) => {
    const land = landscape(day + i * 977, el.dataset.top.split(' ').map(Number));
    const [plain, lit] = $$('canvas', el);
    const draw = () => {
      const w = el.clientWidth, t = el.clientHeight, sharp = Math.min(2, devicePixelRatio || 1);
      if (!w || !t) return;
      const scale = Math.max(w / 1600, t / 560), sx = 1600 * scale, sy = 560 * scale;
      const left = Math.min(0, Math.max(w - sx, w * Number(el.dataset.at) - land.summit[0] * sx));
      const css = getComputedStyle(root);
      for (const [canvas, colour, more] of [[plain, '--contour', 0], [lit, '--contour-lit', 0.2]]) {
        canvas.width = w * sharp; canvas.height = t * sharp;
        const c = canvas.getContext('2d');
        c.scale(sharp, sharp); c.strokeStyle = css.getPropertyValue(colour).trim(); c.lineJoin = 'round';
        for (const [heavy, line] of land.lines) {
          c.lineWidth = (heavy ? 1.8 : 1) + more;
          const X = (p) => left + p[0] * sx, Y = (p) => p[1] * sy;
          c.beginPath(); c.moveTo(X(line[0]), Y(line[0]));
          for (let k = 1; k < line.length - 1; k++) c.quadraticCurveTo(X(line[k]), Y(line[k]), (X(line[k]) + X(line[k + 1])) / 2, (Y(line[k]) + Y(line[k + 1])) / 2);
          c.lineTo(X(line[line.length - 1]), Y(line[line.length - 1])); c.stroke();
        }
      }
      const peak = $('.peak i', el.parentElement); // the trail ends on the summit
      if (peak) el.style.top = peak.getBoundingClientRect().top - el.parentElement.getBoundingClientRect().top - land.summit[1] * sy + 'px';
      const mark = $('.summit', el);
      if (mark) {
        const x = left + land.summit[0] * sx;
        mark.style.left = x + 'px'; mark.style.top = land.summit[1] * sy + 'px';
        mark.hidden = x > w - 90 || x < 10;
      }
    };
    const home = el.parentElement;
    home.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const at = el.getBoundingClientRect();
      el.style.setProperty('--mx', e.clientX - at.left + 'px'); el.style.setProperty('--my', e.clientY - at.top + 'px');
      el.classList.add('near');
    }, { passive: true });
    home.addEventListener('pointerleave', () => el.classList.remove('near'));
    return draw;
  });

  /* ---------- the trail: down one side, across between the stops, and up to the mark ---------- */
  const main = $('main'), trail = $('.trail'), ahead = $('.ahead'), walked = $('.walked'), dot = $('.trail circle');
  let table = [], length = 0;
  const layTrail = () => {
    const w = main.clientWidth, from = main.getBoundingClientRect(), wrap = $('.wrap');
    const pad = parseFloat(getComputedStyle(wrap).paddingLeft);
    const out = Math.min(56, Math.max(13, pad - 13)), sides = { left: pad - out, right: w - pad + out };
    const at = (el) => { const r = el.getBoundingClientRect(); return [r.top - from.top, r.bottom - from.top]; };
    const stops = $$('[data-side]').map((el) => ({ x: sides[el.dataset.side], y: at(el) }));
    const sway = Math.min(9, out / 5);
    let d = '', x = stops[0].x, y = stops[0].y[0];
    d = `M${x},${y}`;
    const wind = (to) => {
      const n = Math.max(1, Math.round((to - y) / 170)), step = (to - y) / n;
      for (let i = 0; i < n; i++) {
        const s = i % 2 ? sway : -sway, first = i ? s : 0, last = i < n - 1 ? s : 0; // straight at both ends, so the bends join smoothly
        d += ` C${x + first},${y + step / 3} ${x + last},${y + step * 2 / 3} ${x},${y + step}`; y += step;
      }
    };
    stops.forEach((stop, i) => {
      if (i) { const half = (stop.y[0] - y) / 2; d += ` C${x},${y + half * 1.25} ${stop.x},${stop.y[0] - half * 1.25} ${stop.x},${stop.y[0]}`; x = stop.x; y = stop.y[0]; }
      wind(stop.y[1]);
    });
    const peak = $('.peak i').getBoundingClientRect(), px = peak.left - from.left, py = peak.top - from.top;
    d += ` C${x},${y + (py - y) * 0.7} ${px},${y + (py - y) * 0.35} ${px},${py}`;
    ahead.setAttribute('d', d); walked.setAttribute('d', d);
    length = walked.getTotalLength();
    walked.style.strokeDasharray = length;
    table = Array.from({ length: 501 }, (_, i) => { const p = walked.getPointAtLength(length * i / 500); return [p.y, p.x]; });
    walk();
  };
  const walk = () => {
    if (!table.length) return;
    const end = document.documentElement.scrollHeight - innerHeight;
    const share = end > 0 ? Math.min(1, scrollY / end) : 1;
    // the mark is reached a little before the page ends, wherever it stands on the screen
    const y = scrollY - main.offsetTop + innerHeight * (0.62 + 0.3 * share);
    let i = table.findIndex((p) => p[0] >= y);
    if (still || i < 0) i = 500;
    walked.style.strokeDashoffset = length * (1 - i / 500);
    dot.setAttribute('cx', table[i][1]); dot.setAttribute('cy', table[i][0]);
  };
  let asleep = true;
  addEventListener('scroll', () => { if (asleep) { asleep = false; requestAnimationFrame(() => { asleep = true; walk(); }); } }, { passive: true });

  /* ---------- the theme ---------- */
  const drawAll = () => maps.forEach((draw) => draw());
  $('#theme').addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    keep('theme', root.dataset.theme);
    drawAll();
  });
  $('#lang').addEventListener('click', () => { const to = lang === 'da' ? 'en' : 'da'; setLang(to); keep('lang', to); });

  if (root.classList.contains('en-wait')) setLang('en'); else setLang('da');
  root.classList.remove('en-wait');
  drawAll();
  ask(0, true);
  let again = 0;
  new ResizeObserver(() => { clearTimeout(again); again = setTimeout(() => { drawAll(); layTrail(); }, 120); }).observe(main);
  document.fonts?.ready.then(layTrail);
  new IntersectionObserver((seen, eye) => seen.forEach((s) => { if (s.isIntersecting) { s.target.classList.add('seen'); eye.disconnect(); } }), { threshold: 0.4 }).observe($('.rows'));

  /* ---------- visits are counted as on the portfolio: no cookies ---------- */
  addEventListener('load', () => setTimeout(() => {
    const s = document.createElement('script');
    s.dataset.goatcounter = 'https://teksen42.goatcounter.com/count';
    s.async = true; s.src = 'https://gc.zgo.at/count.js';
    document.body.append(s);
  }, 1000), { once: true });
})();
