/* WorkliftHQ Shared Hub Engine — Single Source of Truth
 * Upload this file to GitHub Pages as: hub-nav.js
 *
 * HOW TO ADD A NEW TOOL LATER:
 * Add 1 new object to WLHQ_TOOLS below and re-upload hub-nav.js ONLY.
 * - home.html lists ALL tools automatically (with search & category filter).
 * - Every tool page shows ONLY 2 smart, randomized related tools + 1 fixed blog card.
 *
 * STRICT AD / NAVIGATION RULES:
 * - Home <-> Tool navigation is ALWAYS direct and 100% ad-free.
 * - Blogger links (worklifthq.blogspot.com) are ALWAYS direct and 100% ad-free.
 * - Monetag Direct Link stays ONLY inside each tool page's unlock button.
 */
(function () {
  var WLHQ_HOME_URL = "./index.html";
  var WLHQ_BLOG = {
    badge: "FREE • EDITORIAL GUIDES",
    navLabel: "Guides ↗",
    title: "Read WorkliftHQ Full Guides",
    desc: "In-depth, ad-free tutorials on AI workflows, ATS resumes, studying 200-page PDFs with free tools, and weekly planning.",
    cta: "Read Full Guides ↗",
    href: "https://worklifthq.blogspot.com/"
  };

  var WLHQ_TOOLS = [
    {
      id: "prompts",
      category: "AI Prompts",
      tags: ["ai", "prompts", "writing", "chatgpt", "productivity"],
      badge: "TOOL #01 • PROMPT VAULT",
      navLabel: "Prompt Vault",
      title: "The 20-Prompt AI Vault",
      desc: "Copy-paste expert prompts built on CRAFT, RISEN, CO-STAR, Chain-of-Thought, and Few-Shot frameworks with search and PDF export.",
      cta: "Open Prompt Vault →",
      href: "./prompt-vault.html"
    },
    {
      id: "planner",
      category: "Productivity",
      tags: ["productivity", "planning", "habits", "weekly", "focus"],
      badge: "TOOL #02 • WEEKLY SYSTEM",
      navLabel: "Weekly Planner",
      title: "15-Minute Sunday Reset Planner",
      desc: "Plan a realistic week without burnout. Auto-saves in your browser, tracks weekly habits, and prints cleanly to PDF.",
      cta: "Open Weekly Planner →",
      href: "./planner.html"
    },
    {
      id: "ai-stack",
      category: "AI Tools",
      tags: ["ai", "agents", "chatgpt", "gemini", "claude", "productivity"],
      badge: "TOOL #03 • 2027 SWITCHER",
      navLabel: "AI Switcher",
      title: "2027 AI Agent & Tool Switcher",
      desc: "Compare 10 December 2026 launches by task or $0 free tier and copy 10 verified starter prompts instantly.",
      cta: "Open AI Switcher →",
      href: "./ai-stack.html"
    }
  ];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function pickRelated(currentId, count) {
    var currentTool = WLHQ_TOOLS.filter(function (t) { return t.id === currentId; })[0];
    var others = WLHQ_TOOLS.filter(function (t) { return t.id !== currentId; });
    if (others.length <= count) return shuffle(others);

    var curCat = currentTool ? currentTool.category : "";
    var curTags = currentTool && currentTool.tags ? currentTool.tags : [];

    // Score similarity (same category = +3, shared tag = +1), shuffle within equal priority
    var scored = shuffle(others).map(function (t) {
      var score = (t.category === curCat ? 3 : 0);
      if (t.tags) {
        t.tags.forEach(function (tg) {
          if (curTags.indexOf(tg) !== -1) score += 1;
        });
      }
      return { tool: t, score: score };
    });

    // Prefer top-scoring pool (shuffle so every visit can surface different related picks)
    scored.sort(function (a, b) { return b.score - a.score; });
    var topScore = scored[0].score;
    var strongPool = shuffle(scored.filter(function (x) { return x.score >= Math.max(1, topScore - 1); }).map(function (x) { return x.tool; }));
    var fallbackPool = shuffle(scored.filter(function (x) { return strongPool.indexOf(x.tool) === -1; }).map(function (x) { return x.tool; }));
    return strongPool.concat(fallbackPool).slice(0, count);
  }

  function makeDirectLink(href, label, className, newTab) {
    var a = el("a", className, label);
    a.href = href;
    if (newTab) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    return a;
  }

  function buildCard(tool, style) {
    var isGate = style === "gate";
    var card = el("a", isGate ? "hub-card" : "wl-cross-card");
    card.href = tool.href; // Direct, zero ads
    var top = el("div");
    top.appendChild(el("span", isGate ? "hub-badge" : "wl-cross-tag", tool.badge));
    top.appendChild(el("h3", "", tool.title));
    top.appendChild(el("p", "", tool.desc));
    card.appendChild(top);
    card.appendChild(el("span", isGate ? "hub-link" : "wl-cross-cta", tool.cta));
    return card;
  }

  function buildBlogCard(style) {
    var isGate = style === "gate";
    var card = el("a", isGate ? "hub-card blog" : "wl-cross-card green-card");
    card.href = WLHQ_BLOG.href;
    card.target = "_blank";
    card.rel = "noopener";
    var top = el("div");
    top.appendChild(el("span", isGate ? "hub-badge emerald" : "wl-cross-tag green", WLHQ_BLOG.badge));
    top.appendChild(el("h3", "", WLHQ_BLOG.title));
    top.appendChild(el("p", "", WLHQ_BLOG.desc));
    card.appendChild(top);
    card.appendChild(el("span", isGate ? "hub-link" : "wl-cross-cta", WLHQ_BLOG.cta));
    return card;
  }

  function initHomePage() {
    var grid = document.getElementById("homeToolsGrid");
    if (!grid) return;

    var pillsWrap = document.getElementById("homeFilterPills");
    var searchInput = document.getElementById("homeSearch");
    var countEl = document.getElementById("homeToolCount");
    var activeCat = "All Tools";

    var categories = ["All Tools"];
    WLHQ_TOOLS.forEach(function (t) {
      if (categories.indexOf(t.category) === -1) categories.push(t.category);
    });

    function render() {
      var q = ((searchInput && searchInput.value) || "").trim().toLowerCase();
      var list = WLHQ_TOOLS.filter(function (t) {
        var catOk = activeCat === "All Tools" || t.category === activeCat;
        var hay = (t.title + " " + t.desc + " " + t.category + " " + (t.tags || []).join(" ")).toLowerCase();
        var qOk = !q || hay.indexOf(q) !== -1;
        return catOk && qOk;
      });

      grid.innerHTML = "";
      if (countEl) countEl.textContent = list.length + (list.length === 1 ? " tool" : " tools");

      if (!list.length) {
        var empty = el("div", "empty-state", "No tools match your search. Try clearing the filter.");
        grid.appendChild(empty);
        return;
      }

      list.forEach(function (t) {
        grid.appendChild(buildCard(t, "gate"));
      });
    }

    if (pillsWrap) {
      pillsWrap.innerHTML = "";
      categories.forEach(function (cat) {
        var b = el("button", "filter-pill" + (cat === activeCat ? " active" : ""), cat);
        b.type = "button";
        b.addEventListener("click", function () {
          activeCat = cat;
          pillsWrap.querySelectorAll(".filter-pill").forEach(function (x) {
            x.classList.toggle("active", x === b);
          });
          render();
        });
        pillsWrap.appendChild(b);
      });
    }

    if (searchInput) searchInput.addEventListener("input", render);
    render();
  }

  function init() {
    var current = (document.body && document.body.getAttribute("data-wlhq-tool")) || "";

    // Home page mode
    if (current === "home") {
      initHomePage();
      return;
    }

    // Tool / Gate pages: Clean header nav (ONLY Home + fixed ad-free Guides)
    document.querySelectorAll("[data-wlhq-nav]").forEach(function (container) {
      var mode = container.getAttribute("data-wlhq-nav");
      var cls = "nav-ghost";
      if (mode === "top") cls = "btn-top btn-nav-extra";
      if (mode === "planner") cls = "btn btn-link";
      container.innerHTML = "";
      container.appendChild(makeDirectLink(WLHQ_HOME_URL, "All Tools", cls, false));
      container.appendChild(makeDirectLink(WLHQ_BLOG.href, WLHQ_BLOG.navLabel, cls, true));
    });

    // Bottom hub: 2 smart, randomized related tools + 1 fixed ad-free Blogger card
    var related = pickRelated(current, 2);
    document.querySelectorAll("[data-wlhq-hub]").forEach(function (grid) {
      var style = grid.getAttribute("data-wlhq-hub");
      grid.innerHTML = "";
      grid.style.gridTemplateColumns = "repeat(auto-fit, minmax(260px, 1fr))";
      related.forEach(function (tool) {
        grid.appendChild(buildCard(tool, style));
      });
      grid.appendChild(buildBlogCard(style));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();