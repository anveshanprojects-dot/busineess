const content = {
  whatsappBusinessNumber: "",
  projects: [
    { name: "Anveshan E-commerce", category: "websites", categoryLabel: "Website concept", mark: "AE", colors: ["#0d473f", "#13806d"], description: "An editable placeholder for an Anveshan online store. Scope and public project details are yet to be confirmed.", technologies: ["To be confirmed"], status: "Placeholder only — this project is not represented as completed. Project scope, technologies, and public links are to be confirmed." },
    { name: "Futsal Nepal", category: "websites", categoryLabel: "Website concept", mark: "FN", colors: ["#12426d", "#1485a5"], description: "An editable placeholder for a Futsal Nepal digital project. Project goals and publishable details are to be confirmed.", technologies: ["To be confirmed"], status: "Placeholder only — no project URL or completion claim is provided. Details will be updated when verified." },
    { name: "Anveshan Chat", category: "applications", categoryLabel: "Application concept", mark: "AC", colors: ["#332c6a", "#7754a5"], description: "An editable placeholder for an Anveshan chat application concept. Features and implementation status are to be confirmed.", technologies: ["To be confirmed"], status: "Placeholder only — this project is not represented as completed. Features, technologies, and status are to be confirmed." },
    { name: "Personal Portfolio", category: "uiux", categoryLabel: "UI/UX concept", mark: "P", colors: ["#8a4d31", "#c9824c"], description: "An editable placeholder for a personal portfolio design project. A client, scope, and public case study have not been specified.", technologies: ["To be confirmed"], status: "Placeholder only — project details and any public links will be added after verification." },
    { name: "Other Upcoming Projects", category: "creative", categoryLabel: "Upcoming", mark: "＋", colors: ["#184d43", "#3c9b65"], description: "A space for future work. Project details will be added when work is confirmed and approved for sharing.", technologies: ["Coming soon"], status: "Upcoming placeholder — no project has been announced or claimed as completed." }
  ]
};

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

function closeMenu() {
  if (!menuToggle || !navigation) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navigation.classList.remove("is-open");
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navigation.classList.toggle("is-open", !isOpen);
  });
  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  document.addEventListener("click", (event) => {
    if (!navigation.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  });
}

const themeToggle = document.querySelector(".theme-toggle");
function setTheme(isDark) {
  document.body.classList.toggle("theme-dark", isDark);
  if (!themeToggle) return;
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  themeToggle.innerHTML = isDark
    ? '<i class="fa-regular fa-sun" aria-hidden="true"></i>'
    : '<i class="fa-regular fa-moon" aria-hidden="true"></i>';
}
if (themeToggle) {
  setTheme(false);
  themeToggle.addEventListener("click", () => setTheme(!document.body.classList.contains("theme-dark")));
}

const projectsGrid = document.querySelector("#projects-grid");
const searchInput = document.querySelector("#project-search");
const filterButtons = Array.from(document.querySelectorAll(".filter-button"));
let activeFilter = "all";

function renderProjects() {
  if (!projectsGrid) return;
  const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const visibleProjects = content.projects.filter((project) => {
    const matchesCategory = activeFilter === "all" || project.category === activeFilter;
    const searchable = `${project.name} ${project.categoryLabel} ${project.description}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });

  if (visibleProjects.length === 0) {
    projectsGrid.innerHTML = '<p class="empty-projects">No projects match that search. Try a different term or category.</p>';
    return;
  }

  projectsGrid.innerHTML = visibleProjects.map((project) => {
    const projectIndex = content.projects.indexOf(project);
    const [start, end] = project.colors;
    return `<article class="project-card">
      <div class="project-art" style="--art-bg: linear-gradient(135deg, ${start}, ${end})" aria-hidden="true">
        <span class="project-art-mark">${project.mark}</span><span class="project-art-label">ANVESHAN / CONCEPT</span>
      </div>
      <div class="project-body">
        <p class="project-category">${project.categoryLabel}</p>
        <h3>${project.name}</h3>
        <p>${project.description}</p>
        <div class="project-tech">${project.technologies.map((technology) => `<span>${technology}</span>`).join("")}</div>
        <button class="project-open" type="button" data-project-index="${projectIndex}" aria-label="View details for ${project.name}">View project note <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
      </div>
    </article>`;
  }).join("");
}

if (projectsGrid) {
  renderProjects();
  if (searchInput) searchInput.addEventListener("input", renderProjects);
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "all";
      filterButtons.forEach((filterButton) => {
        const selected = filterButton === button;
        filterButton.classList.toggle("active", selected);
        filterButton.setAttribute("aria-pressed", String(selected));
      });
      renderProjects();
    });
  });
}

const projectDialog = document.querySelector("#project-dialog");
if (projectDialog && projectsGrid) {
  const closeButton = projectDialog.querySelector(".dialog-close");
  const contactButton = projectDialog.querySelector(".dialog-contact");
  projectsGrid.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-project-index]");
    if (!trigger) return;
    const project = content.projects[Number(trigger.dataset.projectIndex)];
    if (!project) return;
    projectDialog.querySelector("#dialog-title").textContent = project.name;
    projectDialog.querySelector(".dialog-category").textContent = project.categoryLabel;
    projectDialog.querySelector(".dialog-description").textContent = project.description;
    projectDialog.querySelector(".dialog-status span").textContent = project.status;
    if (typeof projectDialog.showModal === "function") projectDialog.showModal();
    else projectDialog.setAttribute("open", "");
  });
  closeButton.addEventListener("click", () => projectDialog.close());
  projectDialog.addEventListener("click", (event) => {
    if (event.target === projectDialog) projectDialog.close();
  });
  contactButton.addEventListener("click", () => {
    projectDialog.close();
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  });
}

const whatsappButton = document.querySelector(".whatsapp-link");
const whatsappNumber = content.whatsappBusinessNumber.replace(/\D/g, "");
if (whatsappButton && /^\d{8,15}$/.test(whatsappNumber)) {
  whatsappButton.disabled = false;
  whatsappButton.removeAttribute("aria-label");
  whatsappButton.setAttribute("aria-label", "Contact ANVESHAN on WhatsApp");
  whatsappButton.style.cursor = "pointer";
  whatsappButton.addEventListener("click", () => {
    window.open(`https://wa.me/${whatsappNumber}`, "_blank", "noopener,noreferrer");
  });
} else if (whatsappButton) {
  whatsappButton.disabled = true;
  whatsappButton.title = "Set a verified business number in script.js to enable WhatsApp.";
}

function submitForm(form, statusElement) {
  if (!form || !statusElement) return;
  const submitButton = form.querySelector('button[type="submit"]');
  if (!submitButton) return;
  const idleButtonContent = submitButton.innerHTML;
  let isSubmitting = false;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting || !form.reportValidity()) return;
    isSubmitting = true;
    submitButton.disabled = true;
    submitButton.setAttribute("aria-busy", "true");
    form.setAttribute("aria-busy", "true");
    submitButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Sending…';
    statusElement.textContent = "Sending your message…";
    statusElement.classList.remove("is-error", "is-success");
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: controller.signal
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) {
        const validationErrors = result && Array.isArray(result.errors)
          ? result.errors.map((item) => item.message).filter((message) => typeof message === "string").join(" ")
          : "";
        throw new Error(validationErrors || `Formspree could not accept the message (${response.status}).`);
      }
      form.reset();
      statusElement.textContent = "Formspree accepted your submission. Check ANVESHAN’s inbox for any confirmation required by the form settings.";
      statusElement.classList.add("is-success");
    } catch (error) {
      const message = error.name === "AbortError"
        ? "The request timed out. Please try again."
        : error.message || "Please try again.";
      statusElement.textContent = `Your message was not submitted. ${message} You can also email anveshanprojects@gmail.com.`;
      statusElement.classList.add("is-error");
      console.error("Form submission failed:", error);
    } finally {
      window.clearTimeout(timeoutId);
      isSubmitting = false;
      submitButton.disabled = false;
      submitButton.removeAttribute("aria-busy");
      submitButton.innerHTML = idleButtonContent;
      form.removeAttribute("aria-busy");
    }
  });
}

submitForm(document.querySelector("#contact-form"), document.querySelector("#contact-status"));
submitForm(document.querySelector("#career-form"), document.querySelector("#career-status"));

const backToTop = document.querySelector(".back-to-top");
function updateScrollControls() {
  if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 500);
}
window.addEventListener("scroll", updateScrollControls, { passive: true });
updateScrollControls();
backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());

const animatedElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  animatedElements.forEach((element) => revealObserver.observe(element));
} else {
  animatedElements.forEach((element) => element.classList.add("is-visible"));
}

const sectionObserver = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const matchingLink = document.querySelector(`.main-nav a[href="#${entry.target.id}"]`);
    if (!matchingLink) return;
    document.querySelectorAll(".main-nav a").forEach((link) => link.classList.toggle("active", link === matchingLink));
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 }) : null;
document.querySelectorAll("main section[id]").forEach((section) => sectionObserver?.observe(section));
