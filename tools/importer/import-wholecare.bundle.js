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

  // tools/importer/import-wholecare.js
  var import_wholecare_exports = {};
  __export(import_wholecare_exports, {
    default: () => import_wholecare_default
  });

  // tools/importer/parsers/hero-feature.js
  function parse(element, { document }) {
    const alt = "Smiling older couple sitting together at home";
    const picture = element.querySelector("picture");
    const fallback = element.querySelector("picture img, img");
    const sourceFor = (re) => {
      const s = picture ? Array.from(picture.querySelectorAll("source")).find((src) => re.test(src.getAttribute("media") || "")) : null;
      return s ? s.getAttribute("srcset").split(",")[0].trim().split(" ")[0] : "";
    };
    const desktop = sourceFor(/min-width:\s*1025px/) || (fallback ? fallback.getAttribute("src") : "");
    const tablet = sourceFor(/min-width:\s*426px/);
    const mobile = sourceFor(/max-width:\s*425px/);
    const imageFrag = document.createDocumentFragment();
    [["image_desktop", desktop], ["image_tablet", tablet], ["image_mobile", mobile]].forEach(([field, src]) => {
      if (!src) return;
      const img = document.createElement("img");
      img.src = src;
      img.alt = alt;
      imageFrag.appendChild(document.createComment(` field:${field} `));
      imageFrag.appendChild(img);
    });
    const heading = element.querySelector("h1");
    const subheading = element.querySelector("h2, .bannerSubHeadingText");
    const cta = element.querySelector("a.buttonComponent, .buttonGroup a");
    const textFrag = document.createDocumentFragment();
    textFrag.appendChild(document.createComment(" field:text "));
    const eyebrow = document.createElement("p");
    const em = document.createElement("em");
    em.textContent = "Provider Resource Center";
    eyebrow.appendChild(em);
    textFrag.appendChild(eyebrow);
    if (heading) {
      const h1 = document.createElement("h1");
      h1.textContent = heading.textContent.replace(/\s+/g, " ").trim();
      textFrag.appendChild(h1);
    }
    if (subheading) {
      const p = document.createElement("p");
      p.textContent = subheading.textContent.replace(/\s+/g, " ").trim();
      textFrag.appendChild(p);
    }
    if (cta) {
      const p = document.createElement("p");
      const strong = document.createElement("strong");
      const a = document.createElement("a");
      a.href = cta.getAttribute("href");
      a.textContent = "Join our network";
      strong.appendChild(a);
      p.appendChild(strong);
      textFrag.appendChild(p);
    }
    const block = WebImporter.Blocks.createBlock(document, {
      name: "hero-feature",
      cells: [[imageFrag], [textFrag]]
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-updates.js
  function parse2(element, { document }) {
    const clean = (text) => text.replace(/\u00a0/g, " ").replace(/\s+/g, " ");
    const slides = Array.from(element.querySelectorAll(".notification-region"));
    const cells = slides.map((slide) => {
      const titleLink = slide.querySelector(".notification-title, a.h2");
      const desc = slide.querySelector(".notification-desc");
      const frag = document.createDocumentFragment();
      frag.appendChild(document.createComment(" field:text "));
      const h3 = document.createElement("h3");
      if (titleLink && titleLink.getAttribute("href")) {
        const a = document.createElement("a");
        a.href = titleLink.getAttribute("href");
        a.textContent = clean(titleLink.textContent).trim();
        h3.appendChild(a);
      } else if (titleLink) {
        h3.textContent = clean(titleLink.textContent).trim();
      }
      frag.appendChild(h3);
      if (desc) {
        Array.from(desc.querySelectorAll("p")).forEach((srcP) => {
          const p = document.createElement("p");
          Array.from(srcP.childNodes).forEach((node) => {
            if (node.nodeName === "A") {
              const a = document.createElement("a");
              a.href = node.getAttribute("href");
              a.textContent = clean(node.textContent).trim();
              p.appendChild(a);
            } else if ((node.nodeName === "B" || node.nodeName === "STRONG") && node.textContent.trim()) {
              const strong = document.createElement("strong");
              strong.textContent = clean(node.textContent).trim();
              p.appendChild(strong);
            } else {
              p.appendChild(document.createTextNode(clean(node.textContent)));
            }
          });
          p.innerHTML = p.innerHTML.replace(/\s{2,}/g, " ").trim();
          if (p.textContent.trim()) frag.appendChild(p);
        });
      }
      return [frag];
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-updates", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-links.js
  function parse3(element, { document }) {
    const links = Array.from(element.querySelectorAll(".quickLinkMenuItem a")).filter((a, i, all) => all.indexOf(a) === i);
    const cells = links.map((link) => {
      const iconEl = link.querySelector(".quickLinkMaterialIcon, .material-icons-outlined, .material-icons");
      const labelEl = link.querySelector(".quickLinkMenuItemName");
      const iconName = iconEl ? iconEl.textContent.trim() : "";
      const label = (labelEl ? labelEl.textContent : link.textContent.replace(iconName, "")).replace(/\s+/g, " ").trim();
      const iconFrag = document.createDocumentFragment();
      if (iconName) {
        iconFrag.appendChild(document.createComment(" field:icon "));
        iconFrag.appendChild(document.createTextNode(`:${iconName}:`));
      }
      const linkFrag = document.createDocumentFragment();
      linkFrag.appendChild(document.createComment(" field:link "));
      const a = document.createElement("a");
      a.href = link.getAttribute("href");
      a.textContent = label;
      linkFrag.appendChild(a);
      return [iconFrag, linkFrag];
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-links", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-articles.js
  function parse4(element, { document }) {
    const stories = Array.from(element.querySelectorAll(".newsStory")).filter((story) => story.querySelector("a.headerNewsStory, a[href]"));
    const cells = stories.map((story) => {
      const link = story.querySelector("a.headerNewsStory, a[href]");
      const titleEl = link.querySelector(".link-text") || link;
      const dateEl = story.querySelector(".date");
      const dateFrag = document.createDocumentFragment();
      const date = dateEl ? dateEl.textContent.replace(/\s+/g, " ").trim() : "";
      if (date) {
        dateFrag.appendChild(document.createComment(" field:date "));
        dateFrag.appendChild(document.createTextNode(date));
      }
      const textFrag = document.createDocumentFragment();
      textFrag.appendChild(document.createComment(" field:text "));
      const h3 = document.createElement("h3");
      const a = document.createElement("a");
      a.href = link.getAttribute("href");
      a.textContent = titleEl.textContent.replace(/\s+/g, " ").trim();
      h3.appendChild(a);
      textFrag.appendChild(h3);
      return [dateFrag, textFrag];
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-articles", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wholecare-cleanup.js
  function transform(hookName, element, payload) {
    if (hookName === "beforeTransform") {
      WebImporter.DOMUtils.remove(element, [
        "script",
        "style",
        "noscript",
        "iframe",
        "link",
        '[class*="QSI"]',
        "#onetrust-consent-sdk",
        ".searchOverlay",
        ".tooltipHide"
      ]);
    }
    if (hookName === "afterTransform") {
      WebImporter.DOMUtils.remove(element, ["script", "style", "noscript", "iframe", "link", "svg", "button"]);
    }
  }

  // tools/importer/transformers/wholecare-sections.js
  var SECTIONS = [
    { block: "cards-updates", id: "updates", nav: "Latest updates", eyebrow: "Provider notices", heading: "Latest updates", style: "light" },
    { block: "cards-links", id: "quick-links", nav: "Quick links", eyebrow: "Quick links", heading: "Tools and resources for providers", style: "dark" },
    { block: "cards-articles", id: "newsfeed", nav: "Newsfeed", eyebrow: "Provider news", heading: "Newsfeed" }
  ];
  function absolute(href, base) {
    try {
      return new URL(href, base).href;
    } catch (e) {
      return href;
    }
  }
  function capture(element, payload) {
    const { params } = payload;
    const join = element.querySelector(".secondaryBannerContent a.buttonComponent, a#joinournetwork");
    const viewAll = element.querySelector(".newscards a.view-all-button");
    params.wholecare = {
      joinNetwork: join ? join.getAttribute("href") : "/wholecare/join-our-network/getting-started",
      viewAll: viewAll ? viewAll.getAttribute("href").replace(/\.html$/, "") : "/wholecare/provider-newsletters/wholecare-newsfeed"
    };
  }
  function rebuild(main, payload) {
    const { document, params } = payload;
    const data = params.wholecare || {};
    const base = params.originalURL;
    main.querySelectorAll('a[href^="/"]').forEach((a) => {
      if (!a.getAttribute("href").startsWith("//")) a.href = absolute(a.getAttribute("href"), base);
    });
    const tables = Array.from(main.querySelectorAll("table"));
    const findBlock = (name) => tables.find((t) => {
      const th = t.querySelector("tr:first-child > th, tr:first-child > td");
      return th && th.textContent.trim().toLowerCase().replace(/[\s_]+/g, "-") === name;
    });
    const el = (tag, text) => {
      const node = document.createElement(tag);
      if (text) node.textContent = text;
      return node;
    };
    const wrapped = (wrapTags, child) => {
      const p = el("p");
      let parent = p;
      wrapTags.forEach((tag) => {
        const w = el(tag);
        parent.appendChild(w);
        parent = w;
      });
      parent.appendChild(child);
      return p;
    };
    const anchor = (href, text) => {
      const a = el("a", text);
      a.href = href;
      return a;
    };
    const sectionMeta = (cells) => WebImporter.Blocks.createBlock(document, { name: "Section Metadata", cells });
    const out = [];
    const present = SECTIONS.filter((s) => findBlock(s.block));
    const hero = findBlock("hero-feature");
    if (hero) out.push(hero, el("hr"));
    const navRows = present.map((s) => {
      const frag = document.createDocumentFragment();
      frag.appendChild(document.createComment(" field:link "));
      frag.appendChild(anchor(`#${s.id}`, s.nav));
      return [frag];
    });
    if (navRows.length) {
      out.push(WebImporter.Blocks.createBlock(document, { name: "section-nav", cells: navRows }), el("hr"));
    }
    present.forEach((s) => {
      out.push(wrapped(["em"], document.createTextNode(s.eyebrow)), el("h2", s.heading), findBlock(s.block));
      if (s.block === "cards-articles" && data.viewAll) {
        out.push(wrapped(["em"], anchor(absolute(data.viewAll, base), "View all news")));
      }
      const meta = {};
      if (s.style) meta.style = s.style;
      meta.id = s.id;
      out.push(sectionMeta(meta), el("hr"));
    });
    out.push(el("h2", "Join our network"));
    out.push(el("p", "Get credentialed to serve our members."));
    out.push(wrapped(["strong"], anchor(absolute(data.joinNetwork || "/wholecare/join-our-network/getting-started", base), "Join our network")));
    out.push(sectionMeta({ style: "band, cta" }));
    main.replaceChildren(...out);
    params.pageMetadata = { theme: "engen, wholecare-modern" };
  }
  function transform2(hookName, element, payload) {
    if (hookName === "beforeTransform") capture(element, payload);
    if (hookName === "afterTransform") rebuild(element, payload);
  }

  // tools/importer/transformers/wholecare-fragments.js
  function transform3(hookName, element, payload) {
    if (hookName !== "beforeTransform") return;
    const { document, params } = payload;
    if (!params || !Array.isArray(params.fragments)) return;
    if (params.fragments.some((f) => f.path === "/nav" || f.path === "/footer")) return;
    const base = params.originalURL;
    const abs = (href) => {
      try {
        return new URL(href, base).href;
      } catch (e) {
        return href;
      }
    };
    const clean = (text) => text.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
    const el = (tag, text) => {
      const node = document.createElement(tag);
      if (text) node.textContent = text;
      return node;
    };
    const anchor = (href, text) => {
      const a = el("a", text);
      a.href = abs(href);
      return a;
    };
    const image = (src, alt) => {
      const img = el("img");
      img.src = src;
      img.alt = alt || "";
      if (src.startsWith("/icons/")) img.setAttribute("data-local-src", src);
      return img;
    };
    const addSection = (container, ...children) => {
      const nodes = children.filter(Boolean);
      if (!nodes.length) return;
      if (container.childNodes.length) container.appendChild(el("hr"));
      nodes.forEach((c) => container.appendChild(c));
    };
    const list = (items) => {
      const ul = el("ul");
      items.forEach((item) => {
        const li = el("li");
        li.appendChild(item);
        ul.appendChild(li);
      });
      return ul;
    };
    const findLink = (re, withImg) => Array.from(element.querySelectorAll("a[href]")).find((a) => re.test(clean(a.textContent)) && (!withImg || a.parentElement.querySelector("img.headerItemImage")));
    const nav = el("div");
    const utility = ["Provider Directory", "For Members"].map((label) => findLink(new RegExp(`^${label}$`, "i"))).filter(Boolean).map((a) => anchor(a.getAttribute("href"), clean(a.textContent)));
    addSection(nav, list(utility));
    const logo = element.querySelector("#logoHeader img.logoImage, img.logoImage");
    const brandLink = anchor("/wholecare", "");
    brandLink.appendChild(image(logo ? abs(logo.getAttribute("src")) : "", "Highmark Wholecare"));
    const brandP = el("p");
    brandP.appendChild(brandLink);
    addSection(nav, brandP);
    const tools = ["Careers", "Join Our Mailing List", "Contact Us"].map((label) => {
      const a = findLink(new RegExp(`^${label}$`, "i"), true) || findLink(new RegExp(`^${label}$`, "i"));
      if (!a) return null;
      const link = anchor(a.getAttribute("href"), "");
      const icon = a.parentElement.querySelector("img.headerItemImage");
      if (icon) link.appendChild(image(abs(icon.getAttribute("src")), ""));
      link.appendChild(document.createTextNode(clean(a.textContent)));
      return link;
    }).filter(Boolean);
    addSection(nav, list(tools));
    const menu = element.querySelector("nav.mainNav > ul.firstLevel") || element.querySelector("ul.firstLevel");
    const menuList = el("ul");
    if (menu) {
      Array.from(menu.querySelectorAll(":scope > li")).forEach((top) => {
        const topLink = Array.from(top.querySelectorAll(":scope > a")).find((a) => clean(a.textContent));
        if (!topLink) return;
        const li = el("li");
        const p = el("p");
        p.appendChild(anchor(topLink.getAttribute("href"), clean(topLink.textContent)));
        li.appendChild(p);
        const groups = el("ul");
        Array.from(top.querySelectorAll(":scope > ul.secondLevel > li")).forEach((group) => {
          const groupLink = Array.from(group.querySelectorAll(":scope > a")).find((a) => clean(a.textContent));
          if (!groupLink) return;
          const groupLi = el("li");
          const children = Array.from(group.querySelectorAll(":scope > ul.thirdLevel > li > a")).filter((a) => clean(a.textContent));
          if (children.length) {
            const gp = el("p");
            gp.appendChild(anchor(groupLink.getAttribute("href"), clean(groupLink.textContent)));
            groupLi.appendChild(gp);
            groupLi.appendChild(list(children.map((a) => anchor(a.getAttribute("href"), clean(a.textContent)))));
          } else {
            groupLi.appendChild(anchor(groupLink.getAttribute("href"), clean(groupLink.textContent)));
          }
          groups.appendChild(groupLi);
        });
        if (groups.children.length) li.appendChild(groups);
        menuList.appendChild(li);
      });
    }
    addSection(nav, menuList);
    addSection(nav, el("p", "Region"), list([anchor("/wholecare", "All")]));
    const searchInput = Array.from(element.querySelectorAll("input")).find((i) => /keyword/i.test(i.getAttribute("placeholder") || ""));
    const searchP = el("p");
    searchP.appendChild(anchor("/wholecare/search-results", "Search"));
    addSection(nav, el("p", searchInput ? searchInput.getAttribute("placeholder") : "Search Keyword or Code"), searchP);
    const toast = element.querySelector(".toast-message .toast-info p, .toast-message p");
    if (toast) {
      const message = el("p");
      message.appendChild(image("/icons/chat-question.svg", ""));
      message.appendChild(document.createTextNode(clean(toast.textContent)));
      const close = el("p");
      close.appendChild(image("/icons/close-white.svg", "Close"));
      addSection(nav, message, close);
    }
    const footer = el("div");
    const footerLogo = element.querySelector("#logoFooter img, img.logoFooterImg");
    if (footerLogo) {
      const p = el("p");
      p.appendChild(image(abs(footerLogo.getAttribute("src")), "Highmark Wholecare"));
      addSection(footer, p);
    }
    const columns = [];
    Array.from(element.querySelectorAll(".footerList.desktop")).forEach((col) => {
      const title = col.querySelector(".footerColumnTitle, p");
      const links = Array.from(col.querySelectorAll("li a")).filter((a) => clean(a.textContent));
      if (!title || !links.length) return;
      columns.push(el("h3", clean(title.textContent)));
      columns.push(list(links.map((a) => anchor(a.getAttribute("href"), clean(a.textContent)))));
    });
    addSection(footer, ...columns);
    const disclaimer = element.querySelector(".footer-disclaimer .footer-cmp-text p, .footer-disclaimer p");
    if (disclaimer) addSection(footer, el("p", clean(disclaimer.textContent)));
    params.fragments.push({ element: nav, path: "/nav" }, { element: footer, path: "/footer" });
  }

  // tools/importer/import-wholecare.js
  var PAGE_TEMPLATE = {
    "name": "wholecare",
    "urls": [
      "https://providers.highmark.com/wholecare"
    ],
    "representativeUrl": "https://providers.highmark.com/wholecare",
    "description": "Highmark Wholecare provider resource center landing page, rebuilt in the wholecare-modern design (navy hero, in-page tabs, update cards, quick-link tiles, newsfeed cards, CTA band).",
    "urlPattern": "/*",
    "blocks": [
      {
        "name": "hero-feature",
        "instances": [
          ".secondary-banner .secondaryBannerContent"
        ]
      },
      {
        "name": "cards-updates",
        "instances": [
          "#notificationBlockContent"
        ]
      },
      {
        "name": "cards-links",
        "instances": [
          "#quickLinksMenuContainer"
        ]
      },
      {
        "name": "cards-articles",
        "instances": [
          ".newscards .newscards-section"
        ]
      }
    ],
    "sections": [
      {
        "id": "s1",
        "name": "hero",
        "selector": [
          ".secondary-banner"
        ],
        "style": null,
        "blocks": [
          "hero-feature"
        ],
        "defaultContent": []
      },
      {
        "id": "s2",
        "name": "section-nav",
        "selector": [],
        "style": null,
        "blocks": [
          "section-nav"
        ],
        "defaultContent": []
      },
      {
        "id": "s3",
        "name": "updates",
        "selector": [
          ".notificationBlockContent"
        ],
        "style": "light",
        "blocks": [
          "cards-updates"
        ],
        "defaultContent": []
      },
      {
        "id": "s4",
        "name": "quick-links",
        "selector": [
          ".quick-links-menu"
        ],
        "style": "dark",
        "blocks": [
          "cards-links"
        ],
        "defaultContent": []
      },
      {
        "id": "s5",
        "name": "newsfeed",
        "selector": [
          ".newscards"
        ],
        "style": null,
        "blocks": [
          "cards-articles"
        ],
        "defaultContent": [
          ".view-all-button"
        ]
      },
      {
        "id": "s6",
        "name": "cta",
        "selector": [],
        "style": "band, cta",
        "blocks": [],
        "defaultContent": []
      }
    ]
  };
  var parsers = {
    "hero-feature": parse,
    "cards-updates": parse2,
    "cards-links": parse3,
    "cards-articles": parse4
  };
  var sectionTransformers = [transform2];
  var fragmentTransformers = [transform3];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, ...lateTransformers, ...correctionTransformers];
  var earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
  var CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));
  function executeTransformers(hookName, element, payload, list = transformers) {
    var _a, _b;
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), { template: ((_b = (_a = payload.params) == null ? void 0 : _a.targets) == null ? void 0 : _b.template) || PAGE_TEMPLATE });
    list.forEach((fn) => {
      try {
        fn(hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template, url) {
    const pageBlocks = [];
    const pageKey = (u) => {
      try {
        const { origin, pathname } = new URL(u);
        return `${origin}${pathname.replace(/\/$/, "")}`;
      } catch (e) {
        return u;
      }
    };
    const key = pageKey(url);
    const claim = (blockDef, selector) => {
      let matches = [];
      try {
        matches = document.querySelectorAll(selector);
      } catch (e) {
        return;
      }
      matches.forEach((element) => {
        if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
        pageBlocks.push({ name: blockDef.name, selector, element });
      });
    };
    template.blocks.forEach((blockDef) => {
      const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
      (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
    });
    template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
    return pageBlocks;
  }
  function markPageTargets(payload) {
    const { document, params } = payload;
    executeTransformers("beforeTransform", document.body, payload, earlyTransformers);
    const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
      element.setAttribute("data-excat-block", String(i));
      return { name, selector };
    });
    const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
      const target = (section.selector || []).map((s) => {
        try {
          return document.querySelector(s);
        } catch (e) {
          return null;
        }
      }).find(Boolean);
      if (!target) return section;
      target.setAttribute("data-excat-section", String(i));
      return __spreadProps(__spreadValues({}, section), { selector: [`[data-excat-section="${i}"]`] });
    });
    params.targets = { blocks, template: __spreadProps(__spreadValues({}, PAGE_TEMPLATE), { sections }) };
  }
  var import_wholecare_default = {
    preprocess: (payload) => {
      if (CATALOG) markPageTargets(payload);
    },
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      params.fragments = [];
      if (!params.targets) markPageTargets(payload);
      const pageBlocks = params.targets.blocks.map((block, i) => __spreadProps(__spreadValues({}, block), { element: document.querySelector(`[data-excat-block="${i}"]`) })).filter((block) => block.element);
      executeTransformers("beforeTransform", main, __spreadProps(__spreadValues({}, payload), { pageBlocks }), lateTransformers);
      pageBlocks.forEach((block) => {
        if (!main.contains(block.element)) return;
        const parser = parsers[block.name];
        if (!parser) return;
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      });
      executeTransformers("afterTransform", main, payload);
      main.appendChild(document.createElement("hr"));
      WebImporter.rules.createMetadata(main, document);
      const extraMetadata = params.pageMetadata || {};
      const metadataTable = [...main.querySelectorAll("table")].pop();
      if (metadataTable && Object.keys(extraMetadata).length) {
        Object.entries(extraMetadata).forEach(([key, value]) => {
          const row = document.createElement("tr");
          const k = document.createElement("td");
          k.textContent = key;
          const v = document.createElement("td");
          v.textContent = value;
          row.append(k, v);
          (metadataTable.querySelector("tbody") || metadataTable).append(row);
        });
      }
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      params.fragments.forEach(({ element }) => {
        executeTransformers("afterTransform", element, payload, earlyTransformers);
        WebImporter.rules.transformBackgroundImages(element, document);
        WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
        element.querySelectorAll("img[data-local-src]").forEach((img) => {
          img.setAttribute("src", img.getAttribute("data-local-src"));
          img.removeAttribute("data-local-src");
        });
      });
      const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html?$/, "");
      const path = WebImporter.FileUtils.sanitizePath(rawPath === "" ? "/index" : rawPath);
      return [{
        element: main,
        path,
        report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) }
      }, ...params.fragments];
    }
  };
  return __toCommonJS(import_wholecare_exports);
})();
