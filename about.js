const announcementMessages = [
  "🔥 Big Discount! Up to 30% off on selected smartphones 🔥",
  "🎉 Free shipping on all orders over Rp 5.000.000 🎉",
  "🕒 Limited time offer: Extra 10% off with code VPHONE10 🕒",
];

let currentAnnouncement = 0;
const announcementText = document.getElementById("announcement-text");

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

setInterval(() => {
  currentAnnouncement = (currentAnnouncement + 1) % announcementMessages.length;
  announcementText.style.opacity = 0;
  setTimeout(() => {
    announcementText.textContent = announcementMessages[currentAnnouncement];
    announcementText.style.opacity = 1;
  }, 500);
}, 6000);

document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  hamburger?.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  const sections = document.querySelectorAll("section");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    {
      threshold: 0.1,
    }
  );

  sections.forEach((section) => {
    section.classList.add("fade-in");
    observer.observe(section);
  });
});
