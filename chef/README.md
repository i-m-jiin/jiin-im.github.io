# CheF project page

대상 주소: <https://jiin-im.github.io/chef/>

빌드 도구 없이 HTML/CSS/JavaScript로 동작하는 독립 프로젝트 페이지입니다.
현재는 구조와 디자인을 위한 초안입니다. 실제 연구 결과, abstract, figure,
video, mesh, 지원 과제 정보는 작성하지 않았습니다. 논문 메타데이터는 제공된
제목, 저자, 소속, 학회 정보만 사용했습니다.

## 파일 구조

```text
chef/
├── index.html
├── README.md
├── LICENSE.md
└── assets/
    ├── css/chef.css
    ├── js/chef.js
    ├── icons.svg
    ├── images/
    │   ├── favicon.svg
    │   └── figure-placeholder.svg
    ├── videos/.gitkeep
    ├── meshes/.gitkeep
    ├── pdfs/.gitkeep
    └── vendor/
        ├── bulma.min.css
        └── BULMA-LICENSE.txt
```

홈페이지 루트의 `index.html`은 CheF Publications 항목에
`<a href="./chef/" class="btn">Project Page</a>`만 추가했습니다.
기존 스타일과 나머지 콘텐츠는 그대로 유지했습니다.

## 현재 구현 상태

- 요청한 10개 영역 및 페이지 내부 탐색, 홈페이지 복귀 링크
- 데스크톱/모바일 레이아웃, 키보드 포커스, skip link, reduced motion 지원
- Paper / Code / Poster / Video: 자료 제공 전까지 비활성 버튼과 준비 중 안내
- Teaser / Abstract / Interpolation / Matching / Method / Acknowledgements:
  placeholder 명시
- Mesh: 빈 뷰어 프레임과 비활성 컨트롤만 구현. 3D 렌더러, mesh 로딩,
  회전/확대, 보간 시간 조절 및 correspondence 표시는 아직 구현하지 않음
- BibTeX: 제공된 메타데이터를 사용한 **임시 인용문**, draft 표시 및 복사 기능
- JavaScript가 없어도 모든 섹션과 인용문을 읽을 수 있음
- 프로젝트가 요청하는 모든 CSS, JavaScript, SVG는 프로젝트 디렉터리 내부의
  상대 경로 사용. CDN 및 외부 폰트 의존성 없음
- 템플릿/Nerfies 출처, CC BY-SA 4.0 및 Bulma MIT 고지 유지

## 추가로 필요한 자료

| 항목 | 권장 위치 / 제공할 정보 |
| --- | --- |
| Paper | `assets/pdfs/paper.pdf` 또는 확정된 논문 URL |
| Code | 확정된 GitHub 저장소 URL |
| Poster | `assets/pdfs/poster.pdf` |
| Video 링크 | 확정된 영상 URL 또는 `assets/videos/presentation.mp4` |
| Teaser | `assets/images/teaser.webp` 또는 `assets/videos/teaser.mp4`, caption 및 alt text |
| Abstract | 저자가 확정한 영문 abstract |
| Shape Interpolation | 최종 figure 또는 MP4, 비교 설명 및 caption |
| Shape Matching | 최종 correspondence figure, 범례와 caption |
| Interactive Mesh | 실제 GLB/glTF/PLY/OBJ 등 파일, 텍스처, 좌표계·스케일, source/target 관계 및 원하는 컨트롤 |
| 보간/대응 메타데이터 | 시간별 mesh sequence 또는 morph 데이터, vertex correspondence 등 필요한 데이터 |
| Method Overview | `assets/images/method.webp` 또는 SVG, 설명 및 caption |
| BibTeX | 최종 인용문, 공개 후 DOI/volume/pages 등 확정 정보 |
| Acknowledgements | 승인된 지원 과제 및 감사 문구 |
| 선택 자료 | 저자 개인 URL, social preview 이미지, 최종 favicon |

위 파일명은 **권장 위치**이며, 존재하지 않는 파일을 HTML에서 요청하지 않습니다.
`assets/meshes/`, `assets/pdfs/`, `assets/videos/`는 `.gitkeep`만 있는 준비용 폴더입니다.

## 콘텐츠 교체 방법

1. `index.html`의 `TODO(...)` 주석으로 각 교체 위치를 찾습니다.
2. 자료 버튼은 실제 URL이 생기면 `button`을 아래 형태의 링크로 교체합니다.

   ```html
   <a class="button resource-button" href="./assets/pdfs/paper.pdf">
     <svg aria-hidden="true"><use href="./assets/icons.svg#paper"></use></svg>
     <span>Paper</span>
   </a>
   ```

3. Figure placeholder 전체를 실제 이미지와 교체하고 적절한 `alt`와 caption을 넣습니다.
   예: `<img src="./assets/images/teaser.webp" alt="저자가 제공한 그림 설명">`.
4. Video에는 상대 경로, `controls`, `playsinline`, 필요한 자막 파일을 사용합니다.
5. Mesh 파일만 복사해도 뷰어가 작동하지는 않습니다. 파일 형식과 시각화 요구사항이
   정해지면 로컬 라이브러리와 로딩 코드를 추가하고 실제 기기에서 검증해야 합니다.
6. 확정된 콘텐츠로 바꾼 영역의 placeholder 문구/태그를 제거합니다. 모든 자료가
   준비되면 상단과 teaser의 준비 중 안내도 갱신합니다.
7. BibTeX를 확정한 후 provisional/draft 문구와 복사 완료 문구도 갱신합니다.
8. 템플릿 출처와 라이선스 고지는 유지합니다. 새 연구 자료의 권한도 확인합니다.

페이지 내부 asset은 `./assets/...`, 홈페이지 복귀는 `../`를 사용합니다.
루트 절대 경로(`/assets/...`)나 로컬 디스크 경로는 사용하지 않습니다.

## 로컬 미리보기와 배포

저장소 루트에서 사용 가능한 정적 HTTP 서버를 실행하고
`http://localhost:<port>/chef/`로 접속합니다. 프로젝트 자체에는
패키지 설치나 빌드 단계가 없습니다. HTTPS/localhost 이외 환경에서 클립보드가
제한되면 인용문을 선택해 수동 복사할 수 있습니다.

현재 변경은 로컬 작업본에만 존재합니다. Git commit, push, GitHub Pages 배포는
수행하지 않았습니다. 향후 이 변경을 기존 저장소의 동일 경로에 반영하여 배포하면
대상 URL에서 서비스할 수 있습니다.

## Google Analytics 분리

기존 GA4 로더와 설정은 홈페이지 루트 `index.html`에만 유지합니다.
`chef/index.html`과 CheF가 로드하는 JavaScript/CSS에는 GA4 또는 Google Tag
Manager 코드가 없습니다. 프로젝트 HTML은 Jekyll front matter가 없는 독립 문서이며,
공통 `_layouts`, `_includes`, 공통 JavaScript 및 별도 build workflow도 없습니다.
CheF가 로드하는 유일한 JavaScript는 `./assets/js/chef.js`이며 인용문 복사만 담당합니다.

프로젝트를 추가할 때는 홈페이지의 `<head>` 또는 전체 HTML을 복사하지 말고
이 독립 구조를 사용하세요. 추적 코드를 공통 layout/JavaScript로 옮기지 않습니다.
현재 소스 검사에서 추적 코드의 간접 포함은 확인되지 않았습니다. 실제 배포 후
브라우저 Network에서 `/chef/`의 추적 요청이 없는지도 확인할 수 있습니다.

출처와 라이선스 세부 사항은 [LICENSE.md](./LICENSE.md)를 참고하세요.
