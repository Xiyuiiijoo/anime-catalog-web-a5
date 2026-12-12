// Inisialisasi AOS (Animate on Scroll)
document.addEventListener('DOMContentLoaded', () => {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      once: true,
      offset: 50,
    });
  }
});

/* ==========================================================
   1. HERO CAROUSEL / SLIDESHOW
   ========================================================== */
const heroButtons = document.querySelectorAll("[data-carousel-button]");
let heroAutoSlideInterval = null;

function changeHeroSlide(offset) {
  const carousel = document.querySelector("[data-carousel]");
  if (!carousel) return;
  const slides = carousel.querySelector("[data-slides]");
  if (!slides) return;

  const activeSlide = slides.querySelector("[data-active]");
  if (!activeSlide) return;

  const slideArray = Array.from(slides.children);
  let newIndex = slideArray.indexOf(activeSlide) + offset;
  if (newIndex < 0) newIndex = slideArray.length - 1;
  if (newIndex >= slideArray.length) newIndex = 0;

  slideArray[newIndex].dataset.active = true;
  delete activeSlide.dataset.active;
}

heroButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const offset = button.dataset.carouselButton === "next" ? 1 : -1;
    changeHeroSlide(offset);
    resetHeroAutoSlide();
  });
});

// Auto-play Slideshow setiap 5 detik
function startHeroAutoSlide() {
  heroAutoSlideInterval = setInterval(() => {
    changeHeroSlide(1);
  }, 5000);
}

function resetHeroAutoSlide() {
  clearInterval(heroAutoSlideInterval);
  startHeroAutoSlide();
}

startHeroAutoSlide();

/* ==========================================================
   2. HORIZONTAL SLIDER KONTEN
   ========================================================== */
function scrollSlider(sliderId, direction) {
  const slider = document.getElementById(sliderId);
  if (!slider) return;

  const scrollAmount = slider.clientWidth * 0.75 * direction;
  slider.scrollBy({
    left: scrollAmount,
    behavior: "smooth",
  });
}

// Global expose agar bisa dipanggil dari inline HTML
window.scrollSlider = scrollSlider;

/* ==========================================================
   3. PENCARIAN REALTIME (SEARCH FILTER)
   ========================================================== */
const searchInput = document.getElementById("animeSearchInput");
const allAnimeCards = document.querySelectorAll(".anime-card");

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();

    allAnimeCards.forEach((card) => {
      const title = (card.getAttribute("data-title") || "").toLowerCase();
      const genre = (card.getAttribute("data-genre") || "").toLowerCase();

      if (title.includes(query) || genre.includes(query)) {
        card.style.display = "";
        card.style.animation = "fadeIn 0.3s ease";
      } else {
        card.style.display = "none";
      }
    });
  });
}

/* ==========================================================
   4. FILTER GENRE
   ========================================================== */
const genreChips = document.querySelectorAll(".genre-chip");
const genreDropdownItems = document.querySelectorAll(".genre-item");

function applyGenreFilter(selectedGenre) {
  // Update state active pada chips
  genreChips.forEach((chip) => {
    if (chip.getAttribute("data-genre").toLowerCase() === selectedGenre.toLowerCase()) {
      chip.classList.add("active");
    } else {
      chip.classList.remove("active");
    }
  });

  // Filter kartu anime
  allAnimeCards.forEach((card) => {
    const cardGenre = card.getAttribute("data-genre") || "";
    if (
      selectedGenre === "all" ||
      cardGenre.toLowerCase().includes(selectedGenre.toLowerCase())
    ) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}

genreChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const genre = chip.getAttribute("data-genre");
    applyGenreFilter(genre);
  });
});

genreDropdownItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    const genre = item.getAttribute("data-genre");
    applyGenreFilter(genre);
  });
});