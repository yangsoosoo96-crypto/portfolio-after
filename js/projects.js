/* =========================================================
   프로젝트 데이터 (폴더 1개 = 객체 1개)
   - 프로젝트가 늘어나면 이 배열에 객체만 추가하면 됩니다.
   - slides: PPT를 이미지로 내보낸 뒤 images/projects/폴더명/ 에 넣고 경로를 추가하세요.
   ========================================================= */
window.PROJECTS = [
  {
    id: "carebom",
    name: "Care Bom",
    nameKo: "케어봄",
    meta: "Healthcare · Mobile",
    color: "var(--folder-lavender)",
    summary: "시니어의 건강한 일상을 지원하는 음성 기반 건강 기록 및 돌봄 서비스",
    thumb: "images/projects/carebom.webp",
    slides: [
      { src: "images/projects/carebom.webp", caption: "Cover" }
    ]
  },
  {
    id: "soccerbee",
    name: "Soccerbee",
    nameKo: "사커비",
    meta: "Sports · MVP",
    color: "var(--folder-blue)",
    summary: "GPS 데이터를 활용한 사이클 크루 참가 판단 및 기록 비교 서비스",
    thumb: "images/projects/soccerbee.webp",
    slides: [
      { src: "images/projects/soccerbee.webp", caption: "Cover" }
    ]
  },
  {
    id: "walla",
    name: "Walla",
    nameKo: "왈라",
    meta: "SaaS · Data-driven",
    color: "var(--folder-pink)",
    summary: "데이터를 기반으로 설문 응답 경험을 개선하고 브랜드와 사용자 간의 접점을 설계한 UX/UI 프로젝트",
    thumb: "images/projects/walla.webp",
    slides: [
      { src: "images/projects/walla.webp", caption: "Cover" }
    ]
  },
  {
    id: "next",
    name: "Coming Soon",
    nameKo: "다음 프로젝트",
    meta: "In progress",
    color: "var(--folder-beige)",
    summary: "다음 프로젝트를 준비하고 있습니다.",
    thumb: null,
    slides: [],
    disabled: true
  }
];
