/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: wknd-trendsetters section breaks + section metadata.
 *
 * Reads payload.template.sections (from page-templates.json) and, for each
 * section found via its captured-DOM selector under `main`:
 *   - inserts an <hr> before the section (for every section except the first
 *     that has content before it) to mark a section break
 *   - appends a "Section Metadata" block when section.style is set
 *
 * Section selectors come from the captured DOM (cleaned.html) via the template:
 *   header.secondary-section, section.section:has(.breadcrumbs),
 *   section.secondary-section:has(.utility-aspect-1x1),
 *   section.section:has(.tabs-wrapper),
 *   section.secondary-section:has(.article-card),
 *   section.section:has(.faq-list), section.inverse-section
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.afterTransform) {
    const sections = payload && payload.template && payload.template.sections;
    if (!sections || sections.length < 2) return;

    const doc = element.ownerDocument;

    // Resolve each section's root element from its selector (captured DOM).
    const resolved = sections.map((section) => ({
      section,
      el: section.selector ? element.querySelector(section.selector) : null,
    }));

    // Process in reverse so inserted nodes don't shift earlier matches.
    for (let i = resolved.length - 1; i >= 0; i -= 1) {
      const { section, el } = resolved[i];
      if (!el) continue;

      // Append Section Metadata block for sections that declare a style.
      if (section.style) {
        const metaBlock = WebImporter.Blocks.createBlock(doc, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        el.append(metaBlock);
      }

      // Insert a section break before every section except the first,
      // provided there is preceding content to separate from.
      if (i > 0 && el.previousElementSibling) {
        el.parentNode.insertBefore(doc.createElement('hr'), el);
      }
    }
  }
}
