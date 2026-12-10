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

  // tools/importer/parsers/hero.js
  function parse(element, { document, params }) {
    var _a;
    const img = element.querySelector("picture img.desktopImage, picture img, img");
    const heading = element.querySelector("h1");
    const subheading = element.querySelector("h2, .bannerSubHeadingText");
    const cta = element.querySelector("a.buttonComponent, .buttonGroup a");
    const directory = (_a = params == null ? void 0 : params.wholecare) == null ? void 0 : _a.providerDirectory;
    const imageFrag = document.createDocumentFragment();
    if (img) {
      const image = document.createElement("img");
      image.src = img.getAttribute("src") || img.src;
      image.alt = "Smiling older couple sitting together at home";
      imageFrag.appendChild(document.createComment(" field:image "));
      imageFrag.appendChild(image);
    }
    const textFrag = document.createDocumentFragment();
    textFrag.appendChild(document.createComment(" field:text "));
    const badge = document.createElement("p");
    badge.textContent = "For Medicaid & Medicare providers";
    textFrag.appendChild(badge);
    if (heading) {
      const h1 = document.createElement("h1");
      const text = heading.textContent.replace(/\s+/g, " ").trim();
      const highlight = "Provider Resource Center";
      const at = text.lastIndexOf(highlight);
      if (at > 0) {
        h1.append(text.slice(0, at));
        const em = document.createElement("em");
        em.textContent = highlight;
        h1.append(em);
        if (text.slice(at + highlight.length)) h1.append(text.slice(at + highlight.length));
      } else {
        h1.textContent = text;
      }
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
    if (directory) {
      const p = document.createElement("p");
      const a = document.createElement("a");
      a.href = directory;
      a.textContent = "Find a provider";
      p.appendChild(a);
      textFrag.appendChild(p);
    }
    const block = WebImporter.Blocks.createBlock(document, {
      name: "hero",
      cells: [[imageFrag], [textFrag]]
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/quick-links.js
  function parse2(element, { document }) {
    const links = Array.from(element.querySelectorAll(".quickLinkMenuItem > a, .quickLinkMenuItem a")).filter((a, i, all) => all.indexOf(a) === i);
    const cells = links.map((link) => {
      const iconEl = link.querySelector(".quickLinkMaterialIcon, .material-icons-outlined, .material-icons");
      const labelEl = link.querySelector(".quickLinkMenuItemName");
      const iconName = iconEl ? iconEl.textContent.trim() : "";
      const label = (labelEl ? labelEl.textContent : link.textContent.replace(iconName, "")).replace(/\s+/g, " ").trim();
      const iconFrag = document.createDocumentFragment();
      if (iconName) {
        iconFrag.appendChild(document.createComment(" field:icon "));
        iconFrag.appendChild(document.createTextNode(iconName));
      }
      const linkFrag = document.createDocumentFragment();
      linkFrag.appendChild(document.createComment(" field:link "));
      const a = document.createElement("a");
      a.href = link.getAttribute("href");
      a.textContent = label;
      linkFrag.appendChild(a);
      return [iconFrag, linkFrag];
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "quick-links", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/feature-tabs.js
  function parse3(element, { document }) {
    const slides = Array.from(element.querySelectorAll(".notification-region"));
    const cells = slides.map((slide) => {
      const titleLink = slide.querySelector(".notification-title, a.h2");
      const desc = slide.querySelector(".notification-desc");
      const title = titleLink ? titleLink.textContent.replace(/\s+/g, " ").trim() : "";
      const titleFrag = document.createDocumentFragment();
      if (title) {
        titleFrag.appendChild(document.createComment(" field:title "));
        titleFrag.appendChild(document.createTextNode(title));
      }
      const contentFrag = document.createDocumentFragment();
      contentFrag.appendChild(document.createComment(" field:content "));
      const h3 = document.createElement("h3");
      h3.textContent = title;
      contentFrag.appendChild(h3);
      if (desc) {
        Array.from(desc.querySelectorAll("p")).forEach((srcP) => {
          const p = document.createElement("p");
          Array.from(srcP.childNodes).forEach((node) => {
            if (node.nodeType === 3) {
              p.appendChild(document.createTextNode(node.textContent.replace(/ /g, " ")));
            } else if (node.nodeName === "A") {
              const a = document.createElement("a");
              a.href = node.getAttribute("href");
              a.textContent = node.textContent.replace(/\s+/g, " ").trim();
              p.appendChild(a);
            } else if (node.nodeName === "B" || node.nodeName === "STRONG") {
              const text = node.textContent.replace(/ /g, " ");
              if (text.trim()) {
                const strong = document.createElement("strong");
                strong.textContent = text.trim();
                p.appendChild(document.createTextNode(text.startsWith(" ") ? " " : ""));
                p.appendChild(strong);
                p.appendChild(document.createTextNode(/\s$/.test(text) ? " " : ""));
              } else {
                p.appendChild(document.createTextNode(" "));
              }
            } else {
              p.appendChild(document.createTextNode(node.textContent.replace(/ /g, " ")));
            }
          });
          p.innerHTML = p.innerHTML.replace(/\s{2,}/g, " ").trim();
          if (p.textContent.trim()) contentFrag.appendChild(p);
        });
      }
      if (titleLink && titleLink.getAttribute("href")) {
        const p = document.createElement("p");
        const a = document.createElement("a");
        a.href = titleLink.getAttribute("href");
        a.textContent = "Learn more";
        p.appendChild(a);
        contentFrag.appendChild(p);
      }
      return [titleFrag, contentFrag];
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "feature-tabs", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/feature-cards.js
  function parse4(element, { document }) {
    const groups = Array.from(element.querySelectorAll(":scope > ul.secondLevel > li.secondLevelNavMenuItem")).filter((group) => group.querySelector(":scope > ul.thirdLevel > li > a"));
    const cells = groups.map((group) => {
      const titleLink = Array.from(group.querySelectorAll(":scope > a")).find((a) => a.textContent.trim());
      const title = titleLink ? titleLink.textContent.replace(/\s+/g, " ").trim() : "";
      const links = Array.from(group.querySelectorAll(":scope > ul.thirdLevel > li > a"));
      const titleFrag = document.createDocumentFragment();
      if (title) {
        titleFrag.appendChild(document.createComment(" field:title "));
        titleFrag.appendChild(document.createTextNode(title));
      }
      const textFrag = document.createDocumentFragment();
      const ul = document.createElement("ul");
      links.forEach((link) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = link.getAttribute("href");
        a.textContent = link.textContent.replace(/\s+/g, " ").trim();
        li.appendChild(a);
        ul.appendChild(li);
      });
      if (!links.length && titleLink) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = titleLink.getAttribute("href");
        a.textContent = title;
        li.appendChild(a);
        ul.appendChild(li);
      }
      if (ul.children.length) {
        textFrag.appendChild(document.createComment(" field:text "));
        textFrag.appendChild(ul);
      }
      return [titleFrag, textFrag];
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "feature-cards", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/news-cards.js
  function parse5(element, { document }) {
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
      const linkFrag = document.createDocumentFragment();
      linkFrag.appendChild(document.createComment(" field:link "));
      const a = document.createElement("a");
      a.href = link.getAttribute("href");
      a.textContent = titleEl.textContent.replace(/\s+/g, " ").trim();
      linkFrag.appendChild(a);
      return [dateFrag, linkFrag];
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "news-cards", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion.js
  function parse6(element, { document }) {
    const clean = (text) => text.replace(/\s+/g, " ").trim();
    const linkList = (anchors) => {
      const ul = document.createElement("ul");
      anchors.forEach((link) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = link.getAttribute("href");
        a.textContent = clean(link.textContent);
        li.appendChild(a);
        ul.appendChild(li);
      });
      return ul;
    };
    const row = (summary, anchors) => {
      const summaryFrag = document.createDocumentFragment();
      summaryFrag.appendChild(document.createComment(" field:summary "));
      summaryFrag.appendChild(document.createTextNode(summary));
      const textFrag = document.createDocumentFragment();
      if (anchors.length) {
        textFrag.appendChild(document.createComment(" field:text "));
        textFrag.appendChild(linkList(anchors));
      }
      return [summaryFrag, textFrag];
    };
    const firstLink = (li) => Array.from(li.querySelectorAll(":scope > a")).find((a) => a.textContent.trim());
    const topLabel = (li) => {
      const span = li.querySelector(":scope > a > span");
      return clean((span || firstLink(li) || li).textContent);
    };
    const cells = [];
    Array.from(element.querySelectorAll(":scope > ul.secondLevel > li.secondLevelNavMenuItem")).forEach((group) => {
      const titleLink = firstLink(group);
      if (!titleLink) return;
      const links = Array.from(group.querySelectorAll(":scope > ul.thirdLevel > li > a"));
      cells.push(row(clean(titleLink.textContent), links.length ? links : [titleLink]));
    });
    const menu = element.parentElement;
    ["li.linkFour", "li.linkOne"].forEach((selector) => {
      const li = menu ? menu.querySelector(`:scope > ${selector}`) : null;
      if (!li) return;
      const links = Array.from(li.querySelectorAll(":scope > ul.secondLevel > li > a")).filter((a) => a.textContent.trim());
      if (links.length) cells.push(row(topLabel(li), links));
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion", cells });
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
        ".toast-message",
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
  var slug = (text) => text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  var INTROS = {
    "quick-links": {
      nav: "Quick links",
      eyebrow: "Quick links",
      heading: "Provider tools at your fingertips",
      text: "Jump straight to the manuals, policy searches and payment policies you use most.",
      style: "light, centered"
    },
    "feature-tabs": {
      nav: "Updates",
      eyebrow: "Important updates",
      heading: "What\u2019s changing for providers in 2027",
      text: "Key dates, requirements and new services that affect how you care for Wholecare members."
    },
    "feature-cards": {
      nav: "Resource centers",
      eyebrow: "Resource centers",
      heading: "Medicaid and Medicare resources, all in one place",
      text: "Forms, guidelines, policies and provider manuals for both of our plans.",
      style: "dark"
    },
    "news-cards": {
      nav: "Newsfeed",
      eyebrow: "Newsfeed",
      heading: "Latest news for Wholecare providers",
      text: "Policy updates, programs and billing guidance from the Highmark Wholecare team."
    },
    accordion: {
      nav: "Provider resources",
      eyebrow: "Provider resources",
      heading: "Tools and guidance for your practice",
      text: "Clinical guidelines, compliance, programs, training, administrative tools and newsletters.",
      style: "light, split"
    }
  };
  var ORDER = ["quick-links", "feature-tabs", "feature-cards", "news-cards", "accordion"];
  function absolute(href, base) {
    try {
      return new URL(href, base).href;
    } catch (e) {
      return href;
    }
  }
  function capture(element, payload) {
    const { params } = payload;
    const base = params.originalURL;
    const byText = (re) => Array.from(element.querySelectorAll("a[href]")).find((a) => re.test(a.textContent.trim()));
    const directory = byText(/^Provider Directory$/i);
    const join = element.querySelector(".secondaryBannerContent a.buttonComponent, a#joinournetwork");
    const viewAll = element.querySelector(".newscards a.view-all-button");
    params.wholecare = {
      providerDirectory: directory ? absolute(directory.getAttribute("href"), base) : "",
      joinNetwork: join ? join.getAttribute("href") : "/wholecare/join-our-network/getting-started",
      viewAll: viewAll ? viewAll.getAttribute("href") : ""
    };
  }
  function rebuild(main, payload) {
    const { document, params } = payload;
    const data = params.wholecare || {};
    main.querySelectorAll('a[href^="/"]').forEach((a) => {
      if (!a.getAttribute("href").startsWith("//")) a.href = absolute(a.getAttribute("href"), params.originalURL);
    });
    if (data.viewAll) data.viewAll = absolute(data.viewAll, params.originalURL);
    if (data.joinNetwork) data.joinNetwork = absolute(data.joinNetwork, params.originalURL);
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
    const link = (href, text, wrap) => {
      const p = el("p");
      const a = el("a", text);
      a.href = href;
      if (wrap) {
        const w = el(wrap);
        w.appendChild(a);
        p.appendChild(w);
      } else {
        p.appendChild(a);
      }
      return p;
    };
    const sectionMeta = (style) => WebImporter.Blocks.createBlock(document, {
      name: "Section Metadata",
      cells: { style }
    });
    const out = [];
    const endSection = (style) => {
      if (style) out.push(sectionMeta(style));
      out.push(el("hr"));
    };
    const breadcrumbFrag = document.createDocumentFragment();
    breadcrumbFrag.appendChild(document.createComment(" field:text "));
    const crumbs = el("ul");
    const home = el("li");
    const homeLink = el("a", "Providers");
    homeLink.href = "https://providers.highmark.com/";
    home.appendChild(homeLink);
    crumbs.append(home, el("li", "Highmark Wholecare"));
    breadcrumbFrag.appendChild(crumbs);
    out.push(WebImporter.Blocks.createBlock(document, { name: "breadcrumb", cells: [[breadcrumbFrag]] }));
    const hero = findBlock("hero");
    if (hero) out.push(hero);
    endSection("flush");
    const present = ORDER.filter((name) => findBlock(name));
    const navFrag = document.createDocumentFragment();
    navFrag.appendChild(document.createComment(" field:text "));
    const navList = el("ul");
    const overview = el("li");
    const overviewLink = el("a", "Overview");
    overviewLink.href = "#overview";
    overview.appendChild(overviewLink);
    navList.appendChild(overview);
    present.forEach((name) => {
      const li = el("li");
      const a = el("a", INTROS[name].nav);
      a.href = `#${slug(INTROS[name].heading)}`;
      li.appendChild(a);
      navList.appendChild(li);
    });
    navFrag.appendChild(navList);
    out.push(WebImporter.Blocks.createBlock(document, { name: "section-nav", cells: [[navFrag]] }));
    endSection();
    present.forEach((name) => {
      const intro = INTROS[name];
      out.push(el("p", intro.eyebrow), el("h2", intro.heading));
      if (intro.text) out.push(el("p", intro.text));
      out.push(findBlock(name));
      if (name === "news-cards" && data.viewAll) out.push(link(data.viewAll, "View all news"));
      endSection(intro.style);
    });
    out.push(el("h2", "Ready to join the Highmark Wholecare network?"));
    out.push(el("p", "Join our network - get credentialed to serve our members."));
    out.push(link(data.joinNetwork || "/wholecare/join-our-network/getting-started", "Join our network", "em"));
    out.push(sectionMeta("cta"));
    main.replaceChildren(...out);
  }
  function transform2(hookName, element, payload) {
    if (hookName === "beforeTransform") capture(element, payload);
    if (hookName === "afterTransform") rebuild(element, payload);
  }

  // tools/importer/transformers/wholecare-fragments.js
  function absolute2(href, base) {
    try {
      return new URL(href, base).href;
    } catch (e) {
      return href;
    }
  }
  function transform3(hookName, element, payload) {
    if (hookName !== "beforeTransform") return;
    const { document, params } = payload;
    if (!params || !Array.isArray(params.fragments)) return;
    if (params.fragments.some((f) => f.path === "/nav" || f.path === "/footer")) return;
    const base = params.originalURL;
    const clean = (text) => text.replace(/\s+/g, " ").trim();
    const el = (tag, text) => {
      const node = document.createElement(tag);
      if (text) node.textContent = text;
      return node;
    };
    const anchor = (href, text) => {
      const a = el("a", text);
      a.href = absolute2(href, base);
      return a;
    };
    const byText = (re) => Array.from(element.querySelectorAll("a[href]")).find((a) => re.test(clean(a.textContent)));
    const nav = el("div");
    const logo = element.querySelector("#logoHeader img.logoImage, img.logoImage");
    const brand = el("p");
    const brandLink = anchor("/wholecare", "");
    if (logo) {
      const img = el("img");
      img.src = absolute2(logo.getAttribute("src"), base);
      img.alt = "Highmark Wholecare";
      brandLink.appendChild(img);
    } else {
      brandLink.textContent = "Highmark Wholecare";
    }
    brand.appendChild(brandLink);
    nav.append(brand, el("hr"));
    const menu = element.querySelector("nav.mainNav > ul.firstLevel") || element.querySelector("ul.firstLevel");
    const menuList = el("ul");
    if (menu) {
      Array.from(menu.querySelectorAll(":scope > li")).forEach((top) => {
        const label = top.querySelector(":scope > a > span") || top.querySelector(":scope > a");
        if (!label) return;
        const li = el("li");
        li.appendChild(el("p", clean(label.textContent)));
        const sub = el("ul");
        Array.from(top.querySelectorAll(":scope > ul.secondLevel > li")).forEach((item) => {
          const link = Array.from(item.querySelectorAll(":scope > a")).find((a) => clean(a.textContent));
          if (!link) return;
          const subLi = el("li");
          subLi.appendChild(anchor(link.getAttribute("href"), clean(link.textContent)));
          sub.appendChild(subLi);
        });
        if (sub.children.length) li.appendChild(sub);
        menuList.appendChild(li);
      });
    }
    const contact = byText(/^Contact Us$/i);
    if (contact) {
      const li = el("li");
      li.appendChild(anchor(contact.getAttribute("href"), "Contact Us"));
      menuList.appendChild(li);
    }
    nav.append(menuList, el("hr"));
    const directory = byText(/^Provider Directory$/i);
    if (directory) {
      const p = el("p");
      p.appendChild(anchor(directory.getAttribute("href"), "Provider Directory"));
      nav.appendChild(p);
    }
    const footer = el("div");
    const disclaimer = element.querySelector(".footer-disclaimer .footer-cmp-text p, .footer-disclaimer p");
    if (disclaimer) {
      footer.appendChild(el("p", clean(disclaimer.textContent)));
      footer.appendChild(el("hr"));
    }
    footer.appendChild(el("p", `\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} Highmark Wholecare. All rights reserved.`));
    const links = el("ul");
    const seen = /* @__PURE__ */ new Set();
    Array.from(element.querySelectorAll(".footerList.desktop li a, .footerList li a")).forEach((a) => {
      const text = clean(a.textContent);
      if (!text || seen.has(text)) return;
      seen.add(text);
      const li = el("li");
      li.appendChild(anchor(a.getAttribute("href"), text));
      links.appendChild(li);
    });
    if (links.children.length) footer.appendChild(links);
    params.fragments.push({ element: nav, path: "/nav" }, { element: footer, path: "/footer" });
  }

  // tools/importer/import-wholecare.js
  var PAGE_TEMPLATE = {
    "name": "wholecare",
    "urls": [
      "https://providers.highmark.com/wholecare"
    ],
    "representativeUrl": "https://providers.highmark.com/wholecare",
    "description": "Highmark Wholecare provider resource center landing page, rebuilt in the modernized design (dark hero, in-page tabs, quick links, update tabs, resource cards, newsfeed, resources accordion, CTA).",
    "urlPattern": "/*",
    "blocks": [
      {
        "name": "hero",
        "instances": [
          ".secondary-banner .secondaryBannerContent"
        ]
      },
      {
        "name": "quick-links",
        "instances": [
          "#quickLinksMenuContainer"
        ]
      },
      {
        "name": "feature-tabs",
        "instances": [
          "#notificationBlockContent"
        ]
      },
      {
        "name": "feature-cards",
        "instances": [
          "nav.mainNav > ul.firstLevel > li.linkTwo"
        ]
      },
      {
        "name": "news-cards",
        "instances": [
          ".newscards .newscards-section"
        ]
      },
      {
        "name": "accordion",
        "instances": [
          "nav.mainNav > ul.firstLevel > li.linkThree"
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
        "style": "flush",
        "blocks": [
          "breadcrumb",
          "hero"
        ],
        "defaultContent": []
      },
      {
        "id": "s2",
        "name": "section-nav",
        "selector": [],
        "style": "flush",
        "blocks": [
          "section-nav"
        ],
        "defaultContent": []
      },
      {
        "id": "s3",
        "name": "quick-links",
        "selector": [
          ".quick-links-menu"
        ],
        "style": "light, centered",
        "blocks": [
          "quick-links"
        ],
        "defaultContent": []
      },
      {
        "id": "s4",
        "name": "updates",
        "selector": [
          ".notificationBlockContent"
        ],
        "style": null,
        "blocks": [
          "feature-tabs"
        ],
        "defaultContent": []
      },
      {
        "id": "s5",
        "name": "resource-centers",
        "selector": [],
        "style": "dark",
        "blocks": [
          "feature-cards"
        ],
        "defaultContent": []
      },
      {
        "id": "s6",
        "name": "newsfeed",
        "selector": [
          ".newscards"
        ],
        "style": null,
        "blocks": [
          "news-cards"
        ],
        "defaultContent": [
          ".view-all-button"
        ]
      },
      {
        "id": "s7",
        "name": "provider-resources",
        "selector": [],
        "style": "light, split",
        "blocks": [
          "accordion"
        ],
        "defaultContent": []
      },
      {
        "id": "s8",
        "name": "cta",
        "selector": [],
        "style": "cta",
        "blocks": [],
        "defaultContent": []
      }
    ]
  };
  var parsers = {
    hero: parse,
    "quick-links": parse2,
    "feature-tabs": parse3,
    "feature-cards": parse4,
    "news-cards": parse5,
    accordion: parse6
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
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      params.fragments.forEach(({ element }) => {
        executeTransformers("afterTransform", element, payload, earlyTransformers);
        WebImporter.rules.transformBackgroundImages(element, document);
        WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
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
