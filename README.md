# SOOSOO Portfolio (After)

프로덕트 디자이너 양수수의 포트폴리오 사이트입니다. 책상에서 작업하던 수수가 인사한 뒤 작업 폴더로 안내하는 흐름으로 구성했습니다.

## 로컬에서 보기
VS Code에서 이 폴더를 열고 Live Server로 `index.html`을 실행합니다.

## 프로젝트 추가하기
1. PPT를 이미지로 내보내 `images/projects/프로젝트명/` 폴더에 넣습니다. (WebP 권장)
2. `js/projects.js` 배열에 객체를 하나 추가하거나 기존 객체의 `slides`에 경로를 추가합니다.
3. 폴더 색은 `css/tokens.css`의 `--folder-*` 변수 중에서 고릅니다.

## 경력 여정 이미지 바꾸기
`images/journey/` 폴더의 같은 이름 파일을 교체하면 됩니다. 장면별 큰 사진은 `.portal__art`, 겹쳐 놓은 작은 사진은 `.portal__inset`입니다.

## 배포 (GitHub Pages)
1. GitHub에 Public 저장소를 만들고 이 폴더 안의 파일을 그대로 올립니다.
2. Settings → Pages → Branch: main을 선택합니다.
3. `https://계정명.github.io/저장소명/` 에서 확인합니다.
