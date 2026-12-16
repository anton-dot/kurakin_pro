// Fixed-language pages already contain their complete text and metadata.
document.querySelectorAll('.lang-switcher a[hreflang]').forEach((link) => {
  link.addEventListener('click', () => {
    try {
      localStorage.setItem('kurakin-site-lang', link.hreflang);
    } catch {
      // Normal link navigation also works with storage disabled.
    }
  });
});
