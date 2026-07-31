(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    if (window.App.initNavigation) App.initNavigation();
    if (window.App.initAccordions) App.initAccordions();
    if (window.App.initTabs) App.initTabs();
    if (window.App.initAnimations) App.initAnimations();

    var yearEl = document.querySelector("[data-current-year]");
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  });
})();
