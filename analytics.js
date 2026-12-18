// Google Analytics 4 for signalrefinery.co.
// The Measurement ID below is the ONLY place it needs to be set. Get it from
// GA4 -> Admin -> Data streams -> signalrefinery.co (looks like G-XXXXXXXXXX).
(() => {
  const MEASUREMENT_ID = 'G-KDTL6DZ7NC';

  // Custom events for any page: srTrack('case_study_view', { slug: 'example' }).
  // Safe to call even when analytics is not configured or not loaded.
  window.srTrack = () => {};

  // Until a real ID is pasted in, do nothing (no requests, no errors).
  if (MEASUREMENT_ID.includes('XXXX')) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID);

  window.srTrack = (name, params = {}) => window.gtag('event', name, params);

  // The only action on the page is the email link, so record it as an event.
  document.addEventListener('click', (event) => {
    const target = event.target;
    const link = target && typeof target.closest === 'function'
      ? target.closest('a[href^="mailto:"]')
      : null;
    if (!link) return;
    window.srTrack('contact_click', {
      link_url: link.href,
      link_text: (link.textContent || '').trim(),
    });
  });
})();
