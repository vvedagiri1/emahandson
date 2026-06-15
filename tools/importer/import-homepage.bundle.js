/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-intro.js
  function parse(element, { document }) {
    const heading = element.querySelector('h1, h2, h3, [class*="heading"]');
    const description = element.querySelector('p.subheading, p[class*="subheading"], p');
    let ctaLinks = Array.from(element.querySelectorAll(".button-group a, a.button"));
    ctaLinks = ctaLinks.filter((a, i) => ctaLinks.indexOf(a) === i);
    const images = Array.from(element.querySelectorAll('img.cover-image, img[class*="cover"]')).filter((img, i, arr) => arr.indexOf(img) === i);
    const cells = [];
    if (images.length) {
      cells.push([images]);
    }
    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (description) contentCell.push(description);
    if (ctaLinks.length) contentCell.push(...ctaLinks);
    cells.push([contentCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-intro", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-article.js
  function parse2(element, { document }) {
    const columnDivs = Array.from(element.querySelectorAll(":scope > div"));
    const contentCells = columnDivs.map((col) => {
      const cellContent = Array.from(col.childNodes).filter((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return true;
        return node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0;
      });
      return cellContent;
    }).filter((cell) => cell.length > 0);
    let cells;
    if (contentCells.length >= 2) {
      cells = [contentCells];
    } else {
      const image = element.querySelector('img.cover-image, img[class*="aspect"], img');
      const breadcrumbs = element.querySelector(".breadcrumbs");
      const heading = element.querySelector('h1, h2, h3, [class*="heading"]');
      const meta = Array.from(element.querySelectorAll('.flex-horizontal, [class*="paragraph-sm"]'));
      const leftCell = image ? [image] : [];
      const rightCell = [];
      if (breadcrumbs) rightCell.push(breadcrumbs);
      if (heading) rightCell.push(heading);
      rightCell.push(...meta);
      cells = [[leftCell, rightCell]];
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-article", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-gallery.js
  function parse3(element, { document }) {
    let items = Array.from(element.querySelectorAll(":scope > .utility-aspect-1x1"));
    if (!items.length) {
      items = Array.from(element.querySelectorAll(":scope > div")).filter((div) => div.querySelector("img"));
    }
    const cells = [];
    items.forEach((item) => {
      const img = item.querySelector("img.cover-image, img");
      if (!img) return;
      cells.push([img]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-gallery", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/tabs-testimonial.js
  function parse4(element, { document }) {
    const tabButtons = Array.from(element.querySelectorAll(".tab-menu .tab-menu-link"));
    const tabPanes = Array.from(element.querySelectorAll(".tabs-content .tab-pane"));
    const labels = tabButtons.length ? tabButtons : Array.from(element.querySelectorAll('[class*="tab-menu-link"], button[id^="tab-"]'));
    const panes = tabPanes.length ? tabPanes : Array.from(element.querySelectorAll('[class*="tab-pane"], [id^="tabpanel-"]'));
    const cells = [];
    const rowCount = Math.max(labels.length, panes.length);
    for (let i = 0; i < rowCount; i += 1) {
      const labelEl = labels[i];
      const paneEl = panes[i];
      let labelCell;
      if (labelEl) {
        labelCell = labelEl.querySelector(":scope > div") || labelEl;
      } else if (paneEl) {
        labelCell = paneEl;
      }
      const contentCell = paneEl || labelEl;
      cells.push([labelCell, contentCell]);
    }
    const block = WebImporter.Blocks.createBlock(document, {
      name: "tabs-testimonial",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-article.js
  function parse5(element, { document }) {
    const cells = [];
    const cards = Array.from(
      element.querySelectorAll(":scope > a.article-card, :scope > .article-card, :scope > a.card-link")
    );
    cards.forEach((card) => {
      const img = card.querySelector("img.cover-image, .article-card-image img, img");
      const tag = card.querySelector(".article-card-meta .tag, .tag");
      const date = card.querySelector(
        ".article-card-meta .paragraph-sm, .article-card-meta span:not(.tag)"
      );
      const title = card.querySelector('h3, h4, .h4-heading, [class*="heading"]');
      const href = card.getAttribute("href");
      const bodyContent = [];
      if (tag) bodyContent.push(tag);
      if (date) bodyContent.push(date);
      if (title) bodyContent.push(title);
      let bodyCell;
      if (href) {
        const link = document.createElement("a");
        link.setAttribute("href", href);
        bodyContent.forEach((node) => link.append(node));
        bodyCell = link;
      } else {
        bodyCell = bodyContent;
      }
      const imageCell = img ? [img] : [];
      cells.push([imageCell, bodyCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-article", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-faq.js
  function parse6(element, { document }) {
    const cells = [];
    const items = Array.from(
      element.querySelectorAll(":scope > details.faq-item, :scope > details, :scope > .faq-item")
    );
    items.forEach((item) => {
      const summary = item.querySelector("summary.faq-question, summary");
      let questionCell = "";
      if (summary) {
        const questionEl = summary.querySelector("span");
        if (questionEl) {
          questionCell = questionEl;
        } else {
          const clone = summary.cloneNode(true);
          clone.querySelectorAll("img, svg").forEach((icon) => icon.remove());
          questionCell = clone.textContent.trim();
        }
      }
      const answer = item.querySelector("div.faq-answer, .faq-answer");
      let answerCell = "";
      if (answer) {
        const answerNodes = Array.from(answer.childNodes).filter(
          (n) => n.nodeType !== 3 || n.textContent.trim()
        );
        answerCell = answerNodes.length ? answerNodes : answer;
      }
      cells.push([questionCell, answerCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion-faq", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-overlay.js
  function parse7(element, { document }) {
    const bgImage = element.querySelector('img.cover-image, img.utility-overlay, img[class*="cover"]');
    const heading = element.querySelector('h2, h1, h3, [class*="heading"]');
    const description = element.querySelector('p.subheading, p[class*="subheading"], p');
    let ctaLinks = Array.from(element.querySelectorAll(".button-group a, a.button"));
    ctaLinks = ctaLinks.filter((a, i) => ctaLinks.indexOf(a) === i);
    const cells = [];
    if (bgImage) {
      cells.push([bgImage]);
    }
    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (description) contentCell.push(description);
    if (ctaLinks.length) contentCell.push(...ctaLinks);
    cells.push([contentCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-overlay", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wknd-trendsetters-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        ".skip-link",
        // <a href="#main-content" class="skip-link">
        ".navbar",
        // <div class="navbar"> global header + mega menu + mobile toggle
        "footer.footer"
        // <footer class="footer inverse-footer">
      ]);
      element.querySelectorAll("[data-astro-cid-37fxchfa], [data-astro-cid-rbygaycu]").forEach((el) => {
        el.removeAttribute("data-astro-cid-37fxchfa");
        el.removeAttribute("data-astro-cid-rbygaycu");
      });
    }
  }

  // tools/importer/transformers/wknd-trendsetters-sections.js
  var TransformHook2 = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.afterTransform) {
      const sections = payload && payload.template && payload.template.sections;
      if (!sections || sections.length < 2) return;
      const doc = element.ownerDocument;
      const resolved = sections.map((section) => ({
        section,
        el: section.selector ? element.querySelector(section.selector) : null
      }));
      for (let i = resolved.length - 1; i >= 0; i -= 1) {
        const { section, el } = resolved[i];
        if (!el) continue;
        if (section.style) {
          const metaBlock = WebImporter.Blocks.createBlock(doc, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          el.append(metaBlock);
        }
        if (i > 0 && el.previousElementSibling) {
          el.parentNode.insertBefore(doc.createElement("hr"), el);
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "WKND Trendsetters homepage with hero, content sections, and featured blocks",
    urls: ["https://wknd-trendsetters.site"],
    blocks: [
      {
        name: "hero-intro",
        instances: ["header.secondary-section .grid-layout.grid-gap-xxl"]
      },
      {
        name: "columns-article",
        instances: ["section.section:has(.breadcrumbs) .grid-layout"]
      },
      {
        name: "cards-gallery",
        instances: ["section.secondary-section:has(.utility-aspect-1x1) .grid-layout.desktop-4-column"]
      },
      {
        name: "tabs-testimonial",
        instances: [".tabs-wrapper"]
      },
      {
        name: "cards-article",
        instances: ["section.secondary-section:has(.article-card) .grid-layout.desktop-4-column"]
      },
      {
        name: "accordion-faq",
        instances: [".faq-list"]
      },
      {
        name: "hero-overlay",
        instances: ["section.inverse-section .utility-position-relative"]
      }
    ],
    sections: [
      {
        id: "section-1-hero",
        name: "Hero intro",
        selector: "header.secondary-section",
        style: "secondary",
        blocks: ["hero-intro"],
        defaultContent: []
      },
      {
        id: "section-2-article",
        name: "Article intro",
        selector: "section.section:has(.breadcrumbs)",
        style: null,
        blocks: ["columns-article"],
        defaultContent: []
      },
      {
        id: "section-3-gallery",
        name: "Style gallery",
        selector: "section.secondary-section:has(.utility-aspect-1x1)",
        style: "secondary",
        blocks: ["cards-gallery"],
        defaultContent: ["section.secondary-section:has(.utility-aspect-1x1) .utility-text-align-center"]
      },
      {
        id: "section-4-testimonials",
        name: "Testimonials",
        selector: "section.section:has(.tabs-wrapper)",
        style: null,
        blocks: ["tabs-testimonial"],
        defaultContent: []
      },
      {
        id: "section-5-articles",
        name: "Latest articles",
        selector: "section.secondary-section:has(.article-card)",
        style: "secondary",
        blocks: ["cards-article"],
        defaultContent: ["section.secondary-section:has(.article-card) .utility-text-align-center"]
      },
      {
        id: "section-6-faq",
        name: "FAQ",
        selector: "section.section:has(.faq-list)",
        style: null,
        blocks: ["accordion-faq"],
        defaultContent: ["section.section:has(.faq-list) .grid-layout > div:first-child"]
      },
      {
        id: "section-7-cta",
        name: "Closing CTA banner",
        selector: "section.inverse-section",
        style: "inverse",
        blocks: ["hero-overlay"],
        defaultContent: []
      }
    ]
  };
  var parsers = {
    "hero-intro": parse,
    "columns-article": parse2,
    "cards-gallery": parse3,
    "tabs-testimonial": parse4,
    "cards-article": parse5,
    "accordion-faq": parse6,
    "hero-overlay": parse7
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template) {
    const pageBlocks = [];
    template.blocks.forEach((blockDef) => {
      blockDef.instances.forEach((selector) => {
        const elements = document.querySelectorAll(selector);
        if (elements.length === 0) {
          console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
        }
        elements.forEach((element) => {
          pageBlocks.push({
            name: blockDef.name,
            selector,
            element,
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        const parser = parsers[block.name];
        if (parser) {
          try {
            parser(block.element, { document, url, params });
          } catch (e) {
            console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
          }
        } else {
          console.warn(`No parser found for block: ${block.name}`);
        }
      });
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "")
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
