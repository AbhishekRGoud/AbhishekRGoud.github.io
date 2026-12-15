/* Shared responsive navigation for standalone portfolio pages. */
(() => {
  const GTM_ID = "GTM-5WB2D6PC";
  window.dataLayer = window.dataLayer || [];
  const gtmAlreadyStarted = window.dataLayer.some(item => item && item.event === "gtm.js");
  if (!gtmAlreadyStarted && !document.getElementById("portfolio-gtm-loader")) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const script = document.createElement("script");
    script.id = "portfolio-gtm-loader";
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(GTM_ID);
    const firstScript = document.getElementsByTagName("script")[0];
    if (firstScript && firstScript.parentNode) firstScript.parentNode.insertBefore(script, firstScript);
    else document.head.appendChild(script);
  }
})();

/* Privacy-conscious portfolio events for the existing GTM container.
   Never send form values, email addresses, phone numbers, filenames or query strings. */
(() => {
  const pushEvent = (name, fields = {}) => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...fields });
  };

  document.addEventListener("click", event => {
    const link = event.target.closest && event.target.closest("a[href]");
    if (!link) return;

    let destination;
    try { destination = new URL(link.href, window.location.href); }
    catch (_) { return; }

    const path = destination.pathname;
    const text = (link.textContent || link.getAttribute("aria-label") || "link").replace(/\\s+/g, " ").trim().slice(0, 80);
    const location = link.closest("header") ? "header" : link.closest("footer") ? "footer" : link.closest("section")?.id || "content";
    const common = { cta_label: text, cta_location: location, page_path: window.location.pathname };

    if (path === "/contact/" || destination.searchParams.get("contact") === "1") {
      pushEvent("portfolio_contact_cta_click", common);
    } else if (path === "/resume.html") {
      pushEvent("portfolio_resume_click", common);
    } else if (path === "/projects/") {
      pushEvent("portfolio_projects_click", common);
    } else if (destination.hostname === "www.linkedin.com" && destination.pathname.startsWith("/in/")) {
      pushEvent("portfolio_linkedin_click", common);
    } else if (destination.hostname === "github.com" && destination.pathname.toLowerCase().startsWith("/abhishekrgoud")) {
      pushEvent("portfolio_github_click", common);
    }
  }, { passive: true });

  const contactModal = document.getElementById("contactModal");
  if (contactModal && "MutationObserver" in window) {
    let modalWasOpen = false;
    new MutationObserver(() => {
      const isOpen = contactModal.classList.contains("open");
      if (isOpen && !modalWasOpen) pushEvent("portfolio_contact_modal_open", { page_path: window.location.pathname });
      modalWasOpen = isOpen;
    }).observe(contactModal, { attributes: true, attributeFilter: ["class"] });
  }

  const contactSuccess = document.getElementById("contactSuccess");
  if (contactSuccess && "MutationObserver" in window) {
    let successTracked = false;
    new MutationObserver(() => {
      if (!successTracked && !contactSuccess.hidden) {
        successTracked = true;
        pushEvent("portfolio_contact_submit_success", { form_type: "portfolio_contact", page_path: window.location.pathname });
      }
    }).observe(contactSuccess, { attributes: true, attributeFilter: ["hidden"] });
  }
})();

/* Shared responsive navigation for standalone portfolio pages. */
(() => {
  const toggle = document.querySelector("[data-site-menu-toggle]");
  const nav = document.getElementById("nav");
  if (!toggle || !nav || toggle.dataset.bound === "true") return;
  toggle.dataset.bound = "true";
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.textContent = isOpen ? "✕" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "☰";
  }));
})();

/* Progressive enhancement: subtle scroll reveals and cursor-aware card lighting. */
(() => {
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cards = document.querySelectorAll(".expertise-card,.case-card,.process-card,.process,.service-card,.skill-card,.education-card,.repo-card,.blog-card,.choice,.post,.article,.project,.timeline-card,.card");
  cards.forEach(card => {
    card.classList.add("interactive-card");
    if (reduceMotion) return;
    card.addEventListener("pointermove", event => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--pointer-x", (event.clientX - rect.left) + "px");
      card.style.setProperty("--pointer-y", (event.clientY - rect.top) + "px");
    }, {passive:true});
  });
  if (!reduceMotion && "IntersectionObserver" in window) {
    const targets = document.querySelectorAll("main section,.choice,.post,.article,.project,.expertise-card,.case-card,.process-card,.process,.service-card,.skill-card,.education-card,.repo-card,.blog-card,.timeline-card");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("motion-reveal","is-visible");
        observer.unobserve(entry.target);
      });
    }, {threshold:0.08,rootMargin:"0px 0px -35px 0px"});
    targets.forEach(el => { if (!el.classList.contains("visible")) observer.observe(el); });
  }
  const params = new URLSearchParams(window.location.search);
  if (params.get("contact") === "1") {
    window.setTimeout(() => {
      const trigger = document.querySelector("[data-open-contact]");
      if (trigger) trigger.click();
      else {
        const modal = document.getElementById("contactModal");
        if (modal) {
          modal.classList.add("open");
          modal.setAttribute("aria-hidden","false");
          document.body.classList.add("modal-open");
          modal.querySelector("#modal-name")?.focus({preventScroll:true});
        }
      }
    }, 220);
  }
})();


/* Portfolio-wide cursor spotlight: lightweight, throttled and touch/reduced-motion safe. */
(() => {
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (reduceMotion || !finePointer || document.querySelector(".cursor-aura")) return;

  const aura = document.createElement("div");
  aura.className = "cursor-aura";
  aura.setAttribute("aria-hidden", "true");
  document.body.appendChild(aura);

  let frame = 0;
  let pointerX = -1000;
  let pointerY = -1000;

  document.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      aura.style.transform = `translate3d(${pointerX}px,${pointerY}px,0) translate(-50%,-50%)`;
      aura.classList.add("is-active");
      frame = 0;
    });
  }, { passive: true });

  document.addEventListener("pointerleave", () => aura.classList.remove("is-active"));
  document.addEventListener("pointerdown", () => {
    aura.animate(
      [{ opacity: .9, transform: `translate3d(${pointerX}px,${pointerY}px,0) translate(-50%,-50%) scale(1)` },
       { opacity: .55, transform: `translate3d(${pointerX}px,${pointerY}px,0) translate(-50%,-50%) scale(.88)` },
       { opacity: .9, transform: `translate3d(${pointerX}px,${pointerY}px,0) translate(-50%,-50%) scale(1)` }],
      { duration: 260, easing: "ease-out" }
    );
  }, { passive: true });
})();


/* Accessible, persistent light/dark theme control shared by portfolio headers. */
(() => {
  const button = document.querySelector("[data-theme-toggle]");
  if (!button) return;

  const root = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const applyTheme = (theme) => {
    const next = theme === "light" ? "light" : "dark";
    root.dataset.theme = next;
    button.setAttribute("aria-label", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
    button.setAttribute("title", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
    if (themeMeta) themeMeta.setAttribute("content", next === "light" ? "#f4f7fb" : "#080b12");
    try { localStorage.setItem("portfolio-theme", next); } catch (_) {}
  };

  applyTheme(root.dataset.theme || "dark");
  button.addEventListener("click", () => {
    applyTheme(root.dataset.theme === "light" ? "dark" : "light");
  });
})();
