/* Optionale Reichweitenmessung. Cloudflare wird erst nach Auswahl geladen. */
(() => {
  "use strict";
  const key = "kd-web-analytics-choice-v1";
  const duration = 180 * 24 * 60 * 60 * 1000;
  let choice = null;
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "null");
    if (saved && (saved.value === "yes" || saved.value === "no") && Date.now() - saved.time < duration && Date.now() >= saved.time) choice = saved.value;
  } catch (_) {}
  let loaded = false;
  function enableAnalytics() {
    if (loaded) return;
    loaded = true;
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://static.cloudflareinsights.com/beacon.min.js";
    script.setAttribute("data-cf-beacon", JSON.stringify({token:"1a101c72845b4a828180eb41019050fd"}));
    document.head.appendChild(script);
  }
  const footer = document.querySelector("footer > div");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "textlink privacy-choice-link";
  button.textContent = "Datenschutzeinstellungen";
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", "analytics-choice");
  if (footer) footer.appendChild(button);
  const panel = document.createElement("aside");
  panel.id = "analytics-choice";
  panel.className = "analytics-choice";
  panel.hidden = true;
  panel.setAttribute("aria-labelledby","analytics-choice-title");
  panel.innerHTML = '<strong id="analytics-choice-title">Besucherstatistik</strong><p>Wir möchten mit Cloudflare Web Analytics erfahren, wie häufig unsere Seiten besucht werden. Die Statistik ist freiwillig. <a class="textlink" href="datenschutz.html#besucherstatistik">Datenschutz</a>.</p><div class="analytics-choice-buttons"><button type="button" data-choice="no">Ablehnen</button><button type="button" data-choice="yes">Erlauben</button></div>';
  document.body.appendChild(panel);
  function show() { panel.hidden = false; button.setAttribute("aria-expanded","true"); }
  function hide() { panel.hidden = true; button.setAttribute("aria-expanded","false"); }
  button.addEventListener("click", () => { if (panel.hidden) show(); else hide(); });
  panel.addEventListener("click", (event) => {
    const target = event.target.closest("button[data-choice]");
    if (!target) return;
    const value = target.dataset.choice;
    const wasLoaded = loaded;
    choice = value;
    let persisted = false;
    try { localStorage.setItem(key, JSON.stringify({value, time:Date.now()})); persisted = true; } catch (_) {}
    hide();
    if (value === "yes" && persisted) enableAnalytics();
    if (value === "no" && wasLoaded) location.reload();
  });
  if (choice === "yes") enableAnalytics();
  if (choice === null) show();
})();
