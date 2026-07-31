window.App = window.App || {};

(function () {
  "use strict";

  function toggleItem(trigger, panel, isOpen) {
    trigger.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      panel.hidden = false;
      requestAnimationFrame(function () {
        panel.classList.add("is-open");
      });
    } else {
      panel.classList.remove("is-open");
      var onEnd = function () {
        panel.hidden = true;
        panel.removeEventListener("transitionend", onEnd);
      };
      panel.addEventListener("transitionend", onEnd);
    }
  }

  function initGroup(group) {
    var single = group.getAttribute("data-accordion-single") === "true";
    var triggers = group.querySelectorAll(".accordion-trigger");

    triggers.forEach(function (trigger) {
      var panel = document.getElementById(trigger.getAttribute("aria-controls"));
      if (!panel) return;

      trigger.addEventListener("click", function () {
        var isOpen = trigger.getAttribute("aria-expanded") === "true";

        if (single && !isOpen) {
          triggers.forEach(function (other) {
            if (other !== trigger && other.getAttribute("aria-expanded") === "true") {
              var otherPanel = document.getElementById(other.getAttribute("aria-controls"));
              if (otherPanel) toggleItem(other, otherPanel, false);
            }
          });
        }

        toggleItem(trigger, panel, !isOpen);
      });
    });
  }

  App.initAccordions = function () {
    document.querySelectorAll("[data-accordion]").forEach(initGroup);
  };
})();
