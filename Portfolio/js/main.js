const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const navLinks = [...document.querySelectorAll(".main-nav a")];

// Abre y cierra el menú móvil, bloqueando el scroll mientras está visible.
function closeMenu() {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  document.body.classList.toggle("menu-open", isOpen);
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mainNav.classList.contains("open")) {
    closeMenu();
    menuToggle.focus();
  }
});

// Muestra cada bloque cuando entra en la pantalla.
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Resalta el enlace de navegación que corresponde a la sección visible.
const sections = [...document.querySelectorAll("main section[id]")];
const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visibleSection = entries.find((entry) => entry.isIntersecting);
    if (!visibleSection) return;

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.hash === `#${visibleSection.target.id}`);
    });
  },
  { rootMargin: "-35% 0px -55%", threshold: 0 }
);

sections.forEach((section) => sectionObserver.observe(section));

const filterButtons = [...document.querySelectorAll(".filter-button")];
const skillCards = [...document.querySelectorAll(".skill-card")];

// Filtra las tarjetas según el área tecnológica seleccionada.
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    skillCards.forEach((card) => {
      const shouldShow = button.dataset.filter === "all" || card.dataset.category === button.dataset.filter;
      card.classList.toggle("hidden", !shouldShow);
    });
  });
});

const demoItems = [
  { name: "Ana Martín", department: "Desarrollo", priority: "Alta", date: "2025-06-12" },
  { name: "Carlos Ruiz", department: "Soporte", priority: "Media", date: "2025-06-10" },
  { name: "Lucía Gómez", department: "Administración", priority: "Baja", date: "2025-06-08" },
  { name: "David López", department: "Desarrollo", priority: "Media", date: "2025-06-07" },
];

const demoSearch = document.getElementById("demo-search");
const demoDepartment = document.getElementById("demo-department");
const priorityButtons = [...document.querySelectorAll(".priority-button")];
const demoList = document.getElementById("demo-list");
const demoResults = document.getElementById("demo-results");
let activePriority = "all";

function renderDemo() {
  const searchTerm = demoSearch.value.trim().toLowerCase();
  const selectedDepartment = demoDepartment.value;
  const filteredItems = demoItems.filter((item) => {
    const matchesName = item.name.toLowerCase().includes(searchTerm);
    const matchesDepartment = selectedDepartment === "all" || item.department === selectedDepartment;
    const matchesPriority = activePriority === "all" || item.priority === activePriority;
    return matchesName && matchesDepartment && matchesPriority;
  });

  demoList.innerHTML = filteredItems
    .map(
      (item) =>
        `<li><span>${item.name} · ${item.department}</span><span>${item.priority} · ${item.date}</span></li>`
    )
    .join("");

  demoResults.textContent = `${filteredItems.length} resultado${filteredItems.length === 1 ? "" : "s"} encontrado${filteredItems.length === 1 ? "" : "s"}.`;
}

demoSearch.addEventListener("input", renderDemo);
demoDepartment.addEventListener("change", renderDemo);

priorityButtons.forEach((button) => {
  button.addEventListener("click", () => {
    priorityButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activePriority = button.dataset.priority;
    renderDemo();
  });
});

renderDemo();

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

// Prepara el contenido del correo porque GitHub Pages no puede procesar formularios.
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const message = formData.get("message").trim();
  const subject = encodeURIComponent(`Contacto desde portfolio — ${name}`);
  const body = encodeURIComponent(`${message}\n\nNombre: ${name}\nEmail: ${email}`);

  formStatus.textContent = "Abriendo tu aplicación de correo...";
  window.location.href = `mailto:danieliglesiasprieto@gmail.com?subject=${subject}&body=${body}`;
});

// Mantiene actualizado el año mostrado en el pie de página.
document.getElementById("current-year").textContent = new Date().getFullYear();
