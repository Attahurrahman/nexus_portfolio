/* =========================
   MOBILE NAVIGATION TOGGLE
========================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
// if (menuToggle && navLinks){ 
menuToggle.addEventListener("click", () => 
    {
  navLinks.classList.toggle("show");
});


/* =========================
   CLOSE MENU ON LINK CLICK
========================= */

const navItems = navLinks.querySelectorAll("a");

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

/* =========================
   STICKY HEADER SHADOW
========================= */

const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
  } else {
    header.style.boxShadow = "none";
  }
});

/* =========================
   SIMPLE CTA BUTTON ANIMATION
========================= */

const buttons = document.querySelectorAll(".btn");

buttons.forEach((btn) => {
  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "translateY(-2px)";
    btn.style.transition = "transform 0.2s ease";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translateY(0)";
  });
});
