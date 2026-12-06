
"use strict";

// PIXORA — DIGITAL ART GALLERY

const artworks = [
    {
        id: 1,
        title: "Colorful Emotions",
        artist: "Creative Expressions",
        category: "Abstract",
        image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800",
        description: "A vibrant exploration of color, movement and creative energy."
    },
    {
        id: 2,
        title: "Dream in Colors",
        artist: "Modern Canvas",
        category: "Abstract",
        image: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=800",
        description: "A beautiful blend of shapes and colors that invites imagination."
    },
    {
        id: 3,
        title: "Into the Wild",
        artist: "Nature Collection",
        category: "Nature",
        image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800",
        description: "A peaceful view of nature's incredible beauty."
    },
    {
        id: 4,
        title: "Quiet Moments",
        artist: "Minimal Studio",
        category: "Minimal",
        image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800",
        description: "Finding beauty in simplicity and quiet details."
    },
    {
        id: 5,
        title: "Golden Hour",
        artist: "Visual Stories",
        category: "Photography",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800",
        description: "A timeless landscape captured in warm golden light."
    },
    {
        id: 6,
        title: "Organic Forms",
        artist: "Creative Expressions",
        category: "Abstract",
        image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800",
        description: "An artistic celebration of organic shapes and flowing colors."
    },
    {
        id: 7,
        title: "Earth & Soul",
        artist: "Nature Collection",
        category: "Nature",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
        description: "A glimpse into the calming beauty of the natural world."
    },
    {
        id: 8,
        title: "Less Is More",
        artist: "Minimal Studio",
        category: "Minimal",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800",
        description: "A simple composition with a timeless visual character."
    },
    {
        id: 9,
        title: "Beyond Horizons",
        artist: "Visual Stories",
        category: "Photography",
        image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800",
        description: "A scenic perspective that captures the magic of open spaces."
    }
];

// ELEMENTS

const galleryGrid = document.getElementById("galleryGrid");
const filterList = document.getElementById("filterList");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");

const favoriteCount = document.getElementById("favoriteCount");
const favoritesNav = document.getElementById("favoritesNav");

const artModal = document.getElementById("artModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const modalFavorite = document.getElementById("modalFavorite");

const toast = document.getElementById("toast");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const newsletterForm = document.getElementById("newsletterForm");
const newsletterMessage = document.getElementById("newsletterMessage");

// APP STATE

let selectedCategory = "All";
let showFavoritesOnly = false;
let currentArtwork = null;
let favorites = [];

try {
    const savedFavorites = JSON.parse(
        localStorage.getItem("pixoraFavorites")
    );

    if (Array.isArray(savedFavorites)) {
        favorites = savedFavorites.filter(id =>
            artworks.some(art => art.id === id)
        );
    }
} catch (error) {
    favorites = [];
}

// SHOW TOAST

let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);
}

// SAVE FAVORITES

function saveFavorites() {
    localStorage.setItem(
        "pixoraFavorites",
        JSON.stringify(favorites)
    );

    favoriteCount.textContent = favorites.length;
}

// RENDER GALLERY

function renderGallery() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    let filteredArtworks = artworks.filter(art => {
        const matchesCategory =
            selectedCategory === "All" ||
            art.category === selectedCategory;

        const matchesSearch =
            art.title.toLowerCase().includes(searchTerm) ||
            art.artist.toLowerCase().includes(searchTerm) ||
            art.category.toLowerCase().includes(searchTerm);

        const matchesFavorite =
            !showFavoritesOnly || favorites.includes(art.id);

        return matchesCategory && matchesSearch && matchesFavorite;
    });

    galleryGrid.innerHTML = "";

    emptyState.classList.toggle(
        "show",
        filteredArtworks.length === 0
    );

    filteredArtworks.forEach((art, index) => {
        const isSaved = favorites.includes(art.id);

        const card = document.createElement("article");
        card.className = "art-card";
        card.style.animationDelay = `${index * 60}ms`;

        card.innerHTML = `
            <div class="card-image" data-view="${art.id}">
                <img src="${art.image}" alt="${art.title}" loading="lazy">

                <span class="card-category">${art.category}</span>

                <button
                    class="save-btn ${isSaved ? "saved" : ""}"
                    data-save="${art.id}"
                    aria-label="${isSaved ? "Remove from" : "Add to"} favorites"
                    aria-pressed="${isSaved}">
                    ${isSaved ? "♥" : "♡"}
                </button>
            </div>

            <div class="card-details">
                <div>
                    <h3>${art.title}</h3>
                    <p>${art.artist}</p>
                </div>

                <button
                    class="view-art"
                    data-view="${art.id}"
                    aria-label="View ${art.title}">
                    ↗
                </button>
            </div>
        `;

        galleryGrid.appendChild(card);
    });
}

// FILTER BUTTONS

filterList.addEventListener("click", event => {
    const button = event.target.closest(".filter-btn");

    if (!button) return;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    selectedCategory = button.dataset.category;
    showFavoritesOnly = false;

    favoritesNav.classList.remove("active");

    renderGallery();
});

// LIVE SEARCH

searchInput.addEventListener("input", () => {
    showFavoritesOnly = false;
    favoritesNav.classList.remove("active");

    renderGallery();
});

// GALLERY BUTTON ACTIONS

galleryGrid.addEventListener("click", event => {
    const saveButton = event.target.closest("[data-save]");
    const viewButton = event.target.closest("[data-view]");

    if (saveButton) {
        toggleFavorite(Number(saveButton.dataset.save));
        return;
    }

    if (viewButton) {
        openModal(Number(viewButton.dataset.view));
    }
});

// FAVORITES SYSTEM

function toggleFavorite(id) {
    const isSaved = favorites.includes(id);

    if (isSaved) {
        favorites = favorites.filter(item => item !== id);
        showToast("Removed from favorites");
    } else {
        favorites.push(id);
        showToast("Added to favorites ♥");
    }

    saveFavorites();
    renderGallery();

    if (currentArtwork && currentArtwork.id === id && artModal.classList.contains("show")) {
        updateModalFavorite();
    }
}

function updateModalFavorite() {
    if (!currentArtwork) return;

    const isSaved = favorites.includes(currentArtwork.id);

    modalFavorite.textContent = isSaved ? "♥ Saved" : "♡ Save";
}

// SHOW FAVORITES

favoritesNav.addEventListener("click", () => {
    showFavoritesOnly = !showFavoritesOnly;

    favoritesNav.classList.toggle("active", showFavoritesOnly);

    selectedCategory = "All";
    searchInput.value = "";

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.toggle(
            "active",
            btn.dataset.category === "All"
        );
    });

    renderGallery();

    document.getElementById("gallery").scrollIntoView({
        behavior: "smooth"
    });
});

// ARTWORK MODAL

function openModal(id) {
    currentArtwork = artworks.find(art => art.id === id);

    if (!currentArtwork) return;

    modalImage.src = currentArtwork.image;
    modalImage.alt = currentArtwork.title;

    modalTitle.textContent = currentArtwork.title;
    modalCategory.textContent = currentArtwork.category;
    modalDescription.textContent = currentArtwork.description;

    updateModalFavorite();

    artModal.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    artModal.classList.remove("show");
    document.body.style.overflow = "";
}

document.getElementById("modalClose").addEventListener("click", closeModal);

document.getElementById("modalOverlay").addEventListener("click", closeModal);

modalFavorite.addEventListener("click", () => {
    if (currentArtwork) {
        toggleFavorite(currentArtwork.id);
    }
});

// ESCAPE KEY

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && artModal.classList.contains("show")) {
        closeModal();
    }
});

// RESET SEARCH

document.getElementById("resetSearch").addEventListener("click", () => {
    searchInput.value = "";
    selectedCategory = "All";
    showFavoritesOnly = false;

    favoritesNav.classList.remove("active");

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.toggle(
            "active",
            btn.dataset.category === "All"
        );
    });

    renderGallery();
});

// MOBILE NAVIGATION

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

navLinks.addEventListener("click", event => {
    if (event.target.closest("a")) {
        navLinks.classList.remove("open");
    }
});

// NEWSLETTER DEMO

newsletterForm.addEventListener("submit", event => {
    event.preventDefault();

    const emailInput = document.getElementById("emailInput");

    if (!emailInput.checkValidity()) {
        emailInput.reportValidity();
        return;
    }

    newsletterMessage.textContent =
        "Thanks for joining PIXORA! You're on the list ✨";

    newsletterMessage.style.color = "#53744b";

    newsletterForm.reset();
});

// INITIALIZE APP

saveFavorites();
renderGallery();

console.log("PIXORA Gallery initialized successfully.");
