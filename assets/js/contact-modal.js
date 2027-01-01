(() => {
  "use strict";

  const modal = document.getElementById("contactModal");
  const form = document.getElementById("portfolioContactForm");
  const success = document.getElementById("contactSuccess");
  const formStartedAt = document.getElementById("contactFormStartedAt");
  const enquiryType = document.getElementById("modal-enquiry-type");
  const subjectInput = document.getElementById("modal-subject");
  const prefixes = { job: "[Job role] ", freelance: "[Freelance project] ", team: "[Full team project] " };
  const setType = (value) => {
    const selected = Object.prototype.hasOwnProperty.call(prefixes, value) ? value : "job";
    if (enquiryType) enquiryType.value = selected;
    if (subjectInput) subjectInput.maxLength = 160 - prefixes[selected].length;
  };
  setType(new URLSearchParams(window.location.search).get("type"));
  enquiryType?.addEventListener("change", () => setType(enquiryType.value));
  const turnstileContainer = document.getElementById("portfolioTurnstile");
  const submitButton = form?.querySelector('button[type="submit"]');
  const WORKER_CONTACT_URL = "https://abhishek-portfolio-contact.abhigoudtesting.workers.dev/api/contact";
  let turnstileWidgetId = null;
  let previousFocus = null;
  let renderAttempts = 0;

  if (!modal || !form) return;

  const renderTurnstile = () => {
    if (!modal.classList.contains("open") || !turnstileContainer || turnstileWidgetId !== null) return;
    if (!window.turnstile) {
      if (renderAttempts++ < 20) window.setTimeout(renderTurnstile, 250);
      return;
    }
    turnstileWidgetId = window.turnstile.render(turnstileContainer, {
      sitekey: "0x4AAAAAAGf9veYCXT49GYKl",
      action: "contact",
      theme: "dark",
      size: "flexible",
      "expired-callback": () => {
        const status = document.getElementById("contactFormStatus");
        if (status) status.textContent = "Security verification expired. Please complete the challenge again.";
      },
      "error-callback": () => {
        const status = document.getElementById("contactFormStatus");
        if (status) status.textContent = "Security verification could not load. Please refresh the page and try again.";
      }
    });
  };

  const openModal = () => {
    previousFocus = document.activeElement;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-dialog")?.scrollTo({ top: 0 });
    if (formStartedAt) formStartedAt.value = String(Date.now());
    renderAttempts = 0;
    renderTurnstile();
    window.setTimeout(() => document.getElementById("modal-name")?.focus({ preventScroll: true }), 120);
  };

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
  };

  document.querySelectorAll("[data-open-contact]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      openModal();
    });
  });

  modal.querySelectorAll("[data-close-contact]").forEach((trigger) => {
    trigger.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (!modal.classList.contains("open")) return;
    if (event.key === "Escape") {
      closeModal();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = [...modal.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')]
      .filter((element) => element.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener("load", renderTurnstile);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const file = document.getElementById("modal-file")?.files?.[0];
    if (file) {
      const allowed = /\.(pdf|doc|docx|txt)$/i.test(file.name);
      if (!allowed || file.size >= 4 * 1024 * 1024) {
        window.alert(!allowed ? "Please attach a PDF, DOC, DOCX or TXT file." : "Please keep the attachment smaller than 4 MB.");
        return;
      }
    }

    const status = document.getElementById("contactFormStatus");
    if (!window.turnstile || turnstileWidgetId === null) {
      if (status) status.textContent = "Security verification is still loading. Please wait a moment and try again.";
      renderAttempts = 0;
      renderTurnstile();
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "SENDING…";
    }
    if (status) status.textContent = "Verifying and sending your enquiry…";

    try {
      const formData = new FormData(form);
      const selectedType = enquiryType?.value || "job";
      const subject = (subjectInput?.value || "").trim();
      formData.set("subject", (prefixes[selectedType] || prefixes.job) + subject);
      const phoneInput = document.getElementById("modal-phone");
      const countryCode = document.getElementById("phone-country")?.value || "+91";
      const enteredPhone = (phoneInput?.value || "").trim();
      formData.set("phone", enteredPhone.startsWith("+") ? enteredPhone : countryCode + " " + enteredPhone);

      const response = await fetch(WORKER_CONTACT_URL, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.ok !== true) {
        throw new Error(result.message || "We couldn’t submit your enquiry. Please try again.");
      }
      form.hidden = true;
      success.hidden = false;
      success.querySelector("button[data-close-contact]")?.focus();
    } catch (error) {
      if (status) status.textContent = error.message || "Unable to send your enquiry. Please try again.";
      if (window.turnstile && turnstileWidgetId !== null) window.turnstile.reset(turnstileWidgetId);
      if (formStartedAt) formStartedAt.value = String(Date.now());
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = "➤ SEND ENQUIRY";
      }
    }
  });
})();
