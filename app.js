const GAMES = [
  { id: "gta1", name: "GTA 1", url: "" },
  { id: "gta2", name: "GTA 2", url: "https://grand-theft-auto-ii.uran1um.dpdns.org/" },
  { id: "gta3", name: "GTA 3", url: "https://grand-theft-auto-iii.uran1um.dpdns.org/" },
  { id: "vc", name: "Vice City", url: "https://grand-theft-auto-vice-city.uran1um.dpdns.org/" }
];

function refreshCards() {
  let connected = 0;
  for (const game of GAMES) {
    const status = document.getElementById(`status-${game.id}`);
    if (game.url) {
      connected++;
      status.textContent = "CONNECTED";
      status.classList.add("connected");
    } else {
      status.textContent = "NOT CONNECTED";
      status.classList.remove("connected");
    }
  }
  document.getElementById("connectedCount").textContent = `${connected} / ${GAMES.length} CONNECTED`;
}

function detectBrowser() {
  const ua = navigator.userAgent;
  let name = "Modern browser";
  if (/Edg\\//.test(ua)) name = "Microsoft Edge";
  else if (/Chrome\\//.test(ua)) name = "Google Chrome";
  else if (/Firefox\\//.test(ua)) name = "Mozilla Firefox";
  else if (/Safari\\//.test(ua) && !/Chrome\\//.test(ua)) name = "Safari";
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
  } catch {
    output.textContent = "Unavailable";
  }
}

detectBrowser();
storageInfo();
refreshCards();
