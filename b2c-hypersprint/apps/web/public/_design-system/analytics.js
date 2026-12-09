/*
 * Google Analytics 4 for every Landing Page. Loaded by consent.js only after
 * Cookiebot reports statistics consent. Pages never reference Google directly.
 */
(function () {
  "use strict";

  // PLACEHOLDER: replace with the GA4 measurement ID once Marketing provides
  // the property. Until then nothing is measured.
  var GA_MEASUREMENT_ID = "G-XXXXXXXXXX";

  var pageName = window.location.pathname.split("/")[1] || "root";

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;

  gtag("js", new Date());
  // cookie_domain "none" keeps GA cookies host-only, off the parent domain.
  gtag("config", GA_MEASUREMENT_ID, {
    page_name: pageName,
    cookie_domain: "none",
  });

  var script = document.createElement("script");
  script.async = true;
  script.src =
    "https://www.googletagmanager.com/gtag/js?id=" +
    encodeURIComponent(GA_MEASUREMENT_ID);
  document.head.appendChild(script);
})();
