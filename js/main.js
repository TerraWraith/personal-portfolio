const projects = [
  {
    title: "个人简历作品集网站",
    category: "静态网站",
    summary: "使用 HTML、CSS、JavaScript 搭建多页面个人简历与作品集展示网站。",
    tags: ["HTML", "CSS", "JavaScript"]
  },
  {
    title: "课程商城展示页面",
    category: "课程项目",
    summary: "模拟商品列表、卡片展示和页面导航，练习列表页的信息组织方式。",
    tags: ["布局", "卡片", "响应式"]
  },
  {
    title: "联系表单交互练习",
    category: "交互练习",
    summary: "实现输入校验、状态提示和表单重置，展示基础 DOM 操作能力。",
    tags: ["表单", "校验", "DOM"]
  },
  {
    title: "技能展示组件",
    category: "交互练习",
    summary: "用 CSS 变量和 JavaScript 控制技能进度条，形成可复用展示模块。",
    tags: ["CSS", "组件", "动效"]
  }
];

function initNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".site-nav a").forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    }
  });

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function renderHomeProjects() {
  const list = document.querySelector("#homeProjectList");
  if (!list) return;

  list.innerHTML = projects.slice(0, 3).map(project => `
    <a class="quick-item" href="projects.html">
      <span><strong>${project.title}</strong><br><small>${project.summary}</small></span>
      <strong>${project.category}</strong>
    </a>
  `).join("");
}

function renderProjects(filter = "全部") {
  const grid = document.querySelector("#projectGrid");
  if (!grid) return;

  const items = filter === "全部" ? projects : projects.filter(project => project.category === filter);

  grid.innerHTML = items.map(project => `
    <article class="project-card">
      <div class="project-cover">${project.title.slice(0, 2)}</div>
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
      <div class="tag-row">
        ${project.tags.map(tag => `<span>${tag}</span>`).join("")}
      </div>
    </article>
  `).join("");
}

function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  if (!buttons.length) return;

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      buttons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      renderProjects(button.dataset.filter);
    });
  });
}

function initSkillBars() {
  document.querySelectorAll(".skill-row").forEach(row => {
    const level = row.dataset.level || "0";
    row.style.setProperty("--level", `${level}%`);
  });
}

function initContactForm() {
  const form = document.querySelector("#contactForm");
  const message = document.querySelector("#contactMessage");
  if (!form || !message) return;

  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const content = form.message.value.trim();
    message.classList.remove("error");

    if (!name || !email || !content) {
      message.textContent = "请完整填写姓名、邮箱和留言内容。";
      message.classList.add("error");
      return;
    }

    if (!email.includes("@")) {
      message.textContent = "请输入有效的邮箱地址。";
      message.classList.add("error");
      return;
    }

    message.textContent = "留言已记录，这是前端演示反馈。";
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  renderHomeProjects();
  renderProjects();
  initProjectFilters();
  initSkillBars();
  initContactForm();
});
