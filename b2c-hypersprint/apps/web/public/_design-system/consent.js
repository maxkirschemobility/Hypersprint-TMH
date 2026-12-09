/*
 * Cookie consent for Landing Pages (ADR 0003).
 * Cookiebot renders the banner. Google Consent Mode v2 starts denied, and
 * analytics.js (gtag.js) loads only after Cookiebot reports statistics consent.
 */
(function () {
  "use strict";

  // PLACEHOLDER: replace with the real Cookiebot domain group ID (CBID) from the
  // Cookiebot account. The site must not ship with this value.
  var COOKIEBOT_CBID = "00000000-0000-0000-0000-000000000000";
  var analyticsRequested = false;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;

  // Must run before Cookiebot or any Google tag. Consent Mode requires the defaults first.
  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    wait_for_update: 500,
  });

  function deleteAnalyticsCookies() {
    document.cookie.split(";").forEach(function (part) {
      var name = part.split("=")[0].trim();
      if (name.indexOf("_ga") === 0) {
        document.cookie =
          name + "=; Path=/; Max-Age=0; SameSite=Lax; Secure";
      }
    });
  }

  function loadAnalytics() {
    if (analyticsRequested) return;
    analyticsRequested = true;
    var script = document.createElement("script");
    script.src = "/_design-system/analytics.js?v=167d456a";
    script.async = true;
    document.head.appendChild(script);
  }

  function onConsentReady() {
    var consent = window.Cookiebot && window.Cookiebot.consent;
    if (!consent) return;
    if (consent.statistics) {
      loadAnalytics();
    } else if (analyticsRequested) {
      // gtag.js cannot be unloaded from a running page.
      deleteAnalyticsCookies();
      window.location.reload();
    }
  }

  function loadCookiebot() {
    var script = document.createElement("script");
    script.id = "Cookiebot";
    script.src = "https://consent.cookiebot.com/uc.js";
    script.setAttribute("data-cbid", COOKIEBOT_CBID);
    script.async = true;
    document.head.appendChild(script);
  }

  function init() {
    window.addEventListener("CookiebotOnConsentReady", onConsentReady);
    loadCookiebot();
    document.querySelectorAll("[data-lp-cookie-settings]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        if (window.Cookiebot) window.Cookiebot.renew();
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
