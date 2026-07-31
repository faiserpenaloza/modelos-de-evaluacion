window.App = window.App || {};

(function () {
  "use strict";

  function initMobileToggle() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var links = document.querySelector("[data-nav-links]");
    if (!toggle || !links) return;

    toggle.addEventListener("click", function () {
      var isOpen = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && links.classList.contains("is-open")) {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  function markActiveLink() {
    var links = document.querySelectorAll("[data-nav-links] a");
    var currentPath = window.location.pathname.split("/").pop() || "index.html";

    links.forEach(function (link) {
      var linkPath = link.getAttribute("href").split("/").pop();
      if (linkPath === currentPath) {
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function initScrollSpy() {
    var sections = document.querySelectorAll("[data-spy-section]");
    var links = document.querySelectorAll("[data-nav-links] a[data-spy-link]");
    if (!sections.length || !links.length || !("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var id = entry.target.getAttribute("id");
          var link = document.querySelector('[data-nav-links] a[data-spy-link="' + id + '"]');
          if (!link) return;
          if (entry.isIntersecting) {
            links.forEach(function (l) {
              l.classList.remove("is-active");
            });
            link.classList.add("is-active");
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  App.initNavigation = function () {
    initMobileToggle();
    markActiveLink();
    initScrollSpy();
  };
})();
