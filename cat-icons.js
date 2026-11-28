/* Category icons (red line icons) shared by the home, shop and product pages.
   catIcon('Perfume') -> inline <svg> that takes its colour from the text colour. */
(function () {
  var P = {
    perfume: '<rect x="9" y="2.5" width="6" height="3.5" rx="1"/><path d="M10.5 6v2M13.5 6v2"/><rect x="5.5" y="8" width="13" height="13" rx="3.5"/><path d="M9 14h6"/>',
    watch: '<path d="M9 7l.8-4h4.4L15 7M9 17l.8 4h4.4L15 17"/><circle cx="12" cy="12" r="5"/><path d="M12 9.5V12l1.8 1.2"/>',
    shoe: '<path d="M3 17v-4.2c0-.6.4-1.1 1-1.2l3.2-.7 2.1-3.3 2 1.3c1 .7 2.1 1.2 3.3 1.5l3.6.9c1.5.4 2.8 1.7 2.8 3.2V17z"/><path d="M3 17h18"/><path d="M10.2 11.2l1.1 1.6"/>',
    sun: '<path d="M3 9.5h18"/><path d="M4.5 9.5l.8 5c.2 1.2 1.2 2 2.4 2h1.1c1.3 0 2.4-1 2.5-2.3l.2-2.7"/><path d="M19.5 9.5l-.8 5c-.2 1.2-1.2 2-2.4 2h-1.1c-1.3 0-2.4-1-2.5-2.3l-.2-2.7"/><path d="M10.6 11.6c.9-.5 1.9-.5 2.8 0"/>',
    bag: '<path d="M5 8h14l1 12H4L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.2"/>'
  };
  function kind(n) {
    n = String(n || '').toLowerCase();
    if (/perfume|fragrance|attar|scent|cologne|deo/.test(n)) return 'perfume';
    if (/watch/.test(n)) return 'watch';
    if (/shoe|sneaker|footwear|slipper|sandal|loafer/.test(n)) return 'shoe';
    if (/sun|shade|glass|eyewear|frame/.test(n)) return 'sun';
    if (/bag|wallet|belt|purse|clutch/.test(n)) return 'bag';
    if (/^new|latest|arrival/.test(n)) return 'spark';
    return 'tag';
  }
  window.catIcon = function (name) {
    return '<svg class="cat-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[kind(name)] + '</svg>';
  };
})();

/* One WhatsApp button for every product card (home + shop). waCtaInner() is the button's inside. */
window.waCtaInner = function () {
  return '<small class="wa-cta-top">For price &amp; more info</small>' +
    '<span class="wa-cta-btn"><i class="wa-cta-ic"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.6.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.800 11.900 11.900 0 0 0 4.600 4.100c1.700.7 2.400.8 3.300.7a2.800 2.800 0 0 0 1.800-1.300 2.200 2.200 0 0 0 .2-1.300c-.1-.1-.2-.2-.5-.3z"/></svg></i><b>Ask us on WhatsApp</b></span>';
};
