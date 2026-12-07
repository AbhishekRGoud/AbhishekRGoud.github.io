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
