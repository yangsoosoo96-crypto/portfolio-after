/* =========================================================
   공통 스크립트
   1) 폴더 렌더링  2) 프로젝트 뷰어  3) 명함(Connect)  4) 스크롤 등장
   ========================================================= */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const projects = window.PROJECTS || [];

  /* ---------- 다이얼로그 열고 닫기 (포커스 되돌리기 포함) ---------- */
  let lastFocus = null;

  function openDialog(dialog) {
    lastFocus = document.activeElement;
    dialog.showModal();
  }

  document.querySelectorAll("dialog").forEach((dialog) => {
    // 바깥(배경) 클릭으로 닫기
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      if (lastFocus) lastFocus.focus();
    });
    dialog.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => dialog.close());
    });
  });

  /* ---------- 1. 폴더 렌더링 ---------- */
  function folderTemplate(project, index) {
    const li = document.createElement("li");
    li.className = "folder";
    li.style.setProperty("--folder-color", project.color);
    li.style.setProperty("--i", index);

    const inner = project.thumb
      ? `<img class="folder__peek" src="${project.thumb}" alt="" width="600" height="400" loading="lazy">`
      : `<span class="folder__paper" aria-hidden="true"></span>`;

    li.innerHTML = `
      <button class="folder__button" type="button" data-project="${project.id}" data-name="${project.name}"
        ${project.disabled ? "disabled" : 'aria-haspopup="dialog"'}>
        <span class="folder__back" aria-hidden="true"></span>
        ${inner}
        <span class="folder__front">
          <span class="folder__name">${project.name}</span>
          <span class="folder__meta">${project.meta}</span>
        </span>
        <span class="visually-hidden">${project.disabled ? "준비 중" : "프로젝트 자료 열기"}</span>
      </button>
      <p class="folder__summary">${project.summary}</p>`;
    return li;
  }

  document.querySelectorAll("[data-folders]").forEach((list) => {
    projects.forEach((project, index) => list.append(folderTemplate(project, index)));
    // 아카이브: Coming Soon 뒤로 제목 없는 그림자 폴더를 덧붙여 '계속 쌓일 자리'를 보여줌
    const ghosts = Number(list.dataset.ghosts || 0);
    const ghostColors = ["sage", "peach", "blue", "lavender", "pink", "beige"];
    for (let g = 0; g < ghosts; g++) {
      const li = document.createElement("li");
      li.className = "folder folder--ghost";
      li.setAttribute("aria-hidden", "true");
      li.style.setProperty("--folder-color", `var(--folder-${ghostColors[g % ghostColors.length]})`);
      li.style.setProperty("--i", projects.length + g);
      li.style.setProperty("--g", g + 1);
      li.innerHTML = `<span class="folder__button"><span class="folder__back"></span><span class="folder__paper"></span><span class="folder__front"></span></span>`;
      list.append(li);
    }
    list.style.setProperty("--real", projects.length);
    list.style.setProperty("--n", projects.length + ghosts);

    // 진열장 등장(스태거): 화면에 들어오거나 인트로가 끝나면 시작
    if (list.hasAttribute("data-staged") && !reduceMotion) {
      list.classList.add("is-staged");
      if (!list.hasAttribute("data-wait-intro")) observeOnce(list, () => list.classList.add("is-in"));
    }
  });

  // 인트로가 끝났다는 신호를 받으면 폴더 등장
  document.addEventListener("intro:done", () => {
    document.querySelectorAll("[data-wait-intro]").forEach((list) => {
      requestAnimationFrame(() => list.classList.add("is-in"));
    });
  });

  /* ---------- 2. 프로젝트 뷰어 ---------- */
  const viewer = document.getElementById("viewer");

  if (viewer) {
    const title = viewer.querySelector(".viewer__title");
    const img = viewer.querySelector(".viewer__img");
    const caption = viewer.querySelector(".viewer__caption");
    const desc = viewer.querySelector(".viewer__desc");
    const prev = viewer.querySelector("[data-prev]");
    const next = viewer.querySelector("[data-next]");
    const full = viewer.querySelector("[data-full]");
    const stage = viewer.querySelector(".viewer__stage");
    let current = null;
    let page = 0;

    function render() {
      const slide = current.slides[page];
      img.src = slide.src;
      img.alt = `${current.nameKo} 발표 자료 ${page + 1}페이지: ${slide.caption}`;
      caption.textContent = `${slide.caption} · ${page + 1} / ${current.slides.length}`;
      prev.disabled = page === 0;
      next.disabled = page === current.slides.length - 1;
    }

    document.addEventListener("click", (event) => {
      const button = event.target.closest(".folder__button[data-project]");
      if (!button || button.disabled) return;
      current = projects.find((p) => p.id === button.dataset.project);
      if (!current || !current.slides.length) return;
      page = 0;
      title.textContent = current.name.toUpperCase();
      desc.textContent = current.summary;
      render();
      openDialog(viewer);
    });

    prev.addEventListener("click", () => { if (page > 0) { page--; render(); } });
    next.addEventListener("click", () => { if (page < current.slides.length - 1) { page++; render(); } });

    viewer.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") prev.click();
      if (event.key === "ArrowRight") next.click();
    });

    full.addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (stage.requestFullscreen) stage.requestFullscreen();
    });
  }

  /* ---------- 3. 명함 (Connect) ---------- */
  const cardDialog = document.getElementById("card-dialog");

  document.querySelectorAll("[data-open-card]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      if (!cardDialog) return;
      event.preventDefault();
      openDialog(cardDialog);
    });
  });

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const status = btn.closest("[data-copy-scope]")?.querySelector(".copy-status");
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        if (status) status.textContent = "이메일 주소를 복사했습니다.";
      } catch {
        if (status) status.textContent = `복사하지 못했습니다. ${btn.dataset.copy}`;
      }
    });
  });

  /* ---------- 4. 스크롤 등장 (.reveal) ---------- */
  function observeOnce(element, callback) {
    if (!("IntersectionObserver" in window)) return callback();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          callback();
          io.disconnect();
        }
      });
    }, { threshold: 0.15 });
    io.observe(element);
  }

  const reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach((el) => io.observe(el));
  }
})();
