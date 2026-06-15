/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards-gallery.
 * Base block: cards
 * Source: https://wknd-trendsetters.site (homepage, "Style gallery" section)
 * Generated: 2026-06-12
 *
 * Intent: Image-only gallery — a grid of eight square (1x1) cover images,
 * 4 columns on desktop. Each gallery item (div.utility-aspect-1x1) becomes a
 * single card row containing only the image (no title/text), per the cards
 * block structure (image in the first cell; text cell omitted for image-only).
 */
export default function parse(element, { document }) {
  // Each gallery item wraps a single cover image.
  // Validated against source: div.utility-aspect-1x1 > img.cover-image
  let items = Array.from(element.querySelectorAll(':scope > .utility-aspect-1x1'));
  if (!items.length) {
    // Fallback: any direct children that contain an image
    items = Array.from(element.querySelectorAll(':scope > div'))
      .filter((div) => div.querySelector('img'));
  }

  const cells = [];

  items.forEach((item) => {
    const img = item.querySelector('img.cover-image, img');
    if (!img) return;
    // Image-only card: single image cell per row (no text content).
    cells.push([img]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-gallery', cells });
  element.replaceWith(block);
}
