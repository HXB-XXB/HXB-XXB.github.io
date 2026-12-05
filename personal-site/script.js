const i18n = {
  zh: {
    logo: "xxb",
    nav_home: "首页",
    nav_about: "介绍",
    nav_stack: "技术栈",
    nav_links: "友情链接",
    nav_social: "账号",
    hero_greeting: "你好，我是",
    hero_subtitle: "独立开发者 · 计算机科学 / 图形学 / 引擎",
    about_title: "介绍",
    about_who_title: "关于",
    about_who_text: "我是 xxb，独立开发者。长期玩计算机科学，尤其是图形学、引擎开发、排版引擎与编译器前后端。",
    about_focus_title: "方向",
    about_focus_text: "图形学与渲染、游戏/应用引擎、排版引擎、编译器前端与后端。喜欢把底层原理啃透再动手做。",
    about_hobby_title: "兴趣",
    about_hobby_text: "喜欢编程和画画，也是 Furry。用代码搭世界，用画笔画角色。",
    stack_title: "技术栈",
    stack_main_title: "主力",
    stack_also_title: "也会",
    stack_domain_title: "领域",
    links_title: "友情链接",
    link_github_desc: "代码托管与协作",
    link_x_desc: "资讯与讨论",
    link_scratch_desc: "一些 Scratch 项目",
    link_cpp_desc: "C++ 参考手册",
    social_title: "账号",
    social_bilibili: "Bilibili",
    footer_text: "© 2026 xxb",
  },
  en: {
    logo: "xxb",
    nav_home: "Home",
    nav_about: "About",
    nav_stack: "Stack",
    nav_links: "Links",
    nav_social: "Social",
    hero_greeting: "Hi, I'm",
    hero_subtitle: "Indie dev · CS / Graphics / Engine",
    about_title: "About",
    about_who_title: "About",
    about_who_text: "I'm xxb, an indie developer. Deep into computer science — especially graphics, engine development, typesetting engines, and compilers.",
    about_focus_title: "Focus",
    about_focus_text: "Graphics & rendering, game/app engines, typesetting engines, compiler frontends and backends. Prefer understanding the low level before building.",
    about_hobby_title: "Interests",
    about_hobby_text: "Love programming and drawing. Also Furry — build worlds with code, draw characters with a pen.",
    stack_title: "Stack",
    stack_main_title: "Main",
    stack_also_title: "Also",
    stack_domain_title: "Domains",
    links_title: "Links",
    link_github_desc: "Code hosting & collab",
    link_x_desc: "News & discussion",
    link_scratch_desc: "Some Scratch projects",
    link_cpp_desc: "C++ reference",
    social_title: "Social",
    social_bilibili: "Bilibili",
    footer_text: "© 2026 xxb",
  },
};

let currentLang = localStorage.getItem("lang") || "zh";
let currentTheme = localStorage.getItem("theme") || "dark";

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "");
  localStorage.setItem("theme", theme);
}

function toggleTheme() {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
}

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  localStorage.setItem("lang", lang);

  const langLabel = document.getElementById("langLabel");
  if (langLabel) langLabel.textContent = lang === "zh" ? "EN" : "中文";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (i18n[lang] && i18n[lang][key]) {
      el.textContent = i18n[lang][key];
    }
  });
}

function toggleLang() {
  applyLang(currentLang === "zh" ? "en" : "zh");
}

function updateActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  let current = "";

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 80) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

function setupMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  if (!menuToggle || !nav) return;

  menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}

function createRipple(e) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2;
  const x = e.clientX - rect.left - size / 2;
  const y = e.clientY - rect.top - size / 2;

  const ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;

  el.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove());
}

function setupRipple() {
  const targets = document.querySelectorAll(".card, .nav-link, .icon-btn, .hero-card");
  targets.forEach((el) => {
    el.addEventListener("pointerdown", createRipple);
  });
}

function setupHeaderScroll() {
  const header = document.querySelector(".header");
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(currentTheme);
  document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);

  applyLang(currentLang);
  document.getElementById("langToggle")?.addEventListener("click", toggleLang);

  window.addEventListener("scroll", updateActiveNav);
  updateActiveNav();
  setupMobileMenu();
  setupRipple();
  setupHeaderScroll();
});
