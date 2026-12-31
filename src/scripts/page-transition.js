// Fades between pages on www.natedonato.com: text fades out, the background
// shifts straight to the next page's color, and the new text fades in.
//
// Built into this site's pages by PageTransition.astro. Also served at
// /page-transition.js for other projects on the domain: load that with a plain
// script tag in the head (see README). Don't add async, defer or
// type="module", since it has to run before the first paint.
//
// Don't write a closing script tag in here: it would cut the built-in copy short.
//
// Optional attributes:
//   data-color="#123456"  page color, if it comes from a canvas or image
//   data-links="a"        links whose drifting inline colors carry over
//
// Browsers without cross-page view transitions, and visitors with reduced
// motion on, get ordinary page loads.
{
  const script = document.currentScript;
  const { color: fixedColor, links: linkSelector } = script.dataset;

  // Matches nothing, so the first paint waits until the page is parsed.
  const wait = document.createElement("link");
  wait.rel = "expect";
  wait.href = "#page-end";
  wait.setAttribute("blocking", "render");

  // 0.45s in all: a quick exit, then a long, soft landing.
  const style = document.createElement("style");
  style.textContent = `
    @media (prefers-reduced-motion: no-preference) {
      @view-transition { navigation: auto; }
    }
    ::view-transition-image-pair(root) { isolation: auto; }
    ::view-transition-old(root),
    ::view-transition-new(root) { mix-blend-mode: normal; }
    ::view-transition {
      animation: page-color 0.45s cubic-bezier(0.65, 0, 0.35, 1) both;
    }
    ::view-transition-old(root) {
      animation: page-out 0.18s cubic-bezier(0.4, 0, 1, 1) both;
    }
    ::view-transition-new(root) {
      animation: page-in 0.31s 0.14s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    @keyframes page-color {
      from { background: var(--page-from); }
      to { background: var(--page-to); }
    }
    @keyframes page-out { to { opacity: 0; } }
    @keyframes page-in { from { opacity: 0; } }
  `;
  script.after(wait, style);

  const getLinks = () =>
    linkSelector ? [...document.querySelectorAll(linkSelector)] : [];

  // The color filling the page: the CV's intro, its wrapper, or body / html.
  const pageColor = () => {
    if (fixedColor) return fixedColor;
    const { body, documentElement: root } = document;
    const layers = [
      document.querySelector(".background"),
      body?.firstElementChild,
      body,
      root,
    ];
    for (const el of layers) {
      if (!el) continue;
      const { opacity, backgroundColor } = getComputedStyle(el);
      const fillsPage = el === body || el.offsetWidth >= innerWidth * 0.9;
      if (
        fillsPage &&
        opacity !== "0" &&
        backgroundColor !== "rgba(0, 0, 0, 0)"
      ) {
        return backgroundColor;
      }
    }
    return "white";
  };

  addEventListener("pageswap", () => {
    sessionStorage.pageColor = pageColor();
    const colors = getLinks()
      .map((link) => link.style.color)
      .filter(Boolean);
    if (colors.length) sessionStorage.linkColors = JSON.stringify(colors);
  });

  addEventListener("pagereveal", (event) => {
    if (!event.viewTransition) return;
    const root = document.documentElement;
    root.classList.add("from-site"); // skips the first-visit intro

    const color = pageColor();
    root.style.setProperty("--page-from", sessionStorage.pageColor || color);
    root.style.setProperty("--page-to", color);

    const colors = JSON.parse(sessionStorage.linkColors || "[]");
    if (!colors.length) return;
    const links = getLinks();
    links.forEach((link, i) => {
      link.style.transition = "none";
      link.style.color = colors[i % colors.length];
    });
    document.body.offsetWidth; // apply the colors before transitions resume
    links.forEach((link) => (link.style.transition = ""));
  });
}
