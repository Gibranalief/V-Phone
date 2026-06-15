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
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");
  let currentSlide = 0;
  let slideInterval;

  function initSlider() {
    slides.forEach((slide) => slide.classList.remove("active"));
    slides[currentSlide].classList.add("active");

    dots.forEach((dot) => dot.classList.remove("active"));
    dots[currentSlide].classList.add("active");
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    initSlider();
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    initSlider();
  }

  function startSlideInterval() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  prevBtn?.addEventListener("click", () => {
    prevSlide();
    clearInterval(slideInterval);
    startSlideInterval();
  });

  nextBtn?.addEventListener("click", () => {
    nextSlide();
    clearInterval(slideInterval);
    startSlideInterval();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", function () {
      currentSlide = parseInt(this.getAttribute("data-index"));
      initSlider();
      clearInterval(slideInterval);
      startSlideInterval();
    });
  });

  initSlider();
  startSlideInterval();

  const buyButtons = document.querySelectorAll(".buy-btn");
  buyButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const productName =
        this.closest(".product-card").querySelector("h3").textContent;
      alert(
        `Thank you for your interest in ${productName}! This would redirect to the checkout page.`
      );
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  function animateOnScroll() {
    const elements = document.querySelectorAll(".product-card, .feature-card");
    elements.forEach((element) => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.3;
      if (elementPosition < screenPosition) {
        element.style.opacity = "1";
        element.style.transform = "translateY(0)";
      }
    });
  }

  document
    .querySelectorAll(".product-card, .feature-card")
    .forEach((element) => {
      element.style.opacity = "0";
      element.style.transform = "translateY(20px)";
      element.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    });

  window.addEventListener("scroll", animateOnScroll);
  animateOnScroll();
});
