(() => {
  if (window.__pasteCleanerLoaded) {
    return;
  }
  window.__pasteCleanerLoaded = true;

  const STYLE_PROPS = [
    "background",
    "background-color",
    "background-image",
    "color",
  ];

  function cleanElement(el) {
    if (el.style) {
      for (const prop of STYLE_PROPS) {
        el.style.removeProperty(prop);
      }
      if (el.getAttribute("style") === "") {
        el.removeAttribute("style");
      }
    }
    el.removeAttribute("bgcolor");
    if (el.localName === "font") {
      el.removeAttribute("color");
    }
  }

  function clean() {
    const body = document.body;
    const sel = window.getSelection();
    const hasSelection = sel && sel.rangeCount > 0 && !sel.isCollapsed;
    const range = hasSelection ? sel.getRangeAt(0) : null;

    // Az aláírást (moz-signature) nem bántjuk.
    const elements = body.querySelectorAll("*");
    let count = 0;
    for (const el of elements) {
      if (el.closest(".moz-signature")) {
        continue;
      }
      if (range && !range.intersectsNode(el)) {
        continue;
      }
      cleanElement(el);
      count++;
    }

    if (!range) {
      cleanElement(body);
    }
    return count;
  }

  browser.runtime.onMessage.addListener((msg) => {
    if (msg.type === "ping") {
      return Promise.resolve("pong");
    }
    if (msg.type === "clean") {
      return Promise.resolve(clean());
    }
  });
})();
