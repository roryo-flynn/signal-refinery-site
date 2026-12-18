SIGNAL REFINERY — STATIC SITE

Files
  index.html      the page (served at https://signalrefinery.co/)
  styles.css      layout and colours
  images/         the Ripple image (desktop + mobile, dark + light) as SVG
  analytics.js    Google Analytics 4 (Measurement ID set inside this file)
  favicon.svg, robots.txt, sitemap.xml, CNAME (signalrefinery.co)

Colour scheme
  Dark by default. The wordmark ("SIGNAL REFINERY") is the dark/light switch:
  click it to flip data-theme on <html> and swap the ripple image. The choice
  is remembered in localStorage ("sr-theme") and restored before first paint.
  It is deliberately undiscoverable: cursor pointer plus a title tooltip are
  the only cues; keyboard focus shows a ring.
  Markup: <button id="theme-toggle"> inside <h1 class="mark"> in index.html.
  Script: the inline <script> in <head> (pre-paint restore + click wiring).
  CSS: the --bg/--ink/--muted/--accent variables in styles.css. For a different
  first-visit default, change data-theme="dark" on <html> in index.html.

GitHub Pages
  Deployed from the main branch, / (root). Custom domain: signalrefinery.co.

Google Analytics (GA4)
  One-time setup in the GA4 console (analytics.google.com):
    1. Admin -> Create -> Property: "Signal Refinery", time zone New York,
       currency USD.
    2. In the new property: Data streams -> Add stream -> Web.
       URL: https://signalrefinery.co   Stream name: signalrefinery.co
       (Enhanced measurement stays ON: page views, scrolls, outbound clicks.)
    3. Copy the Measurement ID (G-XXXXXXXXXX) from the stream details.
    4. Paste it into analytics.js as MEASUREMENT_ID.
    5. Commit and push to main; GitHub Pages redeploys in about a minute.
  Verify: GA4 -> Reports -> Realtime (visit the site) or the Google tag
  Assistant browser extension.

  analytics.js is loaded by index.html. It also sends a
  "contact_click" event when the hello@signalrefinery.co link is clicked.
  Until a real ID is pasted in, analytics.js does nothing.

  Why gtag.js and not Tag Manager: the site is a handful of static pages with
  one interaction, so a container would add a second script, a second ID and
  configuration that lives outside git, for no gain. gtag.js carries the same
  events and handles new pages without any rework. If the site later needs
  several vendor tags (Ads remarketing, Meta, LinkedIn), move the GA4 config
  into a GTM container then; the events below carry over unchanged.

  Adding a page (e.g. a case study)
    1. Copy the <head> block from index.html, including:
         <script src="analytics.js" defer></script>
       That is all analytics needs; page views are collected automatically.
    2. Add the page's URL to sitemap.xml.
    3. For a custom event, call srTrack from the page, e.g.
         window.srTrack('case_study_view', { slug: 'example' })
       srTrack is defined by analytics.js and is a no-op if analytics is not
       configured, so it is always safe to call. Register any custom event
       params you want to report on in GA4 -> Admin -> Custom definitions.
