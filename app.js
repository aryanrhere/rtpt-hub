/* RTPT FREE HUB — app logic (you do not need to edit this file) */
(function () {
  "use strict";

  var COLORS = {
    yellow: "#ffd83d",
    pink: "#ff8fb1",
    cyan: "#7be3f6",
    lime: "#b8f26d",
    orange: "#ffab5e",
    purple: "#c9a7ff"
  };

  var menuEl = document.getElementById("menu");
  var mainEl = document.getElementById("main");
  var searchEl = document.getElementById("search");
  var clearEl = document.getElementById("search-clear");
  var emptyEl = document.getElementById("empty-msg");

  var activeSection = "all";
  var query = "";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function hostOf(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (e) {
      return url;
    }
  }

  function matches(link, q) {
    if (!q) return true;
    var hay = (link.name + " " + link.note + " " + link.tag + " " + link.url).toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function buildMenu() {
    menuEl.innerHTML = "";

    var allBtn = el("button", "menu-btn", "All");
    allBtn.type = "button";
    allBtn.dataset.id = "all";
    allBtn.addEventListener("click", function () { setSection("all"); });
    menuEl.appendChild(allBtn);

    SITE.sections.forEach(function (section) {
      var btn = el("button", "menu-btn", (section.emoji ? section.emoji + " " : "") + section.name);
      btn.type = "button";
      btn.dataset.id = section.id;
      btn.addEventListener("click", function () { setSection(section.id); });
      menuEl.appendChild(btn);
    });
  }

  function setSection(id) {
    activeSection = id;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderMenuState() {
    var buttons = menuEl.querySelectorAll(".menu-btn");
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].dataset.id === activeSection;
      buttons[i].classList.toggle("is-active", on);
      buttons[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  function buildCard(link, color) {
    var card = el("article", "card");
    card.style.setProperty("--section-color", color);

    var top = el("div", "card-top");
    top.appendChild(el("h3", "card-name", link.name));
    if (link.tag) top.appendChild(el("span", "card-tag", link.tag));
    card.appendChild(top);

    if (link.note) card.appendChild(el("p", "card-note", link.note));
    card.appendChild(el("p", "card-host", hostOf(link.url)));

    var a = el("a", "card-link", "Open ↗");
    a.href = link.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    card.appendChild(a);

    return card;
  }

  function render() {
    var q = query.trim().toLowerCase();
    mainEl.innerHTML = "";

    var total = 0;

    SITE.sections.forEach(function (section) {
      if (activeSection !== "all" && activeSection !== section.id) return;

      var color = COLORS[section.color] || COLORS.yellow;
      var links = (section.links || []).filter(function (l) { return matches(l, q); });

      total += links.length;

      var wrap = el("section", "section");
      wrap.id = "section-" + section.id;

      var head = el("div", "section-head");
      var title = el("h2", "section-title", (section.emoji ? section.emoji + " " : "") + section.name);
      title.style.setProperty("--section-color", color);
      head.appendChild(title);
      head.appendChild(el("span", "section-count", links.length + (links.length === 1 ? " link" : " links")));
      wrap.appendChild(head);

      var cards = el("div", "cards");
      links.forEach(function (link) {
        cards.appendChild(buildCard(link, color));
      });
      wrap.appendChild(cards);

      mainEl.appendChild(wrap);
    });

    emptyEl.hidden = total !== 0;
    if (total === 0) {
      mainEl.appendChild(emptyEl);
    }
    renderMenuState();
  }

  searchEl.addEventListener("input", function () {
    query = searchEl.value;
    clearEl.hidden = query.length === 0;
    render();
  });

  clearEl.addEventListener("click", function () {
    searchEl.value = "";
    query = "";
    clearEl.hidden = true;
    render();
    searchEl.focus();
  });

  document.title = SITE.title + " — Free Software, Games and Tools";
  buildMenu();
  render();
})();
