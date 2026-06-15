/* eslint-disable */
/* global WebImporter */
/**
 * Parser for variant: hero-intro
 * Base block: hero
 * Source URL: https://wknd-trendsetters.site
 * Generated: 2026-06-12
 *
 * Source structure (validated against source.html):
 *   <div class="grid-layout grid-gap-xxl">
 *     <div>                              -> text column
 *       <h1 class="h1-heading">...</h1>
 *       <p class="subheading">...</p>
 *       <div class="button-group"><a class="button">...</a> x2</div>
 *     </div>
 *     <div class="grid-layout grid-gap-xs"> -> image group
 *       <img class="cover-image"> x3
 *     </div>
 *   </div>
 *
 * Target table (hero): Row1 = block name, Row2 = image(s) (optional),
 * Row3 = title + subheading + CTAs.
 */
export default function parse(element, { document }) {
  // Heading (H1 hero headline) with fallbacks for heading-level variation
  const heading = element.querySelector('h1, h2, h3, [class*="heading"]');

  // Subheading paragraph; prefer the dedicated subheading class, fall back to first paragraph
  const description = element.querySelector('p.subheading, p[class*="subheading"], p');

  // CTA buttons grouped in .button-group; fall back to any standalone button links
  let ctaLinks = Array.from(element.querySelectorAll('.button-group a, a.button'));
  // De-duplicate (mutually exclusive selectors may overlap on <a class="button"> inside .button-group)
  ctaLinks = ctaLinks.filter((a, i) => ctaLinks.indexOf(a) === i);

  // Cover image group (three images beside the text). Use the cover-image class.
  const images = Array.from(element.querySelectorAll('img.cover-image, img[class*="cover"]'))
    .filter((img, i, arr) => arr.indexOf(img) === i);

  const cells = [];

  // Row 2 (optional): background/cover image group
  if (images.length) {
    cells.push([images]);
  }

  // Row 3: title + subheading + CTA buttons combined in a single cell
  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (description) contentCell.push(description);
  if (ctaLinks.length) contentCell.push(...ctaLinks);
  cells.push([contentCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-intro', cells });
  element.replaceWith(block);
}
