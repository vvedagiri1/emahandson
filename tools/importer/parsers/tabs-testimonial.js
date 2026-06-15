/* eslint-disable */
/* global WebImporter */
/**
 * Parser for tabs-testimonial.
 * Base block: tabs
 * Source: https://wknd-trendsetters.site (section 4 — Testimonials)
 * Generated: 2026-06-12
 *
 * Target structure (Tabs block, 2 columns):
 *   Row 1: block name
 *   Each subsequent row: [Tab Label] | [Tab Content]
 *
 * For this testimonial variant:
 *   - Tab Label   = tab-menu button content (avatar image, name, role)
 *   - Tab Content = matching tab-pane content (portrait image, name, role, quote)
 * Tab buttons and panes are paired by index.
 */
export default function parse(element, { document }) {
  // Tab triggers (avatar + name + role) live in .tab-menu .tab-menu-link buttons.
  const tabButtons = Array.from(element.querySelectorAll('.tab-menu .tab-menu-link'));
  // Tab panels (portrait + name + role + quote) live in .tabs-content .tab-pane.
  const tabPanes = Array.from(element.querySelectorAll('.tabs-content .tab-pane'));

  // Fallbacks in case the wrapper classes differ on other pages.
  const labels = tabButtons.length
    ? tabButtons
    : Array.from(element.querySelectorAll('[class*="tab-menu-link"], button[id^="tab-"]'));
  const panes = tabPanes.length
    ? tabPanes
    : Array.from(element.querySelectorAll('[class*="tab-pane"], [id^="tabpanel-"]'));

  const cells = [];
  const rowCount = Math.max(labels.length, panes.length);

  for (let i = 0; i < rowCount; i += 1) {
    const labelEl = labels[i];
    const paneEl = panes[i];

    // Tab label cell: use the inner content of the button (avatar + name + role).
    // Fall back to the button itself, then to the pane content if no button exists.
    let labelCell;
    if (labelEl) {
      // Prefer the inner flex container so we drop the <button> wrapper.
      labelCell = labelEl.querySelector(':scope > div') || labelEl;
    } else if (paneEl) {
      labelCell = paneEl;
    }

    // Tab content cell: the full panel content (portrait, name, role, quote).
    const contentCell = paneEl || labelEl;

    cells.push([labelCell, contentCell]);
  }

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'tabs-testimonial',
    cells,
  });
  element.replaceWith(block);
}
