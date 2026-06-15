/* eslint-disable */
/* global WebImporter */
/**
 * Parser for variant: accordion-faq
 * Base block: accordion
 * Source URL: https://wknd-trendsetters.site
 * Generated: 2026-06-12
 *
 * Source structure: a `.faq-list` containing four `details.faq-item` items.
 * Each item has:
 *   - `summary.faq-question` with a `<span>` (the question text) and a
 *     decorative toggle `img.faq-icon` (excluded from output)
 *   - `div.faq-answer` containing the answer `<p>`
 *
 * Target (accordion) table: one row per FAQ item with two cells:
 *   [ questionCell, answerCell ]. The block decorate() turns cell 0 into the
 *   <summary> label and cell 1 into the <details> body.
 */
export default function parse(element, { document }) {
  const cells = [];

  // Each FAQ entry is a details.faq-item; fall back to generic details/items.
  const items = Array.from(
    element.querySelectorAll(':scope > details.faq-item, :scope > details, :scope > .faq-item'),
  );

  items.forEach((item) => {
    // Question: the text inside the summary. Prefer the wrapping span, but
    // fall back to the summary itself. Exclude the decorative toggle icon.
    const summary = item.querySelector('summary.faq-question, summary');
    let questionCell = '';
    if (summary) {
      const questionEl = summary.querySelector('span');
      if (questionEl) {
        questionCell = questionEl;
      } else {
        // Strip any toggle icon, keep the remaining summary text.
        const clone = summary.cloneNode(true);
        clone.querySelectorAll('img, svg').forEach((icon) => icon.remove());
        questionCell = clone.textContent.trim();
      }
    }

    // Answer: the content of the answer container (preserve paragraph markup).
    const answer = item.querySelector('div.faq-answer, .faq-answer');
    let answerCell = '';
    if (answer) {
      const answerNodes = Array.from(answer.childNodes).filter(
        (n) => n.nodeType !== 3 || n.textContent.trim(),
      );
      answerCell = answerNodes.length ? answerNodes : answer;
    }

    cells.push([questionCell, answerCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-faq', cells });
  element.replaceWith(block);
}
