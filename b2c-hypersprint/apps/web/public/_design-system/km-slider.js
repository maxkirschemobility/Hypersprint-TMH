/**
 * Enhances [data-lp-km-slider] panels that wrap a ui-sdk <ui-slider>.
 * Keeps the km pill format, euro savings readout, and CTA ?km= in sync while dragging.
 * Formula: euro = km × data-kwh-per-km × data-euro-per-kwh (defaults 0.15 × 0.10).
 */
(() => {
  const ROOT_SEL = "[data-lp-km-slider]";

  function formatKm(km) {
    if (km <= 0) return "0 km";
    return `${new Intl.NumberFormat("de-DE").format(km)} km`;
  }

  function formatEuro(euro) {
    return `${new Intl.NumberFormat("de-DE", {
      maximumFractionDigits: 0,
    }).format(euro)},–`;
  }

  function readKm(value) {
    const raw = Array.isArray(value) ? value[0] : value;
    const km = Number(raw);
    return Number.isFinite(km) ? km : 0;
  }

  function enhance(root) {
    const slider = root.querySelector("ui-slider");
    if (!slider) return;

    const euroEl = root.querySelector("[data-lp-km-euro]");
    const cta = root.querySelector("[data-lp-km-cta]");
    const base = root.getAttribute("data-cta-base") || "";
    const kwhPerKm = Number(root.getAttribute("data-kwh-per-km") || "0.15");
    const euroPerKwh = Number(root.getAttribute("data-euro-per-kwh") || "0.10");

    slider.format = (value) => formatKm(readKm(value));

    const sync = (value) => {
      const km = readKm(value);
      const euro = Math.round(km * kwhPerKm * euroPerKwh);
      if (euroEl) euroEl.textContent = formatEuro(euro);
      if (cta && base) {
        const url = new URL(base, window.location.href);
        url.searchParams.set("km", String(km));
        cta.setAttribute("href", url.toString());
      }
    };

    slider.addEventListener("valuechange", (event) => {
      sync(event.detail.value);
    });

    const initial =
      slider.value ?? Number(slider.getAttribute("default-value") || "15000");
    sync(initial);
  }

  const boot = () => {
    const run = () => {
      document.querySelectorAll(ROOT_SEL).forEach(enhance);
    };
    if (window.customElements?.whenDefined) {
      customElements.whenDefined("ui-slider").then(run).catch(run);
    } else {
      run();
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
