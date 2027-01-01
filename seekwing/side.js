/* Seekwing's page: the results, the language, the theme, the recorded flight, the contour lines and the trail. */
(() => {
  'use strict';

  /* ---------- every number from the measurements is here, and nowhere else ---------- */
  const RESULTS = {
    flights: 76,
    forests: 76,
    trained: 14525, // pictures the detector was trained further on
    rows: [[30, 30], [15, 15], [6, 6], [5, 6], [6, 6], [6, 6], [6, 6], [6, 6]] // found, missing: in the order of the rows on the page
  };

  const root = document.documentElement;
  const $ = (s, from = document) => from.querySelector(s);
  const $$ = (s, from = document) => [...from.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const keep = (key, value) => { try { localStorage.setItem(key, value); } catch (e) {} };

  /* ---------- language: Danish is in the page, English is here ---------- */
  const EN = {
    title: 'Seekwing, a simulated drone that searches the forest for missing people',
    skip: 'Skip to content',
    h1: 'The drone finds the missing person under the trees.',
    lede: 'Seekwing flies in a simulator. It searches a forest on its own with an ordinary camera, goes back for another look at what it has found, reports the position and lands.',
    watch: 'Watch it fly',
    code: 'See the code',
    begin: 'Play the flight',
    guess: 'Maybe a person',
    one: 'One picture', hint: 'Press a find on the map to see the place in one picture and in all of them put together.',
    high: 'Height', fast: 'Playback',
    j1: 'Start', j2: 'First find', j3: 'Flying back', j4: 'A person', j5: 'A black folding chair', j6: 'Home again',
    note: 'A recorded flight over simulated forest number 3083. The map is put together from the drone’s own pictures, and the boxes are the places it marked itself. It is shown faster than it was flown, the pictures are brightened, and pictures are calculated in between so that it runs smoothly. The pale yellow is beyond the edge of the simulated forest. The whole flight is about 39 MB and is downloaded as it plays.',
    l_h: 'The drone moves. The person lies still.',
    l_p: 'The drone flies around the place, so the leaves cover something new in every picture. When the pictures are laid on top of each other, the program keeps the colour that most of them agree on. Then most of the tree is gone.',
    l_n: 'It is the place from the flight above. The picture helps whoever has to judge the find. The drone itself decides from the individual pictures.',
    l_c: 'Drag to choose how many pictures are put together. Each step keeps the ones before and adds new ones.',
    f1: 'No, a bush', f2: 'No, a rucksack', f3: 'Yes, a person',
    s1: 'first 0.66, then 0.03', s2: 'first 0.70, then 0.15', s3: 'first 0.76, then 0.67',
    k_h: 'It looks twice.',
    k_p: 'From 40 metres a rucksack under a tree can look like a person. So the drone flies back to every find, goes lower and looks from all sides before it says yes or no.',
    k_n: 'Three finds in simulated forest number 2520. The numbers are how sure the detector was of a person, from 0 to 1. The second one is the mean of 80 to 90 pictures. All the pictures are brightened.',
    r_h: '<span data-n="found"></span> of <span data-n="of"></span> missing people were found in the simulator.',
    r_p: 'The drone flew <span data-n="flights"></span> times over <span data-n="forests"></span> simulated forests it had never seen before. Each dot is a person. The open ring is the only one it did not find.',
    r_1: 'Lying down', r_2: 'Three missing on one flight', r_3: 'Wind of 8 m/s', r_4: 'A quarter of the light', r_5: 'Trees of up to 30 m', r_6: 'Rucksack beside them', r_7: 'Standing', r_8: 'Walking around',
    r_n: 'Found means that the drone reported a place within 3 metres of the person. <a href="https://github.com/Teksen42/seekwing/blob/main/docs/results/flights-over-the-forest.md">See the measurement</a>',
    m_h: 'How it is made.',
    m1_h: 'C++ flies it', m1_p: 'The program plans the route and sends it to PX4, which flies the drone in the simulator Gazebo.',
    m2_h: 'Python looks for people', m2_p: 'I fine-tuned a detector on <span data-n="trained"></span> pictures of simulated forests and real drone photographs. It looks at every picture while the drone flies.',
    m3_h: 'TypeScript and React show it', m3_p: 'The ground station has the map, the camera and a list of finds. It can follow a flight in the air or replay it afterwards.',
    down: 'Landed, 0 m',
    e_h: 'Watch the film, or read the code.',
    film: 'Download the film',
    e_n: 'The film is one minute long, has sound and takes up 39 MB.',
    t_h: 'Work by others',
    t1: 'The detector builds on <a href="https://github.com/roboflow/rf-detr">RF-DETR Nano</a>, Apache&#8209;2.0.',
    t2: 'Photographs for training and testing are from <a href="https://zenodo.org/records/24034563">SARD</a> by Sasa Sambolek and Marina Ivasic-Kos, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. They are not shown here.',
    t3: 'The methods were also measured on <a href="https://zenodo.org/records/5680949">photographs of a real forest</a> by Nathan, Kurmi, Schedl and Bimber, <a href="https://creativecommons.org/licenses/by/3.0/at/">CC BY 3.0 AT</a>.',
    t4: 'The trees are from OpenRobotics, CC0. The drone is the x500 from PX4, BSD-3. The voice in the film is from <a href="https://elevenlabs.io">ElevenLabs</a>.',
    foot: 'Made by <a href="/">Yasir Lokman Teksen</a>.'
  };
  // what a screen reader hears, and what the flight says as it goes
  const SAID = {
    da: {
      theme: 'Skift mellem lys og mørk', of: 'af', layer: (n) => (n === 1 ? '1 billede' : `${n} billeder`),
      labels: { '.ground svg': 'Kort over skoven med dronens rute', '.camera canvas': 'Det, dronens kamera ser', '.cut input': 'Skift mellem ét billede og alle billederne lagt sammen', '[data-to="-1"]': 'Forrige fund', '[data-to="1"]': 'Næste fund', '[data-to="0"]': 'Luk', '.line input': 'Tid i flyvningen', '#layer': 'Antal billeder lagt sammen', '.layers': 'Det samme sted i skoven, lagt sammen af flere og flere billeder, indtil der ligger et menneske i blå jakke' },
      play: 'Afspil', pause: 'Pause', again: 'Afspil igen',
      wait: 'Henter flyvningen', lost: 'Flyvningen kunne ikke hentes. Prøv igen.',
      up: 'Stiger til 40 meter', search: (n) => (n ? `Søger, ${n} ${n === 1 ? 'sted' : 'steder'} markeret` : 'Søger, intet markeret endnu'),
      back: 'Flyver tilbage til et fund', look: 'Kigger igen fra 25 meter', yes: 'Det er et menneske', no: 'Det er ikke et menneske',
      pace: (n) => `Tempo: ${n} gange så hurtigt. Tryk for at skifte`, all: (n) => `${n} billeder lagt sammen`, find: (n, of, what) => `Fund ${n} af ${of}: ${what}`,
      marks: { person: 'Måske et menneske', bag: 'Måske en glemt ting', yes: 'Menneske', no: 'Nej' },
      things: ['foden af et træ', 'et menneske i blå jakke', 'blade på en gren', 'en sten', 'en lille sten', 'en sort klapstol', 'en rygsæk under et træ', 'et grønt telt'],
      home: 'Flyver hjem og lander', landed: (n, e) => `Landet. Den savnede ligger ${n}\u00a0m nord og ${e}\u00a0m øst for start.`
    },
    en: {
      theme: 'Switch between light and dark', of: 'of', layer: (n) => (n === 1 ? '1 picture' : `${n} pictures`),
      labels: { '.ground svg': 'Map of the forest with the route of the drone', '.camera canvas': 'What the drone’s camera sees', '.cut input': 'Switch between one picture and all of them put together', '[data-to="-1"]': 'Previous find', '[data-to="1"]': 'Next find', '[data-to="0"]': 'Close', '.line input': 'Time in the flight', '#layer': 'Number of pictures put together', '.layers': 'The same place in the forest, put together from more and more pictures, until there is a person in a blue jacket' },
      play: 'Play', pause: 'Pause', again: 'Play again',
      wait: 'Loading the flight', lost: 'The flight could not be loaded. Try again.',
      up: 'Climbing to 40 metres', search: (n) => (n ? `Searching, ${n} ${n === 1 ? 'place' : 'places'} marked` : 'Searching, nothing marked yet'),
      back: 'Flying back to a find', look: 'Looking again from 25 metres', yes: 'It is a person', no: 'It is not a person',
      pace: (n) => `Playback: ${n} times as fast. Press to change`, all: (n) => `${n} pictures put together`, find: (n, of, what) => `Find ${n} of ${of}: ${what}`,
      marks: { person: 'Maybe a person', bag: 'Maybe left behind', yes: 'Person', no: 'No' },
      things: ['the foot of a tree', 'a person in a blue jacket', 'leaves on a branch', 'a stone', 'a small stone', 'a black folding chair', 'a rucksack under a tree', 'a green tent'],
      home: 'Flying home to land', landed: (n, e) => `Landed. The missing person is ${n}\u00a0m north and ${e}\u00a0m east of the start.`
    }
  };
  const ALT = {
    start: 'The forest seen straight down from the drone',
    f1a: 'Yellow spots behind a branch', f2a: 'Something brown and blue between the leaves', f3a: 'A few red spots between the leaves',
    f1b: 'Branches over a yellow bush', f2b: 'A rucksack under a tree', f3b: 'A person in a red jacket on the forest floor'
  };
  const DA = { title: document.title }, DA_ALT = {};
  $$('[data-t]').forEach((el) => { DA[el.dataset.t] = el.innerHTML; });
  $$('[data-alt]').forEach((el) => { DA_ALT[el.dataset.alt] = el.alt; });
  let lang = 'da';
  const total = (i) => RESULTS.rows.reduce((sum, row) => sum + row[i], 0);
  const NUMBERS = { found: total(0), of: total(1), flights: RESULTS.flights, forests: RESULTS.forests, trained: RESULTS.trained };
  const setLang = (to) => {
    lang = to;
    const words = to === 'en' ? EN : DA, said = SAID[to];
    root.lang = to;
    document.title = words.title;
    $$('[data-t]').forEach((el) => { if (words[el.dataset.t] !== undefined) el.innerHTML = words[el.dataset.t]; });
    $$('[data-alt]').forEach((el) => { el.alt = (to === 'en' ? ALT : DA_ALT)[el.dataset.alt]; });
    $$('[data-n]').forEach((el) => { el.textContent = NUMBERS[el.dataset.n].toLocaleString(to === 'en' ? 'en-GB' : 'da-DK'); });
    $$('.row').forEach((el, i) => {
      const [found, of] = RESULTS.rows[i];
      $('.dots', el).style.setProperty('--of', of); $('.dots i', el).style.setProperty('--n', found);
      $('.of', el).textContent = `${found} ${said.of} ${of}`;
    });
    for (const [where, what] of Object.entries(said.labels)) $(where).setAttribute('aria-label', what);
    $$('.find').forEach((el, i, all) => { const k = Number(el.dataset.find); el.setAttribute('aria-label', said.find(k + 1, all.length, said.things[k])); });
    $('#theme').setAttribute('aria-label', said.theme);
    const button = $('#lang');
    button.textContent = to === 'en' ? 'Dansk' : 'English';
    button.lang = to === 'en' ? 'da' : 'en';
    stack(Number(layer.value));
    tell();
    layTrail();
  };

  /* ---------- one place, put together from more and more pictures ---------- */
  const layer = $('#layer'), layers = $$('.layers img'), counts = $$('.counts li');
  const stack = (i) => {
    layer.value = i;
    layer.style.setProperty('--v', i / (layers.length - 1));
    layer.setAttribute('aria-valuetext', SAID[lang].layer(Number(counts[i].textContent)));
    // the ones below stay, so nothing shines through while the next one comes
    layers.forEach((img, k) => img.classList.toggle('on', k <= i));
    counts.forEach((li, k) => li.classList.toggle('on', k === i));
  };
  let stacking = 0;
  layer.addEventListener('input', () => { clearInterval(stacking); stack(Number(layer.value)); });
  if (!still) {
    stack.first = () => {
      let i = 0;
      stacking = setInterval(() => { stack(++i); if (i === layers.length - 1) clearInterval(stacking); }, 520);
    };
  }

  /* ---------- the recorded flight ---------- */
  const box = $('.flight'), film = $('.camera video'), canvas = $('.camera canvas'), pen = canvas.getContext('2d');
  const time = $('.line input'), said = $('.doing p'), cut = $('.cut'), begin = $('.begin');
  const route = $('.ground .walked'), swath = $('.swath'), sights = $$('.sight'), drone = $('.drone');
  const FIRST = 628.0; // the moment on the first picture
  const TALL = 0.75; // the height of a picture as a share of its width
  const EDGE = 14; // metres. As far as the camera sees ahead and behind from 40 metres up.
  const TIMES = 4; // the video is made this many times as fast as the flight
  const PACES = [2, 4, 8];
  let trip = null, asking = null, now = FIRST, pace = still ? 2 : 4, playing = false, waiting = false, failed = false, frame = 0;
  let looking = -1; // the find that is shown close up

  // The place in a list of [time, ...] rows, and how far it is to the next one.
  const between = (rows, t) => {
    let low = 0, high = rows.length - 1;
    while (low < high) { const mid = (low + high + 1) >> 1; if (rows[mid][0] <= t) low = mid; else high = mid - 1; }
    const a = rows[low], b = rows[Math.min(low + 1, rows.length - 1)];
    return [low, b[0] > a[0] ? Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))) : 0];
  };
  const mix = (rows, t) => {
    const [i, share] = between(rows, t), a = rows[i], b = rows[Math.min(i + 1, rows.length - 1)];
    return a.map((x, k) => (typeof x === 'number' ? x + (b[k] - x) * share : x));
  };
  const clock = (seconds) => { const s = Math.max(0, Math.floor(seconds)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const line = (rows) => 'M' + rows.map(([, x, y]) => `${x} ${y}`).join('L');
  // Only the part up to now is in the line. A whole line with the rest hidden behind a long dash shows its end too early on an iPhone.
  const upTo = (rows, t) => line([...rows.slice(0, between(rows, t)[0] + 1), mix(rows, t)]);

  const load = () => {
    asking ??= fetch('tur/tur.json').then((answer) => { if (!answer.ok) throw new Error(answer.status); return answer.json(); }).then((data) => {
      data.flown = data.path.map(([t, north, east]) => [t, east, -north]); // as on the map: to the right, and down
      data.searched = data.flown.filter(([t]) => t >= 32 && t <= data.turned);
      trip = data; failed = false;
    });
    asking.catch(() => { asking = null; });
    return asking;
  };

  // The marks lie on top of the video: every place the drone has marked, from the picture where it did, whatever the place turns out to be.
  const drawMarks = (t) => {
    const list = trip.pictures, w = canvas.width, h = canvas.height, [k, share] = between(list, t);
    pen.clearRect(0, 0, w, h);
    if (film.seeking || film.readyState < 2) return;
    for (const [i, u, v] of list[k][5] ?? []) {
      const to = list[k + 1]?.[5]?.find((m) => m[0] === i), f = trip.finds[i];
      if (!to) continue;
      const wide = f.size[0] / list[k][3] * w, high = f.size[1] / list[k][3] * w;
      mark((u + (to[1] - u) * share) * w - wide / 2, (v + (to[2] - v) * share) * h - high / 2, wide, high, t < f.looked ? f.kind : f.person ? 'yes' : 'no');
    }
  };
  let sharp = 1;
  const mark = (x, y, w, h, what) => {
    const word = SAID[lang].marks[what], sure = what === 'yes', high = (sure ? 24 : 19) * sharp;
    pen.strokeStyle = pen.fillStyle = what === 'no' ? '#fbfcfd' : '#ffa35c'; pen.lineWidth = (sure ? 4 : 2) * sharp;
    if (sure) { // a whole ring, when it has looked again and is sure. Until then a broken line
      const r = Math.hypot(w, h) * 0.62;
      x += w / 2 - r; y += h / 2 - r; w = h = 2 * r;
      pen.beginPath(); pen.arc(x + r, y + r, r, 0, 2 * Math.PI); pen.stroke();
    } else { pen.setLineDash(what === 'no' ? [] : [5 * sharp, 4 * sharp]); pen.strokeRect(x, y, w, h); pen.setLineDash([]); }
    pen.font = `500 ${(sure ? 15 : 12.5) * sharp}px Geist, sans-serif`;
    const wide = pen.measureText(word).width + 12 * sharp, top = y > high ? y - high : y + h, left = Math.max(0, Math.min(sure ? x + w / 2 - wide / 2 : x - sharp, canvas.width - wide));
    pen.fillRect(left, top, wide, high);
    pen.fillStyle = '#1d1510'; pen.textBaseline = 'middle';
    pen.fillText(word, left + 6 * sharp, top + high / 2);
  };

  const drawMap = (t) => {
    const [, x, y] = mix(trip.flown, t);
    route.setAttribute('d', upTo(trip.flown, t));
    swath.setAttribute('d', `M2 ${EDGE}` + upTo(trip.searched, t).replace('M', 'L') + (t < trip.turned ? '' : `L198 ${EDGE}`));
    drone.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
    const [, n, e, wide] = mix(trip.pictures, t);
    for (const el of sights) {
      el.setAttribute('x', e - wide / 2); el.setAttribute('y', -n - wide * TALL / 2);
      el.setAttribute('width', wide); el.setAttribute('height', wide * TALL);
    }
    trip.finds.forEach((f, i) => {
      const name = 'find' + (t < f.seen ? '' : t < f.looked ? ' open' : f.person ? ' person' : ' not') + (i === looking ? ' shown' : ''), el = places[i];
      if (el.getAttribute('class') !== name) el.setAttribute('class', name);
    });
  };

  const doing = (t) => {
    const words = SAID[lang];
    if (failed) return words.lost;
    if (!trip) return waiting ? words.wait : words.look;
    if (looking >= 0 && !landed()) return `${words.find(looking + 1, trip.finds.length, words.things[looking])}. ${trip.finds[looking].person ? words.yes : words.no}.`;
    if (t >= trip.end) { const f = trip.finds[PERSON]; return words.landed(Math.round(f.north), Math.round(f.east)); }
    if (t < trip.turned) return mix(trip.path, t)[3] < 37 && t < 60 ? words.up : words.search(trip.finds.filter((f) => f.seen <= t).length);
    const order = [...trip.finds].sort((a, b) => a.looked - b.looked), next = order.find((f) => f.looked > t), done = order.filter((f) => f.looked <= t).at(-1);
    if (done && t - done.looked < 40) return done.person ? words.yes : words.no;
    if (!next) return words.home;
    const [, north, east, high] = mix(trip.path, t);
    return next.looked - t < 9 || (high < 30 && Math.hypot(north - next.north, east - next.east) < 11) ? words.look : words.back;
  };
  const write = (el, text) => { if (el.textContent !== text) el.textContent = text; };
  const tell = () => {
    const words = SAID[lang], start = Number(time.min), end = Number(time.max);
    write(said, doing(now));
    write($('.bar b'), clock(now - start));
    time.value = now;
    time.style.setProperty('--v', (now - start) / (end - start));
    time.setAttribute('aria-valuetext', `${clock(now - start)}, ${said.textContent}`);
    if (trip) { write($('#high'), `${Math.max(0, Math.round(mix(trip.path, now)[3]))} m`); write($('.all', cut), words.all(trip.finds[Math.max(0, looking)].count)); }
    write($('#fast'), `${pace}×`); $('#fast').setAttribute('aria-label', words.pace(pace));
    $('.play').setAttribute('aria-label', playing ? words.pause : trip && now >= trip.end ? words.again : words.play);
    const here = jumps.filter((b) => Number(b.dataset.from) <= now + 0.5).at(-1);
    if (!trip || !here || here.hasAttribute('aria-current')) return;
    jumps.forEach((b) => b.removeAttribute('aria-current'));
    here.setAttribute('aria-current', 'true');
    const row = $('.jumps'); // on a phone the row is wider than the screen
    row.scrollTo({ left: here.offsetLeft - row.offsetLeft - 14, behavior: still ? 'auto' : 'smooth' });
  };

  // Close up: one picture of the place, and all of them put together.
  const PERSON = 1;
  const landed = () => now >= trip.end && looking === PERSON;
  const look = (i) => {
    if (looking === i) return;
    looking = i; cut.hidden = i < 0;
    if (i >= 0) { $('.one', cut).src = `billeder/sted-${i}-et.webp`; $('.clear', cut).src = `billeder/sted-${i}-alle.webp`; }
  };
  const show = () => { if (trip) { drawMarks(now); drawMap(now); tell(); } };

  // The video has the time. While it looks for a new place, the newest wish waits.
  let wish = null;
  const seek = (t) => {
    now = t; look(t >= trip.end ? PERSON : -1);
    if (film.seeking) wish = t; else film.currentTime = (t - trip.start) / TIMES;
  };
  film.addEventListener('seeked', () => { if (wish !== null) { film.currentTime = (wish - trip.start) / TIMES; wish = null; } else show(); });
  film.addEventListener('loadeddata', () => show());
  film.addEventListener('error', () => { failed = true; pause(); });
  const step = () => {
    frame = requestAnimationFrame(step);
    if (film.seeking) return;
    now = Math.min(trip.end, trip.start + film.currentTime * TIMES);
    const rate = pace / TIMES * (trip.calm.some(([a, b]) => now >= a && now <= b) ? 0.5 : 1); // half as fast each time it marks a new place or makes up its mind
    if (film.playbackRate !== rate) film.playbackRate = rate;
    if (film.ended || now >= trip.end) { now = trip.end; look(PERSON); pause(); }
    show();
  };
  const pause = () => { playing = false; film.pause(); cancelAnimationFrame(frame); box.classList.remove('playing'); tell(); };
  const ready = async () => { // fetches the flight the first time
    if (trip || waiting) return Boolean(trip);
    waiting = true; failed = false; tell(); write($('span', begin), SAID[lang].wait);
    try { await load(); } catch (e) { failed = true; } finally { waiting = false; }
    write($('span', begin), lang === 'en' ? EN.begin : DA.begin);
    tell();
    return !failed;
  };
  const play = async (from) => {
    const first = !trip;
    if (!await ready()) return;
    failed = false; open();
    from ??= first || now >= trip.end ? trip.start : undefined;
    if (from !== undefined) seek(from); else look(-1);
    if (!playing) { playing = true; box.classList.add('playing'); cancelAnimationFrame(frame); frame = requestAnimationFrame(step); }
    film.play().catch((e) => { if (e.name !== 'AbortError') pause(); });
    show();
  };
  const open = () => { if (!canvas.hidden) return; film.preload = 'auto'; film.load(); film.hidden = canvas.hidden = false; begin.remove(); $('.guess').remove(); fit(); };
  const fit = () => {
    if (canvas.hidden) return;
    const w = canvas.clientWidth;
    sharp = Math.min(2, devicePixelRatio || 1);
    if (!w || canvas.width === Math.round(w * sharp)) return;
    canvas.width = Math.round(w * sharp); canvas.height = Math.round(w * sharp * TALL);
    show();
  };
  const toggle = () => { if (playing) pause(); else play(); };
  $('#fast').addEventListener('click', () => { pace = PACES[(PACES.indexOf(pace) + 1) % PACES.length]; tell(); });

  // The finds on the map are buttons. On a phone they are small, so the nearest one counts.
  const places = $$('.find').sort((a, b) => a.dataset.find - b.dataset.find);
  const closeUp = async (i) => {
    const first = !trip;
    if (!await ready()) return;
    if (playing) pause();
    open();
    if (first) seek(FIRST);
    look(i); show();
  };
  $('.ground').addEventListener('click', (e) => {
    const near = places.map((el) => { const r = $('.maybe', el).getBoundingClientRect(); return [getComputedStyle(el).visibility === 'visible' ? Math.hypot(r.x + r.width / 2 - e.clientX, r.y + r.height / 2 - e.clientY) : Infinity, Number(el.dataset.find)]; }).sort((a, b) => a[0] - b[0])[0];
    if (near[0] < 28) closeUp(near[1]);
  });
  places.forEach((el, i) => el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); closeUp(i); } }));
  $$('.pick button').forEach((b) => b.addEventListener('click', () => {
    const by = Number(b.dataset.to), of = trip.finds.length;
    look(by ? (looking + by + of) % of : -1); show();
  }));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && looking >= 0) { look(-1); show(); } });

  const jumps = $$('.jumps button');
  begin.addEventListener('click', () => { play(); $('.play').focus({ preventScroll: true }); });
  $('.play').addEventListener('click', toggle);
  canvas.addEventListener('click', toggle);
  jumps.forEach((b) => b.addEventListener('click', () => play(Number(b.dataset.from))));
  $('#watch').addEventListener('click', () => { if (!playing) play(); });
  time.addEventListener('input', async () => {
    const to = Number(time.value);
    if (!await ready()) return;
    open(); seek(to); show();
  });
  time.addEventListener('keydown', (e) => {
    if (e.key === ' ') { e.preventDefault(); toggle(); }
    const by = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[e.key]; // seconds of the flight
    if (by) { e.preventDefault(); time.value = Number(time.value) + by; time.dispatchEvent(new Event('input')); }
  });
  $('input', cut).addEventListener('input', (e) => cut.style.setProperty('--at', e.target.value + '%'));
  new IntersectionObserver(([seen]) => { if (!seen.isIntersecting && playing) pause(); }).observe(box);

  /* ---------- the contour lines: the same landscape maker as on Stifinder's page, new every day ---------- */
  const COLS = 133, ROWS = 47, LEVELS = 15;
  const randomFrom = (seed) => () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const landscape = (seed, top) => {
    const r = randomFrom(seed);
    const hills = [[top[0], top[1], 0.07, 0.19, 1.5]];
    for (let i = 0; i < 34; i++) hills.push([r(), r(), 0.022 + r() * 0.05, 0.06 + r() * 0.13, 0.35 + r() * 0.6]); // many small tops, like the trees from above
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
    const land = landscape(day + 4211 + i * 977, el.dataset.top.split(' ').map(Number));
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

  /* ---------- the trail: flown in straight lines like a search, and it lands on the mark ---------- */
  const main = $('main'), trail = $('.trail'), ahead = $('.trail .ahead'), walked = $('.trail .walked'), flyer = $('.flyer');
  let knots = [], bends = [], length = 0;
  const layTrail = () => {
    const w = main.clientWidth, from = main.getBoundingClientRect();
    const pad = parseFloat(getComputedStyle($('.wrap')).paddingLeft);
    const out = Math.min(56, Math.max(13, pad - 13)), sides = { left: pad - out, right: w - pad + out };
    const stops = $$('[data-side]').map((el) => { const r = el.getBoundingClientRect(); return { x: sides[el.dataset.side], top: r.top - from.top, bottom: r.bottom - from.top }; });
    const mark = $('.peak i').getBoundingClientRect(), y = mark.top - from.top;
    stops.push({ x: mark.left - from.left, top: y, bottom: y });
    let { x, bottom } = stops[0], d = `M${x} ${stops[0].top}V${bottom}`, far = bottom - stops[0].top;
    knots = [[stops[0].top, 0], [bottom, far]];
    bends = [[0, x, stops[0].top], [far, x, bottom]]; // pixels flown, and where that is
    for (const stop of stops.slice(1)) {
      const gap = stop.top - bottom, wide = Math.abs(stop.x - x), right = stop.x > x, sign = right ? 1 : -1;
      const middle = bottom + gap / 2, r = Math.min(26, gap / 2, wide / 2);
      d += `V${middle - r}a${r} ${r} 0 0 ${right ? 0 : 1} ${sign * r} ${r}H${stop.x - sign * r}a${r} ${r} 0 0 ${right ? 1 : 0} ${sign * r} ${r}V${stop.bottom}`;
      const down = gap / 2 - r, across = Math.PI * r + wide - 2 * r, turn = Math.PI * r / 2;
      for (let i = 0; i <= 10; i++) { const a = Math.PI / 20 * i; bends.push([far + down + turn * i / 10, x + sign * r * (1 - Math.cos(a)), middle - r + r * Math.sin(a)]); }
      for (let i = 0; i <= 10; i++) { const a = Math.PI / 20 * i; bends.push([far + down + across - turn * (1 - i / 10), stop.x - sign * r * (1 - Math.sin(a)), middle + r * (1 - Math.cos(a))]); }
      // the way across takes some of the scroll, so the drone does not jump from side to side
      knots.push([middle - gap * 0.3, far += down], [middle + gap * 0.3, far += across], [stop.top, far += down], [stop.bottom + 0.1, far += stop.bottom - stop.top]);
      bends.push([far, stop.x, stop.bottom]);
      ({ x, bottom } = stop);
    }
    ahead.setAttribute('d', d);
    length = far;
    walk();
  };
  const walk = () => {
    if (!knots.length) return;
    const end = root.scrollHeight - innerHeight, share = end > 0 ? Math.min(1, scrollY / end) : 1;
    // the mark is reached a little before the page ends, wherever it stands on the screen
    const y = still ? Infinity : scrollY - main.offsetTop + innerHeight * (0.62 + 0.3 * share);
    const at = y <= knots[0][0] ? 0 : Math.min(length, mix(knots, y)[1]), [, left, top] = mix(bends, at);
    walked.setAttribute('d', upTo(bends, at));
    flyer.setAttribute('transform', `translate(${left} ${top}) scale(${main.clientWidth < 860 ? 0.72 : 1})`);
  };
  let asleep = true;
  addEventListener('scroll', () => { if (asleep) { asleep = false; requestAnimationFrame(() => { asleep = true; walk(); }); } }, { passive: true });

  /* ---------- the theme ---------- */
  const drawAll = () => maps.forEach((draw) => draw());
  $('#theme').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme !== 'dark' ? 'dark' : 'light';
    keep('theme', root.dataset.theme);
    drawAll();
  });
  $('#lang').addEventListener('click', () => { const to = lang === 'da' ? 'en' : 'da'; setLang(to); keep('lang', to); });

  if (stack.first) stack(0);
  setLang(root.classList.contains('en-wait') ? 'en' : 'da');
  root.classList.remove('en-wait');
  drawAll();
  let again = 0;
  new ResizeObserver(() => { clearTimeout(again); again = setTimeout(() => { drawAll(); layTrail(); fit(); }, 120); }).observe(main);
  document.fonts?.ready.then(layTrail);
  const once = (el, what, how) => new IntersectionObserver((seen, eye) => { if (seen.some((s) => s.isIntersecting)) { eye.disconnect(); what(); } }, how).observe(el);
  once(box, () => $('.ground image').setAttribute('href', 'billeder/skoven.webp'), { rootMargin: '200px' });
  once($('.rows'), () => $('.rows').classList.add('seen'), { threshold: 0.4 });
  if (stack.first) once($('.layers'), stack.first, { threshold: 0.6 });

  /* ---------- visits are counted as on the portfolio: no cookies ---------- */
  addEventListener('load', () => setTimeout(() => {
    const s = document.createElement('script');
    s.dataset.goatcounter = 'https://teksen42.goatcounter.com/count';
    s.async = true; s.src = 'https://gc.zgo.at/count.js';
    document.body.append(s);
  }, 1000), { once: true });
})();
