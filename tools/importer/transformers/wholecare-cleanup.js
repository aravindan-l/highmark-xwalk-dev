/* eslint-disable */
/* global WebImporter */

/**
 * Cleanup for the Highmark Wholecare page.
 * beforeTransform: drop non-content widgets (scripts, survey intercepts, cookie/toast banners,
 * search overlays) without touching the header/footer menus the parsers and fragments read.
 * afterTransform: strip leftover non-authorable elements.
 */
export default function transform(hookName, element, payload) {
  if (hookName === 'beforeTransform') {
    WebImporter.DOMUtils.remove(element, [
      'script',
      'style',
      'noscript',
      'iframe',
      'link',
      '.toast-message',
      '[class*="QSI"]',
      '#onetrust-consent-sdk',
      '.searchOverlay',
      '.tooltipHide',
    ]);
  }
  if (hookName === 'afterTransform') {
    WebImporter.DOMUtils.remove(element, ['script', 'style', 'noscript', 'iframe', 'link', 'svg', 'button']);
  }
}
