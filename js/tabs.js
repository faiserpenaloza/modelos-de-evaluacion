window.App = window.App || {};

(function () {
  "use strict";

  function activateTab(tabs, panels, tab) {
    tabs.forEach(function (t) {
      var selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
    });

    panels.forEach(function (panel) {
      panel.hidden = panel.id !== tab.getAttribute("aria-controls");
    });
  }

  function initGroup(group) {
    var tabs = Array.prototype.slice
      .call(group.querySelectorAll('[role="tab"]'))
      .filter(function (tab) {
        return tab.closest('[role="tablist"]') === group;
      });
    if (!tabs.length) return;

    var panelIds = tabs.map(function (t) {
      return t.getAttribute("aria-controls");
    });
    var panels = panelIds
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activateTab(tabs, panels, tab);
      });

      tab.addEventListener("keydown", function (event) {
        var newIndex = null;

        switch (event.key) {
          case "ArrowRight":
          case "ArrowDown":
            newIndex = (index + 1) % tabs.length;
            break;
          case "ArrowLeft":
          case "ArrowUp":
            newIndex = (index - 1 + tabs.length) % tabs.length;
            break;
          case "Home":
            newIndex = 0;
            break;
          case "End":
            newIndex = tabs.length - 1;
            break;
          default:
            return;
        }

        event.preventDefault();
        tabs[newIndex].focus();
        activateTab(tabs, panels, tabs[newIndex]);
      });
    });
  }

  App.initTabs = function () {
    document.querySelectorAll('[role="tablist"]').forEach(initGroup);
  };
})();
