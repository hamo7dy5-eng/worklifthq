/* WorkliftHQ Shared Hub Navigation — Single Source of Truth
 * Upload this file to GitHub Pages as: hub-nav.js
 *
 * HOW TO ADD A NEW TOOL LATER:
 * Add 1 new object to WLHQ_TOOLS below and re-upload hub-nav.js ONLY.
 * Every existing page updates its nav bar and bottom cards automatically!
 *
 * STRICT SEPARATION:
 * - Tool-to-tool links point ONLY to gate pages and route through goViaDirectLink.
 * - Blogger links (worklifthq.blogspot.com) are ALWAYS direct and 100% ad-free.
 */
(function () {
  var DIRECT_LINK = "https://uplcm.com/4/12518301";

  var WLHQ_TOOLS = [
    {
      id: "prompts",
      badge: "TOOL #01 • PROMPT VAULT",
      navLabel: "Prompt Vault",
      title: "The 20-Prompt AI Vault",
      desc: "Copy-paste expert prompts built on CRAFT, RISEN, CO-STAR, Chain-of-Thought, and Few-Shot frameworks with search and PDF export.",
      cta: "Open Prompt Vault →",
      href: "./index.html"
    },
    {
      id: "planner",
      badge: "TOOL #02 • WEEKLY SYSTEM",
      navLabel: "Weekly Planner",
      title: "15-Minute Sunday Reset Planner",
      desc: "Plan a realistic week without burnout. Auto-saves in your browser, tracks weekly habits, and prints cleanly to PDF.",
      cta: "Open Weekly Planner →",
      href: "./planner.html"
    },
    {
      id: "ai-stack",
      badge: "TOOL #03 • 2027 SWITCHER",
      navLabel: "AI Switcher",
      title: "2027 AI Agent & Tool Switcher",
      desc: "Compare 10 December 2026 launches by task or $0 free tier and copy 10 verified starter prompts instantly.",
      cta: "Open AI Switcher →",
      href: "./ai-stack.html"
    }
  ];

  var WLHQ_BLOG = {
    badge: "FREE • EDITORIAL GUIDES",
    navLabel: "Guides ↗",
    title: "Read WorkliftHQ Full Guides",
    desc: "In-depth, ad-free tutorials on AI workflows, ATS resumes, studying 200-page PDFs with free tools, and weekly planning.",
    cta: "Read Full Guides ↗",
    href: "https://worklifthq.blogspot.com/"
  };

  function routeTool(event, targetUrl) {
    if (typeof window.goViaDirectLink === "function") {
      return window.goViaDirectLink(event, targetUrl);
    }
    if (event) event.preventDefault();
    try { window.open(DIRECT_LINK, "_blank", "noopener,noreferrer"); } catch (e) {}
    setTimeout(function () { window.location.href = targetUrl; }, 120);
    return false;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function makeToolLink(tool, className) {
    var a = el("a", className, tool.navLabel);
    a.href = tool.href;
    a.addEventListener("click", function (e) { routeTool(e, tool.href); });
    return a;
  }

  function makeBlogLink(className) {
    var a = el("a", className, WLHQ_BLOG.navLabel);
    a.href = WLHQ_BLOG.href;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }

  function init() {
    var current = (document.body && document.body.getAttribute("data-wlhq-tool")) || "";
    var others = WLHQ_TOOLS.filter(function (t) { return t.id !== current; });

    // Inject dynamic nav links (preserving each page's exact button style)
    document.querySelectorAll("[data-wlhq-nav]").forEach(function (container) {
      var mode = container.getAttribute("data-wlhq-nav");
      var cls = "nav-ghost";
      if (mode === "top") cls = "btn-top btn-nav-extra";
      if (mode === "planner") cls = "btn btn-link";
      container.innerHTML = "";
      others.forEach(function (tool) {
        container.appendChild(makeToolLink(tool, cls));
      });
      if (container.getAttribute("data-wlhq-include-blog") !== "false") {
        container.appendChild(makeBlogLink(cls));
      }
    });

    // Inject dynamic bottom hub cards
    document.querySelectorAll("[data-wlhq-hub]").forEach(function (grid) {
      var style = grid.getAttribute("data-wlhq-hub");
      grid.innerHTML = "";
      grid.style.gridTemplateColumns = "repeat(auto-fit, minmax(260px, 1fr))";

      others.forEach(function (tool) {
        if (style === "gate") {
          var card = el("a", "hub-card");
          card.href = tool.href;
          card.addEventListener("click", function (e) { routeTool(e, tool.href); });
          var top = el("div");
          top.appendChild(el("span", "hub-badge", tool.badge));
          top.appendChild(el("h3", "", tool.title));
          top.appendChild(el("p", "", tool.desc));
          card.appendChild(top);
          card.appendChild(el("span", "hub-link", tool.cta));
          grid.appendChild(card);
        } else {
          var card2 = el("a", "wl-cross-card");
          card2.href = tool.href;
          card2.addEventListener("click", function (e) { routeTool(e, tool.href); });
          var top2 = el("div");
          top2.appendChild(el("span", "wl-cross-tag", tool.badge));
          top2.appendChild(el("h3", "", tool.title));
          top2.appendChild(el("p", "", tool.desc));
          card2.appendChild(top2);
          card2.appendChild(el("span", "wl-cross-cta", tool.cta));
          grid.appendChild(card2);
        }
      });

      // Always append the 100% direct, ad-free Blogger editorial guides card
      if (style === "gate") {
        var bCard = el("a", "hub-card blog");
        bCard.href = WLHQ_BLOG.href;
        bCard.target = "_blank";
        bCard.rel = "noopener";
        var bTop = el("div");
        bTop.appendChild(el("span", "hub-badge emerald", WLHQ_BLOG.badge));
        bTop.appendChild(el("h3", "", WLHQ_BLOG.title));
        bTop.appendChild(el("p", "", WLHQ_BLOG.desc));
        bCard.appendChild(bTop);
        bCard.appendChild(el("span", "hub-link", WLHQ_BLOG.cta));
        grid.appendChild(bCard);
      } else {
        var bCard2 = el("a", "wl-cross-card green-card");
        bCard2.href = WLHQ_BLOG.href;
        bCard2.target = "_blank";
        bCard2.rel = "noopener";
        var bTop2 = el("div");
        bTop2.appendChild(el("span", "wl-cross-tag green", WLHQ_BLOG.badge));
        bTop2.appendChild(el("h3", "", WLHQ_BLOG.title));
        bTop2.appendChild(el("p", "", WLHQ_BLOG.desc));
        bCard2.appendChild(bTop2);
        bCard2.appendChild(el("span", "wl-cross-cta", WLHQ_BLOG.cta));
        grid.appendChild(bCard2);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();