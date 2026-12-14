(function () {
  "use strict";

  var SEARCH_INDEX = [
    { title: "Instalação do Doortable — Doortable 13 LTS", href: "./downloads.html#instalacao-lts" },
    { title: "Doortable 13 LTS: feito recentemente no Brasil", href: "./index.html#recursos" },
    { title: "Suporte nacional em português", href: "./index.html#suporte" }
  ];

  var ALLOWED_ARCH = {
    doortable13: true
  };

  function togglePanel(buttonSelector, panelId) {
    var btn = document.querySelector(buttonSelector);
    var panel = document.getElementById(panelId);
    if (!btn || !panel) return;

    btn.addEventListener("click", function () {
      var isHidden = panel.hasAttribute("hidden");
      if (isHidden) {
        panel.removeAttribute("hidden");
        btn.setAttribute("aria-expanded", "true");
      } else {
        panel.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  togglePanel("[data-toggle-search]", "search-panel");
  togglePanel("[data-toggle-menu]", "mobile-menu");
  togglePanel("[data-toggle-subnav]", "subnav-drawer");
  togglePanel("[data-toggle-highlights]", "highlights-panel");

  var searchForm = document.querySelector("[data-search-form]");
  var searchInput = document.getElementById("site-search-input");
  var searchResults = document.querySelector("[data-search-results]");

  if (searchForm && searchInput && searchResults) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var raw = String(searchInput.value || "").trim().slice(0, 80).toLowerCase();
      searchResults.textContent = "";

      var matches = SEARCH_INDEX.filter(function (item) {
        return raw === "" || item.title.toLowerCase().indexOf(raw) !== -1;
      });

      if (matches.length === 0) {
        var emptyMsg = document.createElement("p");
        emptyMsg.textContent = "Nenhuma página encontrada.";
        searchResults.appendChild(emptyMsg);
        return;
      }

      matches.forEach(function (item) {
        var link = document.createElement("a");
        link.className = "search-result-link";
        link.href = item.href;
        link.textContent = item.title;
        searchResults.appendChild(link);
      });
    });
  }

  var downloadButtons = document.querySelectorAll("[data-download-arch]");
  var checksumBox = document.getElementById("verify-checksum");
  var checksumSummary = document.querySelector("[data-checksum-summary]");
  var checksumCmd = document.querySelector("[data-checksum-cmd]");

  downloadButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var arch = button.getAttribute("data-download-arch") || "";
      if (!Object.prototype.hasOwnProperty.call(ALLOWED_ARCH, arch)) {
        return;
      }

      var iso = button.getAttribute("data-iso") || "";
      var size = button.getAttribute("data-size") || "";
      var sha = button.getAttribute("data-sha") || "";

      if (checksumBox && checksumSummary && checksumCmd) {
        checksumSummary.textContent = iso + " (" + size + ") — Confira a integridade antes de instalar:";
        checksumCmd.textContent = 'echo "' + sha + ' *' + iso + '" | sha256sum -c';
        checksumBox.removeAttribute("hidden");
        checksumBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });
})();
