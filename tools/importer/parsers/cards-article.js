/* eslint-disable */
/* global WebImporter */
/**
 * Parser for variant: cards-article
 * Base block: cards
 * Source URL: https://wknd-trendsetters.site
 * Generated: 2026-06-12
 *
 * Source structure: a `.grid-layout.desktop-4-column` containing four
 * `a.article-card.card-link` anchors. Each anchor wraps:
 *   - `.article-card-image > img.cover-image` (cover image)
 *   - `.article-card-body`:
 *       - `.article-card-meta > span.tag` (category tag)
 *       - `.article-card-meta > span.paragraph-sm` (date)
 *       - `h3.h4-heading` (title)
 *
 * Target (cards) table: one row per card with two cells:
 *   [ imageCell, bodyCell ]. The body cell preserves the card link so the
 *   whole card remains clickable.
 */
export default function parse(element, { document }) {
  const cells = [];

  // Each card is an anchor; fall back to non-anchor card containers if present.
  const cards = Array.from(
    element.querySelectorAll(':scope > a.article-card, :scope > .article-card, :scope > a.card-link'),
  );

  cards.forEach((card) => {
    // Image cell: the cover image for the card.
    const img = card.querySelector('img.cover-image, .article-card-image img, img');

    // Content pieces inside the body.
    const tag = card.querySelector('.article-card-meta .tag, .tag');
    const date = card.querySelector(
      '.article-card-meta .paragraph-sm, .article-card-meta span:not(.tag)',
    );
    const title = card.querySelector('h3, h4, .h4-heading, [class*="heading"]');

    // Build the body content, preserving the card link.
    const href = card.getAttribute('href');
    const bodyContent = [];

    if (tag) bodyContent.push(tag);
    if (date) bodyContent.push(date);
    if (title) bodyContent.push(title);

    let bodyCell;
    if (href) {
      // Wrap the body content in an anchor so the card stays linkable.
      const link = document.createElement('a');
      link.setAttribute('href', href);
      bodyContent.forEach((node) => link.append(node));
      bodyCell = link;
    } else {
      bodyCell = bodyContent;
    }

    const imageCell = img ? [img] : [];
    cells.push([imageCell, bodyCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-article', cells });
  element.replaceWith(block);
}
