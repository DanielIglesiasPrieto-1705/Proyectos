const countdownDate = new Date();
countdownDate.setDate(countdownDate.getDate() + 42);
countdownDate.setHours(20, 30, 0, 0);

function updateCountdown() {
  const distance = countdownDate.getTime() - Date.now();
  const safeDistance = Math.max(0, distance);
  const days = Math.floor(safeDistance / 86400000);
  const hours = Math.floor((safeDistance % 86400000) / 3600000);
  const minutes = Math.floor((safeDistance % 3600000) / 60000);
  const seconds = Math.floor((safeDistance % 60000) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

const filterButtons = document.querySelectorAll(".filter-button");
const gameCards = document.querySelectorAll(".game-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;

    gameCards.forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const searchOverlay = document.querySelector(".search-overlay");
const searchInput = document.getElementById("search-input");

document.querySelector(".search-toggle").addEventListener("click", () => {
  searchOverlay.hidden = false;
  setTimeout(() => searchInput.focus(), 50);
});

document.querySelector(".search-close").addEventListener("click", () => {
  searchOverlay.hidden = true;
});

document.querySelector(".search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const term = searchInput.value.trim();
  searchOverlay.hidden = true;
  showToast(term ? `Resultados para "${term}"` : "Escribe algo para buscar");
});

const trailerModal = document.querySelector(".trailer-modal");

document.querySelector(".trailer-button").addEventListener("click", () => {
  trailerModal.hidden = false;
});

document.querySelector(".modal-close").addEventListener("click", () => {
  trailerModal.hidden = true;
});

document.querySelectorAll(".category-card").forEach((card) => {
  card.addEventListener("click", () => {
    showToast(`Votación abierta: ${card.dataset.categoryName}`);
  });
});

const toast = document.querySelector(".toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.querySelectorAll(".game-meta button").forEach((button) => {
  button.addEventListener("click", () => {
    showToast("Ficha del juego próximamente");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    searchOverlay.hidden = true;
    trailerModal.hidden = true;
  }
});
