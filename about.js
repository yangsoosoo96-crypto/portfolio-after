/* =========================================================
   About: 과거에서 현재로 빨려 들어가는 여정 (about.html 전용)
   스크롤 진행도에 따라 현재 장면은 커지며 사라지고,
   다음 장면은 화면 가운데에서 작게 시작해 커지며 나타납니다.
   ========================================================= */
(() => {
  const journey = document.querySelector(".journey");
  if (!journey) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const items = [...journey.querySelectorAll(".journey__item")];
  const dots = [...journey.querySelectorAll(".journey__progress button")];
  // 장면마다 멈춰 있는 구간 비율 (나머지 구간에서만 다음 장면으로 넘어감)
  const HOLD = 0.45;
  const steps = items.length;

  journey.style.setProperty("--steps", steps);
  journey.classList.add("is-animated");

  let ticking = false;

  function update() {
    ticking = false;
    const rect = journey.getBoundingClientRect();
    const scrollable = journey.offsetHeight - window.innerHeight;
    const ratio = Math.min(Math.max(-rect.top / scrollable, 0), 1);
    const raw = ratio * (steps - 1); // 0 ~ steps-1
    // 각 장면 구간의 앞부분은 멈춰 있고, 뒷부분에서만 전환
    const base = Math.floor(raw);
    const f = raw - base;
    const progress = Math.min(base + Math.max(0, (f - HOLD) / (1 - HOLD)), steps - 1);

    items.forEach((item, i) => {
      const d = progress - i; // 0이면 현재 장면
      let scale = 1;
      let opacity = 1;
      let text = 1;
      const clamp = (v) => Math.min(Math.max(v, 0), 1);

      if (d < -1 || d > 1) {
        opacity = 0;
        text = 0;
      } else if (d < 0) {
        // 다가오는 장면: 지금 장면 뒤에서 전체 화면으로 먼저 깔리고, 문구는 늦게 나타남
        const t = 1 + d;
        scale = 1.06 - 0.06 * t;
        opacity = clamp(t * 2.5);
        text = clamp((t - 0.6) * 2.5);
      } else {
        // 지나가는 장면: 화면 안으로 크게 빨려 들어가며 사라짐, 문구는 먼저 빠짐
        scale = 1 + 2.2 * d;
        opacity = 1 - d * 1.8;
        text = clamp(1 - d * 4);
      }

      item.style.setProperty("--text", text.toFixed(3));
      item.style.opacity = Math.max(opacity, 0).toFixed(3);
      item.style.transform = `scale(${scale.toFixed(3)})`;
      item.style.zIndex = d < 0 ? steps - i : steps + i;
      item.style.pointerEvents = Math.abs(d) < 0.5 ? "auto" : "none";
    });

    const active = Math.round(progress);
    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === active);
      if (i === active) dot.setAttribute("aria-current", "step");
      else dot.removeAttribute("aria-current");
    });
  }

  // 진행바를 누르면 해당 장면으로 바로 이동 (장면이 완전히 보이는 지점)
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      const scrollable = journey.offsetHeight - window.innerHeight;
      const target = journey.offsetTop + (scrollable * (i + HOLD / 2)) / (steps - 1);
      window.scrollTo({ top: Math.min(target, journey.offsetTop + scrollable), behavior: "smooth" });
    });
  });

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
