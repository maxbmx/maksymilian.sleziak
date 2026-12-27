/*
 * Wejście elementów przy przewijaniu. Skrypt tylko uruchamia animację: elementy poniżej ekranu
 * dostają klasę is-waiting (stan ukryty), a gdy zbliżają się do ekranu, tracą ją na stałe.
 * Resztę robi przejście CSS, które trwa stały czas. Raz rozpoczęte zawsze dobiega do końca,
 * także gdy przewijanie zatrzyma się w połowie. Bez skryptu i przy ograniczonym ruchu
 * wszystko jest widoczne od razu.
 * Margines 64 px to największe przesunięcie (--rise): element rusza, zanim jego puste
 * miejsce pokaże się na ekranie.
 * Zdjęcie (.personal-photo) składa się z kratek 32 px: skrypt układa je w kolejności od dołu
 * z losowym rozrzutem i odsłania po kolei przez clip-path, też w stałym czasie.
 */
(() => {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const PHOTO_DELAY = 350;
  const PHOTO_MS = 1800;
  const SPREAD = 0.55;

  const buildPhoto = (figure) => {
    const picture = figure.querySelector("picture");
    const size = parseFloat(getComputedStyle(document.documentElement).fontSize) * 2;
    const columns = Math.ceil((picture.clientWidth - 1) / size);
    const rows = Math.ceil((picture.clientHeight - 1) / size);
    const squares = Array.from({ length: columns * rows }, (_, i) => {
      const row = Math.floor(i / columns);
      return {
        path: `M${(i % columns) * size} ${row * size}h${size}v${size}h${-size}z`,
        order: rows - row + Math.random() * rows * SPREAD,
      };
    }).sort((a, b) => a.order - b.order);
    const start = window.performance.now();
    const draw = (now) => {
      const shown = Math.ceil((Math.max(0, now - start) / PHOTO_MS) * squares.length);
      const done = shown >= squares.length;
      const path = squares.slice(0, shown).map((square) => square.path);
      picture.style.clipPath = done ? "" : `path("${path.join("") || "M0 0"}")`;
      figure.classList.remove("is-waiting");
      if (!done) window.requestAnimationFrame(draw);
    };
    window.requestAnimationFrame(draw);
  };

  const show = (el) => {
    if (!el.matches(".personal-photo")) return el.classList.remove("is-waiting");
    const build = () => window.setTimeout(buildPhoto, PHOTO_DELAY, el);
    el.querySelector("img").decode().then(build, build);
  };

  const observer = new window.IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        show(target);
        observer.unobserve(target);
      }
    },
    { rootMargin: "0px 0px 64px" },
  );
  const below = [...document.querySelectorAll(".rise, .number, .personal-photo")].filter(
    (el) => el.getBoundingClientRect().top > window.innerHeight,
  );
  for (const el of below) {
    el.classList.add("is-waiting");
    observer.observe(el);
  }
})();
