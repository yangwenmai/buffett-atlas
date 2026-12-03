(function () {
  var VALID = { zh: true, en: true };

  function setLang(lang) {
    if (!VALID[lang]) lang = "zh";
    document.documentElement.dataset.lang = lang;
    document.documentElement.lang = lang === "en" ? "en" : "zh-Hans";
    try {
      localStorage.setItem("atlas-lang", lang);
    } catch (err) {
      /* private mode */
    }
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-set-lang") === lang ? "true" : "false");
    });
    document.querySelectorAll("img[data-alt-zh]").forEach(function (img) {
      img.alt = lang === "en" ? img.getAttribute("data-alt-en") || img.alt : img.getAttribute("data-alt-zh") || img.alt;
    });
  }

  try {
    var stored = localStorage.getItem("atlas-lang");
    if (stored) setLang(stored);
    else setLang(document.documentElement.dataset.lang || "zh");
  } catch (err) {
    setLang("zh");
  }

  function press(group, attr, value) {
    group.querySelectorAll("[" + attr + "]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute(attr) === value ? "true" : "false");
    });
  }

  function applyEntries(section) {
    var status = section.dataset.statusFilter || "all";
    var query = (section.dataset.query || "").trim().toLowerCase();
    section.querySelectorAll(".entry").forEach(function (entry) {
      var statusOk = status === "all" || entry.dataset.status === status;
      var textOk = !query || entry.textContent.toLowerCase().indexOf(query) !== -1;
      entry.hidden = !(statusOk && textOk);
    });
  }

  function applyTimeline(section) {
    var decade = section.dataset.decade || "all";
    section.querySelectorAll(".event").forEach(function (event) {
      event.hidden = !(decade === "all" || event.dataset.decade === decade);
    });
  }

  function applyNet(section) {
    var type = section.dataset.nodeType || "all";
    var relation = section.dataset.relation || "all";
    var node = section.dataset.node || "";
    section.querySelectorAll("[data-node-id]").forEach(function (row) {
      var typeOk = type === "all" || row.dataset.nodeType === type;
      row.hidden = !typeOk;
      row.classList.toggle("is-on", Boolean(node) && row.dataset.nodeId === node);
    });
    section.querySelectorAll("[data-from]").forEach(function (row) {
      var relOk = relation === "all" || row.dataset.relation === relation;
      var nodeOk = !node || row.dataset.from === node || row.dataset.to === node;
      row.hidden = !(relOk && nodeOk);
    });
    section.querySelectorAll("[data-pick-node]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-pick-node") === node ? "true" : "false");
    });
  }

  document.addEventListener("click", function (event) {
    var langBtn = event.target.closest("[data-set-lang]");
    if (langBtn) {
      setLang(langBtn.getAttribute("data-set-lang"));
      return;
    }
    var decadeBtn = event.target.closest("[data-decade]");
    if (decadeBtn) {
      var timeline = decadeBtn.closest("#timeline");
      timeline.dataset.decade = decadeBtn.getAttribute("data-decade");
      press(decadeBtn.parentElement, "data-decade", timeline.dataset.decade);
      applyTimeline(timeline);
      return;
    }
    var statusBtn = event.target.closest("[data-status]");
    if (statusBtn) {
      var investments = statusBtn.closest("#investments");
      investments.dataset.statusFilter = statusBtn.getAttribute("data-status");
      press(statusBtn.parentElement, "data-status", investments.dataset.statusFilter);
      applyEntries(investments);
      return;
    }
    var typeBtn = event.target.closest("[data-node-type-btn]");
    if (typeBtn) {
      var net = typeBtn.closest("#network");
      net.dataset.nodeType = typeBtn.getAttribute("data-node-type-btn");
      press(typeBtn.parentElement, "data-node-type-btn", net.dataset.nodeType);
      applyNet(net);
      return;
    }
    var nodeBtn = event.target.closest("[data-pick-node]");
    if (nodeBtn) {
      var network = nodeBtn.closest("#network");
      var id = nodeBtn.getAttribute("data-pick-node");
      network.dataset.node = network.dataset.node === id ? "" : id;
      applyNet(network);
    }
  });

  document.addEventListener("input", function (event) {
    var input = event.target.closest("[data-filter-input]");
    if (input) {
      var section = document.getElementById(input.getAttribute("data-filter-input"));
      if (!section) return;
      section.dataset.query = input.value;
      applyEntries(section);
      return;
    }
    var select = event.target.closest("[data-relation-filter]");
    if (select) {
      var net = select.closest("#network");
      net.dataset.relation = select.value;
      applyNet(net);
    }
  });

  var home = document.getElementById("home-404");
  if (home) {
    var path = location.pathname;
    var base = "/";
    if (path === "/people-atlas" || path.indexOf("/people-atlas/") === 0) base = "/people-atlas/";
    else if (path === "/buffett-atlas" || path.indexOf("/buffett-atlas/") === 0) base = "/buffett-atlas/";
    else if (location.hostname.endsWith(".github.io")) base = "/people-atlas/";
    home.href = base;
  }
})();
