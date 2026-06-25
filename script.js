// ── Mobile menu ──
const btn = document.getElementById("menuBtn");
const drawer = document.getElementById("drawer");
btn.addEventListener("click", function () {
  const open = drawer.classList.toggle("open");
  btn.textContent = open ? "[close]" : "[menu]";
});
function closeMenu() {
  drawer.classList.remove("open");
  btn.textContent = "[menu]";
}

// ── Footer year ──
document.getElementById("year").textContent = new Date().getFullYear();

// ── Scroll-spy nav highlighting ──
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav__links a");

function setActiveLink() {
  let current = "";
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom > 120) {
      current = section.id;
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}
window.addEventListener("scroll", setActiveLink);
setActiveLink();

// ── Fade-in on scroll (cards, panels) ──
const animatedSelectors = [
  ".info-card",
  ".edu-card",
  ".exp-card",
  ".skill-panel",
  ".project-card",
  ".certs-grid",
  ".contact__status-box",
  ".contact__text",
];
const animatedEls = document.querySelectorAll(animatedSelectors.join(","));
animatedEls.forEach((el) => el.classList.add("fade-in"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in--visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
animatedEls.forEach((el) => observer.observe(el));

// ── Animate skill bars when visible ──
const skillFills = document.querySelectorAll(".skill-bar__fill");
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        fill.style.width = fill.dataset.width + "%";
        skillObserver.unobserve(fill);
      }
    });
  },
  { threshold: 0.4 }
);
skillFills.forEach((fill) => {
  fill.style.width = "0%";
  skillObserver.observe(fill);
});

// ── Back to top button ──
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ── Contact form -> open WhatsApp with prefilled message ──
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  const msg = document.getElementById("contactMsg").value.trim();
  if (!name || !msg) return;

  const text = encodeURIComponent(
    `Hi Benjamin, my name is ${name}.\n\n${msg}`
  );
  window.open(`https://wa.me/250792828335?text=${text}`, "_blank");
  contactForm.reset();
});
