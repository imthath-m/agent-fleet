/* Fleet landing page — vanilla JS:
 * - Minimalist, tactile cards with progressive disclosure from window.FLEET_CONTENT
 * - Tabbed Agent Detail + Sample Trace modal for Solutions cards
 * - Smooth inline expand/collapse cards for Steps, Industries, and Guarantees
 * - Light/Dark theme toggle with prefers-color-scheme default + localStorage persistence
 * - Responsive mobile menu & Formspree AJAX form capture
 */
(function () {
  "use strict";

  var CONTENT = window.FLEET_CONTENT;
  if (!CONTENT) return;

  var FORMSPREE_ENDPOINT = CONTENT.meta.formspreeEndpoint;
  var THEME_KEY = "fleet-theme";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function track(name, params) {
    if (window.gtag) window.gtag("event", name, params || {});
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var PLUS_ICON =
    '<svg class="discover-icon-plus w-3.5 h-3.5 transition-transform duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>';

  var ARROW_ICON =
    '<svg class="discover-arrow w-3.5 h-3.5 transition-transform duration-150" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';

  /* ============================ THEME TOGGLE ============================ */
  var themeToggle = document.getElementById("theme-toggle");
  var iconSun = document.getElementById("icon-sun");
  var iconMoon = document.getElementById("icon-moon");
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(isDark, persist) {
    document.documentElement.classList.toggle("dark", isDark);
    if (iconSun) iconSun.classList.toggle("hidden", !isDark);
    if (iconMoon) iconMoon.classList.toggle("hidden", isDark);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
      themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", isDark ? "#0B0F17" : "#FAFAF8");
    }
    if (persist) {
      try { localStorage.setItem(THEME_KEY, isDark ? "dark" : "light"); } catch (e) {}
    }
  }

  applyTheme(document.documentElement.classList.contains("dark"), false);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var nextDark = !document.documentElement.classList.contains("dark");
      applyTheme(nextDark, true);
      track("theme_toggle", { theme: nextDark ? "dark" : "light" });
    });
  }

  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onSystemChange = function (e) {
      try {
        if (!localStorage.getItem(THEME_KEY)) applyTheme(e.matches, false);
      } catch (err) {}
    };
    if (mq.addEventListener) mq.addEventListener("change", onSystemChange);
    else if (mq.addListener) mq.addListener(onSystemChange);
  }

  /* ============================ MOBILE MENU ============================ */
  var mobileBtn = document.getElementById("mobile-menu-btn");
  var mobileMenu = document.getElementById("mobile-menu");
  var iconMenu = document.getElementById("icon-menu");
  var iconClose = document.getElementById("icon-close");

  function setMobileMenu(open) {
    if (!mobileMenu || !mobileBtn) return;
    mobileMenu.classList.toggle("hidden", !open);
    mobileBtn.setAttribute("aria-expanded", open ? "true" : "false");
    mobileBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    if (iconMenu) iconMenu.classList.toggle("hidden", open);
    if (iconClose) iconClose.classList.toggle("hidden", !open);
  }

  if (mobileBtn) {
    mobileBtn.addEventListener("click", function () {
      var isOpen = !mobileMenu.classList.contains("hidden");
      setMobileMenu(!isOpen);
    });
  }

  document.querySelectorAll(".mobile-nav-link").forEach(function (link) {
    link.addEventListener("click", function () { setMobileMenu(false); });
  });

  /* ============================ HEADER SCROLL BORDER ============================ */
  var header = document.getElementById("site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("border-border", window.scrollY > 8);
    header.classList.toggle("border-transparent", window.scrollY <= 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ============================ RENDER COMPACT TACTILE CARDS ============================ */
  function renderSolutions() {
    var grid = document.getElementById("solutions-grid");
    if (!grid) return;

    grid.innerHTML = CONTENT.solutions.agents
      .map(function (agent) {
        var hue = agent.hue;
        var customTint = agent.isCustom ? " border-accent/40 bg-accent-soft/20" : "";
        var hintLabel = agent.isCustom ? "See custom scope" : "Details & trace";

        return (
          '<button type="button" id="card-' + escapeHtml(agent.id) + '" class="interactive-card p-6 flex flex-col justify-between gap-5 reveal' + customTint + '" data-agent-open="' + escapeHtml(agent.id) + '">' +
          '<div>' +
          '<div class="flex items-center justify-between gap-2">' +
          '<span class="inline-flex items-center gap-2 rounded-full bg-' + hue + '-soft text-' + hue + ' px-2.5 py-1 text-xs font-medium">' +
          '<span class="w-2 h-2 rounded-full bg-' + hue + ' shrink-0" aria-hidden="true"></span>' +
          escapeHtml(agent.category) +
          '</span>' +
          '<span class="discover-pill" aria-hidden="true">' + ARROW_ICON + '</span>' +
          '</div>' +
          '<h3 class="mt-4 text-ink text-lg">' + escapeHtml(agent.name) + '</h3>' +
          '<p class="mt-1.5 text-sm text-body">' + escapeHtml(agent.shortSummary) + '</p>' +
          '</div>' +
          '<span class="inline-flex items-center gap-1.5 text-xs font-medium text-' + hue + '">' +
          escapeHtml(hintLabel) +
          '</span>' +
          '</button>'
        );
      })
      .join("");
  }

  function renderSteps() {
    var grid = document.getElementById("steps-grid");
    if (!grid) return;

    grid.innerHTML = CONTENT.howWeWork.steps
      .map(function (step, idx) {
        var panelId = "step-panel-" + idx;
        return (
          '<button type="button" class="interactive-card p-6 flex flex-col reveal" data-expand-card aria-expanded="false" aria-controls="' + panelId + '">' +
          '<div class="flex items-center justify-between gap-3 w-full">' +
          '<div class="flex items-center gap-2.5">' +
          '<span class="font-mono text-xl font-bold text-accent">' + escapeHtml(step.number) + '</span>' +
          '<span class="font-mono text-xs rounded-md bg-accent-soft text-accent px-2 py-0.5">' + escapeHtml(step.duration) + '</span>' +
          '</div>' +
          '<span class="discover-pill" aria-hidden="true">' + PLUS_ICON + '</span>' +
          '</div>' +
          '<h3 class="mt-4 text-ink">' + escapeHtml(step.title) + '</h3>' +
          '<p class="mt-1.5 text-sm text-body">' + escapeHtml(step.shortSummary) + '</p>' +
          '<div id="' + panelId + '" class="expand-wrap w-full" data-open="false">' +
          '<div class="expand-inner">' +
          '<p class="mt-4 pt-4 border-t border-border text-sm text-body leading-relaxed">' + escapeHtml(step.description) + '</p>' +
          '</div>' +
          '</div>' +
          '</button>'
        );
      })
      .join("");
  }

  function renderVerticals() {
    var grid = document.getElementById("verticals-grid");
    if (!grid) return;

    grid.innerHTML = CONTENT.industries.verticals
      .map(function (v) {
        var panelId = "vertical-panel-" + escapeHtml(v.slug);
        var tasksHtml = v.tasks
          .map(function (task) {
            return (
              '<li class="flex items-start gap-2.5">' +
              '<span class="text-accent font-bold mt-0.5 shrink-0" aria-hidden="true">→</span>' +
              '<span>' + escapeHtml(task) + '</span>' +
              '</li>'
            );
          })
          .join("");

        return (
          '<button type="button" class="interactive-card p-6 flex flex-col reveal" data-expand-card data-vertical="' + escapeHtml(v.slug) + '" aria-expanded="false" aria-controls="' + panelId + '">' +
          '<div class="flex items-start justify-between gap-3 w-full">' +
          '<div>' +
          '<h3 class="text-ink text-lg">' + escapeHtml(v.name) + '</h3>' +
          '<p class="mt-1.5 text-sm text-body">' + escapeHtml(v.shortSummary) + '</p>' +
          '</div>' +
          '<span class="discover-pill mt-0.5" aria-hidden="true">' + PLUS_ICON + '</span>' +
          '</div>' +
          '<div id="' + panelId + '" class="expand-wrap w-full" data-open="false">' +
          '<div class="expand-inner">' +
          '<div class="mt-4 pt-4 border-t border-border space-y-3">' +
          '<p class="text-xs text-muted">' + escapeHtml(v.summary) + '</p>' +
          '<ul class="space-y-2.5 text-sm text-body">' + tasksHtml + '</ul>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '</button>'
        );
      })
      .join("");
  }

  function renderGuarantees() {
    var grid = document.getElementById("guarantees-grid");
    if (!grid) return;

    grid.innerHTML = CONTENT.production.guarantees
      .map(function (g, idx) {
        var panelId = "guarantee-panel-" + idx;
        return (
          '<button type="button" class="interactive-card p-6 flex flex-col reveal" data-expand-card aria-expanded="false" aria-controls="' + panelId + '">' +
          '<div class="flex items-start justify-between gap-3 w-full">' +
          '<div>' +
          '<span class="inline-block font-mono text-xs text-accent bg-accent-soft rounded-md px-2 py-0.5">' + escapeHtml(g.tag) + '</span>' +
          '<h3 class="mt-3 text-ink">' + escapeHtml(g.title) + '</h3>' +
          '<p class="mt-1.5 text-sm text-body">' + escapeHtml(g.shortSummary) + '</p>' +
          '</div>' +
          '<span class="discover-pill mt-0.5" aria-hidden="true">' + PLUS_ICON + '</span>' +
          '</div>' +
          '<div id="' + panelId + '" class="expand-wrap w-full" data-open="false">' +
          '<div class="expand-inner">' +
          '<p class="mt-4 pt-4 border-t border-border text-sm text-body leading-relaxed">' + escapeHtml(g.description) + '</p>' +
          '</div>' +
          '</div>' +
          '</button>'
        );
      })
      .join("");
  }

  renderSolutions();
  renderSteps();
  renderVerticals();
  renderGuarantees();

  /* ============================ SCROLL REVEAL ============================ */
  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("revealed"); });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e, i) {
          if (e.isIntersecting) {
            setTimeout(function () { e.target.classList.add("revealed"); }, (i % 4) * 50);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "40px 0px 40px 0px" }
    );
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ============================ INLINE EXPAND CARDS ============================ */
  function toggleExpandCard(card) {
    var expanded = card.getAttribute("aria-expanded") === "true";
    var next = !expanded;
    card.setAttribute("aria-expanded", next ? "true" : "false");
    var panelId = card.getAttribute("aria-controls");
    var panel = panelId ? document.getElementById(panelId) : card.querySelector(".expand-wrap");
    if (panel) panel.setAttribute("data-open", next ? "true" : "false");
  }

  /* ============================ AGENT DETAIL MODAL ============================ */
  var modal = document.getElementById("modal");
  var modalBadge = document.getElementById("modal-badge");
  var modalTabs = document.getElementById("modal-tabs");
  var tabOverview = document.getElementById("tab-overview");
  var tabTrace = document.getElementById("tab-trace");
  var paneOverview = document.getElementById("pane-overview");
  var paneTrace = document.getElementById("pane-trace");
  var modalTitle = document.getElementById("modal-title");
  var modalPipeline = document.getElementById("modal-pipeline");
  var modalOutcomes = document.getElementById("modal-outcomes");
  var modalFootnote = document.getElementById("modal-footnote");
  var modalLiveWrap = document.getElementById("modal-live-wrap");
  var modalLiveLink = document.getElementById("modal-live-link");
  var modalTraceBody = document.getElementById("modal-trace-body");
  var modalCtaText = document.getElementById("modal-cta-text");
  var modalBookBtn = document.getElementById("modal-book-btn");
  var activeAgentId = null;
  var lastFocused = null;

  function setModalTab(tabName) {
    var isTrace = tabName === "trace";
    if (tabOverview) tabOverview.setAttribute("aria-selected", isTrace ? "false" : "true");
    if (tabTrace) tabTrace.setAttribute("aria-selected", isTrace ? "true" : "false");
    if (paneOverview) paneOverview.classList.toggle("hidden", isTrace);
    if (paneTrace) paneTrace.classList.toggle("hidden", !isTrace);
  }

  function buildSampleTrace(sample) {
    var frag = document.createDocumentFragment();
    sample.lines.forEach(function (line, idx) {
      if (line.tag) {
        var tagSpan = document.createElement("span");
        tagSpan.className = line.cls || "";
        tagSpan.textContent = line.tag;
        frag.appendChild(tagSpan);
      }
      if (line.text) {
        frag.appendChild(document.createTextNode(line.text));
      }
      if (line.highlight) {
        var hi = document.createElement("span");
        hi.className = line.highlight.cls;
        hi.textContent = line.highlight.text;
        frag.appendChild(hi);
      }
      if (line.after) {
        frag.appendChild(document.createTextNode(line.after));
      }
      if (idx < sample.lines.length - 1) {
        frag.appendChild(document.createTextNode("\n"));
      }
    });
    return frag;
  }

  function findAgent(id) {
    for (var i = 0; i < CONTENT.solutions.agents.length; i++) {
      if (CONTENT.solutions.agents[i].id === id) return CONTENT.solutions.agents[i];
    }
    return null;
  }

  function openAgentModal(agentId) {
    var agent = findAgent(agentId);
    if (!modal || !agent) return;
    activeAgentId = agentId;

    var hue = agent.hue;
    modalBadge.innerHTML =
      '<span class="inline-flex items-center gap-2 rounded-full bg-' + hue + '-soft text-' + hue + ' px-3 py-1 text-xs sm:text-sm font-medium">' +
      '<span class="w-2 h-2 rounded-full bg-' + hue + ' shrink-0" aria-hidden="true"></span>' +
      escapeHtml(agent.name) + ' · ' + escapeHtml(agent.category) +
      '</span>';

    modalTitle.textContent = agent.headline;

    modalPipeline.innerHTML = agent.pipeline
      .map(function (step, idx) {
        var sep = idx < agent.pipeline.length - 1 ? '<span class="text-muted" aria-hidden="true">→</span>' : "";
        return (
          '<span class="rounded-md bg-' + hue + '-soft text-' + hue + ' px-2 py-1">' +
          escapeHtml(step) +
          '</span>' +
          sep
        );
      })
      .join("");

    modalOutcomes.innerHTML = agent.outcomes
      .map(function (item) {
        return (
          '<li><strong class="text-ink font-semibold">' +
          escapeHtml(item.lead) +
          '</strong> ' +
          escapeHtml(item.body) +
          '</li>'
        );
      })
      .join("");

    if (agent.footnote) {
      modalFootnote.textContent = agent.footnote;
      modalFootnote.classList.remove("hidden");
    } else {
      modalFootnote.classList.add("hidden");
    }

    if (agent.liveDemoHref) {
      modalLiveLink.setAttribute("href", agent.liveDemoHref);
      modalLiveWrap.classList.remove("hidden");
    } else {
      modalLiveWrap.classList.add("hidden");
    }

    var sample = CONTENT.samples[agentId];
    if (sample && agent.hasSample) {
      modalTabs.classList.remove("hidden");
      modalTraceBody.innerHTML = "";
      modalTraceBody.appendChild(buildSampleTrace(sample));
      modalCtaText.textContent = "Want this customized for your " + sample.noun + "?";
    } else {
      modalTabs.classList.add("hidden");
      modalCtaText.textContent = "Have a repetitive workflow in mind? Let's scope it.";
    }

    setModalTab("overview");
    lastFocused = document.activeElement;
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    var closeBtn = modal.querySelector("[data-modal-close]");
    if (closeBtn) closeBtn.focus();
    track("agent_detail_open", { blueprint: agentId });
  }

  function closeModal() {
    if (!modal || modal.classList.contains("hidden")) return;
    modal.classList.add("hidden");
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function jumpToAuditForm(blueprintId) {
    var fieldBp = document.getElementById("field-blueprint");
    if (fieldBp) fieldBp.value = blueprintId || "";
    var contact = document.getElementById("contact");
    if (contact) contact.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    var nameInput = document.getElementById("field-name");
    if (nameInput) {
      setTimeout(function () { nameInput.focus(); }, reduceMotion ? 0 : 350);
    }
    track("cta_click", { source_cta: "modal_audit", blueprint: blueprintId || "general" });
  }

  if (tabOverview) tabOverview.addEventListener("click", function () { setModalTab("overview"); });
  if (tabTrace) {
    tabTrace.addEventListener("click", function () {
      setModalTab("trace");
      track("sample_open", { blueprint: activeAgentId });
    });
  }

  if (modal) {
    modal.querySelectorAll("[data-modal-close]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
  }

  if (modalBookBtn) {
    modalBookBtn.addEventListener("click", function () {
      var bp = activeAgentId;
      closeModal();
      jumpToAuditForm(bp);
    });
  }

  /* ============================ DELEGATED CLICK HANDLER ============================ */
  document.addEventListener("click", function (e) {
    var agentCard = e.target.closest("[data-agent-open]");
    if (agentCard) {
      openAgentModal(agentCard.getAttribute("data-agent-open"));
      return;
    }

    var expandCard = e.target.closest("[data-expand-card]");
    if (expandCard) {
      toggleExpandCard(expandCard);
      return;
    }

    var ctaEl = e.target.closest("[data-cta]");
    if (ctaEl) {
      track("cta_click", { source_cta: ctaEl.getAttribute("data-cta") });
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (modal && !modal.classList.contains("hidden")) {
        closeModal();
        return;
      }
      if (mobileMenu && !mobileMenu.classList.contains("hidden")) {
        setMobileMenu(false);
        return;
      }
    }

    if (e.key === "Tab" && modal && !modal.classList.contains("hidden")) {
      var focusables = modal.querySelectorAll('a[href],button,input,select,textarea,[tabindex]:not([tabindex="-1"])');
      focusables = Array.prototype.filter.call(focusables, function (el) {
        return !el.disabled && el.offsetParent !== null;
      });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ============================ UTM CAPTURE & FORMSPREE SUBMIT ============================ */
  var qs = new URLSearchParams(window.location.search);
  document.querySelectorAll("[data-utm]").forEach(function (el) {
    var val = qs.get(el.getAttribute("data-utm"));
    if (val) el.value = val;
  });

  var auditForm = document.getElementById("audit-form");
  if (auditForm) {
    auditForm.addEventListener("submit", function (ev) {
      ev.preventDefault();

      var gotcha = auditForm.querySelector('[name="_gotcha"]');
      if (gotcha && gotcha.value) return;

      var valErr = document.getElementById("form-validation-error");
      var netErr = auditForm.querySelector(".capture-error");
      var successEl = auditForm.parentElement.querySelector(".capture-success");
      var submitBtn = document.getElementById("audit-submit-btn");

      if (valErr) { valErr.textContent = ""; valErr.classList.add("hidden"); }
      if (netErr) netErr.classList.add("hidden");

      var nameVal = (auditForm.querySelector('[name="name"]').value || "").trim();
      var emailVal = (auditForm.querySelector('[name="email"]').value || "").trim();
      var companyVal = (auditForm.querySelector('[name="company_industry"]').value || "").trim();
      var workflowVal = (auditForm.querySelector('[name="workflow_pain"]').value || "").trim();

      if (!nameVal || !emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal) || !companyVal || !workflowVal) {
        if (valErr) {
          valErr.textContent = "Please fill in your name, a valid work email, company & industry, and the workflow you want to automate.";
          valErr.classList.remove("hidden");
        }
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending request…";
      }

      fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: new FormData(auditForm),
        headers: { Accept: "application/json" }
      })
        .then(function (r) {
          if (!r.ok) throw new Error("Formspree error");
          auditForm.classList.add("hidden");
          if (successEl) successEl.classList.remove("hidden");
          track("form_submit_ok", { source_cta: "workflow_audit" });
        })
        .catch(function () {
          if (netErr) netErr.classList.remove("hidden");
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = CONTENT.contact.submitLabel;
          }
        });
    });
  }
})();
