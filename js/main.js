(function () {
  "use strict";

  var galleryImages = [
    { src: "assets/gallery-01.jpg", alt: "HDPE pipe coils and materials at a project yard" },
    { src: "assets/gallery-02.jpg", alt: "Construction site logistics and heavy materials" },
    { src: "assets/gallery-03.jpg", alt: "Industrial piping and on-site technical coordination" },
    { src: "assets/gallery-04.jpg", alt: "Engineering review and technical documentation on site" },
  ];

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  /* Year in footer */
  var yearEl = $("#year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Mobile navigation + Mangalam products menu */
  var navToggle = $("#navToggle");
  var navWrap = $("#siteNavWrap");
  var dropTrigger = $(".mangalam-nav__drop-trigger");
  var dropPanel = $(".mangalam-nav__dropdown");
  var dropLi = dropTrigger ? dropTrigger.closest(".mangalam-nav__item--dropdown") : null;

  function resetMangalamSubmenu() {
    if (dropLi) dropLi.classList.remove("is-submenu-open");
    if (dropPanel) dropPanel.setAttribute("hidden", "");
    if (dropTrigger) dropTrigger.setAttribute("aria-expanded", "false");
  }

  function setNavOpen(open) {
    if (!navToggle || !navWrap) return;
    navWrap.classList.toggle("is-open", open);
    document.body.classList.toggle("mangalam-nav-open", Boolean(open && window.matchMedia("(max-width: 768px)").matches));
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) {
      navToggle.classList.add("is-open");
    } else {
      navToggle.classList.remove("is-open");
      resetMangalamSubmenu();
    }
  }

  if (navToggle && navWrap) {
    navToggle.addEventListener("click", function () {
      var open = !navWrap.classList.contains("is-open");
      setNavOpen(open);
    });

    $$(".mangalam-nav__list > li:not(.mangalam-nav__item--dropdown) > a", navWrap).forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 768px)").matches) {
          setNavOpen(false);
        }
      });
    });

    $$(".mangalam-nav__dropdown a", navWrap).forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 768px)").matches) {
          setNavOpen(false);
        }
      });
    });

    var mangalamCta = $(".btn--mangalam-cta", navWrap);
    if (mangalamCta) {
      mangalamCta.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 768px)").matches) {
          setNavOpen(false);
        }
      });
    }
  }

  if (dropTrigger && dropPanel && dropLi) {
    dropTrigger.addEventListener("click", function (e) {
      var desktop = window.matchMedia("(min-width: 769px)").matches;
      if (desktop) {
        e.preventDefault();
        if (dropPanel.hasAttribute("hidden")) {
          dropPanel.removeAttribute("hidden");
          dropTrigger.setAttribute("aria-expanded", "true");
        } else {
          dropPanel.setAttribute("hidden", "");
          dropTrigger.setAttribute("aria-expanded", "false");
        }
        return;
      }
      if (!navWrap || !navWrap.classList.contains("is-open")) return;
      e.preventDefault();
      var open = !dropLi.classList.contains("is-submenu-open");
      dropLi.classList.toggle("is-submenu-open", open);
      if (open) {
        dropPanel.removeAttribute("hidden");
      } else {
        dropPanel.setAttribute("hidden", "");
      }
      dropTrigger.setAttribute("aria-expanded", open ? "true" : "false");
    });

    document.addEventListener("click", function (e) {
      if (!window.matchMedia("(min-width: 769px)").matches) return;
      if (!dropTrigger.contains(e.target) && !dropPanel.contains(e.target)) {
        dropPanel.setAttribute("hidden", "");
        dropTrigger.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Hamburger animation */
  if (navToggle) {
    var style = document.createElement("style");
    style.textContent =
      ".nav-toggle.is-open span:nth-child(1){transform:translateY(7px) rotate(45deg);}" +
      ".nav-toggle.is-open span:nth-child(2){opacity:0;}" +
      ".nav-toggle.is-open span:nth-child(3){transform:translateY(-7px) rotate(-45deg);}";
    document.head.appendChild(style);
  }

  window.addEventListener("resize", function () {
    if (window.innerWidth > 768 && navWrap) {
      setNavOpen(false);
    } else if (window.innerWidth <= 768 && navWrap && !navWrap.classList.contains("is-open")) {
      resetMangalamSubmenu();
    }
  });

  /* Product gallery */
  var mainImg = $("#galleryMain");
  var thumbs = $$("[data-gallery-index]");
  var galleryPrev = $("[data-gallery-prev]");
  var galleryNext = $("[data-gallery-next]");
  var galleryIndex = 0;

  function activateThumb(index) {
    thumbs.forEach(function (btn, i) {
      var active = i === index;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function setGalleryIndex(index) {
    var n = galleryImages.length;
    if (!mainImg || n === 0) return;
    galleryIndex = ((index % n) + n) % n;
    mainImg.src = galleryImages[galleryIndex].src;
    mainImg.alt = galleryImages[galleryIndex].alt;
    if (thumbs.length) activateThumb(galleryIndex);
  }

  thumbs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = parseInt(btn.getAttribute("data-gallery-index"), 10);
      if (!isNaN(idx)) setGalleryIndex(idx);
    });
  });

  if (galleryPrev) {
    galleryPrev.addEventListener("click", function () {
      setGalleryIndex(galleryIndex - 1);
    });
  }
  if (galleryNext) {
    galleryNext.addEventListener("click", function () {
      setGalleryIndex(galleryIndex + 1);
    });
  }

  var body = document.body;
  var modalQuick = $("#modalQuick");
  var modalSuccess = $("#modalSuccess");
  var modalSearch = $("#modalSearch");
  var lastFocus = null;

  function openModal(el) {
    if (!el) return;
    lastFocus = document.activeElement;
    el.hidden = false;
    body.classList.add("modal-open");
    var focusTarget = $("#modalSearchInput", el) || $(".modal__close", el) || $("[data-close-modal]", el);
    window.setTimeout(function () {
      if (focusTarget && typeof focusTarget.focus === "function") {
        focusTarget.focus();
      }
    }, 10);
    trapFocus(el);
  }

  function closeModal(el) {
    if (!el) return;
    el.hidden = true;
    removeFocusTrap();
    if (!$$(".modal:not([hidden])").length) {
      body.classList.remove("modal-open");
    }
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
  }

  function closeAllModals() {
    [modalQuick, modalSuccess, modalSearch].forEach(function (m) {
      if (m) m.hidden = true;
    });
    removeFocusTrap();
    body.classList.remove("modal-open");
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
  }

  var focusTrapHandler = null;

  function removeFocusTrap() {
    if (focusTrapHandler) {
      document.removeEventListener("keydown", focusTrapHandler);
      focusTrapHandler = null;
    }
  }

  function trapFocus(modalEl) {
    removeFocusTrap();
    var selectors =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
    focusTrapHandler = function (e) {
      if (e.key !== "Tab" || !modalEl || modalEl.hidden) return;
      var focusables = $$(selectors, modalEl).filter(function (n) {
        return n.offsetParent !== null || n === document.activeElement;
      });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", focusTrapHandler);
  }

  $$("[data-close-modal]").forEach(function (node) {
    node.addEventListener("click", function () {
      var modal = node.closest(".modal");
      closeModal(modal);
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (navWrap && navWrap.classList.contains("is-open")) {
        setNavOpen(false);
        return;
      }
      closeAllModals();
    }
  });

  var quickBtn = $("[data-quick-view]");
  if (quickBtn && modalQuick) {
    quickBtn.addEventListener("click", function () {
      openModal(modalQuick);
    });
  }

  var searchBtn = $("#searchBtn");
  if (searchBtn && modalSearch) {
    searchBtn.addEventListener("click", function () {
      openModal(modalSearch);
    });
  }

  var searchInput = $("#modalSearchInput");
  if (searchInput && modalSearch) {
    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        closeModal(modalSearch);
      }
    });
  }

  /* Inquiry form validation */
  var form = $("#inquiryForm");
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(name, message) {
    var err = $('[data-error-for="' + name + '"]');
    var input = form && form.querySelector('[name="' + name + '"]');
    if (err) err.textContent = message || "";
    if (input) {
      input.setAttribute("aria-invalid", message ? "true" : "false");
    }
  }

  function validateField(name, value) {
    if (name === "name" && !value.trim()) {
      return "Please enter your name.";
    }
    if (name === "email") {
      if (!value.trim()) return "Please enter your email.";
      if (!emailRe.test(value.trim())) return "Enter a valid email address.";
    }
    if (name === "message" && !value.trim()) {
      return "Please enter a message.";
    }
    return "";
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var name = (fd.get("name") || "").toString();
      var email = (fd.get("email") || "").toString();
      var message = (fd.get("message") || "").toString();

      showError("name", "");
      showError("email", "");
      showError("message", "");

      var errors = [
        { name: "name", msg: validateField("name", name) },
        { name: "email", msg: validateField("email", email) },
        { name: "message", msg: validateField("message", message) },
      ];

      var hasError = false;
      errors.forEach(function (item) {
        if (item.msg) {
          showError(item.name, item.msg);
          hasError = true;
        }
      });

      if (hasError) {
        var firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      form.reset();
      if (modalSuccess) openModal(modalSuccess);
    });

    ["name", "email", "message"].forEach(function (fieldName) {
      var input = form.querySelector('[name="' + fieldName + '"]');
      if (input) {
        input.addEventListener("input", function () {
          showError(fieldName, "");
        });
      }
    });
  }

  /* Newsletter (demo) */
  var newsletterForm = $("#newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = $("#newsletterEmail", newsletterForm);
      if (input && !emailRe.test((input.value || "").trim())) {
        input.focus();
        return;
      }
      newsletterForm.reset();
      if (modalSuccess) openModal(modalSuccess);
    });
  }

  /* Carousel — autoplay when visible; pause on hover, hidden tab, or off-screen */
  var carousel = $("[data-carousel]");
  if (carousel) {
    var track = $("[data-carousel-track]", carousel);
    var slides = track ? $$(".carousel__slide", track) : [];
    var prevBtn = $("[data-carousel-prev]", carousel);
    var nextBtn = $("[data-carousel-next]", carousel);
    var dotsRoot = $("[data-carousel-dots]", carousel);
    var liveEl = $("[data-carousel-live]", carousel);
    var index = 0;
    var autoplayId = null;
    var autoplayEnabled = true;
    var inView = true;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var intervalMs = parseInt(carousel.getAttribute("data-carousel-interval") || "5000", 10);
    if (isNaN(intervalMs) || intervalMs < 2000) intervalMs = 5000;
    if (reduceMotion) intervalMs = Math.max(intervalMs, 9000);

    function slideLabel(i) {
      var cap = $(".carousel__caption", slides[i]);
      return cap ? cap.textContent.trim() : "Slide " + (i + 1);
    }

    function announceSlide() {
      if (!liveEl || !slides.length) return;
      liveEl.textContent =
        "Slide " + (index + 1) + " of " + slides.length + ": " + slideLabel(index);
    }

    var dotButtons = [];
    if (dotsRoot && slides.length) {
      slides.forEach(function (_, i) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel__dot";
        dot.setAttribute("role", "tab");
        dot.setAttribute("aria-label", "Go to slide " + (i + 1));
        dot.setAttribute("aria-selected", i === 0 ? "true" : "false");
        dot.addEventListener("click", function () {
          goTo(i, true);
        });
        dotsRoot.appendChild(dot);
        dotButtons.push(dot);
      });
    }

    function updateDots() {
      dotButtons.forEach(function (dot, i) {
        var active = i === index;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", active ? "true" : "false");
      });
    }

    function goTo(i, userTriggered) {
      if (!slides.length || !track) return;
      index = (i + slides.length) % slides.length;
      var offset = -index * 100;
      track.style.transform = "translateX(" + offset + "%)";
      updateDots();
      announceSlide();
      if (userTriggered && autoplayEnabled) {
        restartAutoplay();
      }
    }

    function next() {
      goTo(index + 1, false);
    }

    function prev() {
      goTo(index - 1, true);
    }

    if (prevBtn) prevBtn.addEventListener("click", prev);
    if (nextBtn) nextBtn.addEventListener("click", function () {
      goTo(index + 1, true);
    });

    function stopAutoplay() {
      if (autoplayId) {
        window.clearInterval(autoplayId);
        autoplayId = null;
      }
    }

    function startAutoplay() {
      if (!autoplayEnabled || !inView || document.hidden) return;
      stopAutoplay();
      autoplayId = window.setInterval(next, intervalMs);
    }

    function restartAutoplay() {
      stopAutoplay();
      startAutoplay();
    }

    function onVisibility() {
      if (document.hidden) {
        stopAutoplay();
      } else if (autoplayEnabled && inView) {
        startAutoplay();
      }
    }

    document.addEventListener("visibilitychange", onVisibility);

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          inView = entries.some(function (en) {
            return en.isIntersecting && en.intersectionRatio > 0.12;
          });
          if (inView && autoplayEnabled && !document.hidden) {
            startAutoplay();
          } else {
            stopAutoplay();
          }
        },
        { threshold: [0, 0.12, 0.35] }
      );
      io.observe(carousel);
    }

    carousel.addEventListener("mouseenter", stopAutoplay);
    carousel.addEventListener("mouseleave", function () {
      if (autoplayEnabled && inView && !document.hidden) startAutoplay();
    });

    carousel.addEventListener("focusin", stopAutoplay);
    carousel.addEventListener("focusout", function () {
      window.setTimeout(function () {
        if (
          !carousel.contains(document.activeElement) &&
          autoplayEnabled &&
          inView &&
          !document.hidden
        ) {
          startAutoplay();
        }
      }, 0);
    });

    startAutoplay();

    updateDots();
    announceSlide();

    var touchStartX = 0;
    carousel.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    carousel.addEventListener(
      "touchend",
      function (e) {
        var dx = e.changedTouches[0].screenX - touchStartX;
        if (dx > 50) prev();
        else if (dx < -50) goTo(index + 1, true);
      },
      { passive: true }
    );
  }

  /* Language buttons (demo toggle) */
  $$("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      $$("[data-lang]").forEach(function (b) {
        b.style.fontWeight = b === btn ? "700" : "400";
      });
    });
  });
})();
