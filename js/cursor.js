/* 커서 따라다니는 귀여운 커서
   - 작은 점은 마우스를 바로 따라가고, 라벤더 링은 살짝 늦게 따라옵니다.
   - 링크·버튼·폴더 위에서는 링이 커지며 ✦가 나타납니다.
   - 클릭하면 작은 별이 톡 터집니다.
   - 마우스(정밀 포인터)에서만 켜지고, 터치 기기와 '움직임 줄이기' 설정에서는 꺼집니다.
   - 기본 마우스 커서는 그대로 두어 사용성을 해치지 않습니다. */
(() => {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reduceMotion) return;

  const dot = document.createElement("div");
  const ring = document.createElement("div");
  dot.className = "cursor-dot";
  ring.className = "cursor-ring";
  ring.innerHTML = '<span class="cursor-ring__star">&#10022;</span>';
  [dot, ring].forEach((el) => {
    el.setAttribute("aria-hidden", "true");
    document.body.append(el);
  });

  let mouseX = -100;
  let mouseY = -100;
  let ringX = mouseX;
  let ringY = mouseY;
  let visible = false;

  const HOVER_TARGETS = "a, button, [role='button'], .folder__button, input, label";

  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    if (!visible) {
      visible = true;
      ringX = mouseX;
      ringY = mouseY;
      document.documentElement.classList.add("has-cursor");
    }
    const target = e.target instanceof Element ? e.target.closest(HOVER_TARGETS) : null;
    const disabled = target && (target.disabled || target.getAttribute("aria-disabled") === "true");
    ring.classList.toggle("is-hover", Boolean(target) && !disabled);
  });

  document.addEventListener("mouseleave", () => {
    visible = false;
    document.documentElement.classList.remove("has-cursor");
  });

  window.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    ring.classList.add("is-press");
    burst(e.clientX, e.clientY);
  });
  window.addEventListener("pointerup", () => ring.classList.remove("is-press"));

  // 링이 마우스를 부드럽게 따라옴 (따라오는 정도 0.18)
  const follow = () => {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    requestAnimationFrame(follow);
  };
  requestAnimationFrame(follow);

  // 클릭 시 작은 별 4개가 사방으로 퍼짐
  function burst(x, y) {
    for (let i = 0; i < 4; i += 1) {
      const star = document.createElement("span");
      star.className = "cursor-spark";
      star.setAttribute("aria-hidden", "true");
      star.textContent = "\u2726";
      const angle = (Math.PI / 2) * i + Math.PI / 4;
      star.style.setProperty("--x", `${x}px`);
      star.style.setProperty("--y", `${y}px`);
      star.style.setProperty("--dx", `${Math.cos(angle) * 26}px`);
      star.style.setProperty("--dy", `${Math.sin(angle) * 26}px`);
      document.body.append(star);
      star.addEventListener("animationend", () => star.remove());
    }
  }
})();
