# Mission 4 — 반응형 포트폴리오 웹사이트

## 1. 프로젝트 개요

순수 HTML5, CSS3, JavaScript(ES6+)를 사용하여 개인 포트폴리오를 제작하고 GitHub REST API와 연동한다. 핵심 목표는 사용자 이벤트 → 상태 변경 → DOM 업데이트의 원리를 이해하고 React 학습의 기반을 마련하는 것이다.

- 개발자: Shin Cheol Kang (ntiskang)
- 작업 경로: `C:\Users\user\mission4`
- 저장소: https://github.com/ntiskang/mission4
- 배포 URL: https://ntiskang.github.io/mission4/
- 환경: Windows PowerShell, VS Code, Live Server, Chrome, Git
- 외부 프레임워크 미사용. 보너스 범위: 언어별 필터, 시스템 다크 모드 감지.

> 검증 안내: 이 문서는 기존 42개 증거 목록에 맞춘 제출용 초안이다. 실제 로컬 파일, 캡처, 배포 상태는 확인하지 못했으므로 아래 결과는 합격 기준이며 실제 확인 후 PASS/FAIL을 기록한다. 기존 파일이 있다면 덮어쓰거나 다시 초기화하지 않는다.

## 2. 프로젝트 구조

```text
mission4/
├── index.html
├── README.md
├── css/style.css
├── js/main.js
├── images/profile.jpg
└── evidence/ (01~42번 PNG)
```

## 3. 미션 수행 절차 및 실행 결과

### 01. 개발 환경 확인

**수행 절차:** git --version; code --version

**실행 결과 확인 기준:** Git 및 VS Code 버전 표시

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [01-environment.png](./evidence/01-environment.png)

### 02. 프로젝트 구조

**수행 절차:** tree /F

**실행 결과 확인 기준:** index.html, css, js, images, evidence 확인

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [02-directory.png](./evidence/02-directory.png)

```powershell
cd C:\Users\user\mission4
tree /F
```

### 03. Live Server 설치

**수행 절차:** code . 실행 후 Live Server 확장 설치 및 Open with Live Server 선택

**실행 결과 확인 기준:** 로컬 웹페이지 접속

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [03-live-server.png](./evidence/03-live-server.png)

### 04. 시맨틱 HTML

**수행 절차:** index.html에 header, nav, main, section, article, footer 작성. alt 및 label for-id 연결, 외부 CSS와 defer 스크립트 연결

**실행 결과 확인 기준:** 6개 영역과 접근성 속성 확인

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [04-html-structure.png](./evidence/04-html-structure.png)

### 05. HTML 초기 실행

**수행 절차:** Live Server에서 index.html 열기

**실행 결과 확인 기준:** 스타일 적용 전 콘텐츠 표시

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [05-html-preview.png](./evidence/05-html-preview.png)

### 06. CSS 스타일 작성

**수행 절차:** css/style.css에 :root, 다크 테마 변수, Flexbox, Grid, 미디어 쿼리 작성

**실행 결과 확인 기준:** 768px 및 1024px 분기, hover, transition, box-shadow 정의

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [06-css-code.png](./evidence/06-css-code.png)

### 07. CSS 적용

**수행 절차:** 저장 후 브라우저 확인

**실행 결과 확인 기준:** 레이아웃과 프로필 이미지 표시

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [07-css-preview.png](./evidence/07-css-preview.png)

### 08. DOM 및 이벤트

**수행 절차:** js/main.js에 querySelector, querySelectorAll, addEventListener, textContent, innerHTML, classList 작성

**실행 결과 확인 기준:** click, scroll, input, submit 처리 코드 확인

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [08-dom-events.png](./evidence/08-dom-events.png)

### 09. 햄버거 메뉴

**수행 절차:** 390px 화면에서 메뉴 버튼 두 번 클릭

**실행 결과 확인 기준:** active 클래스 토글로 메뉴 열림 및 닫힘

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [09-hamburger.png](./evidence/09-hamburger.png)

### 10. 다크 모드

**수행 절차:** 테마 버튼 클릭

**실행 결과 확인 기준:** data-theme 변경 및 색상 전환

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [10-dark-mode.png](./evidence/10-dark-mode.png)

### 11. 스크롤 이벤트

**수행 절차:** 60px 및 300px 이상 스크롤 후 맨 위 버튼 클릭, 메뉴 앵커 클릭

**실행 결과 확인 기준:** 헤더 배경 변경, 상단 이동 버튼 표시, 부드러운 이동

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [11-scroll-events.png](./evidence/11-scroll-events.png)

### 12. 스크롤 애니메이션

**수행 절차:** 아래 섹션으로 스크롤

**실행 결과 확인 기준:** IntersectionObserver threshold 0.2로 등장 효과

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [12-scroll-animation.png](./evidence/12-scroll-animation.png)

### 13. GitHub API JSON

**수행 절차:** https://api.github.com/users/ntiskang/repos 접속

**실행 결과 확인 기준:** 공개 저장소 JSON 배열 확인

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [13-api-json.png](./evidence/13-api-json.png)

### 14. 비동기 API 코드

**수행 절차:** fetch, async/await, response.ok, try/catch, map, 구조분해 할당, 템플릿 리터럴 확인

**실행 결과 확인 기준:** 요청 및 상태별 렌더링 코드 확인

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [14-api-code.png](./evidence/14-api-code.png)

### 15. 프로젝트 카드

**수행 절차:** Projects 섹션 열기

**실행 결과 확인 기준:** 저장소 이름, 설명, 언어, 별 수, 링크 표시

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [15-api-success.png](./evidence/15-api-success.png)

### 16. 필수값 검증

**수행 절차:** 빈 폼 제출

**실행 결과 확인 기준:** 각 필드 근처 필수 입력 오류 표시

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [16-form-required.png](./evidence/16-form-required.png)

### 17. 이메일 형식 검증

**수행 절차:** 잘못된 이메일 입력 후 정상 이메일로 수정

**실행 결과 확인 기준:** 오류 표시 및 수정 시 제거

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [17-form-email-error.png](./evidence/17-form-email-error.png)

### 18. 폼 정상 제출

**수행 절차:** 이름, 정상 이메일, 메시지 입력 후 제출

**실행 결과 확인 기준:** preventDefault로 새로고침 방지 및 검증 성공 메시지 표시. 실제 이메일 전송 없음

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [18-form-success.png](./evidence/18-form-success.png)

### 19. 상태 관리

**수행 절차:** state 객체와 renderTheme, renderProjects, renderFieldError 확인

**실행 결과 확인 기준:** 이벤트 → 상태 변경 → DOM 갱신 흐름 확인

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [19-state-management.png](./evidence/19-state-management.png)

### 20. 데스크톱 화면

**수행 절차:** Chrome 기기 모드 1440px

**실행 결과 확인 기준:** 가로 메뉴와 다열 카드

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [20-desktop.png](./evidence/20-desktop.png)

### 21. 태블릿 화면

**수행 절차:** 768px 화면 확인

**실행 결과 확인 기준:** 가로 메뉴 및 반응형 카드

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [21-tablet.png](./evidence/21-tablet.png)

### 22. 모바일 화면

**수행 절차:** 390px 및 767px 확인

**실행 결과 확인 기준:** 햄버거 메뉴와 가로 넘침 없는 배치

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [22-mobile.png](./evidence/22-mobile.png)

### 23. localStorage 저장

**수행 절차:** F12 → Application → Local Storage

**실행 결과 확인 기준:** portfolio-theme 키에 dark 또는 light 저장

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [23-local-storage.png](./evidence/23-local-storage.png)

### 24. 테마 유지

**수행 절차:** 다크 모드에서 F5

**실행 결과 확인 기준:** 다크 모드 유지

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [24-theme-persistence.png](./evidence/24-theme-persistence.png)

### 25. API 로딩

**수행 절차:** Network에서 느린 네트워크 설정 후 새로고침

**실행 결과 확인 기준:** 로딩 중... 표시

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [25-api-loading.png](./evidence/25-api-loading.png)

### 26. API 오류

**수행 절차:** DevTools Network에서 API 요청 차단 또는 Offline 설정 후 재요청

**실행 결과 확인 기준:** 오류 메시지와 재시도 버튼 표시

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [26-api-error.png](./evidence/26-api-error.png)

### 27. API 재시도

**수행 절차:** 차단 해제 또는 Online 복구 후 다시 시도 클릭

**실행 결과 확인 기준:** 프로젝트 카드 복구

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [27-api-retry.png](./evidence/27-api-retry.png)

### 28. 빈 데이터

**수행 절차:** Console에서 state.repositories = []; state.projectStatus = "empty"; renderProjects(); 실행

**실행 결과 확인 기준:** 표시할 프로젝트가 없습니다. (상태 모의 테스트)

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [28-api-empty.png](./evidence/28-api-empty.png)

### 29. HTTP 403 모의 테스트

**수행 절차:** 아래 모의 fetch 코드 실행

**실행 결과 확인 기준:** API 호출 제한 오류 및 재시도 표시

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [29-api-403.png](./evidence/29-api-403.png)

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

### 30. 언어별 필터

**수행 절차:** All, Python, HTML, JavaScript 버튼 클릭

**실행 결과 확인 기준:** filter로 해당 언어 카드만 표시

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [30-project-filter.png](./evidence/30-project-filter.png)

### 31. 시스템 테마

**수행 절차:** localStorage.removeItem("portfolio-theme") 실행 후 Rendering에서 prefers-color-scheme: dark 설정 및 새로고침

**실행 결과 확인 기준:** 시스템 다크 모드 적용

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [31-system-theme.png](./evidence/31-system-theme.png)

### 32. 전체 기능 테스트

**수행 절차:** 필수 기능과 보너스 기능 체크리스트 점검

**실행 결과 확인 기준:** 항목별 실제 PASS/FAIL 기록

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [32-test-results.png](./evidence/32-test-results.png)

### 33. Git 초기화 및 커밋

**수행 절차:** git init; git branch -M main; git add .; git commit -m "Complete Mission 4 responsive portfolio"; git log --oneline

**실행 결과 확인 기준:** 커밋 생성

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [33-git-commit.png](./evidence/33-git-commit.png)

### 34. 원격 저장소 생성

**수행 절차:** GitHub에서 mission4 공개 저장소 생성 (이미 존재하면 재사용)

**실행 결과 확인 기준:** 저장소 주소 확인

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [34-github-create.png](./evidence/34-github-create.png)

### 35. 원격 연결 및 push

**수행 절차:** git remote -v; git push -u origin main

**실행 결과 확인 기준:** origin 및 push 결과 확인

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [35-git-push.png](./evidence/35-git-push.png)

원격 저장소가 아직 연결되지 않은 경우에만 다음 명령을 실행한다.

```powershell
git remote add origin https://github.com/ntiskang/mission4.git
git remote -v
git push -u origin main
```

### 36. GitHub 업로드

**수행 절차:** GitHub 저장소 페이지 열기

**실행 결과 확인 기준:** 소스 및 evidence 폴더 확인

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [36-github-repository.png](./evidence/36-github-repository.png)

### 37. Pages 설정

**수행 절차:** Settings → Pages → Deploy from a branch → main → /(root) → Save

**실행 결과 확인 기준:** 배포 설정 저장

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [37-pages-settings.png](./evidence/37-pages-settings.png)

### 38. Pages 배포 완료

**수행 절차:** Actions 및 Pages 설정에서 배포 상태 확인

**실행 결과 확인 기준:** 배포 성공 및 사이트 URL 확인

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [38-pages-deployed.png](./evidence/38-pages-deployed.png)

### 39. 배포 데스크톱

**수행 절차:** 배포 URL에서 데스크톱 기능 검증

**실행 결과 확인 기준:** 정상 접속 및 레이아웃

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [39-deployed-desktop.png](./evidence/39-deployed-desktop.png)

### 40. 배포 모바일

**수행 절차:** 배포 URL에서 390px 및 메뉴 테스트

**실행 결과 확인 기준:** 모바일 레이아웃 및 메뉴 동작

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [40-deployed-mobile.png](./evidence/40-deployed-mobile.png)

### 41. 배포 다크 모드

**수행 절차:** 배포 URL에서 테마 전환 후 새로고침

**실행 결과 확인 기준:** 다크 모드 유지

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [41-deployed-dark.png](./evidence/41-deployed-dark.png)

### 42. 최종 업로드

**수행 절차:** git add .; git commit -m "Add README and mission evidence"; git push origin main; git status

**실행 결과 확인 기준:** 원격 동기화 및 clean 상태 확인

**실제 결과:** 확인 후 기록 (PASS / FAIL)

**증거화면:** [42-final-push.png](./evidence/42-final-push.png)

42번 캡처를 저장한 후 `git add evidence/42-final-push.png`, `git commit -m "Add final push evidence"`, `git push origin main`으로 증거 자체도 업로드한다.

## 4. 구현 기준 및 상태 관리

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
| 필터 클릭 | state.filter | renderProjects |
| 햄버거 클릭 | state.menuOpen | active 클래스 변경 |

## 5. 최종 스크린샷

아래 이미지는 실제 파일을 저장하고 업로드하면 표시된다.

![데스크톱](./evidence/39-deployed-desktop.png)

![모바일](./evidence/40-deployed-mobile.png)

![다크 모드](./evidence/41-deployed-dark.png)

## 6. 미션 수행을 통해 배운 점

(실제 수행 후 자신의 경험에 맞게 확정할 학습 소감)

HTML은 구조, CSS는 표현, JavaScript는 행동을 담당한다. 시맨틱 태그를 사용하면 각 구성요소의 의미가 분명해지고 접근성과 유지보수성이 향상된다. Flexbox는 한 방향의 정렬에, Grid는 행과 열을 함께 배치하는 데 적합하다.

querySelector로 DOM을 선택하고 addEventListener로 이벤트를 연결하며 textContent, innerHTML, classList로 화면을 변경하는 원리를 익혔다. 화살표 함수와 구조분해 할당, 템플릿 리터럴은 코드를 간결하게 만들고, map은 데이터를 카드로 변환하며 filter는 조건에 맞는 데이터를 선택하고 forEach는 반복 처리를 수행한다.

fetch와 async/await를 활용한 비동기 처리에서는 요청의 성공뿐 아니라 로딩, 오류, 빈 데이터도 고려해야 한다. try/catch와 HTTP 상태 검사, 재시도 기능의 중요성을 이해하였다. localStorage를 이용하면 새로고침 후에도 사용자 설정을 유지할 수 있다.

가장 중요한 학습 내용은 이벤트 → 상태 변경 → 렌더링의 관계이다. 순수 JavaScript에서 직접 구현한 이 흐름은 React의 상태 기반 렌더링을 이해하는 토대가 된다. 일반모델링이론 관점에서도 요구사항을 파악하고 구조를 설계한 뒤 코드로 외화하고 실행 및 피드백을 통해 개선하는 모델링 과정으로 볼 수 있다.

## 부록. 증거화면 목록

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
| 09 | [09-hamburger.png](./evidence/09-hamburger.png) | 햄버거 메뉴 |
| 10 | [10-dark-mode.png](./evidence/10-dark-mode.png) | 다크 모드 |
| 11 | [11-scroll-events.png](./evidence/11-scroll-events.png) | 스크롤 이벤트 |
| 12 | [12-scroll-animation.png](./evidence/12-scroll-animation.png) | 스크롤 애니메이션 |
| 13 | [13-api-json.png](./evidence/13-api-json.png) | GitHub API JSON |
| 14 | [14-api-code.png](./evidence/14-api-code.png) | 비동기 API 코드 |
| 15 | [15-api-success.png](./evidence/15-api-success.png) | 프로젝트 카드 |
| 16 | [16-form-required.png](./evidence/16-form-required.png) | 필수값 검증 |
| 17 | [17-form-email-error.png](./evidence/17-form-email-error.png) | 이메일 형식 검증 |
| 18 | [18-form-success.png](./evidence/18-form-success.png) | 폼 정상 제출 |
| 19 | [19-state-management.png](./evidence/19-state-management.png) | 상태 관리 |
| 20 | [20-desktop.png](./evidence/20-desktop.png) | 데스크톱 화면 |
| 21 | [21-tablet.png](./evidence/21-tablet.png) | 태블릿 화면 |
| 22 | [22-mobile.png](./evidence/22-mobile.png) | 모바일 화면 |
| 23 | [23-local-storage.png](./evidence/23-local-storage.png) | localStorage 저장 |
| 24 | [24-theme-persistence.png](./evidence/24-theme-persistence.png) | 테마 유지 |
| 25 | [25-api-loading.png](./evidence/25-api-loading.png) | API 로딩 |
| 26 | [26-api-error.png](./evidence/26-api-error.png) | API 오류 |
| 27 | [27-api-retry.png](./evidence/27-api-retry.png) | API 재시도 |
| 28 | [28-api-empty.png](./evidence/28-api-empty.png) | 빈 데이터 |
| 29 | [29-api-403.png](./evidence/29-api-403.png) | HTTP 403 모의 테스트 |
| 30 | [30-project-filter.png](./evidence/30-project-filter.png) | 언어별 필터 |
| 31 | [31-system-theme.png](./evidence/31-system-theme.png) | 시스템 테마 |
| 32 | [32-test-results.png](./evidence/32-test-results.png) | 전체 기능 테스트 |
| 33 | [33-git-commit.png](./evidence/33-git-commit.png) | Git 초기화 및 커밋 |
| 34 | [34-github-create.png](./evidence/34-github-create.png) | 원격 저장소 생성 |
| 35 | [35-git-push.png](./evidence/35-git-push.png) | 원격 연결 및 push |
| 36 | [36-github-repository.png](./evidence/36-github-repository.png) | GitHub 업로드 |
| 37 | [37-pages-settings.png](./evidence/37-pages-settings.png) | Pages 설정 |
| 38 | [38-pages-deployed.png](./evidence/38-pages-deployed.png) | Pages 배포 완료 |
| 39 | [39-deployed-desktop.png](./evidence/39-deployed-desktop.png) | 배포 데스크톱 |
| 40 | [40-deployed-mobile.png](./evidence/40-deployed-mobile.png) | 배포 모바일 |
| 41 | [41-deployed-dark.png](./evidence/41-deployed-dark.png) | 배포 다크 모드 |
| 42 | [42-final-push.png](./evidence/42-final-push.png) | 최종 업로드 |
