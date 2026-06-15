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

const messages = [
  "🔥 Buy One Get One Free!",
  "🚚 Free Shipping This Week!",
  "💰 Extra 10% Off for Members!",
  "🎁 Free Gift With Every Purchase!",
];

let index = 0;
const rotator = document.getElementById("promo-rotator");

setInterval(() => {
  rotator.style.opacity = 0;
  setTimeout(() => {
    index = (index + 1) % messages.length;
    rotator.textContent = messages[index];
    rotator.style.opacity = 1;
  }, 500);
}, 3000);

document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  hamburger.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
  });

  const promoCards = document.querySelectorAll(".promo-card");

  promoCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-15px)";
      this.style.boxShadow = "0 15px 30px rgba(0, 0, 0, 0.15)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(-10px)";
      this.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.1)";
    });
  });

  const programCards = document.querySelectorAll(".program-card");

  programCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-15px)";
      this.style.boxShadow = "0 15px 30px rgba(0, 0, 0, 0.15)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
      this.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.05)";
    });
  });

  const newsletterForm = document.querySelector(".newsletter-form");

  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const emailInput = this.querySelector('input[type="email"]');
    const email = emailInput.value;

    if (validateEmail(email)) {
      emailInput.value = "";
      alert("Thank you for subscribing to our newsletter!");
    } else {
      alert("Please enter a valid email address.");
    }
  });

  function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  }

  const promoButtons = document.querySelectorAll(".promo-btn");

  promoButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();

      const promoTitle =
        this.closest(".promo-card").querySelector("h3").textContent;
      alert(
        `You clicked on the "${promoTitle}" promotion. This would take you to a detailed page about this offer.`
      );
    });
  });

  const joinButton = document.querySelector(".join-btn");

  joinButton.addEventListener("click", function (e) {
    e.preventDefault();

    alert(
      "Thank you for your interest in V-Phone Premium Membership! This would take you to the membership registration page."
    );
  });

  const programLinks = document.querySelectorAll(".program-link");

  programLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const programTitle =
        this.closest(".program-card").querySelector("h3").textContent;
      alert(
        `You clicked on the "${programTitle}" program. This would take you to a detailed page about this program.`
      );
    });
  });

  function animateOnScroll() {
    const elements = document.querySelectorAll(
      ".promo-card, .program-card, .benefits-list li"
    );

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
    .querySelectorAll(".promo-card, .program-card, .benefits-list li")
    .forEach((element) => {
      element.style.opacity = "0";
      element.style.transform = "translateY(20px)";
      element.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    });

  window.addEventListener("scroll", animateOnScroll);
  animateOnScroll();

  const countdownContainer = document.createElement("div");
  countdownContainer.className = "countdown-container";
  countdownContainer.style.backgroundColor = "#e63946";
  countdownContainer.style.color = "white";
  countdownContainer.style.padding = "15px";
  countdownContainer.style.textAlign = "center";
  countdownContainer.style.marginBottom = "30px";
  countdownContainer.style.borderRadius = "10px";

  const countdownTitle = document.createElement("h3");
  countdownTitle.textContent = "Flash Week Sale Ends In:";
  countdownTitle.style.marginBottom = "10px";

  const countdownTimer = document.createElement("div");
  countdownTimer.className = "countdown-timer";
  countdownTimer.style.display = "flex";
  countdownTimer.style.justifyContent = "center";
  countdownTimer.style.gap = "15px";
  countdownTimer.style.fontSize = "1.5rem";
  countdownTimer.style.fontWeight = "bold";

  countdownContainer.appendChild(countdownTitle);
  countdownContainer.appendChild(countdownTimer);

  const promoGrid = document.querySelector(".promo-grid");
  promoGrid.parentNode.insertBefore(countdownContainer, promoGrid);

  const countdownDate = new Date();
  countdownDate.setDate(countdownDate.getDate() + 14);

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownTimer.innerHTML = `
            <div>${days}<span style="font-size: 0.8rem; display: block; font-weight: normal;">Days</span></div>
            <div>${hours}<span style="font-size: 0.8rem; display: block; font-weight: normal;">Hours</span></div>
            <div>${minutes}<span style="font-size: 0.8rem; display: block; font-weight: normal;">Minutes</span></div>
            <div>${seconds}<span style="font-size: 0.8rem; display: block; font-weight: normal;">Seconds</span></div>
        `;

    if (distance < 0) {
      clearInterval(countdownInterval);
      countdownTimer.innerHTML = "Offer Expired";
    }
  }

  updateCountdown();
  const countdownInterval = setInterval(updateCountdown, 1000);
});
