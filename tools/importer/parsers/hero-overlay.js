/* eslint-disable */
/* global WebImporter */
/**
 * Parser for variant: hero-overlay
 * Base block: hero
 * Source URL: https://wknd-trendsetters.site
 * Generated: 2026-06-12
 *
 * Source structure (validated against source.html):
 *   <div class="utility-position-relative utility-radius-card utility-overflow-clip">
 *     <img class="cover-image utility-overlay ...">   -> full-bleed background image
 *     <div class="overlay utility-z-index-1"></div>   -> decorative overlay tint
 *     <div class="card-body utility-text-on-overlay">  -> overlaid content
 *       <h2 class="h1-heading">...</h2>               -> headline
 *       <p class="subheading">...</p>                 -> subheading
 *       <div class="button-group"><a class="button inverse-button">...</a></div>
 *     </div>
 *   </div>
 *
 * Target table (hero): Row1 = block name, Row2 = background image (optional),
 * Row3 = title + subheading + CTA(s).
 */
export default function parse(element, { document }) {
  // Full-bleed background image (the block's own image, overlaid by content)
  const bgImage = element.querySelector('img.cover-image, img.utility-overlay, img[class*="cover"]');

  // Headline (H2 styled as h1-heading); fall back to other heading levels / heading-like class
  const heading = element.querySelector('h2, h1, h3, [class*="heading"]');

  // Subheading paragraph; prefer dedicated subheading class, fall back to first paragraph
  const description = element.querySelector('p.subheading, p[class*="subheading"], p');

  // CTA button(s) grouped in .button-group; fall back to standalone button links
  let ctaLinks = Array.from(element.querySelectorAll('.button-group a, a.button'));
  // De-duplicate (selectors may overlap on <a class="button"> inside .button-group)
  ctaLinks = ctaLinks.filter((a, i) => ctaLinks.indexOf(a) === i);

  const cells = [];

  // Row 2 (optional): full-bleed background image
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 3: title + subheading + CTA(s) combined in a single cell
  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (description) contentCell.push(description);
  if (ctaLinks.length) contentCell.push(...ctaLinks);
  cells.push([contentCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-overlay', cells });
  element.replaceWith(block);
}
