/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-article.
 * Base block: columns
 * Source: https://wknd-trendsetters.site (section.section:has(.breadcrumbs) .grid-layout)
 * Generated: 2026-06-12
 *
 * Layout: side-by-side two-column article intro.
 *   - Left column: cover image (3x2 aspect)
 *   - Right column: breadcrumbs, H2 heading, byline/date/read-time metadata
 *
 * Target table (columns block): first row is the block name; the single
 * content row contains one cell per visual column (two cells here).
 */
export default function parse(element, { document }) {
  // The grid-layout's direct children are the visual columns.
  const columnDivs = Array.from(element.querySelectorAll(':scope > div'));

  // Build one cell per column, preserving the original child nodes/elements.
  // Skip any column that has no meaningful content.
  const contentCells = columnDivs
    .map((col) => {
      const cellContent = Array.from(col.childNodes).filter((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        // keep non-empty text nodes
        return node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0;
      });
      return cellContent;
    })
    .filter((cell) => cell.length > 0);

  // Fallback: if the expected direct-child column structure isn't present,
  // split into image column + everything-else column.
  let cells;
  if (contentCells.length >= 2) {
    cells = [contentCells];
  } else {
    const image = element.querySelector('img.cover-image, img[class*="aspect"], img');
    const breadcrumbs = element.querySelector('.breadcrumbs');
    const heading = element.querySelector('h1, h2, h3, [class*="heading"]');
    const meta = Array.from(element.querySelectorAll('.flex-horizontal, [class*="paragraph-sm"]'));

    const leftCell = image ? [image] : [];
    const rightCell = [];
    if (breadcrumbs) rightCell.push(breadcrumbs);
    if (heading) rightCell.push(heading);
    rightCell.push(...meta);

    cells = [[leftCell, rightCell]];
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-article', cells });
  element.replaceWith(block);
}
