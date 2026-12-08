/* ==========================================================
   Prudhvi Nalla — Portfolio interactions
   ========================================================== */

/* ----------------------------------------------------------
   OPTIONAL LINKS
   Buttons only appear when a valid URL is filled in below.
   Leave a value as "" to keep that button hidden.
   ---------------------------------------------------------- */
const PROJECT_LINKS = {
  phishing:  { github: "https://github.com/nallaprudhvi/phising-detection", demo: "" },
  cattle:    { github: "https://github.com/nallaprudhvi/An-Edge-AI-Powered-Health-Monitoring-System-for-Dairy-Cattle", demo: "" },
  placement: { github: "https://github.com/nallaprudhvi/Placement-Preparation-Portal", demo: "" },
  crud:      { github: "https://github.com/nallaprudhvi/PHP-CRUD-Web-Application-with-Authentication", demo: "" }
};

const CERTIFICATE_LINKS = {
  schmersal:  "https://drive.google.com/file/d/1XgZhBOJItQG3j8p1xAICtia6tUuc4Bly/view",
  apexplanet: "https://drive.google.com/file/d/1crYnPwhpC7F_eq0p4H90AYODblGYR_Z7/view",
  icei:       "https://drive.google.com/file/d/1VKsRu5wsFCgZsWF0tn1R9xRAM4ydZyG0/view"
};

const CONTACT_EMAIL = "nallaprudhvi16@gmail.com";

document.documentElement.classList.add("js");

(function () {
  "use strict";

  const isValidUrl = (value) => {
    try {
      const u = new URL(value);
      return u.protocol === "https:" || u.protocol === "http:";
    } catch (_) {
      return false;
    }
  };

  const svgIcon = (id) =>
    `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Profile image fallback ---------- */
  const avatar = document.getElementById("avatar");
  const profileImg = document.getElementById("profileImg");
  if (avatar && profileImg) {
    const showPhoto = () => avatar.classList.add("has-photo");
    const hidePhoto = () => profileImg.remove();
    if (profileImg.complete) {
      profileImg.naturalWidth > 0 ? showPhoto() : hidePhoto();
    } else {
      profileImg.addEventListener("load", showPhoto);
      profileImg.addEventListener("error", hidePhoto);
    }
  }

  /* ---------- Render optional project / certificate links ---------- */
  document.querySelectorAll("[data-project]").forEach((card) => {
    const links = PROJECT_LINKS[card.dataset.project] || {};
    const slot = card.querySelector("[data-links]");
    if (!slot) return;
    if (isValidUrl(links.github)) {
      slot.insertAdjacentHTML(
        "beforeend",
        `<a class="btn btn-outline btn-sm" href="${links.github}" target="_blank" rel="noopener noreferrer">${svgIcon("i-github")} GitHub</a>`
      );
    }
    if (isValidUrl(links.demo)) {
      slot.insertAdjacentHTML(
        "beforeend",
        `<a class="btn btn-primary btn-sm" href="${links.demo}" target="_blank" rel="noopener noreferrer">${svgIcon("i-external")} Live Demo</a>`
      );
    }
  });

  document.querySelectorAll("[data-cert]").forEach((slot) => {
    const url = CERTIFICATE_LINKS[slot.dataset.cert];
    if (isValidUrl(url)) {
      slot.innerHTML = `<a class="btn btn-outline btn-sm" href="${url}" target="_blank" rel="noopener noreferrer">${svgIcon("i-award")} View Certificate</a>`;
    }
  });

  /* ---------- Header: scrolled state ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");

  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (menu.classList.contains("open") && !menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });
  window.matchMedia("(min-width: 861px)").addEventListener("change", () => setMenu(false));

  /* ---------- Active nav link on scroll ---------- */
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = navLinks
    .map((l) => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((l) =>
              l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id)
            );
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  revealEls.forEach((el) => {
    // Stagger siblings inside grids/lists slightly
    const siblings = el.parentElement ? [...el.parentElement.children].filter((c) => c.classList.contains("reveal")) : [];
    const i = siblings.indexOf(el);
    if (i > 0) el.style.setProperty("--d", Math.min(i, 5) * 90 + "ms");
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Interactive skill cards (cursor spotlight) ---------- */
  document.querySelectorAll(".skill-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  /* ---------- Contact form (mailto) ---------- */
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");

  const fields = {
    name: { el: document.getElementById("name"), err: document.getElementById("nameError"), msg: "Please enter your name." },
    email: { el: document.getElementById("email"), err: document.getElementById("emailError"), msg: "Please enter a valid email address." },
    message: { el: document.getElementById("message"), err: document.getElementById("messageError"), msg: "Please write a message." }
  };

  const validate = (key) => {
    const f = fields[key];
    const value = f.el.value.trim();
    let ok = value.length > 0;
    if (key === "email") ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    f.el.closest(".field").classList.toggle("invalid", !ok);
    f.el.setAttribute("aria-invalid", String(!ok));
    f.err.textContent = ok ? "" : f.msg;
    return ok;
  };

  Object.keys(fields).forEach((k) => {
    fields[k].el.addEventListener("blur", () => validate(k));
    fields[k].el.addEventListener("input", () => {
      if (fields[k].el.closest(".field").classList.contains("invalid")) validate(k);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const allValid = Object.keys(fields).map(validate).every(Boolean);
    if (!allValid) {
      const firstBad = Object.values(fields).find((f) => f.el.getAttribute("aria-invalid") === "true");
      if (firstBad) firstBad.el.focus();
      return;
    }

    const name = fields.name.el.value.trim();
    const email = fields.email.el.value.trim();
    const message = fields.message.el.value.trim();

    const subject = `Portfolio enquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    note.textContent = "Opening your email app…";
    window.location.href = href;
    setTimeout(() => {
      note.textContent = `If nothing opened, please email me directly at ${CONTACT_EMAIL}.`;
    }, 1800);
  });
})();
