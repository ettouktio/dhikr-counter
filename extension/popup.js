document.getElementById("toggle").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const info = document.getElementById("info");
  if (!tab || !tab.id) { info.textContent = "No active tab found."; return; }
  try {
    await chrome.tabs.sendMessage(tab.id, { type: "dhikr-toggle" });
    info.textContent = "Toggled. Look for the floating counter on the page.";
  } catch (e) {
    info.textContent = "Counter not injected on this page (some pages like chrome:// block extensions). Try a normal website.";
  }
});

chrome.storage.local.get("dhikrFloatStateV1", (obj) => {
  const s = obj && obj["dhikrFloatStateV1"];
  const info = document.getElementById("info");
  if (s && s.counts) {
    const total = Object.values(s.counts).reduce((a, b) => a + (Number(b) || 0), 0);
    info.innerHTML = "Total counted so far: <strong>" + total.toLocaleString() + "</strong>";
  }
});
