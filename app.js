const GAMES = [
  { id: "gta1", name: "GTA 1" },
  { id: "gta2", name: "GTA 2" },
  { id: "gta3", name: "GTA 3" },
  { id: "vc", name: "Vice City" }
];
const STORAGE_KEY = "gta-wasm-launcher.urls.v1";
const dialog = document.getElementById("settingsDialog");
const fields = document.getElementById("urlFields");
const toast = document.getElementById("toast");
let urls = loadUrls();

function loadUrls() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); }
  catch { return {}; }
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}
function safeUrl(value) {
  const raw = (value || "").trim();
  if (!raw) return "";
  try {
    const parsed = new URL(raw, window.location.href);
    if (!["http:", "https:"].includes(parsed.protocol)) return "";
    return parsed.href;
  } catch { return ""; }
}
function renderFields() {
  fields.innerHTML = "";
  for (const game of GAMES) {
    const wrapper = document.createElement("div");
    wrapper.className = "url-field";
    const label = document.createElement("label");
    label.htmlFor = `url-${game.id}`;
    label.textContent = `${game.name.toUpperCase()} PROJECT URL`;
    const input = document.createElement("input");
    input.id = `url-${game.id}`;
    input.type = "url";
    input.placeholder = "https://your-project.pages.dev/";
    input.autocomplete = "url";
    input.value = urls[game.id] || "";
    wrapper.append(label, input);
    fields.append(wrapper);
  }
}
function refreshCards() {
  let connected = 0;
  for (const game of GAMES) {
    const url = safeUrl(urls[game.id]);
    const status = document.getElementById(`status-${game.id}`);
    const button = document.querySelector(`[data-launch="${game.id}"]`);
    if (url) {
      connected++;
      status.textContent = "CONNECTED";
      status.classList.add("connected");
      button.disabled = false;
      button.innerHTML = 'LAUNCH PROJECT <span>↗</span>';
    } else {
      status.textContent = "NOT CONNECTED";
      status.classList.remove("connected");
      button.disabled = true;
      button.innerHTML = 'CONNECT PROJECT <span>↗</span>';
    }
  }
  document.getElementById("connectedCount").textContent = `${connected} / 4 CONNECTED`;
}
function openSettings(gameId) {
  renderFields();
  dialog.showModal();
  if (gameId) {
    const target = document.getElementById(`url-${gameId}`);
    if (target) target.focus();
  }
}
document.getElementById("openSettings").addEventListener("click", () => openSettings());
document.getElementById("topSettings").addEventListener("click", () => openSettings());
document.querySelectorAll("[data-configure]").forEach(button => {
  button.addEventListener("click", () => openSettings(button.dataset.configure));
});
document.querySelectorAll("[data-launch]").forEach(button => {
  button.addEventListener("click", () => {
    const url = safeUrl(urls[button.dataset.launch]);
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  });
});
document.getElementById("saveSettings").addEventListener("click", () => {
  const next = {};
  for (const game of GAMES) {
    const raw = document.getElementById(`url-${game.id}`).value.trim();
    if (raw && !safeUrl(raw)) {
      showToast(`Please enter a valid HTTP or HTTPS URL for ${game.name}.`);
      return;
    }
    if (raw) next[game.id] = safeUrl(raw);
  }
  urls = next;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(urls));
  refreshCards();
  dialog.close();
  showToast("Project links saved in this browser.");
});
document.getElementById("clearSettings").addEventListener("click", () => {
  urls = {};
  localStorage.removeItem(STORAGE_KEY);
  renderFields();
  refreshCards();
  showToast("All project links cleared.");
});
function detectBrowser() {
  const ua = navigator.userAgent;
  let name = "Modern browser";
  if (/Edg\//.test(ua)) name = "Microsoft Edge";
  else if (/Chrome\//.test(ua)) name = "Google Chrome";
  else if (/Firefox\//.test(ua)) name = "Mozilla Firefox";
  else if (/Safari\//.test(ua) && !/Chrome\//.test(ua)) name = "Safari";
  document.getElementById("browserName").textContent = name;
  document.getElementById("screenSize").textContent = `${screen.width} × ${screen.height}`;
  const memory = navigator.deviceMemory;
  document.getElementById("deviceMemory").textContent = memory ? `~${memory} GB hint` : "Not exposed";
}
async function storageInfo() {
  const output = document.getElementById("storageUsage");
  if (!navigator.storage?.estimate) { output.textContent = "Not supported"; return; }
  try {
    const { usage = 0, quota = 0 } = await navigator.storage.estimate();
    const mb = value => `${(value / 1024 / 1024).toFixed(0)} MB`;
    output.textContent = quota ? `${mb(usage)} / ${mb(quota)}` : "Unavailable";
  } catch { output.textContent = "Unavailable"; }
}
detectBrowser();
storageInfo();
refreshCards();
