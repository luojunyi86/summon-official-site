const data = window.SUMMON_DATA;
const menuButton = document.querySelector("[data-menu-button]");
const menu = document.querySelector("[data-mobile-menu]");
const closeButton = document.querySelector("[data-menu-close]");
const header = document.querySelector("[data-header]");
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
let ticking = false;

function image(src, alt = "") {
  return `<img src="${src}" alt="${alt}" loading="lazy" decoding="async" />`;
}

function openMenu() {
  menu?.classList.add("is-open");
  menu?.setAttribute("aria-hidden", "false");
  menuButton?.setAttribute("aria-expanded", "true");
  document.body.classList.add("menu-open");
}

function closeMenu() {
  menu?.classList.remove("is-open");
  menu?.setAttribute("aria-hidden", "true");
  menuButton?.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

menuButton?.addEventListener("click", openMenu);
closeButton?.addEventListener("click", closeMenu);
menu?.addEventListener("click", (event) => {
  if (event.target.matches("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

document.querySelectorAll(".page-hero, .page-title, .visit-page").forEach((section) => {
  section.dataset.page = document.body.dataset.page || "";
});

function renderEntries(target) {
  target.innerHTML = data.entries
    .map(
      (entry) => `
        <a class="entry-card" href="${entry.href}">
          ${image(entry.image, `SUMMON ${entry.title}`)}
          <span>${entry.title}</span>
          <p>${entry.text}</p>
        </a>
      `
    )
    .join("");
}

function projectCard(project, compact = false) {
  const gallery = project.gallery
    .map((src) => `<button type="button" class="gallery-thumb">${image(src, project.name)}</button>`)
    .join("");

  return `
    <article class="project-card${compact ? " is-compact" : ""}" id="${project.id}">
      <button class="project-cover" type="button" aria-expanded="false">
        ${image(project.cover, project.name)}
      </button>
      <div class="project-meta">
        <div>
          <h2>${project.name}</h2>
          <p>${project.description}</p>
        </div>
        <div class="project-tags">
          <span>${project.year}</span>
          <span>${project.type}</span>
        </div>
      </div>
      <div class="project-gallery" aria-label="${project.name} gallery">
        ${gallery}
      </div>
    </article>
  `;
}

function renderSelectedProjects(target) {
  target.innerHTML = data.projects.slice(0, 3).map((project) => projectCard(project, true)).join("");
}

function renderProjects(target) {
  target.innerHTML = data.projects.map((project) => projectCard(project)).join("");
}

function renderProductCategories(target) {
  target.innerHTML = data.productCategories
    .map(
      (category) => `
        <article class="product-row" id="${category.id}">
          <figure>${image(category.image, `SUMMON ${category.title}`)}</figure>
          <div>
            <p class="section-label">${category.title}</p>
            <h2>${category.text}</h2>
            <ul>
              ${category.items.map((item) => `<li>${item}</li>`).join("")}
            </ul>
            <button class="text-button" type="button" data-copy-wechat>${category.action}</button>
          </div>
        </article>
      `
    )
    .join("");
}

function visitMarkup(full = false) {
  const address = data.contact.addressLines.map((line) => `<p>${line}</p>`).join("");
  const inquiries = data.contact.inquiries.map((item) => `<span>${item}</span>`).join("");
  const socials = data.contact.socials.map((item) => `<span>${item}</span>`).join("");

  const shortButtons = `
    <div class="button-row">
      <a class="button dark" href="${data.contact.mapUrl}" target="_blank" rel="noreferrer">Get Direction</a>
      <button class="button light" type="button" data-copy-wechat>Contact Us</button>
    </div>
  `;
  const fullButtons = `
    <div class="button-row">
      <a class="button dark" href="${data.contact.mapUrl}" target="_blank" rel="noreferrer">Open Map</a>
      <button class="button light" type="button" data-copy-wechat>Add WeChat</button>
      <button class="button light" type="button" data-copy-wechat>Contact for Collaboration</button>
    </div>
  `;

  return `
    <div class="detail-group">
      <span>Address</span>
      ${address}
    </div>
    <div class="detail-group">
      <span>Metro</span>
      <p>${data.contact.metro}</p>
    </div>
    <div class="detail-group">
      <span>WeChat</span>
      <p>${data.contact.wechat}</p>
    </div>
    ${
      full
        ? `
          <div class="detail-group">
            <span>Hours</span>
            <p>${data.contact.hours}</p>
          </div>
          <div class="detail-group">
            <span>Social</span>
            <p class="inline-list">${socials}</p>
          </div>
          <div class="detail-group">
            <span>Collaboration</span>
            <p class="inline-list">${inquiries}</p>
          </div>
        `
        : ""
    }
    ${full ? fullButtons : shortButtons}
  `;
}

function renderFooter(target) {
  target.innerHTML = `
    <div>
      <a class="footer-logo" href="./index.html" aria-label="SUMMON home">
        <span aria-hidden="true"></span>
      </a>
      <p>${data.contact.line}</p>
    </div>
    <nav aria-label="Footer navigation">
      <a href="./product-space.html">Product & Space</a>
      <a href="./projects.html">Projects</a>
      <a href="./story.html">Story</a>
      <a href="./visit.html">Visit</a>
    </nav>
    <div class="footer-contact">
      <p>WeChat: ${data.contact.wechat}</p>
      <p>Address: ${data.contact.address}</p>
      <p class="social-labels">${data.contact.socials.map((item) => `<span>${item}</span>`).join("")}</p>
    </div>
    <p class="copyright">© SUMMON</p>
  `;
}

function copyWechat(button) {
  navigator.clipboard?.writeText(data.contact.wechat).then(
    () => {
      const original = button.textContent;
      button.textContent = "WeChat copied";
      window.setTimeout(() => {
        button.textContent = original;
      }, 1600);
    },
    () => {
      button.textContent = `WeChat: ${data.contact.wechat}`;
    }
  );
}

document.querySelectorAll("[data-render]").forEach((target) => {
  const type = target.dataset.render;
  if (type === "entries") renderEntries(target);
  if (type === "selected-projects") renderSelectedProjects(target);
  if (type === "projects") renderProjects(target);
  if (type === "product-categories") renderProductCategories(target);
  if (type === "visit-short") target.innerHTML = visitMarkup(false);
  if (type === "visit-full") target.innerHTML = visitMarkup(true);
  if (type === "footer") renderFooter(target);
  if (type === "moments") {
    target.innerHTML = data.moments.map((src) => `<figure>${image(src, "SUMMON selected moment")}</figure>`).join("");
  }
});

document.addEventListener("click", (event) => {
  const copyButton = event.target.closest("[data-copy-wechat]");
  if (copyButton) copyWechat(copyButton);

  const cover = event.target.closest(".project-cover");
  if (cover) {
    const card = cover.closest(".project-card");
    const expanded = card.classList.toggle("is-open");
    cover.setAttribute("aria-expanded", String(expanded));
  }
});

function updateMotion() {
  const scrollY = window.scrollY;
  document.documentElement.style.setProperty("--scroll-shift", `${scrollY}px`);
  header?.classList.toggle("is-scrolled", scrollY > 12);

  if (!motionQuery.matches) {
    document.querySelectorAll(".home-primary-image img, .page-hero figure img, .visit-page figure img").forEach((img) => {
      const rect = img.getBoundingClientRect();
      const centerOffset = rect.top + rect.height / 2 - window.innerHeight / 2;
      img.style.transform = `translate3d(0, ${centerOffset * -0.018}px, 0) scale(1.06)`;
    });
  }

  ticking = false;
}

function requestMotionUpdate() {
  if (!ticking) {
    window.requestAnimationFrame(updateMotion);
    ticking = true;
  }
}

window.addEventListener("scroll", requestMotionUpdate, { passive: true });
window.addEventListener("resize", requestMotionUpdate);
window.addEventListener("pointermove", (event) => {
  if (motionQuery.matches) return;
  document.documentElement.style.setProperty("--mouse-x", `${event.clientX}px`);
  document.documentElement.style.setProperty("--mouse-y", `${event.clientY}px`);
});

document.querySelectorAll(".home-paths a, .entry-card, .project-card, .product-row").forEach((target) => {
  target.addEventListener("pointermove", (event) => {
    if (motionQuery.matches) return;
    const rect = target.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -8;
    target.style.transform = `translateY(-4px) rotateX(${y}deg) rotateY(${x}deg)`;
  });
  target.addEventListener("pointerleave", () => {
    target.style.transform = "";
  });
});

const fadeTargets = document.querySelectorAll("img, .entry-card, .project-card, .product-row, .story-block, .keywords, .visit-panel");
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { rootMargin: "260px" }
);

fadeTargets.forEach((target) => fadeObserver.observe(target));
requestMotionUpdate();
