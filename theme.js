(function () {
  function isDark() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  function initHeaderThemeToggle() {
    var header = document.querySelector("body > header");
    if (!header || header.querySelector(".subpage-theme-btn")) return;

    var actions = header.querySelector(".header-actions");
    if (!actions) {
      actions = document.createElement("div");
      actions.className = "header-actions";
      var children = Array.prototype.slice.call(header.children);
      for (var i = 1; i < children.length; i++) {
        actions.appendChild(children[i]);
      }
      header.appendChild(actions);
    }

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "subpage-theme-btn";
    btn.setAttribute("aria-label", "Toggle dark or light mode");

    function syncLabel() {
      btn.textContent = isDark() ? "Light Mode" : "Dark Mode";
    }

    btn.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      if (next === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      try {
        localStorage.setItem("tkd_theme", next);
      } catch (e) {}
      syncLabel();
    });

    syncLabel();
    actions.appendChild(btn);
  }

  function initCollapsibleParts() {
    var parts = document.querySelectorAll(".part-header");
    if (!parts.length) return;

    parts.forEach(function (part) {
      if (part.dataset.collapsibleReady) return;
      part.dataset.collapsibleReady = "1";
      part.setAttribute("role", "button");
      part.setAttribute("tabindex", "0");
      part.setAttribute("aria-expanded", "true");

      var chevron = document.createElement("span");
      chevron.className = "part-chevron";
      chevron.setAttribute("aria-hidden", "true");
      chevron.textContent = "\u25BE";
      part.appendChild(chevron);

      function togglePart() {
        var collapsed = part.classList.toggle("part-collapsed");
        part.setAttribute("aria-expanded", collapsed ? "false" : "true");
        chevron.textContent = collapsed ? "\u25B8" : "\u25BE";
      }

      part.addEventListener("click", togglePart);
      part.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          togglePart();
        }
      });
    });

    var compass = document.querySelector(".compass-card");
    if (compass) {
      try {
        var saved = localStorage.getItem("tkd_compass_open");
        if (saved === "0") {
          compass.removeAttribute("open");
        } else if (saved === "1") {
          compass.setAttribute("open", "");
        } else if (window.innerWidth < 640) {
          compass.removeAttribute("open");
        }
      } catch (e) {}
      compass.addEventListener("toggle", function () {
        try {
          localStorage.setItem("tkd_compass_open", compass.open ? "1" : "0");
        } catch (e) {}
      });
    }
  }

  function initLocalFileVideoHint() {
    if (window.location.protocol !== "file:") return;
    var sub = document.querySelector(".video-study-subtitle");
    if (sub && sub.textContent.indexOf("Watch on YouTube") === -1) {
      sub.textContent = sub.textContent + " (If local browser blocks embed, tap Watch on YouTube below)";
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      initHeaderThemeToggle();
      initCollapsibleParts();
      initLocalFileVideoHint();
    });
  } else {
    initHeaderThemeToggle();
    initCollapsibleParts();
    initLocalFileVideoHint();
  }
})();
