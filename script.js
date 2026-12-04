// Muhammad Arham Portfolio - beginner-friendly JavaScript
const CONTACT_EMAIL = "arhamlodhi3435@gmail.com";

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const servicesNavItem = document.getElementById("servicesNavItem");
const servicesToggle = document.getElementById("servicesToggle");
const servicesDropdown = document.getElementById("servicesDropdown");

function closeMobileMenu() {
  if (!navToggle || !navLinks) return;
  navLinks.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open menu");
}

function setServicesOpen(isOpen) {
  if (!servicesNavItem || !servicesToggle) return;
  servicesNavItem.classList.toggle("open", isOpen);
  servicesToggle.setAttribute("aria-expanded", String(isOpen));
}

function closeServices() {
  setServicesOpen(false);
}

// Mobile navigation toggle
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    if (!isOpen) closeServices();
  });
}

// Services dropdown: click support, outside click and Escape close it.
if (servicesNavItem && servicesToggle && servicesDropdown) {
  servicesToggle.addEventListener("click", (event) => {
    event.preventDefault();
    setServicesOpen(!servicesNavItem.classList.contains("open"));
  });

  let servicesCloseTimer = null;

  servicesNavItem.addEventListener("mouseenter", () => {
    if (window.matchMedia("(hover: hover) and (min-width: 761px)").matches) {
      window.clearTimeout(servicesCloseTimer);
      setServicesOpen(true);
    }
  });

  servicesNavItem.addEventListener("mouseleave", () => {
    if (window.matchMedia("(hover: hover) and (min-width: 761px)").matches) {
      window.clearTimeout(servicesCloseTimer);
      servicesCloseTimer = window.setTimeout(() => setServicesOpen(false), 220);
    }
  });

  servicesDropdown.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeServices();
      closeMobileMenu();
    });
  });

  document.addEventListener("click", (event) => {
    if (!servicesNavItem.contains(event.target)) closeServices();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeServices();
      closeMobileMenu();
    }
  });
}

// Mobile accordion categories inside the Services dropdown
document.querySelectorAll(".dropdown-category").forEach((category) => {
  const toggle = category.querySelector(".category-toggle");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    const isOpen = category.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
});

// Close the mobile menu after a normal nav link is clicked
if (navLinks) {
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeServices();
      closeMobileMenu();
    });
  });
}

// Reveal sections/cards when they enter the screen
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Project screenshot preview lightbox
const imageModal = document.getElementById("imageModal");
const imageModalImg = document.getElementById("imageModalImg");
const imageModalCaption = document.getElementById("imageModalCaption");
const imageModalClose = document.getElementById("imageModalClose");
let lastFocusedElement = null;

if (imageModal && imageModalImg) {
  const closeImageModal = () => {
    imageModal.classList.remove("open");
    imageModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedElement) lastFocusedElement.focus();
  };

  document.querySelectorAll(".project-view").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      lastFocusedElement = link;
      imageModalImg.src = link.dataset.fullImage || link.href;
      imageModalImg.alt = link.dataset.fullAlt || "Project screenshot";
      if (imageModalCaption) imageModalCaption.textContent = imageModalImg.alt;
      imageModal.classList.add("open");
      imageModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (imageModalClose) imageModalClose.focus();
    });
  });

  imageModal.addEventListener("click", (event) => {
    if (event.target === imageModal) closeImageModal();
  });

  if (imageModalClose) {
    imageModalClose.addEventListener("click", closeImageModal);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && imageModal.classList.contains("open")) {
      closeImageModal();
    }
  });
}

// Contact form: static GitHub Pages workflow.
// It opens Gmail/email with the message ready; the visitor presses send there.
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const serviceRequired = String(formData.get("serviceRequired") || "").trim();
    const budget = String(formData.get("budget") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = encodeURIComponent(`New ${serviceRequired || "project"} enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService Required: ${serviceRequired}\nProject Budget: ${budget || "Not specified"}\n\nMessage:\n${message}`
    );

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${subject}&body=${body}`;
    const opened = window.open(gmailUrl, "_blank");

    if (opened) {
      // Keep the new tab from accessing this page through window.opener.
      opened.opener = null;
    } else {
      // If pop-ups are blocked, fall back to the visitor's default email app.
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    }

    if (formNote) {
      formNote.innerHTML = `Gmail or your email app should open with the message ready. Please press send there to deliver it. If it does not open, email me at <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.`;
    }
  });
}

// Round back-to-top button
const backToTop = document.getElementById("backToTop");
if (backToTop) {
  const toggleBackToTop = () => {
    backToTop.classList.toggle("show", window.scrollY > 350);
  };

  window.addEventListener("scroll", toggleBackToTop, { passive: true });
  toggleBackToTop();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Current year in footer
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
