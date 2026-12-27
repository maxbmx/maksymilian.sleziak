/*
 * Linie na siatce: ruch myszy wypuszcza z najbliższego przecięcia kratki cienkie linie,
 * które biegną w górę, rozgałęziają się w prawo i gasną. Kolor i widoczność: --grid-trail.
 * Kliknięcie lub dotknięcie puszcza po liniach kratki falę, która rozchodzi się kołem i gaśnie.
 * Płótno ma rozmiar okna i leży nad kratką, a pod treścią (.grid-trails w global.css).
 * Powstaje przy pierwszym użyciu, a pętla animacji działa tylko, gdy coś widać.
 * Przy ograniczonym ruchu w systemie efekty się nie uruchamiają, a linie wymagają myszy.
 */
(() => {
  const page = document.querySelector(".page");
  const container = document.querySelector(".container");
  if (!page || !container) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const STEP_MS = 85;
  const FADE_MS = 1800;
  const LINE = 2;
  const MAX_TRAILS = 70;
  const WAVE_MS = 1500;
  const WAVE_CELLS = 10;
  const MAX_WAVES = 4;
  let canvas, ctx, color;
  let trails = [];
  let waves = [];
  let running = false;
  let lastCell = "";
  let lastTime = 0;

  const measure = () => {
    const box = page.getBoundingClientRect();
    return {
      box,
      module: parseFloat(getComputedStyle(document.documentElement).fontSize) * 2,
      offset: container.getBoundingClientRect().left - box.left,
    };
  };

  const grow = (x, y, cells, start, depth, first) => {
    const points = [[x, y]];
    let isUp = first;
    for (let i = 0; i < cells; i++) {
      if (i > 0) {
        if (Math.random() < (isUp ? 0.3 : 0.5)) isUp = !isUp;
        if (depth < 2 && i < cells - 1 && Math.random() < 0.3) {
          const rest = Math.max(2, Math.round((cells - i) * 0.7));
          grow(x, y, rest, start + i * STEP_MS, depth + 1, !isUp);
        }
      }
      if (isUp) y--;
      else x++;
      points.push([x, y]);
    }
    if (trails.length < MAX_TRAILS) trails.push({ points, cells, start, power: 1 - depth * 0.25 });
  };

  const run = () => {
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.className = "grid-trails";
      canvas.setAttribute("aria-hidden", "true");
      page.append(canvas);
      ctx = canvas.getContext("2d");
      color = getComputedStyle(canvas).color;
    }
    if (running) return;
    running = true;
    window.requestAnimationFrame(draw);
  };

  const drawWave = (wave, now, { module, offset }, top, dpr) => {
    const p = Math.min(1, Math.max(0, now - wave.start) / WAVE_MS);
    const radius = (1 - (1 - p) ** 2.5) * WAVE_CELLS;
    const power = (1 - p) ** 1.2;
    const reach = WAVE_CELLS + 1;
    const piece = 1 / 8;
    const paint = (x, y, isRow) => {
      const middle = piece / 2;
      const distance = Math.hypot(
        x + (isRow ? middle : 0) - wave.x,
        y + (isRow ? 0 : middle) - wave.y,
      );
      const alpha = power * Math.exp(-(((distance - radius) / 0.7) ** 2));
      if (alpha < 0.02) return;
      ctx.globalAlpha = alpha;
      const left = offset + x * module;
      const up = y * module - top;
      if (isRow) ctx.fillRect(left, up, piece * module, LINE);
      else ctx.fillRect(Math.round(left * dpr) / dpr, up, LINE, piece * module);
    };
    const fromX = Math.floor(wave.x - reach);
    const fromY = Math.floor(wave.y - reach);
    for (let line = 0; line <= reach * 2 + 1; line++) {
      for (let along = 0; along <= reach * 2 + 1; along += piece) {
        paint(fromX + along, fromY + line, true);
        paint(fromX + line, fromY + along, false);
      }
    }
  };

  const draw = (now) => {
    const grid = measure();
    const { box, module, offset } = grid;
    const dpr = window.devicePixelRatio || 1;
    const width = page.clientWidth;
    const height = Math.min(window.innerHeight, box.height);
    const top = Math.round(Math.min(Math.max(0, -box.top), box.height - height));
    const w = Math.round(width * dpr);
    const h = Math.round(height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    }
    canvas.style.top = `${top}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = color;

    trails = trails.filter((t) => now - t.start < t.cells * STEP_MS + FADE_MS);
    for (const { points, cells, start, power } of trails) {
      const age = now - start;
      if (age <= 0) continue;
      const duration = cells * STEP_MS + 250;
      const head = (1 - (1 - Math.min(1, age / duration)) ** 2.2) * cells * module;
      const hold = duration * 0.65;
      const fade = 1 - Math.max(0, age - hold) / (cells * STEP_MS + FADE_MS - hold);
      const piece = module / 8;
      for (let s = 0; s < head; s += piece) {
        const i = Math.min(cells - 1, Math.floor(s / module));
        const along = s - i * module;
        const size = Math.min(piece, head - s);
        const x = Math.round((offset + points[i][0] * module) * dpr) / dpr;
        const y = points[i][1] * module - top;
        ctx.globalAlpha = power * fade * fade * (0.2 + 0.8 * (s / head) ** 1.5);
        if (points[i + 1][1] < points[i][1]) ctx.fillRect(x, y - along - size, LINE, size);
        else ctx.fillRect(x + along, y, size, LINE);
      }
    }
    waves = waves.filter((wave) => now - wave.start < WAVE_MS);
    for (const wave of waves) drawWave(wave, now, grid, top, dpr);
    running = trails.length + waves.length > 0;
    if (running) window.requestAnimationFrame(draw);
  };

  window.addEventListener(
    "pointermove",
    (event) => {
      const now = window.performance.now();
      if (event.pointerType !== "mouse" || reduced.matches || now - lastTime < 70) return;
      const { box, module, offset } = measure();
      const x = Math.round((event.clientX - box.left - offset) / module);
      const y = Math.round((event.clientY - box.top) / module);
      if (`${x},${y}` === lastCell) return;
      lastCell = `${x},${y}`;
      lastTime = now;
      grow(x, y, 7 + Math.floor(Math.random() * 6), now, 0, true);
      run();
    },
    { passive: true },
  );

  window.addEventListener("click", (event) => {
    // detail 0: kliknięcie z klawiatury, bez położenia kursora.
    if (event.detail === 0 || reduced.matches) return;
    const { box, module, offset } = measure();
    waves.push({
      x: (event.clientX - box.left - offset) / module,
      y: (event.clientY - box.top) / module,
      start: window.performance.now(),
    });
    waves = waves.slice(-MAX_WAVES);
    run();
  });
})();
