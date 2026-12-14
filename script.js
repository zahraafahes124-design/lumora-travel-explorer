
/* =========================
   LUMORA - TRAVEL EXPLORER
   JavaScript
========================= */

// DESTINATIONS

const destinations = [
  {
    id: 1,
    name: "Bali",
    category: "beach",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1000",
    rating: "4.9",
    price: "$890",
    description: "Discover Bali, a tropical paradise featuring turquoise waters, beautiful beaches, lush rice terraces and unforgettable sunsets."
  },
  {
    id: 2,
    name: "Swiss Alps",
    category: "nature",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000",
    rating: "4.9",
    price: "$1,240",
    description: "Experience the breathtaking Swiss Alps with spectacular mountain peaks, peaceful valleys and incredible natural landscapes."
  },
  {
    id: 3,
    name: "Tokyo",
    category: "city",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1000",
    rating: "4.8",
    price: "$1,150",
    description: "Explore Tokyo, a fascinating city where futuristic architecture, traditional culture and amazing experiences come together."
  },
  {
    id: 4,
    name: "Santorini",
    category: "beach",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1000",
    rating: "4.9",
    price: "$980",
    description: "Enjoy the iconic white buildings, blue domes, Mediterranean coastline and magical sunsets of Santorini."
  },
  {
    id: 5,
    name: "Amazon Rainforest",
    category: "nature",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1000",
    rating: "4.7",
    price: "$1,430",
    description: "Discover a spectacular tropical rainforest filled with incredible landscapes, beautiful rivers and extraordinary biodiversity."
  },
  {
    id: 6,
    name: "Patagonia",
    category: "adventure",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1000",
    rating: "4.9",
    price: "$1,560",
    description: "Explore dramatic mountains, glaciers and spectacular landscapes in one of the world's most remarkable adventure destinations."
  },
  {
    id: 7,
    name: "Maldives",
    category: "beach",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1000",
    rating: "5.0",
    price: "$1,800",
    description: "Escape to crystal-clear waters, tropical islands and beautiful white-sand beaches in the Maldives."
  },
  {
    id: 8,
    name: "Paris",
    category: "city",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1000",
    rating: "4.8",
    price: "$1,100",
    description: "Discover romantic streets, iconic landmarks, elegant architecture and the timeless beauty of Paris."
  },
  {
    id: 9,
    name: "Dolomites",
    category: "adventure",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1000",
    rating: "4.9",
    price: "$1,350",
    description: "Experience incredible mountain scenery, beautiful hiking landscapes and unforgettable outdoor adventures."
  }
];

// ELEMENTS

const destinationGrid = document.getElementById("destinationGrid");
const favoritesGrid = document.getElementById("favoritesGrid");

const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");

const filters = document.querySelectorAll(".filter");

const resultCount = document.getElementById("resultCount");

const emptyState = document.getElementById("emptyState");
const favoritesEmpty = document.getElementById("favoritesEmpty");

const favoriteCount = document.getElementById("favoriteCount");

const modal = document.getElementById("destinationModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const modalRating = document.getElementById("modalRating");
const modalPrice = document.getElementById("modalPrice");

const closeModal = document.getElementById("closeModal");
const addJourneyBtn = document.getElementById("addJourneyBtn");

const toast = document.getElementById("toast");

// STATE

let activeCategory = "all";
let searchTerm = "";
let favorites = new Set();
let selectedDestination = null;
let toastTimer;

// GET FILTERED DESTINATIONS

function getFilteredDestinations() {

  return destinations.filter(destination => {

    const matchesCategory =
      activeCategory === "all" ||
      destination.category === activeCategory;

    const matchesSearch =
      destination.name.toLowerCase().includes(searchTerm) ||
      destination.category.toLowerCase().includes(searchTerm) ||
      destination.description.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;

  });

}

// CREATE DESTINATION CARD

function createDestinationCard(destination) {

  const isFavorite = favorites.has(destination.id);

  return `
    <article class="destination-card">

      <div class="card-image">

        <img
          src="${destination.image}"
          alt="${destination.name}"
          loading="lazy"
        >

        <span class="card-category">
          ${destination.category}
        </span>

        <button
          class="favorite-btn ${isFavorite ? "saved" : ""}"
          data-favorite="${destination.id}"
          aria-label="Toggle favorite"
          aria-pressed="${isFavorite}"
        >
          ${isFavorite ? "♥" : "♡"}
        </button>

      </div>

      <div class="card-info">

        <div class="card-top">

          <h3>${destination.name}</h3>

          <span class="card-rating">
            ★ ${destination.rating}
          </span>

        </div>

        <p class="card-description">
          ${destination.description}
        </p>

        <div class="card-bottom">

          <span class="card-price">
            From <strong>${destination.price}</strong>
          </span>

          <button
            class="details-btn"
            data-details="${destination.id}"
          >
            Explore More ↗
          </button>

        </div>

      </div>

    </article>
  `;

}

// RENDER DESTINATIONS

function renderDestinations() {

  const filtered = getFilteredDestinations();

  destinationGrid.innerHTML = filtered
    .map(createDestinationCard)
    .join("");

  resultCount.textContent = filtered.length;

  emptyState.style.display =
    filtered.length === 0 ? "block" : "none";

}

// RENDER FAVORITES

function renderFavorites() {

  const savedDestinations = destinations.filter(
    destination => favorites.has(destination.id)
  );

  favoritesGrid.innerHTML = savedDestinations
    .map(createDestinationCard)
    .join("");

  favoritesEmpty.style.display =
    savedDestinations.length === 0 ? "block" : "none";

  favoriteCount.textContent =
    `${savedDestinations.length} saved`;

}

// RENDER EVERYTHING

function renderAll() {

  renderDestinations();
  renderFavorites();

}

// SEARCH

searchInput.addEventListener("input", () => {

  searchTerm = searchInput.value.trim().toLowerCase();

  renderDestinations();

});

clearSearch.addEventListener("click", () => {

  searchInput.value = "";
  searchTerm = "";

  renderDestinations();

});

// FILTERS

filters.forEach(button => {

  button.addEventListener("click", () => {

    filters.forEach(filter =>
      filter.classList.remove("active")
    );

    button.classList.add("active");

    activeCategory = button.dataset.category;

    renderDestinations();

  });

});

// FAVORITES

function toggleFavorite(id) {

  if (favorites.has(id)) {

    favorites.delete(id);
    showToast("♡ Removed from favorites");

  } else {

    favorites.add(id);
    showToast("♥ Added to your favorites!");

  }

  renderAll();

}

// EVENT DELEGATION

document.addEventListener("click", event => {

  const favoriteButton = event.target.closest("[data-favorite]");

  if (favoriteButton) {

    const id = Number(favoriteButton.dataset.favorite);

    toggleFavorite(id);

    return;

  }

  const detailsButton = event.target.closest("[data-details]");

  if (detailsButton) {

    const id = Number(detailsButton.dataset.details);

    const destination = destinations.find(
      item => item.id === id
    );

    if (destination) {
      openModal(destination);
    }

  }

});

// OPEN MODAL

function openModal(destination) {

  selectedDestination = destination;

  modalImage.innerHTML = `
    <img
      src="${destination.image}"
      alt="${destination.name}"
    >
  `;

  modalTitle.textContent = destination.name;

  modalCategory.textContent =
    destination.category.toUpperCase();

  modalDescription.textContent =
    destination.description;

  modalRating.textContent =
    `★ ${destination.rating} Rating`;

  modalPrice.textContent =
    `From ${destination.price}`;

  modal.classList.add("show");

  modal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

}

// CLOSE MODAL

function hideModal() {

  modal.classList.remove("show");

  modal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

  selectedDestination = null;

}

closeModal.addEventListener("click", hideModal);

modal.addEventListener("click", event => {

  if (event.target === modal) {
    hideModal();
  }

});

document.addEventListener("keydown", event => {

  if (event.key === "Escape" && modal.classList.contains("show")) {
    hideModal();
  }

});

// ADD TO MY JOURNEY

let myJourney = [];

addJourneyBtn.addEventListener("click", () => {

  if (!selectedDestination) return;

  const alreadyAdded = myJourney.some(
    item => item.id === selectedDestination.id
  );

  if (alreadyAdded) {

    showToast("This destination is already in your journey!");

  } else {

    myJourney.push(selectedDestination);

    showToast(
      `✈ ${selectedDestination.name} added to your journey!`
    );

  }

  hideModal();

});

// TOAST NOTIFICATION

function showToast(message) {

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {

    toast.classList.remove("show");

  }, 2800);

}

// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

  navLinks.classList.toggle("open");

  menuBtn.textContent =
    navLinks.classList.contains("open") ? "✕" : "☰";

});

document.querySelectorAll(".nav-links a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");
    menuBtn.textContent = "☰";

  });

});

// NEWSLETTER DEMO

const newsletterForm =
  document.getElementById("newsletterForm");

const newsletterMessage =
  document.getElementById("newsletterMessage");

newsletterForm.addEventListener("submit", event => {

  event.preventDefault();

  const email =
    document.getElementById("emailInput").value.trim();

  if (!email) return;

  newsletterMessage.textContent =
    "Thank you! Welcome to the LUMORA travel community ✦";

  newsletterForm.reset();

});

// INITIALIZE

renderAll();
