/* =========================================================
   인트로 스테이지 (index.html 전용)
   desk(책상에서 작업) → hello(클로즈업 인사) → walk(폴더로 이동) → done
   ========================================================= */
(() => {
  const stage = document.getElementById("stage");
  if (!stage) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behind = document.querySelectorAll("[data-behind-stage]");
  const shelfTitle = document.getElementById("shelf-title");
  const timers = [];

  const wait = (ms, fn) => timers.push(setTimeout(fn, ms));
  const clearTimers = () => timers.splice(0).forEach(clearTimeout);

  function setState(state) {
    stage.classList.remove("is-zooming");
    stage.dataset.state = state;
  }

  function lockBehind(lock) {
    behind.forEach((el) => (el.inert = lock));
    document.body.style.overflow = lock ? "hidden" : "";
  }

  function finish(moveFocus = true) {
    clearTimers();
    setState("done");
    lockBehind(false);
    document.documentElement.classList.add("intro-done");
    document.dispatchEvent(new CustomEvent("intro:done"));
    if (moveFocus && shelfTitle) shelfTitle.focus({ preventScroll: true });
  }

  function playIntro() {
    clearTimers();
    document.documentElement.classList.remove("intro-done");
    lockBehind(true);

    if (reduceMotion) {
      setState("hello");
      return;
    }

    // 1) 책상 장면 → 얼굴 쪽으로 클로즈업
    setState("desk");
    wait(700, () => stage.classList.add("is-zooming"));
    // 2) 인사 장면으로 전환
    wait(2600, () => {
      setState("hello");
      preloadWalk();
    });
  }

  const walkScene = stage.querySelector(".scene--walk");
  const walkVideo = stage.querySelector("[data-walk-video]");
  let videoOk = Boolean(walkVideo);
  walkVideo?.addEventListener("error", () => (videoOk = false), true);

  function walkFallback() {
    walkScene?.classList.remove("has-video");
    wait(2600, () => finish());
  }

  function walkToFolders() {
    if (reduceMotion) return finish();
    clearTimers();
    // 3) 일어나서 폴더 쪽으로 걸어가 손을 뻗음 → 폴더 안으로 들어감
    setState("walk");

    if (!videoOk || !walkVideo) return walkFallback();

    // 영상: 의자에서 일어나 폴더로 걸어가 손을 뻗음 → 끝나면 폴더 쪽으로 확대하며 진열장으로
    walkScene.classList.remove("is-ending");
    walkScene.classList.add("has-video"); // 포스터(첫 장면)를 바로 보여 줘서 이전 이미지가 번쩍이지 않게
    walkVideo.currentTime = 0;
    walkVideo.onended = () => {
      walkScene.classList.add("is-ending");
      wait(700, () => finish());
    };
    walkVideo.play()
      .then(() => {
        wait(12000, () => finish()); // 영상이 멈춰도 12초 뒤에는 넘어감
      })
      .catch(() => {
        videoOk = false;
        walkFallback();
      });
  }

  // 영상은 인사 화면이 나온 뒤에만 미리 불러와서 첫 화면 로딩을 가볍게 유지
  const preloadWalk = () => {
    if (walkVideo && videoOk && !reduceMotion) walkVideo.preload = "auto";
  };

  stage.querySelector("[data-walk]")?.addEventListener("click", walkToFolders);
  stage.querySelector("[data-skip]")?.addEventListener("click", () => finish());
  document.querySelectorAll("[data-replay]").forEach((btn) =>
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0 });
      playIntro();
    })
  );

  // ESC로 건너뛰기
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && stage.dataset.state !== "done") finish();
  });

  // index에 들어오거나 로고를 누를 때마다 인트로부터 시작.
  // #works로 바로 온 경우(폴더로 바로 가기 링크)만 인트로를 생략합니다.
  if (location.hash === "#works") finish(false);
  else playIntro();

  // 로고: 이미 index에 있으면 새로고침 없이 처음 화면으로 되돌림
  document.querySelectorAll(".logo").forEach((logo) =>
    logo.addEventListener("click", (event) => {
      event.preventDefault();
      history.replaceState(null, "", "index.html");
      window.scrollTo({ top: 0 });
      playIntro();
    })
  );
})();
