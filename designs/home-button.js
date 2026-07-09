/* Floating "Home" button injected on every design page.
   Fixed to the viewport (sits beside the phone frame on desktop,
   in the corner on real phones) so users can always return to the
   landing page. */
(function () {
  var a = document.createElement('a');
  a.href = '../index.html';
  a.setAttribute('aria-label', 'Back to home');
  a.innerHTML =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg><span>Home</span>';
  a.style.cssText = [
    'position:fixed', 'left:20px', 'bottom:20px', 'z-index:99999',
    'display:inline-flex', 'align-items:center', 'gap:8px',
    'padding:11px 18px 11px 15px', 'border-radius:999px',
    'background:#0E1B26', 'color:#fff',
    'font-family:Poppins,system-ui,sans-serif', 'font-size:13px', 'font-weight:600',
    'line-height:1', 'text-decoration:none',
    'box-shadow:0 8px 24px rgba(4,31,54,.30)',
    'opacity:.94', 'transition:opacity .15s ease, transform .15s ease'
  ].join(';');
  a.addEventListener('mouseenter', function () {
    a.style.opacity = '1';
    a.style.transform = 'translateY(-2px)';
  });
  a.addEventListener('mouseleave', function () {
    a.style.opacity = '.94';
    a.style.transform = 'none';
  });
  (document.body || document.documentElement).appendChild(a);
})();
