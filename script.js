/* ==========================================================================
   1. Data Source (Destinations Array)
   ========================================================================== */
const destinations = [
    {
        name: "Bali",
        category: "beach",
        icon: "🏝️",
        rating: "4.9",
        price: "$890",
        description: "A tropical paradise filled with turquoise water, peaceful beaches and unforgettable sunsets."
    },
    {
        name: "Swiss Alps",
        category: "nature",
        icon: "🏔️",
        rating: "4.8",
        price: "$1,240",
        description: "Breathtaking mountains, peaceful valleys and some of the most beautiful landscapes in Europe."
    },
    {
        name: "Tokyo",
        category: "city",
        icon: "🏙️",
        rating: "4.9",
        price: "$1,150",
        description: "A futuristic city where modern technology meets traditional Japanese culture."
    },
    {
        name: "Santorini",
        category: "beach",
        icon: "🌊",
        rating: "4.8",
        price: "$980",
        description: "Discover white architecture, blue domes and magical Mediterranean sunsets."
    },
    {
        name: "Amazon",
        category: "nature",
        icon: "🌿",
        rating: "4.7",
        price: "$1,430",
        description: "Explore one of the world's most incredible ecosystems and discover its hidden beauty."
    },
    {
        name: "Patagonia",
        category: "adventure",
        icon: "🥾",
        rating: "4.9",
        price: "$1,560",
        description: "A dream destination for adventure lovers with dramatic mountains and endless trails."
    }
];

/* ==========================================================================
   2. DOM Elements Selection
   ========================================================================== */
// Grid & Search Elements
const grid = document.getElementById("destinationGrid");
const searchInput = document.getElementById("searchInput");
const filters = document.querySelectorAll(".filter");
const resultCount = document.getElementById("resultCount");

// Modal Elements
const modal = document.getElementById("destinationModal");
const closeModal = document.getElementById("closeModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const modalRating = document.getElementById("modalRating");
const modalPrice = document.getElementById("modalPrice");

// Action Elements
const bookBtn = document.querySelector(".book-btn");
const toast = document.getElementById("toast");

// App State
let currentCategory = "all";

/* ==========================================================================
   3. Core UI Render Function
   ========================================================================== */
function renderDestinations(list) {
    grid.innerHTML = "";
    resultCount.textContent = `${list.length} destinations`;

    // Handle Empty State
    if (list.length === 0) {
        grid.innerHTML = `
            <p style="grid-column: 1 / -1; text-align: center; padding: 50px; color: #777;">
                No destinations found 🌎
            </p>
        `;
        return;
    }

    // Build Cards
    list.forEach((destination, index) => {
        const card = document.createElement("article");
        card.className = "destination-card";
        card.style.animationDelay = `${index * 0.08}s`;

        card.innerHTML = `
            <div class="card-image ${destination.category}">
                <span>${destination.icon}</span>
                <button class="favorite">♡</button>
            </div>
            <div class="card-info">
                <span class="card-category">${destination.category.toUpperCase()}</span>
                <h3>${destination.name}</h3>
                <div class="card-bottom">
                    <span>⭐ ${destination.rating}</span>
                    <span class="card-price">${destination.price}</span>
                </div>
            </div>
        `;

        // Card Click Event (Open Details Modal)
        card.addEventListener("click", (event) => {
            if (event.target.classList.contains("favorite")) {
                return; // Prevent modal from opening when clicking favorite icon
            }
            openModal(destination);
        });

        // Favorite Button Toggle & Animation Effect
        const favorite = card.querySelector(".favorite");
        favorite.addEventListener("click", () => {
            favorite.textContent = favorite.textContent === "♡" ? "♥" : "♡";
            favorite.style.transform = "scale(1.3)";
            
            setTimeout(() => {
                favorite.style.transform = "scale(1)";
            }, 200);
        });

        grid.appendChild(card);
    });
}

/* ==========================================================================
   4. Filter and Search Logic
   ========================================================================== */
function filterDestinations() {
    const search = searchInput.value.toLowerCase();

    const filtered = destinations.filter(destination => {
        const matchesCategory = currentCategory === "all" || destination.category === currentCategory;
        const matchesSearch = destination.name.toLowerCase().includes(search);
        return matchesCategory && matchesSearch;
    });

    renderDestinations(filtered);
}

// Category Tabs Click Events
filters.forEach(button => {
    button.addEventListener("click", () => {
        filters.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        
        currentCategory = button.dataset.category;
        filterDestinations();
    });
});

// Live Search Input Event
searchInput.addEventListener("input", filterDestinations);

/* ==========================================================================
   5. Modal Management
   ========================================================================== */
function openModal(destination) {
    modal.classList.add("show");
    modalImage.className = destination.category;
    modalImage.textContent = destination.icon;
    modalTitle.textContent = destination.name;
    modalCategory.textContent = destination.category.toUpperCase();
    modalDescription.textContent = destination.description;
    modalRating.textContent = `⭐ ${destination.rating}`;
    modalPrice.textContent = destination.price;
}

// Close via Close Button
closeModal.addEventListener("click", () => {
    modal.classList.remove("show");
});

// Close via Clicking Backdrop Overlay
modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.classList.remove("show");
    }
});

/* ==========================================================================
   6. Booking Action & Toast Notification
   ========================================================================== */
bookBtn.addEventListener("click", () => {
    modal.classList.remove("show");
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
});

/* ==========================================================================
   7. Accessibility & Global Event Listeners
   ========================================================================== */
// Close Modal on Escape Key Press
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        modal.classList.remove("show");
    }
});

/* ==========================================================================
   8. Application Initialization
   ========================================================================== */
renderDestinations(destinations);





