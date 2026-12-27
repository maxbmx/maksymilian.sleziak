/*
 * Wejście elementów przy przewijaniu. Skrypt tylko uruchamia animację: elementy poniżej ekranu
 * dostają klasę is-waiting (stan ukryty), a gdy zbliżają się do ekranu, tracą ją na stałe.
 * Resztę robi przejście CSS, które trwa stały czas. Raz rozpoczęte zawsze dobiega do końca,
 * także gdy przewijanie zatrzyma się w połowie. Bez skryptu i przy ograniczonym ruchu
 * wszystko jest widoczne od razu.
 * Margines 64 px to największe przesunięcie (--rise): element rusza, zanim jego puste
 * miejsce pokaże się na ekranie.
 */
(() => {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observer = new window.IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.remove("is-waiting");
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
