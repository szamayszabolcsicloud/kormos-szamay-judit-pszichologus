document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");

  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("is-active");
      siteNav.classList.toggle("is-open");
    });

    siteNav.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.classList.remove("is-active");
        siteNav.classList.remove("is-open");
      });
    });
  }

  document.querySelectorAll("[data-expand]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.expand);
      if (!target) return;

      const isOpen = target.classList.toggle("is-open");
      btn.textContent = isOpen
        ? btn.dataset.collapseText
        : btn.dataset.expandText;
    });
  });

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    const feedback = document.getElementById("form-feedback");
    const submitBtn = document.getElementById("form-submit-btn");
    const FORM_ENDPOINT =
      "https://formsubmit.co/ajax/pszichologus.szamayjudit@gmail.com";

    const showFeedback = (message, type) => {
      if (!feedback) return;
      feedback.textContent = message;
      feedback.className = `form-feedback form-feedback--${type}`;
      feedback.hidden = false;
    };

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      if (contactForm.querySelector("#honey")?.value) return;

      const formData = new FormData(contactForm);
      formData.append("_subject", "Jelentkezés – Weboldal üzenet");
      formData.append("_captcha", "false");
      formData.append("_template", "table");
      formData.append("_replyto", formData.get("email") || "");

      submitBtn.disabled = true;
      submitBtn.textContent = "Küldés...";
      if (feedback) feedback.hidden = true;

      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });

        const result = await response.json();

        if (response.ok && result.success === "true") {
          showFeedback(
            "Köszönöm az üzeneted! Hamarosan felveszem veled a kapcsolatot.",
            "success"
          );
          contactForm.reset();
        } else {
          throw new Error(result.message || "Ismeretlen hiba");
        }
      } catch {
        showFeedback(
          "Sajnos nem sikerült elküldeni az üzenetet. Kérlek, írj emailt vagy hívj telefonon.",
          "error"
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Üzenet küldése";
      }
    });
  }

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  document
    .querySelectorAll(
      ".service-card, .process-step, .pricing-card, .about-photo-wrap, .detail-block"
    )
    .forEach((el) => {
      el.classList.add("reveal");
      revealObserver.observe(el);
    });
});
