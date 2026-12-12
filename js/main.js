/**
 * Shared page behavior.
 * Opens and closes the navigation on small screens.
 * The button is hidden from 720px up, where the links stay visible.
 */
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");

  if (!toggle || !nav) {
    return;
  }

  function setOpen(isOpen) {
    nav.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  }

  toggle.addEventListener("click", function () {
    var isOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  /* Close after a link is chosen so the menu does not cover the next page. */
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setOpen(false);
      toggle.focus();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 720) {
      setOpen(false);
    }
  });
})();

/* About-page milestone interactions. */
(function () {
  var nodes = Array.from(document.querySelectorAll(".level-node"));
  var xpValue = document.querySelector("#xp-value");
  var levelValue = document.querySelector("#level-value");
  var xpFill = document.querySelector("#xp-fill");
  var xpTrack = document.querySelector(".xp-track");
  var finalBadge = document.querySelector("#final-badge");

  if (!nodes.length || !xpValue || !xpFill) {
    return;
  }

  function updateProgress() {
    var unlocked = nodes.filter(function (node) {
      return node.classList.contains("is-unlocked");
    });
    var xp = unlocked.reduce(function (total, node) {
      return total + Number(node.dataset.xp || 0);
    }, 0);

    xpValue.textContent = xp + " XP";
    levelValue.textContent = "Level " + (1 + Math.floor(xp / 200));
    xpFill.style.width = (xp / 500 * 100) + "%";
    xpTrack.setAttribute("aria-valuenow", String(xp));

    if (unlocked.length === nodes.length) {
      finalBadge.classList.add("is-earned");
    } else {
      finalBadge.classList.remove("is-earned");
    }
  }

  nodes.forEach(function (node) {
    node.addEventListener("click", function () {
      var isUnlocked = node.classList.toggle("is-unlocked");
      node.setAttribute("aria-pressed", isUnlocked ? "true" : "false");

      var state = node.querySelector(".node-state");
      if (state) {
        state.textContent = isUnlocked ? "Unlocked · +100 XP" : "Unlock +100 XP";
      }

      updateProgress();
    });
  });
})();
