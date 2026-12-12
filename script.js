/* ==========================================================================
   Stackhouse — script.js
   Plain JavaScript. No libraries.

   EDIT EVERYTHING IN ONE PLACE:
   - Business name, phone, email, website URL, areas and services: CONFIG below.
   - Package prices: CONFIG.prices below.
   - Projects and card text: index.html.
   - Page titles and descriptions: the <head> of each HTML page.
   ========================================================================== */

const CONFIG = {
  /* ---------- SITE ADDRESS: CHANGE THIS ONE VALUE ONLY ----------
     The final domain, with no trailing slash. Every canonical tag, Open Graph
     tag and JSON-LD address in the HTML files must match this value. */
  BASE_URL: "https://stackhouse.vishnuanilkumar.in",

  businessName: "Stackhouse",

  // Phone shown on the page
  phoneDisplay: "+91 62384 40260",

  // Phone used for tel: links (country code, no spaces)
  phoneTel: "+916238440260",

  // WhatsApp number: country code + number, digits only, no + and no spaces
  whatsappNumber: "916238440260",

  email: "stackhouse.enquiry@gmail.com",
  location: "Kochi, Kerala, India",

  // Service-area business: no public street address is shown anywhere
  servingNote: "Serving all of India from Kochi, Kerala",


  // Areas served, exactly as used in the schema on the home page
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "City", name: "Kochi" },
    { "@type": "City", name: "Ernakulam" },
    { "@type": "City", name: "Edappally" },
    { "@type": "City", name: "Kakkanad" },
    { "@type": "City", name: "Aluva" },
    { "@type": "City", name: "Thrippunithura" },
    { "@type": "City", name: "Cheranallur" },
    { "@type": "City", name: "Fort Kochi" },
    { "@type": "City", name: "Kalamassery" },
    { "@type": "City", name: "Thiruvananthapuram" },
    { "@type": "City", name: "Kozhikode" },
    { "@type": "City", name: "Thrissur" },
    { "@type": "City", name: "Bengaluru" },
    { "@type": "City", name: "Chennai" },
    { "@type": "City", name: "Hyderabad" },
    { "@type": "City", name: "Mumbai" },
    { "@type": "City", name: "Pune" },
    { "@type": "City", name: "New Delhi" },
    { "@type": "City", name: "Kolkata" },
    { "@type": "City", name: "Ahmedabad" },
    { "@type": "City", name: "Jaipur" },
    { "@type": "AdministrativeArea", name: "Kerala, India" },
    { "@type": "Country", name: "Germany" },
    { "@type": "Country", name: "United Kingdom" }
  ],

  // Services, in the same order as the home page and schema
  services: [
    "Website design",
    "Ecommerce websites",
    "WhatsApp enquiry integration",
    "Google Business Profile setup",
    "Local SEO",
    "Website hosting and maintenance",
    "Secure websites (SSL, backups, hardening)"
  ],

  // Add social profile URLs here (Facebook, Instagram, LinkedIn, Google Business Profile)
  socialProfiles: [],

  defaultMessage: "Hi Stackhouse, I'd like a website for my business.",

  // ---------- PRICES: change these three numbers only ----------
  prices: {
    starter: 3599,
    business: 10999,
    growth: 17999
  },
  currency: "₹"
};

/* ---------- Schema sync: keeps home JSON-LD NAP in step with CONFIG ---------- */
function syncSchema() {
  const node = document.getElementById("business-schema");
  if (!node) return;
  try {
    const data = JSON.parse(node.textContent);
    const graph = data["@graph"] || [data];
    const business = graph.find(function (item) {
      return item["@type"] === "ProfessionalService" || item["@type"] === "LocalBusiness";
    });
    if (!business) return;
    business.name = CONFIG.businessName;
    business.url = CONFIG.BASE_URL + "/";
    business.telephone = CONFIG.phoneTel;
    business.email = CONFIG.email;
    business.areaServed = CONFIG.areaServed;
    business.sameAs = CONFIG.socialProfiles;
    node.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    // Leave the static schema in place if it cannot be read.
  }
}

/* ---------- WhatsApp helper ---------- */
function waLink(message) {
  return "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(message);
}

/* ---------- Fill contact details from CONFIG ---------- */
function applyConfig() {
  // Every WhatsApp button. data-wa holds the pre-filled message.
  document.querySelectorAll("a[data-wa]").forEach(function (link) {
    link.href = waLink(link.getAttribute("data-wa") || CONFIG.defaultMessage);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  // Floating button and footer link have no data-wa message: add the default.
  document.querySelectorAll(".wa-float, .footer-contact a[href*='wa.me']").forEach(function (link) {
    if (!link.hasAttribute("data-wa")) {
      link.href = waLink(CONFIG.defaultMessage);
    }
  });

  // Phone and email links, and their visible text.
  document.querySelectorAll("a[href^='tel:']").forEach(function (link) {
    link.href = "tel:" + CONFIG.phoneTel;
  });
  document.querySelectorAll("a[href^='mailto:']").forEach(function (link) {
    link.href = "mailto:" + CONFIG.email;
  });
  document.querySelectorAll("[data-phone]").forEach(function (el) {
    el.textContent = CONFIG.phoneDisplay;
  });
  document.querySelectorAll("[data-email]").forEach(function (el) {
    el.textContent = CONFIG.email;
  });

  // Prices. Format uses Indian digit grouping (1,25,000).
  const numberFormat = new Intl.NumberFormat("en-IN");
  document.querySelectorAll("[data-price]").forEach(function (el) {
    const key = el.getAttribute("data-price");
    if (Object.prototype.hasOwnProperty.call(CONFIG.prices, key)) {
      el.textContent = numberFormat.format(CONFIG.prices[key]);
    }
  });
}

/* ---------- Current year ---------- */
function setYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

/* ---------- Mobile menu ---------- */
function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
  }

  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Close after choosing a link
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.matchMedia("(max-width: 899px)").matches) setMenu(false);
    });
  });

  // Close on Escape
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });

  // Close on a click outside the header
  document.addEventListener("pointerdown", function (event) {
    if (toggle.getAttribute("aria-expanded") !== "true") return;
    if (!event.target.closest(".site-header") && !event.target.closest("#site-nav")) {
      setMenu(false);
    }
  });

  // Reset state when the desktop layout starts
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 900) setMenu(false);
  });
}

/* ---------- Header shadow on scroll ---------- */
function initHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const update = function () {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* ---------- Project filter ---------- */
function initFilter() {
  const buttons = Array.from(document.querySelectorAll(".filter-btn"));
  const cards = Array.from(document.querySelectorAll("#work-grid .project-card"));
  const status = document.querySelector(".filter-status");
  if (!buttons.length || !cards.length) return;

  function applyFilter(filter, button) {
    let shown = 0;
    cards.forEach(function (card) {
      const match = filter === "all" || card.getAttribute("data-category") === filter;
      card.hidden = !match;
      if (match) shown += 1;
    });

    buttons.forEach(function (btn) {
      const active = btn === button;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (status) {
      const label = button.textContent.trim();
      status.textContent = "Showing " + shown + (shown === 1 ? " project" : " projects") +
        (filter === "all" ? "." : " in " + label + ".");
    }
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.getAttribute("data-filter"), button);
    });
  });
}

/* ---------- FAQ accordion: only one answer open ---------- */
function initFaq() {
  const items = Array.from(document.querySelectorAll(".faq-item"));
  items.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      items.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const elements = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });

  elements.forEach(function (el) { observer.observe(el); });
}

/* ---------- Active navigation link on scroll ---------- */
function initScrollSpy() {
  const links = Array.from(document.querySelectorAll(".nav-list a[href^='#']"));
  if (!links.length || !("IntersectionObserver" in window)) return;

  const map = new Map();
  links.forEach(function (link) {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) map.set(target, link);
  });

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (link) { link.classList.remove("is-active"); });
      const active = map.get(entry.target);
      if (active) active.classList.add("is-active");
    });
  }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });

  map.forEach(function (link, section) { observer.observe(section); });
}

/* ---------- Contact form: validate, then open WhatsApp ---------- */
function initForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const fields = {
    name: form.querySelector("#name"),
    phone: form.querySelector("#phone"),
    businessType: form.querySelector("#business-type"),
    message: form.querySelector("#message")
  };
  const status = document.getElementById("form-status");

  // Connect each field to its error message
  Object.keys(fields).forEach(function (key) {
    const field = fields[key];
    const error = document.getElementById(key + "-error");
    if (!field || !error) return;
    field.setAttribute("aria-describedby", error.id);
    field.addEventListener("input", function () {
      if (field.getAttribute("aria-invalid") === "true") {
        field.removeAttribute("aria-invalid");
        error.textContent = "";
      }
    });
    field.addEventListener("change", function () {
      if (field.getAttribute("aria-invalid") === "true") {
        field.removeAttribute("aria-invalid");
        error.textContent = "";
      }
    });
  });

  function setError(field, message) {
    if (!field) return;
    field.setAttribute("aria-invalid", "true");
    const error = document.getElementById(field.id + "-error");
    if (error) error.textContent = message;
  }

  function digitsOnly(value) {
    return value.replace(/[^\d]/g, "");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let firstInvalid = null;
    const name = fields.name.value.trim();
    const phoneRaw = fields.phone.value.trim();
    const phoneDigits = digitsOnly(phoneRaw);
    const businessType = fields.businessType.value;
    const message = fields.message.value.trim();

    // Name: at least 2 characters
    if (name.length < 2) {
      setError(fields.name, "Please enter your name.");
      firstInvalid = firstInvalid || fields.name;
    }

    // Phone: 10 to 13 digits, with or without a country code
    if (phoneDigits.length < 10 || phoneDigits.length > 13) {
      setError(fields.phone, "Enter a valid phone number with 10 digits.");
      firstInvalid = firstInvalid || fields.phone;
    }

    // Business type must be chosen
    if (!businessType) {
      setError(fields.businessType, "Please choose your business type.");
      firstInvalid = firstInvalid || fields.businessType;
    }

    // Message: optional, but if given it should be useful
    if (message.length > 0 && message.length < 5) {
      setError(fields.message, "Please add a little more detail, or leave this empty.");
      firstInvalid = firstInvalid || fields.message;
    }

    if (firstInvalid) {
      if (status) {
        status.textContent = "Please check the highlighted fields.";
        status.setAttribute("data-state", "error");
      }
      firstInvalid.focus();
      return;
    }

    const lines = [
      CONFIG.defaultMessage,
      "",
      "Name: " + name,
      "Phone: " + phoneRaw,
      "Business type: " + businessType
    ];
    if (message) lines.push("Message: " + message);

    const url = waLink(lines.join("\n"));
    const opened = window.open(url, "_blank", "noopener,noreferrer");

    if (status) {
      status.textContent = "";
      status.removeAttribute("data-state");
      const strong = document.createElement("span");
      strong.textContent = opened
        ? "Opening WhatsApp with your details. "
        : "Your browser blocked the new tab. ";
      const fallback = document.createElement("a");
      fallback.href = url;
      fallback.target = "_blank";
      fallback.rel = "noopener noreferrer";
      fallback.textContent = "Tap here to open WhatsApp";
      status.appendChild(strong);
      status.appendChild(fallback);
      status.appendChild(document.createTextNode("."));
      status.setAttribute("data-state", "success");
    }

    if (!opened) window.location.href = url;
  });
}

/* ---------- Start ---------- */
document.addEventListener("DOMContentLoaded", function () {
  applyConfig();
  syncSchema();
  setYear();
  initMenu();
  initHeader();
  initFilter();
  initFaq();
  initReveal();
  initScrollSpy();
  initForm();
});
