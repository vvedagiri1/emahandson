/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: wknd-trendsetters site-wide cleanup.
 * All selectors are taken from the captured DOM in migration-work/cleaned.html.
 *
 * Non-authorable site chrome found in captured DOM:
 *   - <a class="skip-link">Skip to main content</a>  (accessibility shortcut, not authored)
 *   - <div class="navbar"> ... </div>                 (global header / nav, mega-menu, mobile toggle)
 *   - <footer class="footer inverse-footer"> ... </footer> (global footer)
 *
 * The page content authors edit lives inside <main id="main-content">; everything
 * removed here is layout shell added by the site, not page content.
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.afterTransform) {
    // Remove global chrome (selectors from captured DOM: cleaned.html)
    WebImporter.DOMUtils.remove(element, [
      '.skip-link',   // <a href="#main-content" class="skip-link">
      '.navbar',      // <div class="navbar"> global header + mega menu + mobile toggle
      'footer.footer', // <footer class="footer inverse-footer">
    ]);

    // Strip framework attributes left on elements (Astro scoping hooks seen in cleaned.html)
    element.querySelectorAll('[data-astro-cid-37fxchfa], [data-astro-cid-rbygaycu]').forEach((el) => {
      el.removeAttribute('data-astro-cid-37fxchfa');
      el.removeAttribute('data-astro-cid-rbygaycu');
    });
  }
}
