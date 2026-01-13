// ---------------- Sidebar Toggle ----------------
const hamburger = document.getElementById("hamburger");
const sidebar = document.querySelector(".sidebar__content");

hamburger.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

// ---------------- Skill Bar Animation ----------------
const skillBars = document.querySelectorAll(".skill__percent__box div");

function animateSkills() {
  skillBars.forEach(bar => {
    const width = bar.getAttribute("data-width");
    bar.style.width = width + "%";
  });
}

// Animate when skills section is visible
window.addEventListener("scroll", () => {
  const skillsSection = document.getElementById("skills");
  const rect = skillsSection.getBoundingClientRect();
  if(rect.top < window.innerHeight - 100) {
    animateSkills();
  }
});

// ---------------- Scroll Fade-in Animations ----------------
const faders = document.querySelectorAll(".fade-in");

const appearOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll){
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    appearOnScroll.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

// ---------------- Password Creature Interaction ----------------
const passwordInput = document.getElementById("password");
passwordInput.addEventListener("focus", () => {
  document.querySelector(".hero__illustration img").style.transform = "rotateY(180deg)";
});
passwordInput.addEventListener("blur", () => {
  document.querySelector(".hero__illustration img").style.transform = "rotateY(0deg)";
});
