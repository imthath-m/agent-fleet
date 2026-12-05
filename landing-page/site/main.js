/* Fleet landing page — vanilla JS:
 * - Modular section rendering from window.FLEET_CONTENT (data/content.js)
 * - Light/Dark theme toggle with prefers-color-scheme default + localStorage persistence
 * - Responsive mobile menu
 * - Scroll-reveal, sample-run modal, and Formspree AJAX form capture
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

  /* ============================ RENDER MODULAR SECTIONS ============================ */
  function renderSolutions() {
    var grid = document.getElementById("solutions-grid");
    if (!grid) return;

    grid.innerHTML = CONTENT.solutions.agents
      .map(function (agent) {
        var hue = agent.hue;
        var pipelineHtml = agent.pipeline
          .map(function (step, idx) {
            var sep = idx < agent.pipeline.length - 1 ? '<span class="text-muted" aria-hidden="true">→</span>' : "";
            return (
              '<span class="rounded-md bg-' + hue + '-soft text-' + hue + ' px-2 py-1">' +
              escapeHtml(step) +
              "</span>" +
              sep
            );
          })
          .join("");

        var outcomesHtml = agent.outcomes
          .map(function (item) {
            return (
              '<li><strong class="text-ink font-semibold">' +
              escapeHtml(item.lead) +
              "</strong> " +
              escapeHtml(item.body) +
              "</li>"
            );
          })
          .join("");

        var footnoteHtml = agent.footnote
          ? '<p class="mt-4 text-xs text-muted">' + escapeHtml(agent.footnote) + "</p>"
          : "";

        var actionsHtml = "";
        if (agent.isCustom) {
          actionsHtml =
            '<button type="button" class="text-sm font-semibold text-accent hover:underline underline-offset-4" data-scope-workflow="custom">' +
            escapeHtml(agent.ctaLabel || "Scope a Custom Workflow →") +
            "</button>";
        } else {
          actionsHtml =
            '<button type="button" class="text-sm font-semibold text-' + hue + ' hover:underline underline-offset-4" data-sample="' + escapeHtml(agent.id) + '">See a sample run →</button>' +
            (agent.liveDemoHref
              ? '<a href="' + escapeHtml(agent.liveDemoHref) + '" class="text-sm font-medium text-muted hover:text-ink hover:underline underline-offset-4">Try live trace →</a>'
              : "") +
            '<button type="button" class="ml-auto text-sm font-medium text-muted hover:text-ink hover:underline underline-offset-4" data-scope-workflow="' + escapeHtml(agent.id) + '">Customize for us</button>';
        }

        var customHighlight = agent.isCustom ? " border-accent/40 bg-accent-soft/20" : "";

        return (
          '<article id="card-' + escapeHtml(agent.id) + '" class="card agent-card p-6 sm:p-8 flex flex-col reveal hover:border-t-' + hue + customHighlight + '">' +
          '<div class="flex items-start justify-between gap-3">' +
          '<span class="inline-flex items-center gap-2 rounded-full bg-' + hue + '-soft text-' + hue + ' px-3 py-1 text-xs sm:text-sm font-medium">' +
          '<span class="w-2 h-2 rounded-full bg-' + hue + ' shrink-0" aria-hidden="true"></span>' +
          escapeHtml(agent.name) + " · " + escapeHtml(agent.category) +
          "</span>" +
          '<span class="font-mono text-xs text-muted whitespace-nowrap mt-1">' + escapeHtml(agent.badge) + "</span>" +
          "</div>" +
          '<h3 class="mt-4 text-ink">' + escapeHtml(agent.headline) + "</h3>" +
          '<div class="mt-4 flex flex-wrap items-center gap-1.5 font-mono text-xs">' + pipelineHtml + "</div>" +
          '<ul class="mt-5 space-y-2.5 text-sm text-body">' + outcomesHtml + "</ul>" +
          footnoteHtml +
          '<div class="mt-auto pt-6 border-t border-border/70 mt-6 flex items-center flex-wrap gap-4">' +
          actionsHtml +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderSteps() {
    var grid = document.getElementById("steps-grid");
    if (!grid) return;

    grid.innerHTML = CONTENT.howWeWork.steps
      .map(function (step) {
        return (
          '<div class="card p-6 sm:p-8 flex flex-col reveal">' +
          '<div class="flex items-baseline justify-between gap-3">' +
          '<span class="font-mono text-2xl sm:text-3xl font-bold text-accent">' + escapeHtml(step.number) + "</span>" +
          '<span class="font-mono text-xs rounded-md bg-accent-soft text-accent px-2.5 py-1">' + escapeHtml(step.duration) + "</span>" +
          "</div>" +
          '<h3 class="mt-4 text-ink">' + escapeHtml(step.title) + "</h3>" +
          '<p class="mt-3 text-sm sm:text-base text-body">' + escapeHtml(step.description) + "</p>" +
          "</div>"
        );
      })
      .join("");
  }

  function renderVerticals() {
    var grid = document.getElementById("verticals-grid");
    if (!grid) return;

    grid.innerHTML = CONTENT.industries.verticals
      .map(function (v) {
        var tasksHtml = v.tasks
          .map(function (task) {
            return (
              '<li class="flex items-start gap-2.5">' +
              '<span class="text-accent font-bold mt-0.5 shrink-0" aria-hidden="true">→</span>' +
              "<span>" + escapeHtml(task) + "</span>" +
              "</li>"
            );
          })
          .join("");

        return (
          '<article class="card p-6 sm:p-8 flex flex-col reveal" data-vertical="' + escapeHtml(v.slug) + '">' +
          '<h3 class="text-ink text-xl">' + escapeHtml(v.name) + "</h3>" +
          '<p class="mt-2 text-sm text-muted">' + escapeHtml(v.summary) + "</p>" +
          '<ul class="mt-5 space-y-3 text-sm text-body">' + tasksHtml + "</ul>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderGuarantees() {
    var grid = document.getElementById("guarantees-grid");
    if (!grid) return;

    grid.innerHTML = CONTENT.production.guarantees
      .map(function (g) {
        return (
          '<div class="card p-6 sm:p-7 reveal">' +
          '<span class="inline-block font-mono text-xs text-accent bg-accent-soft rounded-md px-2.5 py-1">' +
          escapeHtml(g.tag) +
          "</span>" +
          '<h3 class="mt-4 text-ink">' + escapeHtml(g.title) + "</h3>" +
          '<p class="mt-2.5 text-sm sm:text-base text-body">' + escapeHtml(g.description) + "</p>" +
          "</div>"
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
            setTimeout(function () { e.target.classList.add("revealed"); }, (i % 4) * 55);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "40px 0px 40px 0px" }
    );
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ============================ SCOPE WORKFLOW SHORTCUT ============================ */
  function jumpToAuditForm(blueprintId) {
    var fieldBp = document.getElementById("field-blueprint");
    if (fieldBp) fieldBp.value = blueprintId || "";
    var contact = document.getElementById("contact");
    if (contact) contact.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    var nameInput = document.getElementById("field-name");
    if (nameInput) {
      setTimeout(function () { nameInput.focus(); }, reduceMotion ? 0 : 350);
    }
    track("cta_click", { source_cta: "blueprint_scope", blueprint: blueprintId || "general" });
  }

  document.addEventListener("click", function (e) {
    var scopeBtn = e.target.closest("[data-scope-workflow]");
    if (scopeBtn) {
      jumpToAuditForm(scopeBtn.getAttribute("data-scope-workflow"));
      return;
    }

    var sampleBtn = e.target.closest("[data-sample]");
    if (sampleBtn) {
      openModal(sampleBtn.getAttribute("data-sample"));
      return;
    }

    var ctaEl = e.target.closest("[data-cta]");
    if (ctaEl) {
      track("cta_click", { source_cta: ctaEl.getAttribute("data-cta") });
    }
  });

  /* ============================ SAMPLE-RUN MODAL ============================ */
  var modal = document.getElementById("modal");
  var modalBody = document.getElementById("modal-body");
  var modalName = modal ? modal.querySelector("[data-modal-name]") : null;
  var modalCtaText = modal ? modal.querySelector("[data-modal-cta-text]") : null;
  var modalBookBtn = document.getElementById("modal-book-btn");
  var activeSampleId = null;
  var lastFocused = null;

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

  function openModal(sampleId) {
    var sample = CONTENT.samples[sampleId];
    if (!modal || !sample) return;
    activeSampleId = sampleId;
    modalBody.innerHTML = "";
    modalBody.appendChild(buildSampleTrace(sample));
    if (modalName) modalName.textContent = sample.name;
    if (modalCtaText) modalCtaText.textContent = "Want this customized for your " + sample.noun + "?";
    lastFocused = document.activeElement;
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    var closeBtn = modal.querySelector("[data-modal-close]");
    if (closeBtn) closeBtn.focus();
    track("sample_open", { blueprint: sampleId });
  }

  function closeModal() {
    if (!modal || modal.classList.contains("hidden")) return;
    modal.classList.add("hidden");
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  if (modal) {
    modal.querySelectorAll("[data-modal-close]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
  }

  if (modalBookBtn) {
    modalBookBtn.addEventListener("click", function () {
      var bp = activeSampleId;
      closeModal();
      jumpToAuditForm(bp);
    });
  }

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
      if (gotcha && gotcha.value) return; // honeypot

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
