# Mission 4 — 반응형 포트폴리오 웹사이트

## 1. 프로젝트 개요

순수 HTML5, CSS3, JavaScript(ES6+)를 사용하여 개인 포트폴리오를 제작하고 GitHub REST API와 연동한다. 핵심 목표는 사용자 이벤트 → 상태 변경 → DOM 업데이트의 원리를 이해하고 React 학습의 기반을 마련하는 것이다.

- 개발자: Shin Cheol Kang (ntiskang)
- 작업 경로: `C:\Users\user\mission4`
- 저장소: https://github.com/ntiskang/mission4
- 배포 URL: https://ntiskang.github.io/mission4/
- 환경: Windows PowerShell, VS Code, Live Server, Chrome, Git
- 외부 프레임워크 미사용. 보너스 범위: 언어별 필터, 시스템 다크 모드 감지.

> 검증 안내: 이 문서는 제공된 실제 파일명 목록에 맞춘 제출용 초안이다. 실제 로컬 파일, 캡처, 배포 상태는 확인하지 못했으므로 아래 결과는 확인 기준이다. 기존 파일이 있다면 덮어쓰거나 다시 초기화하지 않는다.

## 2. 프로젝트 구조

```text
mission4/
├── index.html
├── README.md
├── css/style.css
├── js/main.js
├── images/profile.jpg
└── evidence/ (미션 4 증거화면 36개 PNG)
```

## 3. 필수 과제 수행 절차 및 실행 결과

### 01. 개발 환경 확인

**수행 절차:** git --version; code --version

**실행 결과 확인 기준:** Git 및 VS Code 버전 표시

**증거화면:**

![01-environment.png](./evidence/01-environment.png)

### 02. 프로젝트 구조

**수행 절차:** tree /F

**실행 결과 확인 기준:** index.html, css, js, images, evidence 확인

**증거화면:**

![02-directory.png](./evidence/02-directory.png)

```powershell
cd C:\Users\user\mission4
tree /F
```

### 03. Live Server 설치

**수행 절차:** code . 실행 후 Live Server 확장 설치 및 Open with Live Server 선택

**실행 결과 확인 기준:** 로컬 웹페이지 접속

**증거화면:**

![03-live-server.png](./evidence/03-live-server.png)

### 04. 시맨틱 HTML

**수행 절차:** index.html에 header, nav, main, section, article, footer 작성. alt 및 label for-id 연결, 외부 CSS와 defer 스크립트 연결

**실행 결과 확인 기준:** 6개 영역과 접근성 속성 확인

**증거화면:**

![04-html-structure.png](./evidence/04-html-structure.png)

### 05. HTML 초기 실행

**수행 절차:** Live Server에서 index.html 열기

**실행 결과 확인 기준:** 스타일 적용 전 콘텐츠 표시

**증거화면:**

![05-html-preview.png](./evidence/05-html-preview.png)

### 06. CSS 스타일 작성

**수행 절차:** css/style.css에 :root, 다크 테마 변수, Flexbox, Grid, 미디어 쿼리 작성

**실행 결과 확인 기준:** 768px 및 1024px 분기, hover, transition, box-shadow 정의

**설계 이유 — 모바일 퍼스트와 점진적 확장 (평가 항목 #15)**

모바일 퍼스트(Mobile First)는 작은 화면에서 필요한 기본 CSS를 미디어 쿼리 밖에 먼저 작성하고, 화면이 넓어질 때 필요한 스타일만 `min-width` 미디어 쿼리로 추가하는 방식이다. 모바일에서는 한 열 중심의 콘텐츠와 햄버거 메뉴를 기본으로 하고, 768px 이상에서는 태블릿에 적합한 배치와 가로 메뉴를, 1024px 이상에서는 데스크톱에 적합한 여백과 레이아웃을 적용한다. Grid의 `auto-fit`과 `minmax()`도 가용 너비에 따른 카드 배치를 돕는다.

작은 화면의 공간 제약을 먼저 해결하면 핵심 콘텐츠와 조작 기능을 우선 설계할 수 있다. 큰 화면용 스타일을 먼저 만든 뒤 모바일에서 불필요한 속성을 반복해서 취소하는 대신, 공통 스타일을 재사용하고 필요한 부분만 확장하므로 중복과 충돌을 줄이고 유지보수가 쉬워진다. CSS 미디어 쿼리만으로 화면 크기에 대응할 수 있어 기기별 HTML을 따로 작성할 필요도 없다. 이는 작은 화면에서도 기본 기능을 제공하고 넓은 화면에서 표현을 점진적으로 개선하는 설계이다.

**증거화면:**

![06-css-code.png](./evidence/06-css-code.png)

### 07. CSS 적용

**수행 절차:** 저장 후 브라우저 확인

**실행 결과 확인 기준:** 레이아웃과 프로필 이미지 표시

**증거화면:**

![07-css-preview.png](./evidence/07-css-preview.png)

### 08. DOM 및 이벤트

**수행 절차:** js/main.js에 querySelector, querySelectorAll, addEventListener, textContent, innerHTML, classList 작성

**실행 결과 확인 기준:** click, scroll, input, submit 처리 코드 확인

**설계 이유 — 인라인 이벤트 대신 addEventListener 사용 (평가 항목 #9)**

HTML 태그에 `onclick`과 같은 인라인 이벤트 속성을 작성하는 대신, 외부 JavaScript 파일에서 DOM 요소를 선택하고 `addEventListener()`로 이벤트와 처리 함수를 연결한다. HTML은 문서 구조를 담당하고 JavaScript는 동작을 담당하도록 관심사를 분리하기 위한 선택이다.

예를 들어 버튼의 클릭 이벤트는 다음과 같이 연결할 수 있다(설명용 비교 예시).

```html
<!-- 인라인 방식 -->
<button onclick="toggleTheme()">테마 전환</button>
```

```javascript
// 외부 JavaScript에서 연결하는 방식
const button = document.querySelector('#theme-toggle');
button.addEventListener('click', toggleTheme);
```

이 방식은 HTML을 수정하지 않고도 이벤트 처리 로직을 변경할 수 있으며, 같은 요소와 이벤트에 여러 리스너를 등록할 수 있다. 이름 있는 함수의 참조를 유지하면 `removeEventListener()`로 해제할 수도 있다. 클릭, 스크롤, 입력, 제출 이벤트를 JavaScript에서 관리하면 코드의 재사용성과 유지보수성이 높아지고 동작을 추적하거나 테스트하기도 쉬워진다.

**증거화면:**

![08-dom-events.png](./evidence/08-dom-events.png)

![08-javascript-dom-event.png](./evidence/08-javascript-dom-event.png)

### 09. 햄버거 메뉴

**수행 절차:** 390px 화면에서 메뉴 버튼 두 번 클릭

**실행 결과 확인 기준:** active 클래스 토글로 메뉴 열림 및 닫힘

**증거화면:** 별도 파일 없음 — 모바일 화면에서 직접 확인 필요.

### 10. 다크 모드

**수행 절차:** 테마 버튼 클릭

**실행 결과 확인 기준:** data-theme 변경 및 색상 전환

**증거화면:**

![10-1-light-mode.png](./evidence/10-1-light-mode.png)

![10-2-dark-mode.png](./evidence/10-2-dark-mode.png)

### 11. 스크롤 이벤트

**수행 절차:** 60px 및 300px 이상 스크롤 후 맨 위 버튼 클릭, 메뉴 앵커 클릭

**실행 결과 확인 기준:** 헤더 배경 변경, 상단 이동 버튼 표시, 부드러운 이동

**증거화면:**

![11-2-after-scroll.png](./evidence/11-2-after-scroll.png)

### 12. 스크롤 애니메이션

**수행 절차:** 아래 섹션으로 스크롤

**실행 결과 확인 기준:** IntersectionObserver threshold 0.2로 등장 효과

**증거화면:** (코드 증거이며 실제 애니메이션 동작은 별도 확인 필요)

![12-3-animation-code.png](./evidence/12-3-animation-code.png)

### 13. GitHub API JSON

**수행 절차:** https://api.github.com/users/ntiskang/repos 접속

**실행 결과 확인 기준:** 공개 저장소 JSON 배열 확인

**증거화면:**

![13-github-api-json.png](./evidence/13-github-api-json.png)

### 14. 비동기 API 코드

**수행 절차:** fetch, async/await, response.ok, try/catch, map, 구조분해 할당, 템플릿 리터럴 확인

**실행 결과 확인 기준:** 요청 및 상태별 렌더링 코드 확인

**증거화면:**

![14-api-async-code.png](./evidence/14-api-async-code.png)

### 15. 프로젝트 카드

**수행 절차:** Projects 섹션 열기

**실행 결과 확인 기준:** 저장소 이름, 설명, 언어, 별 수, 링크 표시

**증거화면:**

![15-project-rendering.png](./evidence/15-project-rendering.png)

### 16. 필수값 검증

**수행 절차:** 빈 폼 제출

**실행 결과 확인 기준:** 각 필드 근처 필수 입력 오류 표시

**증거화면:**

![16-required-validation.png](./evidence/16-required-validation.png)

### 17. 이메일 형식 검증

**수행 절차:** 잘못된 이메일 입력 후 정상 이메일로 수정

**실행 결과 확인 기준:** 오류 표시 및 수정 시 제거

**증거화면:**

![17-email-validation.png](./evidence/17-email-validation.png)

### 18. 폼 정상 제출

**수행 절차:** 이름, 정상 이메일, 메시지 입력 후 제출

**실행 결과 확인 기준:** preventDefault로 새로고침 방지 및 검증 성공 메시지 표시. 실제 이메일 전송 없음

**증거화면:**

![18-form-success.png](./evidence/18-form-success.png)

### 19. 상태 관리

**수행 절차:** state 객체와 renderTheme, renderProjects, renderFieldError 확인

**실행 결과 확인 기준:** 이벤트 → 상태 변경 → DOM 갱신 흐름 확인

**설계 이유 — 상태 중앙화, 재렌더링 및 예측 가능성 (평가 항목 #14)**

테마, 메뉴 열림 여부, API 요청 상태, 저장소 목록, 선택한 필터, 입력 오류를 하나의 `state` 객체에서 관리한다. 상태를 여러 이벤트 함수나 DOM 요소에 분산시키면 어느 값이 최신인지 판단하기 어렵고, 데이터와 화면이 서로 불일치할 수 있다. 중앙화된 상태를 화면의 기준 정보(Single Source of Truth)로 사용하면 현재 상태를 한 곳에서 확인하고 변경 원인을 추적할 수 있다.

이벤트가 발생하면 관련 상태를 먼저 변경하고, `renderTheme()`, `renderProjects()`, `renderFieldError()` 등의 함수로 필요한 화면 영역을 갱신한다. 예를 들어 API 요청 시 `state.projectStatus`를 로딩 상태로 바꾸고 프로젝트 영역을 렌더링한 뒤, 응답에 따라 저장소 목록과 요청 상태를 변경하고 다시 렌더링한다. 언어별 필터 역시 원본 목록을 유지한 채 `state.filter`를 변경하고 프로젝트 영역을 다시 표시한다.

```text
사용자 이벤트 또는 API 응답 → state 변경 → 렌더링 함수 호출 → DOM 갱신
```

같은 상태에 대해 같은 렌더링 규칙을 적용하면 화면의 결과를 예측하기 쉬워지고 오류 재현과 디버깅도 수월해진다. 순수 JavaScript에서는 상태 변경만으로 화면이 자동 갱신되지 않으므로 렌더링 함수를 명시적으로 호출한다. 이러한 설계는 React의 상태 기반 UI와 재렌더링 개념을 이해하는 기초가 된다.

**증거화면:**

![19-1-state-object.png](./evidence/19-1-state-object.png)

![19-2-render-function.png](./evidence/19-2-render-function.png)

### 20. 데스크톱 화면

**수행 절차:** Chrome 기기 모드 1440px

**실행 결과 확인 기준:** 가로 메뉴와 다열 카드

**증거화면:**

![20-desktop-responsive.png](./evidence/20-desktop-responsive.png)

### 21. 태블릿 화면

**수행 절차:** 768px 화면 확인

**실행 결과 확인 기준:** 가로 메뉴 및 반응형 카드

**증거화면:**

![21-tablet-responsive.png](./evidence/21-tablet-responsive.png)

### 22. 모바일 화면

**수행 절차:** 390px 및 767px 확인

**실행 결과 확인 기준:** 햄버거 메뉴와 가로 넘침 없는 배치

**증거화면:**

![22-mobile-responsive.png](./evidence/22-mobile-responsive.png)

### 23. localStorage 저장

**수행 절차:** F12 → Application → Local Storage

**실행 결과 확인 기준:** portfolio-theme 키에 dark 또는 light 저장

**증거화면:**

![23-localstorage.png](./evidence/23-localstorage.png)

### 24. 테마 유지

**수행 절차:** 다크 모드에서 F5

**실행 결과 확인 기준:** 다크 모드 유지

**증거화면:**

![24-darkmode-refresh.png](./evidence/24-darkmode-refresh.png)

### 25. API 로딩

**수행 절차:** Network에서 느린 네트워크 설정 후 새로고침

**실행 결과 확인 기준:** 로딩 중... 표시

**증거화면:**

![25-api-loading.png](./evidence/25-api-loading.png)

### 26. API 오류

**수행 절차:** DevTools Network에서 API 요청 차단 또는 Offline 설정 후 재요청

**실행 결과 확인 기준:** 오류 메시지와 재시도 버튼 표시

**증거화면:**

![26-api-error.png](./evidence/26-api-error.png)

### 27. API 재시도

**수행 절차:** 차단 해제 또는 Online 복구 후 다시 시도 클릭

**실행 결과 확인 기준:** 프로젝트 카드 복구

**증거화면:**

![27-api-retry-success.png](./evidence/27-api-retry-success.png)

### 28. 빈 데이터

**수행 절차:** Console에서 state.repositories = []; state.projectStatus = "empty"; renderProjects(); 실행

**실행 결과 확인 기준:** 표시할 프로젝트가 없습니다. (상태 모의 테스트)

**증거화면:**

![28-api-empty.png](./evidence/28-api-empty.png)

### 29. HTTP 403 모의 테스트

**수행 절차:** 아래 모의 fetch 코드 실행

**실행 결과 확인 기준:** API 호출 제한 오류 및 재시도 표시

**증거화면:**

![29-1-http403-code.png](./evidence/29-1-http403-code.png)

![29-2-http403-result.png](./evidence/29-2-http403-result.png)

```javascript
const originalFetch = window.fetch;
try {
    window.fetch = async () => new Response('{}', {
        status: 403,
        headers: { 'X-RateLimit-Remaining': '0' }
    });
    await loadProjects();
} finally {
    window.fetch = originalFetch;
}
```

실제 호출 한도를 소진하지 않는 모의 테스트이다. 28번과 29번 테스트 후 새로고침 또는 재시도로 복구한다.

### 33. Git 초기화 및 커밋

**수행 절차:** git init; git branch -M main; git add .; git commit -m "Complete Mission 4 responsive portfolio"; git log --oneline

**실행 결과 확인 기준:** 커밋 생성

**증거화면:**

![33-git-commit.png.png](./evidence/33-git-commit.png.png)

### GitHub 업로드 및 Pages 배포 (별도 증거화면 없음)

원격 저장소가 없다면 GitHub에서 mission4 공개 저장소를 생성한다. 기존 저장소가 있으면 재사용한다.

```powershell
git remote -v
# origin이 없는 경우에만 실행
git remote add origin https://github.com/ntiskang/mission4.git
git push -u origin main
git status
```

GitHub 저장소의 Settings → Pages → Deploy from a branch → main → / (root) → Save 순서로 배포한다. 배포 후 사이트 접속, 반응형 레이아웃, API 연동, 다크 모드 및 폼 검증을 확인한다. 실제 배포 및 업로드 결과는 확인 후 기록한다. 이 단계에는 별도의 증거화면을 첨부하지 않는다.

## 4. 보너스 과제

필수 과제와 별도로 언어별 프로젝트 필터와 시스템 테마 감지를 다룬다. 기존 증거 번호와 파일명은 유지한다.

### 보너스 1. 언어별 프로젝트 필터 (증거 30)

**구현 방법:** GitHub API로 가져온 저장소 목록을 유지하고, 선택한 언어를 `state.filter`에 저장한다. `filter()`로 표시 대상을 선택하고 `renderProjects()`로 화면을 갱신한다. All은 전체 목록을 표시한다.

**수행 절차:** All, Python, HTML, JavaScript 버튼 클릭

**실행 결과 확인 기준:** filter로 해당 언어 카드만 표시

**증거화면:** (All 화면만 해당하며 개별 언어 필터 동작은 별도 확인 필요)

![30-1-filter-all.png](./evidence/30-1-filter-all.png)

### 보너스 2. 시스템 다크 모드 감지 (증거 31)

**구현 방법:** `matchMedia("(prefers-color-scheme: dark)")`로 시스템 테마를 감지한다. 저장된 사용자 설정이 있으면 이를 우선 적용하고, 없으면 시스템 설정을 적용한다.

**수행 절차:** localStorage.removeItem("portfolio-theme") 실행 후 Rendering에서 prefers-color-scheme: light 및 dark를 각각 설정하고 새로고침

**실행 결과 확인 기준:** 시스템 라이트 및 다크 모드 각각 적용

**증거화면:**

![31-1-system-light.png](./evidence/31-1-system-light.png)

![31-2-system-dark.png](./evidence/31-2-system-dark.png)

## 5. 구현 기준 및 상태 관리

| 항목 | 구현 기준 |
|---|---|
| 반응형 | 모바일 퍼스트, 768px / 1024px |
| 헤더 변화 | 60px 이상 스크롤 |
| 상단 이동 버튼 | 300px 이상 스크롤 |
| 스크롤 애니메이션 | IntersectionObserver threshold 0.2 |
| 테마 저장 | localStorage의 portfolio-theme |
| API | 공개 저장소 최대 100개 요청, 로딩/성공/오류/빈 상태 |
| 폼 | 필수값 및 이메일 형식 검사, 실제 전송 제외 |

| 이벤트 | 상태 | 렌더링 |
|---|---|---|
| 테마 클릭 | state.theme | renderTheme, data-theme 변경 |
| API 요청 | state.projectStatus, repositories | renderProjects |
| 폼 입력 및 제출 | state.errors | renderFieldError |
| 필터 클릭 (보너스) | state.filter | renderProjects |
| 햄버거 클릭 | state.menuOpen | active 클래스 변경 |

## 6. 실행 스크린샷

아래 이미지는 실제 파일을 저장하고 업로드하면 표시된다.

![데스크톱](./evidence/20-desktop-responsive.png)

![모바일](./evidence/22-mobile-responsive.png)

![다크 모드](./evidence/10-2-dark-mode.png)

## 7. 미션 수행을 통해 배운 점

(실제 수행 후 자신의 경험에 맞게 확정할 학습 소감)

HTML은 구조, CSS는 표현, JavaScript는 행동을 담당한다. 시맨틱 태그를 사용하면 각 구성요소의 의미가 분명해지고 접근성과 유지보수성이 향상된다. Flexbox는 한 방향의 정렬에, Grid는 행과 열을 함께 배치하는 데 적합하다.

querySelector로 DOM을 선택하고 addEventListener로 이벤트를 연결하며 textContent, innerHTML, classList로 화면을 변경하는 원리를 익혔다. 화살표 함수와 구조분해 할당, 템플릿 리터럴은 코드를 간결하게 만들고, map은 데이터를 카드로 변환하며 filter는 조건에 맞는 데이터를 선택하고 forEach는 반복 처리를 수행한다.

fetch와 async/await를 활용한 비동기 처리에서는 요청의 성공뿐 아니라 로딩, 오류, 빈 데이터도 고려해야 한다. try/catch와 HTTP 상태 검사, 재시도 기능의 중요성을 이해하였다. localStorage를 이용하면 새로고침 후에도 사용자 설정을 유지할 수 있다.

가장 중요한 학습 내용은 이벤트 → 상태 변경 → 렌더링의 관계이다. 순수 JavaScript에서 직접 구현한 이 흐름은 React의 상태 기반 렌더링을 이해하는 토대가 된다. 일반모델링이론 관점에서도 요구사항을 파악하고 구조를 설계한 뒤 코드로 외화하고 실행 및 피드백을 통해 개선하는 모델링 과정으로 볼 수 있다.

## 부록. 미션 4 증거화면 목록

파일명 기준으로 분류한 36개 파일이다. 실제 이미지 내용은 확인하지 않았다. 09번 햄버거 메뉴의 독립 증거는 없으며 32번은 사용하지 않는다. 33번 파일의 이중 확장자도 원본 그대로 유지한다.

| 번호 | 증거파일 및 링크 | 증거 내용 |
|---:|---|---|
| 01 | [01-environment.png](./evidence/01-environment.png) | 개발 환경 확인 |
| 02 | [02-directory.png](./evidence/02-directory.png) | 프로젝트 구조 |
| 03 | [03-live-server.png](./evidence/03-live-server.png) | Live Server 설치 |
| 04 | [04-html-structure.png](./evidence/04-html-structure.png) | 시맨틱 HTML |
| 05 | [05-html-preview.png](./evidence/05-html-preview.png) | HTML 초기 실행 |
| 06 | [06-css-code.png](./evidence/06-css-code.png) | CSS 스타일 작성 |
| 07 | [07-css-preview.png](./evidence/07-css-preview.png) | CSS 적용 |
| 08 | [08-dom-events.png](./evidence/08-dom-events.png) | DOM 및 이벤트 |
| 08 | [08-javascript-dom-event.png](./evidence/08-javascript-dom-event.png) | DOM 및 이벤트 |
| 10-1 | [10-1-light-mode.png](./evidence/10-1-light-mode.png) | 라이트 모드 |
| 10-2 | [10-2-dark-mode.png](./evidence/10-2-dark-mode.png) | 다크 모드 |
| 11-2 | [11-2-after-scroll.png](./evidence/11-2-after-scroll.png) | 스크롤 이벤트 |
| 12-3 | [12-3-animation-code.png](./evidence/12-3-animation-code.png) | 스크롤 애니메이션 코드 (동작 화면 아님) |
| 13 | [13-github-api-json.png](./evidence/13-github-api-json.png) | GitHub API JSON |
| 14 | [14-api-async-code.png](./evidence/14-api-async-code.png) | 비동기 API 코드 |
| 15 | [15-project-rendering.png](./evidence/15-project-rendering.png) | 프로젝트 카드 |
| 16 | [16-required-validation.png](./evidence/16-required-validation.png) | 필수값 검증 |
| 17 | [17-email-validation.png](./evidence/17-email-validation.png) | 이메일 형식 검증 |
| 18 | [18-form-success.png](./evidence/18-form-success.png) | 폼 정상 제출 |
| 19-1 | [19-1-state-object.png](./evidence/19-1-state-object.png) | 상태 객체 |
| 19-2 | [19-2-render-function.png](./evidence/19-2-render-function.png) | 렌더링 함수 |
| 20 | [20-desktop-responsive.png](./evidence/20-desktop-responsive.png) | 데스크톱 화면 |
| 21 | [21-tablet-responsive.png](./evidence/21-tablet-responsive.png) | 태블릿 화면 |
| 22 | [22-mobile-responsive.png](./evidence/22-mobile-responsive.png) | 모바일 화면 |
| 23 | [23-localstorage.png](./evidence/23-localstorage.png) | localStorage 저장 |
| 24 | [24-darkmode-refresh.png](./evidence/24-darkmode-refresh.png) | 테마 유지 |
| 25 | [25-api-loading.png](./evidence/25-api-loading.png) | API 로딩 |
| 26 | [26-api-error.png](./evidence/26-api-error.png) | API 오류 |
| 27 | [27-api-retry-success.png](./evidence/27-api-retry-success.png) | API 재시도 |
| 28 | [28-api-empty.png](./evidence/28-api-empty.png) | 빈 데이터 |
| 29-1 | [29-1-http403-code.png](./evidence/29-1-http403-code.png) | HTTP 403 모의 테스트 코드 |
| 29-2 | [29-2-http403-result.png](./evidence/29-2-http403-result.png) | HTTP 403 모의 테스트 결과 |
| 30-1 | [30-1-filter-all.png](./evidence/30-1-filter-all.png) | 보너스 1: All 필터 화면 (언어별 필터 검증 별도 필요) |
| 31-1 | [31-1-system-light.png](./evidence/31-1-system-light.png) | 보너스 2: 시스템 라이트 모드 |
| 31-2 | [31-2-system-dark.png](./evidence/31-2-system-dark.png) | 보너스 2: 시스템 다크 모드 |
| 33 | [33-git-commit.png.png](./evidence/33-git-commit.png.png) | Git 초기화 및 커밋 |
