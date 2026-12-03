// Google Analytics 4 – loads only on the live domain (never on localhost, pages.dev or preview URLs).
if (location.hostname === 'kilosalibras.com' || location.hostname === 'www.kilosalibras.com') {
  var GA_ID = 'G-8RBJ5B0DRH';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID);
  var ga = document.createElement('script');
  ga.async = true;
  ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(ga);
}
