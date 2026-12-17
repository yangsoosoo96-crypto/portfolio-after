# 디자인 노트

## 레퍼런스 (출처만 기록, 복사하지 않음)
- ① 내 기존 시안: 바탕화면 `portfolio` 폴더(Before)
- ② 전환 방식: https://motionsites.ai/design/dreamcore-landing
  - 가져온 것: 입구 안으로 빨려 들어가는 줌 스루 전환
  - 가져오지 않은 것: 영상, 동굴 그래픽, 문구
- ③ 진열 방식: https://motionsites.ai/design/book-hero, https://motionsites.ai/design/folio-books-hero
  - 가져온 것: 비스듬히 기운 행렬로 많은 항목을 보여주는 구조
  - 가져오지 않은 것: 책 표지 이미지, 세리프 로고, 문구
- ④ 선택 방식: https://motionsites.ai/design/loops-virtual-store
  - 가져온 것: 여러 개 중 하나만 앞으로 나오는 호버
  - 가져오지 않은 것: 3D 공간, 옷 이미지, 가격표 디자인
- 제외: https://motionsites.ai/design/card-story (3D 원통 회전은 구현 범위 밖)

## 레이아웃 규칙
- 콘텐츠 최대 폭 1200px, 좌우 여백 `--space-m`
- 섹션 간 간격 `--space-xl`
- 페이지 공통: 헤더(현재 페이지 표시 `aria-current`), 푸터, Connect 플로팅 버튼

## 타이포 규칙
- 서체: Pretendard Variable
- 제목 / 본문 / 보조 글씨 크기: `tokens.css` 변수 사용
- 한글 본문 `word-break: keep-all`

## 모션 규칙 (핸드오프용)
| 모션 | 시작 조건 | 시간 | 가속 | 움직임 줄이기 시 |
|---|---|---|---|---|
| 책상 클로즈업 | 페이지 진입 0.7초 후 | 2.4s | ease-out | 인사 장면부터 바로 표시 |
| 인사 문구 등장 | 장면 전환 후 | 0.5s, 0.15s 간격 | ease-out | 즉시 표시 |
| 폴더로 줌 스루 | 포트폴리오 보기 클릭 | 1.6s | ease-in-out | 진열장으로 바로 이동 |
| 폴더 등장 | 인트로 종료 | 0.7s, 0.12s 간격 | ease-out | 즉시 표시 |
| 폴더 호버 | 마우스 오버, 키보드 포커스 | 0.5s | ease-out | 위치만 바뀜 |
| 명함 등장 | Connect 클릭 | 0.75s | ease-out(살짝 튀어 오름) | 즉시 표시 |
| 경력 여정 | 스크롤 진행도 | 스크롤에 연동 | 선형 | 세로 목록으로 표시 |

## 톤
- 키워드: 따뜻한, 정돈된, 이야기가 있는
- 색: 어두운 자두색 배경 + 라벤더 포인트 + 파스텔 폴더 색

## 하지 않을 것
- 레퍼런스의 문구, 이미지, 로고 사용
- 영상 배경, 3D, 외부 애니메이션 라이브러리
