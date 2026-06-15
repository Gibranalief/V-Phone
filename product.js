const announcementMessages = [
  "🔥 Big Discount! Up to 30% off on selected smartphones 🔥",
  "🎉 Free shipping on all orders over Rp 5.000.000 🎉",
  "🕒 Limited time offer: Extra 10% off with code VPHONE10 🕒",
];

let currentAnnouncement = 0;
const announcementText = document.getElementById("announcement-text");

setInterval(() => {
  currentAnnouncement = (currentAnnouncement + 1) % announcementMessages.length;
  announcementText.style.opacity = 0;
  setTimeout(() => {
    announcementText.textContent = announcementMessages[currentAnnouncement];
    announcementText.style.opacity = 1;
  }, 500);
}, 6000);

document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector("header");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  hamburger.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
  });

  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");
  const noResults = document.querySelector(".no-results");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      filterButtons.forEach((btn) => btn.classList.remove("active"));

      this.classList.add("active");

      const filterCategory = this.getAttribute("data-category");

      let visibleProducts = 0;

      productCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");

        if (filterCategory === "all" || cardCategory === filterCategory) {
          card.style.display = "block";
          visibleProducts++;
        } else {
          card.style.display = "none";
        }
      });

      if (visibleProducts === 0) {
        noResults.style.display = "block";
      } else {
        noResults.style.display = "none";
      }
    });
  });

  const buyButtons = document.querySelectorAll(".buy-btn");
  buyButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const productName =
        this.closest(".product-card").querySelector("h3").textContent;
      const productPrice =
        this.closest(".product-card").querySelector(
          ".product-price"
        ).textContent;

      alert(
        `Thank you for your interest in ${productName} (${productPrice})! This would redirect to the checkout page.`
      );
    });
  });

  function animateOnScroll() {
    const elements = document.querySelectorAll(".product-card");

    elements.forEach((element) => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.3;

      if (elementPosition < screenPosition) {
        element.style.opacity = "1";
        element.style.transform = "translateY(0)";
      }
    });
  }

  document.querySelectorAll(".product-card").forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(20px)";
    element.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  });

  window.addEventListener("scroll", animateOnScroll);
  animateOnScroll();

  const tableRows = document.querySelectorAll(".comparison-table tbody tr");
  tableRows.forEach((row) => {
    row.addEventListener("mouseenter", function () {
      this.style.backgroundColor = "#e6f2ff";
    });

    row.addEventListener("mouseleave", function () {
      this.style.backgroundColor = "";
    });
  });

  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.placeholder = "Search products...";
  searchInput.className = "product-search";
  searchInput.style.padding = "10px";
  searchInput.style.width = "100%";
  searchInput.style.marginBottom = "20px";
  searchInput.style.borderRadius = "5px";
  searchInput.style.border = "1px solid #ddd";

  const filterContainer = document.querySelector(".filter-container");
  filterContainer.appendChild(searchInput);

  searchInput.addEventListener("input", function () {
    const searchTerm = this.value.toLowerCase();
    let visibleProducts = 0;

    productCards.forEach((card) => {
      const productName = card.querySelector("h3").textContent.toLowerCase();
      const productDescription = card
        .querySelector(".product-description")
        .textContent.toLowerCase();

      if (
        productName.includes(searchTerm) ||
        productDescription.includes(searchTerm)
      ) {
        card.style.display = "block";
        visibleProducts++;
      } else {
        card.style.display = "none";
      }
    });

    if (visibleProducts === 0) {
      noResults.style.display = "block";
    } else {
      noResults.style.display = "none";
    }
  });
});
