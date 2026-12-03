const GAMES = [
  { id: "gta1", name: "GTA 1", status: "DEVELOPING", url: "" },
  { id: "gta2", name: "GTA 2", status: "AVAILABLE", url: "https://grand-theft-auto-ii.uran1um.dpdns.org/" },
  { id: "gta3", name: "GTA 3", status: "AVAILABLE", url: "https://grand-theft-auto-iii.uran1um.dpdns.org/" },
  { id: "vc", name: "Vice City", status: "AVAILABLE", url: "https://grand-theft-auto-vice-city.uran1um.dpdns.org/" },
  { id: "san-andreas", name: "San Andreas", status: "DEVELOPING", url: "" }
];

function refreshCards() {
  let available = 0;
  for (const game of GAMES) {
    const status = document.getElementById("status-" + game.id);
    if (!status) continue;
    status.textContent = game.status;
    status.classList.remove("available", "unavailable", "developing");
    status.classList.add(game.status.toLowerCase());
    if (game.status === "AVAILABLE") available++;
  }
  const count = document.getElementById("connectedCount");
  if (count) count.textContent = available + " / " + GAMES.length + " AVAILABLE";
}

function detectBrowser() {
  const ua = navigator.userAgent;
  let name = "Modern browser";
  if (/Edg\//.test(ua)) name = "Microsoft Edge";
  else if (/Chrome\//.test(ua)) name = "Google Chrome";
  else if (/Firefox\//.test(ua)) name = "Mozilla Firefox";
  else if (/Safari\//.test(ua) && !/Chrome\//.test(ua)) name = "Safari";
  const browser = document.getElementById("browserName");
  if (browser) browser.textContent = name;

  const wasm = document.getElementById("wasmSupport");
  if (wasm) wasm.textContent = typeof WebAssembly === "object" ? "AVAILABLE" : "UNAVAILABLE";

  const webgl = document.getElementById("webglSupport");
  let webglReady = false;
  try {
    const canvas = document.createElement("canvas");
    webglReady = !!canvas.getContext("webgl2");
  } catch (_) {}
  if (webgl) webgl.textContent = webglReady ? "AVAILABLE" : "UNAVAILABLE";
}

async function storageInfo() {
  const output = document.getElementById("storageUsage");
  if (!output) return;
  if (!navigator.storage || !navigator.storage.estimate) {
    output.textContent = "UNAVAILABLE";
    return;
  }
  try {
    const result = await navigator.storage.estimate();
    const usage = result.usage || 0;
    const quota = result.quota || 0;
    const mb = value => Math.round(value / 1024 / 1024) + " MB";
    output.textContent = quota ? mb(usage) + " / " + mb(quota) : "UNAVAILABLE";
  } catch (_) {
    output.textContent = "UNAVAILABLE";
  }
}

detectBrowser();
storageInfo();
refreshCards();
