/* ============================================================
   Dr. Aanya Mehta — Demo Portfolio
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById("navToggle");
  var mobileNav = document.getElementById("mobileNav");

  function closeMobileNav() {
    navToggle.classList.remove("is-open");
    mobileNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = mobileNav.classList.toggle("is-open");
      navToggle.classList.toggle("is-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileNav);
    });
  }

  /* ---------- Sticky header shrink shadow ---------- */
  var header = document.getElementById("siteHeader");
  var lastScroll = 0;
  window.addEventListener(
    "scroll",
    function () {
      var y = window.scrollY;
      if (header) {
        header.style.boxShadow = y > 12 ? "0 1px 0 rgba(27,33,41,.06)" : "none";
      }
      lastScroll = y;
    },
    { passive: true }
  );

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal-up");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---------- Broken image fallback ---------- */
  document.querySelectorAll("img[data-fallback-label]").forEach(function (img) {
    img.addEventListener("error", function handleError() {
      img.removeEventListener("error", handleError);
      var wrap = document.createElement("div");
      wrap.className = "img-fallback";
      wrap.textContent = img.getAttribute("data-fallback-label") || "Demo Image";
      if (img.parentNode) {
        img.parentNode.replaceChild(wrap, img);
      }
    });
  });

  /* ---------- Demo contact toast ---------- */
  var toast = document.getElementById("toast");
  var toastTimer = null;

  var demoMessages = {
    call: "Demo contact — this fictional number is used for illustration only.",
    whatsapp: "Demo contact — WhatsApp link uses fictional clinic details.",
    email: "Demo contact — no real appointment will be created.",
    instagram: "Demo profile — no real Instagram account is linked.",
    directions: "Demo location — Sector 17, Chandigarh is illustrative only."
  };

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  document.querySelectorAll("[data-demo-contact]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      var type = el.getAttribute("data-demo-contact");
      var message = demoMessages[type] || "This is a demo detail, for illustration only.";

      if (type === "instagram" || type === "directions" || type === "whatsapp") {
        e.preventDefault();
        showToast(message);
        return;
      }
      // call / email: let the native tel: / mailto: action proceed, just inform
      showToast(message);
    });
  });

  /* ---------- Smooth-scroll offset for sticky header on in-page links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var headerH = header ? header.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.pageYOffset - headerH - 12;
      window.scrollTo({ top: top, behavior: "smooth" });
      history.replaceState(null, "", id);
    });
  });
})();
