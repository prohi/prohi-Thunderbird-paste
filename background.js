browser.composeScripts.register({
  js: [{ file: "compose-script.js" }],
});

// A már megnyitott írás-ablakokba is be kell injektálni a scriptet.
async function ensureInjected(tab) {
  try {
    await browser.tabs.sendMessage(tab.id, { type: "ping" });
  } catch {
    await browser.tabs.executeScript(tab.id, { file: "compose-script.js" });
  }
}

browser.composeAction.onClicked.addListener(async (tab) => {
  await ensureInjected(tab);
  await browser.tabs.sendMessage(tab.id, { type: "clean" });
});
