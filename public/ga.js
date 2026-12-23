// Google Analytics 4 with Consent Mode v2 regional defaults (EEA/UK/CH).
// Loads only on the live domain (never on localhost, pages.dev or preview URLs).
if (location.hostname === 'kilosalibras.com' || location.hostname === 'www.kilosalibras.com') {
  var GA_ID = 'G-8RBJ5B0DRH';
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function () { dataLayer.push(arguments); };
  }
  if (!window.__kalConsentDefaultSet) {
    window.__kalConsentDefaultSet = true;
    gtag('consent', 'default', {
      ad_storage: 'denied',
      analytics_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      region: ['AT', 'BE', 'BG', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR', 'HU', 'IE', 'IS', 'IT', 'LI', 'LT', 'LU', 'LV', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK', 'GB', 'CH'],
      wait_for_update: 500
    });
  }
  gtag('js', new Date());
  gtag('config', GA_ID);
  var ga = document.createElement('script');
  ga.async = true;
  ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(ga);
}
