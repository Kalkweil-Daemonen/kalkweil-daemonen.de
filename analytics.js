/* Cloudflare Web Analytics ohne Einblendung; Widerspruch nur auf der Datenschutzseite. */
(() => {
  "use strict";
  const key = "kd-web-analytics-opt-out-v2";
  const oldKey = "kd-web-analytics-choice-v1";
  let disabled = false;
  try {
    disabled = localStorage.getItem(key) === "no";
    const previous = JSON.parse(localStorage.getItem(oldKey) || "null");
    if (previous && previous.value === "no") {
      disabled = true;
      localStorage.setItem(key, "no");
    }
    if (previous) localStorage.removeItem(oldKey);
  } catch (_) {}
  const button = document.getElementById("analytics-opt-out");
  const status = document.getElementById("analytics-opt-status");
  function updateStatus() {
    if (!button || !status) return;
    button.textContent = disabled ? "Besucherstatistik wieder aktivieren" : "Besucherstatistik deaktivieren";
    status.textContent = disabled ? "Deaktiviert." : "Aktiv.";
  }
  updateStatus();
  if (button) button.addEventListener("click", () => {
    try {
      if (disabled) localStorage.removeItem(key);
      else localStorage.setItem(key, "no");
      location.reload();
    } catch (_) {
      if (status) status.textContent = "Die Einstellung konnte nicht gespeichert werden. Bitte blockieren Sie Cloudflare Web Analytics über Ihre Browsereinstellungen.";
    }
  });
  if (disabled) return;
  const script = document.createElement("script");
  script.type = "module";
  script.src = "https://static.cloudflareinsights.com/beacon.min.js";
  script.setAttribute("data-cf-beacon", JSON.stringify({token:"1a101c72845b4a828180eb41019050fd"}));
  document.head.appendChild(script);
})();
