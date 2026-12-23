
// 1. DOM 요소 선택

const header = document.querySelector("#header");
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");
const themeToggle = document.querySelector("#theme-toggle");
const scrollTopButton = document.querySelector("#scroll-top");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

// 2. 애플리케이션 상태

const state = {
    theme: "light",
    menuOpen: false,
    projectStatus: "idle",
    repositories: [],
    filter: "All",
    projectError: "",
    errors: {
        name: "",
        email: "",
        message: ""
    }
};

// 3. 햄버거 메뉴

const closeMenu = () => {
    state.menuOpen = false;
    navMenu.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "메뉴 열기");
    hamburger.textContent = "☰";
};

hamburger.addEventListener("click", () => {
    state.menuOpen = navMenu.classList.toggle("active");

    hamburger.setAttribute(
        "aria-expanded",
        String(state.menuOpen)
    );

    hamburger.setAttribute(
        "aria-label",
        state.menuOpen ? "메뉴 닫기" : "메뉴 열기"
    );

    hamburger.textContent = state.menuOpen ? "✕" : "☰";
});

navLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
});

window.matchMedia("(min-width: 768px)")
    .addEventListener("change", closeMenu);

// 4. 다크 모드

const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);

const renderTheme = () => {
    document.documentElement.dataset.theme = state.theme;

    themeToggle.textContent =
        state.theme === "dark" ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-pressed",
        String(state.theme === "dark")
    );

    themeToggle.setAttribute(
        "aria-label",
        state.theme === "dark"
            ? "라이트 모드 전환"
            : "다크 모드 전환"
    );
};

const savedTheme = localStorage.getItem("portfolio-theme");

state.theme =
    savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : systemTheme.matches ? "dark" : "light";

renderTheme();

themeToggle.addEventListener("click", () => {
    state.theme =
        state.theme === "dark" ? "light" : "dark";

    localStorage.setItem(
        "portfolio-theme",
        state.theme
    );

    renderTheme();
});

systemTheme.addEventListener("change", event => {
    if (!localStorage.getItem("portfolio-theme")) {
        state.theme = event.matches ? "dark" : "light";
        renderTheme();
    }
});

// 5. 스크롤 이벤트

const handleScroll = () => {
    const scrollY = window.scrollY;

    header.classList.toggle("scrolled", scrollY >= 60);

    scrollTopButton.hidden = scrollY < 300;
};

window.addEventListener(
    "scroll",
    handleScroll,
    { passive: true }
);

handleScroll();

scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: reduceMotion.matches ? "instant" : "smooth"
    });
});

// 6. 스크롤 애니메이션

const revealElements =
    document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window &&
    !reduceMotion.matches) {

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.remove("pending");
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.2 }
    );

    revealElements.forEach(element => {
        element.classList.add("pending");
        observer.observe(element);
    });
}


// 7. GitHub API 연동

const GITHUB_ID = "ntiskang";

const API_URL =
    `https://api.github.com/users/${GITHUB_ID}/repos` +
    "?sort=updated&per_page=100";

const projectList =
    document.querySelector("#project-list");

const projectStatus =
    document.querySelector("#project-status");

const retryButton =
    document.querySelector("#retry-button");

const filterButtons =
    document.querySelectorAll("#project-filters button");

// 외부 데이터의 HTML 특수문자 처리

const escapeHTML = value =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

// GitHub 저장소 링크 검증

const safeRepoURL = value => {
    try {
        const url = new URL(value);

        return url.protocol === "https:" &&
               url.hostname === "github.com"
            ? url.href
            : `https://github.com/${GITHUB_ID}`;
    } catch {
        return `https://github.com/${GITHUB_ID}`;
    }
};

// 상태에 따른 프로젝트 화면 렌더링

const renderProjects = () => {
    projectList.innerHTML = "";
    retryButton.hidden = true;

    filterButtons.forEach(button => {
        const active =
            button.dataset.language === state.filter;

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));

        button.disabled =
            state.projectStatus !== "success";
    });

    if (state.projectStatus === "loading") {
        projectStatus.textContent = "로딩 중...";
        return;
    }

    if (state.projectStatus === "error") {
        projectStatus.textContent =
            "프로젝트를 불러올 수 없습니다. " +
            state.projectError;

        retryButton.hidden = false;
        return;
    }

    if (state.projectStatus === "empty") {
        projectStatus.textContent =
            "표시할 프로젝트가 없습니다.";
        return;
    }

    if (state.projectStatus !== "success") {
        return;
    }

    // 보너스: 언어별 프로젝트 필터링

    const filtered = state.repositories.filter(repo =>
        state.filter === "All" ||
        repo.language === state.filter
    );

    if (filtered.length === 0) {
        projectStatus.textContent =
            "표시할 프로젝트가 없습니다.";
        return;
    }

    projectStatus.textContent =
        `총 ${filtered.length}개의 프로젝트`;

    // 구조분해 할당 및 map 활용

    projectList.innerHTML = filtered.map(repo => {
        const {
            name,
            description,
            language,
            stargazers_count,
            html_url
        } = repo;

        return `
            <article class="project-card">
                <h3>${escapeHTML(name)}</h3>
                <p>${escapeHTML(
                    description || "설명이 없습니다."
                )}</p>
                <p>
                    Language:
                    ${escapeHTML(language || "Not specified")}
                </p>
                <p>
                    ⭐ Stars: ${escapeHTML(stargazers_count)}
                </p>
                <a href="${escapeHTML(safeRepoURL(html_url))}"
                   target="_blank"
                   rel="noopener noreferrer">
                    View on GitHub
                </a>
            </article>
        `;
    }).join("");
};

// 비동기 API 호출

const loadProjects = async () => {
    state.projectStatus = "loading";
    state.projectError = "";
    renderProjects();

    try {
const response = await fetch(API_URL);

        if (response.status === 403 ||
            response.status === 429) {

            const remaining =
                response.headers.get("X-RateLimit-Remaining");

            throw new Error(
                remaining === "0" || response.status === 429
                    ? "API 호출 제한에 도달했습니다."
                    : "API 접근이 제한되었습니다."
            );
        }

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

         const data = await response.json();
   
        if (!Array.isArray(data)) {
            throw new Error("잘못된 데이터 형식입니다.");
        }

        state.repositories = data;

        state.projectStatus =
            data.length === 0 ? "empty" : "success";

    } catch (error) {
        state.repositories = [];
        state.projectStatus = "error";
        state.projectError = error.message;

        console.error("GitHub API Error:", error);
    }

    renderProjects();
};

// 재시도 버튼

retryButton.addEventListener("click", loadProjects);

// 언어별 필터 버튼

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        state.filter = button.dataset.language;
        renderProjects();
    });
});

// 페이지 최초 실행 시 API 호출

loadProjects();


// 8. Contact 폼 유효성 검사

const contactForm =
    document.querySelector("#contact-form");

const formSuccess =
    document.querySelector("#form-success");

const fields = [
    document.querySelector("#name"),
    document.querySelector("#email"),
    document.querySelector("#message")
];

const validateField = field => {
    const value = field.value.trim();
    let error = "";

    if (value === "") {
        error = "필수 입력 항목입니다.";

    } else if (field.id === "email") {

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(value)) {
            error = "올바른 이메일 주소를 입력하세요.";
        }
    }

    state.errors[field.id] = error;

    renderFieldError(field);

    return error === "";
};

const renderFieldError = field => {
    const error = state.errors[field.id];

    const errorElement =
        document.querySelector(`#${field.id}-error`);

    errorElement.textContent = error;

    field.classList.toggle("invalid", error !== "");

    field.setAttribute(
        "aria-invalid",
        String(error !== "")
    );
};

// 입력 중 실시간 유효성 검사

fields.forEach(field => {
    field.addEventListener("input", () => {
        formSuccess.textContent = "";
        validateField(field);
    });
});

// 폼 제출 이벤트

contactForm.addEventListener("submit", event => {
    event.preventDefault();

    formSuccess.textContent = "";

    const results = fields.map(field =>
        validateField(field)
    );

    const isValid = results.every(result => result);

    if (!isValid) {
        const firstInvalid = fields.find(
            field => state.errors[field.id] !== ""
        );

        firstInvalid?.focus();
        return;
    }

    formSuccess.textContent =
        "입력값 검증에 성공했습니다. " +
        "실제 이메일은 전송되지 않습니다.";

    contactForm.reset();

    fields.forEach(field => {
        state.errors[field.id] = "";
        renderFieldError(field);
    });
});
