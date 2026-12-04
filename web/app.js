let allVehicles = [];
let categories = [];
let activeCategory = "Wszystkie";
let currentView = "self";
let currentLang = "en";
try { currentLang = localStorage.getItem("trainer-lang") || "en"; } catch (e) {}

const CAT_EN = {
  "Wszystkie": "All",
  "Supersamochody": "Supercars",
  "Sportowe": "Sports",
  "Muscle": "Muscle",
  "Sedany i Coupe": "Sedans & Coupes",
  "Kompakty": "Compacts",
  "SUV i Kombi": "SUVs & Wagons",
  "Terenowe i Pickupy": "Off-Road & Pickups",
  "Motocykle": "Motorcycles",
  "Rowery": "Bicycles",
  "Samoloty": "Planes",
  "Helikoptery": "Helicopters",
  "Służby i Wojskowe": "Emergency & Military",
  "Łodzie": "Boats",
  "Vany i Ciężarówki": "Vans & Trucks",
  "Inne": "Other",
};

const I18N = {
  en: {
    nav_dashboard: "Dashboard", nav_self: "Player", nav_vehicles: "Vehicles", nav_vehicles_full: "Vehicles (252)",
    nav_world: "World", nav_world_full: "World", nav_lektor: "Lektor", nav_lektor_full: "Lektor PL (Beta)",
    nav_money: "Money (Beta)", nav_ps5_full: "PS5", fav_spawn: "⭐ Favorites",
    credits_offsets: "Game offsets:", credits_cats: "Categories:", credits_footer: "Game offsets & vehicle list based on",
    connect_ps5: "Connect PS5", disconnect_ps5: "🔌 Disconnect PS5", stop_elf: "🛑 Stop ELF Server (for update)",
    refresh_status: "Refresh Status", disconnected: "Disconnected", stat_ver: "Trainer Version",
    quick_actions: "Quick Actions", btn_heal_all: "⚡ All-in-One (Heal + Armor + Repair)",
    btn_heal: "❤️ Heal", btn_armor: "🛡️ Armor", btn_repair: "🔧 Repair",
    protection_bg: "Protection (Background)", god_mode_sub: "Auto-Heal + Auto-Repair vehicle every 0.25s",
    never_wanted_sub: "Automatically clears police wanted stars",
    focus_lbl: "🎯 Infinite Focus", focus_sub: "Sets the game's own infinite-focus flag",
    ps5_notify_lbl: "🔔 PS5 Notifications", ps5_notify_sub: "Shows action toasts on your TV screen",
    native_patches_title: "Native Game Patches (eboot.bin)",
    np_health: "🛡️ Unlimited Health (Native)", np_health_sub: "Prevents nonlethal health loss natively",
    np_stamina: "⚡ Unlimited Stamina", np_stamina_sub: "Prevents stamina drain while sprinting",
    np_ammo: "🔫 Infinite Ammo", np_ammo_sub: "Prevents ammo use when firing",
    np_rel: "❤️ Max Relationship", np_rel_sub: "Sets Jason & Lucia relationship score to max",
    np_crim: "⭐ Max Criminal Profile", np_crim_sub: "Sets your criminal profile to Professional",
    wanted_title: "Wanted Level", time_title: "Time of Day",
    time_morning: "🌅 Morning (08:00)", time_noon: "☀️ Noon (12:00)", time_sunset: "🌇 Sunset (19:00)", time_night: "🌙 Midnight (00:00)",
    btn_set: "Set", freeze_sub: "Locks the in-game clock at the current hour",
    weather_title: "Weather", btn_weather: "🌦️ Next Weather",
    money_title: "Money (Beta)", wallet_none: "No Wallet",
    money_beta_notice: "⚠️ Beta / Experimental: The Cash module in ELF is currently unreliable and may not work properly in-game. A fully working Cash system will be released in v2.0.0. For now, we recommend using the Player, Vehicles (Spawn), and World tabs.",
    money_intro: "Choose a mode below: Manual (by exact cash) or Auto-Detect (works from $0).",
    money_m1: "Mode 1 · Manual (when cash > $0)", money_val_ph: "Enter exact cash shown in game", btn_search: "🔍 Search",
    money_m2: "Mode 2 · Auto-Detect (works from $0 — then change cash in game)",
    money_auto_ph: "Enter current cash (e.g. 0 or 250 — required)", btn_auto: "🤖 Auto-Detect",
    btn_set_1m: "Set $1,000,000", btn_set_99m: "Set $99,999,999",
    ps5_conn_title: "PS5 Connection (PS5Debug-NG)", stat_game: "Game", stat_hook: "Hook / Vehicle",
    log_title: "Event Log", log_ready: "Ready. Click \"Connect PS5\" in the top-right corner.",
    lek_title: "Live Subtitle Voiceover (100% Local, No API)", lek_off: "Disabled",
    lek_listen: "🎙️ Listen to PS5 Subtitles", lek_listen_sub: "Reads live in-game dialogue from RAM on a dedicated channel (~1.5s)",
    lek_mac: "💻 Read on Mac (macOS say)", lek_mac_sub: "Local macOS voice synthesizer — FIFO queue, zero latency",
    lek_web: "📱 Read in Browser / Phone", lek_web_sub: "Local Web Speech API (matches selected language)",
    lek_spk: "Read Speaker Name", lek_spk_sub: "e.g. \"Jason: Got your sunscreen on?\"",
    lek_speed: "Speed", lek_cur_title: "Current In-Game Subtitle",
    lek_waiting: "Enable listening above and trigger a dialogue in GTA VI...",
    lek_hist_title: "Dialogue History (Click to Replay)", lek_hist_empty: "No subtitles captured yet.",
    btn_filter_veh: "🔍 Available in Game Only", veh_search_ph: "Search vehicle (e.g. banshee, apc, pmp 700)...",
    quick_spawn: "Quick Spawn",
  },
  pl: {
    nav_dashboard: "Dashboard", nav_self: "Postać", nav_vehicles: "Pojazdy", nav_vehicles_full: "Pojazdy (252)",
    nav_world: "Świat", nav_world_full: "Świat", nav_lektor: "Lektor", nav_lektor_full: "Lektor PL (Beta)",
    nav_money: "Kasa (Beta)", nav_ps5_full: "PS5", fav_spawn: "⭐ Ulubione",
    credits_offsets: "Offsety gry:", credits_cats: "Kategorie:", credits_footer: "Offsety gry i lista pojazdów na podstawie",
    connect_ps5: "Połącz z PS5", disconnect_ps5: "🔌 Rozłącz PS5", stop_elf: "🛑 Wyłącz serwer ELF (do aktualizacji)",
    refresh_status: "Odśwież status", disconnected: "Rozłączono", stat_ver: "Wersja Trainera",
    quick_actions: "Szybkie akcje", btn_heal_all: "⚡ Wszystko (Heal + Pancerz + Auto)",
    btn_heal: "❤️ Heal", btn_armor: "🛡️ Pancerz", btn_repair: "🔧 Auto",
    protection_bg: "Ochrona (w tle)", god_mode_sub: "Auto-Heal + Auto-Naprawa pojazdu co 0.25s",
    never_wanted_sub: "Automatycznie zeruje gwiazdki policji",
    focus_lbl: "🎯 Nieskończony Focus", focus_sub: "Ustawia flagę nieskończonego focusu w grze",
    ps5_notify_lbl: "🔔 Powiadomienia na PS5", ps5_notify_sub: "Wyświetla akcje w rogu ekranu telewizora",
    native_patches_title: "Natywne patche gry (eboot.bin)",
    np_health: "🛡️ Nieskończone Zdrowie (Natywne)", np_health_sub: "Blokuje utratę HP natywnie w kodzie gry",
    np_stamina: "⚡ Nieskończona Stamina", np_stamina_sub: "Brak zmęczenia podczas biegu i pływania",
    np_ammo: "🔫 Nieskończona Amunicja", np_ammo_sub: "Amunicja nie spada podczas strzelania",
    np_rel: "❤️ Max Relacja (Relationship)", np_rel_sub: "Ustawia maksymalny poziom relacji postaci",
    np_crim: "⭐ Max Profil Kryminalny", np_crim_sub: "Ustawia profil przestępczy na Professional",
    wanted_title: "Poziom Policji (Wanted Level)", time_title: "Pora dnia",
    time_morning: "🌅 Rano (08:00)", time_noon: "☀️ Południe (12:00)", time_sunset: "🌇 Zachód (19:00)", time_night: "🌙 Noc (00:00)",
    btn_set: "Ustaw", freeze_sub: "Zatrzymuje zegar na obecnej godzinie",
    weather_title: "Pogoda", btn_weather: "🌦️ Następna pogoda",
    money_title: "Pieniądze (Beta)", wallet_none: "Brak portfela",
    money_beta_notice: "⚠️ Faza Beta: Moduł gotówki (Cash) w ELF jest eksperymentalny — póki co działa średnio lub może nie działać. W pełni działająca gotówka pojawi się wraz z notatką w wersji v2.0.0. Na ten moment zalecamy panele Postać, Pojazdy (Spawn) oraz Świat.",
    money_intro: "Wybierz tryb poniżej: Ręczny (po kwocie) lub Auto-wykrycie (od $0).",
    money_m1: "Tryb 1 · Ręczny (gdy masz > $0)", money_val_ph: "Wpisz dokładną gotówkę z ekranu gry", btn_search: "🔍 Szukaj",
    money_m2: "Tryb 2 · Auto-wykrycie (działa od $0 — potem zmień saldo w grze)",
    money_auto_ph: "Wpisz aktualny stan konta (np. 0 lub 250 — wymagane)", btn_auto: "🤖 Auto-wykrycie",
    btn_set_1m: "Ustaw $1 000 000", btn_set_99m: "Ustaw $99 999 999",
    ps5_conn_title: "Połączenie z PS5 (PS5Debug-NG)", stat_game: "Gra", stat_hook: "Hook / Pojazd",
    log_title: "Log zdarzeń", log_ready: "Gotowy. Kliknij „Połącz PS5” w prawym górnym rogu.",
    lek_title: "Polski Lektor (100% lokalnie, bez API)", lek_off: "Wyłączony",
    lek_listen: "🎙️ Nasłuch napisów z PS5", lek_listen_sub: "Czyta dialogi z RAM-u gry na osobnym kanale (~1.5s)",
    lek_mac: "💻 Czytaj na Macu (Zosia PL)", lek_mac_sub: "Lokalny syntezator macOS — kolejka FIFO, zero opóźnień",
    lek_web: "📱 Czytaj w przeglądarce / na telefonie", lek_web_sub: "Lokalny głos Web Speech API (zgodny z językiem)",
    lek_spk: "Czytaj imię postaci", lek_spk_sub: "Np. „Jason: Krem z filtrem nałożony?”",
    lek_speed: "Szybkość", lek_cur_title: "Aktualny napis z gry",
    lek_waiting: "Włącz nasłuch powyżej i podejdź do dialogu w GTA VI...",
    lek_hist_title: "Historia dialogów (kliknij, aby powtórzyć)", lek_hist_empty: "Brak przechwyconych napisów.",
    btn_filter_veh: "🔍 Tylko dostępne w grze", veh_search_ph: "Szukaj pojazdu (np. banshee, apc, pmp 700)...",
    quick_spawn: "Szybki spawn",
  }
};

function catLabel(cat) {
  return currentLang === "en" ? (CAT_EN[cat] || cat) : cat;
}

function applyLang() {
  const dict = I18N[currentLang] || I18N.en;
  document.documentElement.lang = currentLang;
  const lb = document.getElementById("lang-btn");
  if (lb) lb.textContent = currentLang === "en" ? "🌐 EN" : "🌐 PL";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.textContent = dict[k];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    const k = el.getAttribute("data-i18n-ph");
    if (dict[k]) el.placeholder = dict[k];
  });
  const isPL = currentLang === "pl";
  const sideLek = document.getElementById("side-lektor");
  const navLek = document.getElementById("nav-lektor");
  const bnav = document.getElementById("bottom-nav");
  if (sideLek) sideLek.style.display = isPL ? "" : "none";
  if (navLek) navLek.style.display = isPL ? "" : "none";
  if (bnav) bnav.style.gridTemplateColumns = isPL ? "repeat(6, 1fr)" : "repeat(5, 1fr)";
  if (!isPL && currentView === "lektor") switchTab("self");
  if (allVehicles.length) { renderFavorites(); renderCategories(); renderVehicles(); }
}

function t(en, pl) {
  return currentLang === "pl" ? pl : en;
}

function toggleLang() {
  currentLang = currentLang === "en" ? "pl" : "en";
  try { localStorage.setItem("trainer-lang", currentLang); } catch (e) {}
  applyLang();
  refreshStatus();
  showToast(currentLang === "en" ? "Language: English" : "Język: Polski");
}

let state = {
  god_mode: false, never_wanted: false, freeze_time: false, ps5_notify: true,
  infinite_focus: false,
  unlimited_health: false, unlimited_stamina: false, infinite_ammo: false,
  max_relationship: false, max_criminal_profile: false,
  lektor_enabled: false, lektor_mac_say: true, lektor_read_speaker: false,
};
let browserSpeech = false;
let lastSpokenSeq = 0;
let toastTimer = null;

/* Toggle bookkeeping. A click is shown immediately and kept while the request is in
   flight, so a status poll that was already on the wire cannot flip the switch back. */
const SWITCH_IDS = {
  god_mode: "sw-gm", never_wanted: "sw-nw", ps5_notify: "sw-ntf", infinite_focus: "sw-focus",
  unlimited_health: "sw-n-hp", unlimited_stamina: "sw-n-stam", infinite_ammo: "sw-n-ammo",
  max_relationship: "sw-n-rel", max_criminal_profile: "sw-n-crim", freeze_time: "sw-ft",
  lektor_enabled: "sw-lek", lektor_mac_say: "sw-macsay", lektor_read_speaker: "sw-spk",
};
const pendingToggles = {};
const PENDING_TOGGLE_MS = 10000;
let inFlight = 0;
let statusBusy = false;

function renderSwitch(name, on) {
  const el = document.getElementById(SWITCH_IDS[name]);
  if (el) el.classList.toggle("on", !!on);
}

function syncToggle(name, serverValue) {
  const p = pendingToggles[name];
  if (p) {
    if (Date.now() - p.ts < PENDING_TOGGLE_MS) { renderSwitch(name, p.value); return; }
    delete pendingToggles[name];
  }
  state[name] = !!serverValue;
  renderSwitch(name, state[name]);
}

/* Theme toggle following modern-web-guidance (2-state system-aware override) */
const themeMeta = document.querySelector('meta[name="color-scheme"]');
const darkMQ = window.matchMedia("(prefers-color-scheme: dark)");

function getSystemScheme() { return darkMQ.matches ? "dark" : "light"; }
function getRenderedScheme() {
  let stored = null;
  try { stored = localStorage.getItem("color-scheme"); } catch (e) {}
  return stored === "light" || stored === "dark" ? stored : getSystemScheme();
}
function applyMetaScheme(val) {
  themeMeta.content = val === "light" || val === "dark" ? val : "light dark";
}
function toggleTheme() {
  const target = getRenderedScheme() === "dark" ? "light" : "dark";
  const sys = getSystemScheme();
  try {
    if (target === sys) {
      localStorage.removeItem("color-scheme");
      applyMetaScheme("light dark");
    } else {
      localStorage.setItem("color-scheme", target);
      applyMetaScheme(target);
    }
  } catch (e) {
    applyMetaScheme(target);
  }
  showToast(target === "dark" ? t("Theme: Dark", "Motyw: Ciemny") : t("Theme: Light", "Motyw: Jasny"));
}
window.addEventListener("storage", (e) => {
  if (e.key === "color-scheme") applyMetaScheme(e.newValue ?? "light dark");
});

function switchTab(name) {
  currentView = name;
  const mainRoot = document.getElementById("main-root");
  const isDesktop = window.innerWidth >= 900;
  if (name === "all" && isDesktop) {
    mainRoot.classList.add("dashboard-all");
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.add("active"));
  } else {
    mainRoot.classList.remove("dashboard-all");
    const target = name === "all" ? "self" : name;
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    document.getElementById("tab-" + target).classList.add("active");
  }
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === name));
  document.querySelectorAll(".side-btn").forEach(b => b.classList.toggle("active", b.dataset.side === name));
  window.scrollTo({ top: 0, behavior: "instant" });
}

window.addEventListener("resize", () => {
  if (window.innerWidth >= 900 && currentView === "all") {
    switchTab("all");
  } else if (window.innerWidth < 900 && currentView === "all") {
    switchTab("self");
  }
});

function showToast(msg, cls="") {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.className = "show " + cls;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.className = ""; }, 2600);
}

function addLog(msg, cls="") {
  const el = document.getElementById("log");
  const line = document.createElement("div");
  line.className = cls;
  line.textContent = `[${new Date().toLocaleTimeString()}] ${msg}`;
  el.prepend(line);
}

async function callApi(url, body=null, silent=false, timeoutMs=15000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  inFlight++;
  try {
    const res = await fetch(url, {
      method: body === null && url === "/api/status" ? "GET" : "POST",
      headers: { "Content-Type": "application/json" },
      body: body === null ? "{}" : JSON.stringify(body),
      cache: "no-store",
      signal: ctrl.signal,
    });
    const data = await res.json();
    if (!res.ok || data.error) {
      const err = data.error || `HTTP ${res.status}`;
      addLog(err, "log-err");
      if (!silent) showToast(err, "err");
      return null;
    }
    if (data.message) {
      addLog(data.message, "log-ok");
      if (!silent) showToast(data.message, "ok");
    }
    if (data.status) applyStatus(data.status);
    return data;
  } catch (e) {
    const msg = e && e.name === "AbortError"
      ? t("PS5 did not answer in time (trainer busy? try again)", "PS5 nie odpowiedział na czas (trainer zajęty? spróbuj ponownie)")
      : t("Network error: ", "Błąd sieci: ") + e;
    addLog(msg, "log-err");
    if (!silent) showToast(msg, "err");
    return null;
  } finally {
    clearTimeout(timer);
    inFlight--;
  }
}

function applyStatus(s) {
  syncToggle("god_mode", s.god_mode);
  syncToggle("never_wanted", s.never_wanted);
  syncToggle("freeze_time", s.freeze_time);
  syncToggle("infinite_focus", s.infinite_focus);
  syncToggle("ps5_notify", s.ps5_notify !== false);
  syncToggle("unlimited_health", s.unlimited_health);
  syncToggle("unlimited_stamina", s.unlimited_stamina);
  syncToggle("infinite_ammo", s.infinite_ammo);
  syncToggle("max_relationship", s.max_relationship);
  syncToggle("max_criminal_profile", s.max_criminal_profile);
  syncToggle("lektor_enabled", s.lektor_enabled);
  syncToggle("lektor_mac_say", s.lektor_mac_say !== false);
  syncToggle("lektor_read_speaker", s.lektor_read_speaker);

  const b = document.getElementById("badge");
  const ps5Badge = document.getElementById("ps5-conn-badge");
  const btnConn = document.getElementById("btn-connect");
  const btnDisc = document.getElementById("btn-disconnect");
  const btnStopElf = document.getElementById("btn-stop-elf");
  const connActions = document.getElementById("ps5-conn-actions");
  if (s.trainer_version) {
    const tv = document.getElementById("trainer-ver");
    const sv = document.getElementById("st-ver");
    if (tv) tv.textContent = s.trainer_version;
    if (sv) sv.textContent = s.trainer_version;
  }
  if (btnStopElf) btnStopElf.style.display = s.is_elf ? "" : "none";

  if (s.connected && s.version_ok) {
    b.textContent = "● PS5 OK"; b.className = "pill ok";
    ps5Badge.textContent = t("● Connected", "● Połączono"); ps5Badge.className = "pill ok";
    btnConn.style.display = "none";
    if (btnDisc) btnDisc.style.display = "";
    connActions.style.gridTemplateColumns = "";
  } else if (s.connected) {
    b.textContent = t("● Wrong version", "● Zła wersja"); b.className = "pill err";
    ps5Badge.textContent = t("● Wrong version", "● Zła wersja"); ps5Badge.className = "pill err";
    btnConn.style.display = "";
    if (btnDisc) btnDisc.style.display = "none";
    connActions.style.gridTemplateColumns = "";
  } else {
    b.textContent = t("Connect PS5", "Połącz PS5"); b.className = "pill";
    ps5Badge.textContent = t("Disconnected", "Rozłączono"); ps5Badge.className = "pill";
    btnConn.style.display = "";
    if (btnDisc) btnDisc.style.display = "none";
    connActions.style.gridTemplateColumns = "";
  }

  const clk = s.hour >= 0 ? `${String(s.hour).padStart(2,"0")}:${String(s.minute).padStart(2,"0")}` : "--:--";
  document.getElementById("mini-clock").textContent = clk;
  document.getElementById("mini-wanted").textContent = "★ " + (s.wanted >= 0 ? s.wanted : "-");

  document.getElementById("st-game").textContent = s.titleid ? `${s.titleid} ${s.app_ver}` : "—";
  document.getElementById("st-pid").textContent = s.pid ? `FW ${s.fw || "?"} / PID ${s.pid}` : "—";
  document.getElementById("st-env").textContent = s.connected
    ? `${s.kstuff ? "kstuff OK" : t("no kstuff", "brak kstuff")} · ${s.etahen ? "etaHEN" : t("none", "brak")}`
    : "—";
  document.getElementById("st-veh").textContent = s.connected
    ? `${s.hook ? "Hook OK" : t("none", "brak")} · ${s.in_vehicle ? t("In Vehicle", "W aucie") : t("On Foot", "Pieszo")}`
    : "—";

  for (const name in SWITCH_IDS) renderSwitch(name, state[name]);
  document.getElementById("sw-webtts").classList.toggle("on", browserSpeech);

  const lb = document.getElementById("lektor-badge");
  lb.textContent = state.lektor_enabled ? t("● Listening", "● Nasłuch aktywny") : t("Disabled", "Wyłączony");
  lb.className = state.lektor_enabled ? "pill ok" : "pill";

  if (s.lektor_rate) {
    document.getElementById("lek-rate").value = s.lektor_rate;
    document.getElementById("lek-rate-val").textContent = s.lektor_rate;
  }

  if (s.subtitle_current) {
    document.getElementById("sub-cur-spk").textContent = `${s.subtitle_current.speaker || "Dialog"} · ${s.subtitle_current.time}`;
    document.getElementById("sub-cur-txt").textContent = s.subtitle_current.text;
    if (s.subtitle_seq && s.subtitle_seq > lastSpokenSeq) {
      const prevSeq = lastSpokenSeq;
      lastSpokenSeq = s.subtitle_seq;
      if (browserSpeech) {
        const toSpeak = (Array.isArray(s.subtitle_history) ? s.subtitle_history : [])
          .filter(it => prevSeq === 0 ? it.seq === s.subtitle_seq : it.seq > prevSeq)
          .sort((a, b) => a.seq - b.seq);
        for (const it of toSpeak) {
          const line = (state.lektor_read_speaker && it.speaker) ? `${it.speaker}: ${it.text}` : it.text;
          speakInBrowser(line, false);
        }
      }
    }
  }
  if (Array.isArray(s.subtitle_history) && s.subtitle_history.length) {
    const box = document.getElementById("sub-history");
    box.innerHTML = "";
    for (const item of s.subtitle_history) {
      const btn = document.createElement("button");
      btn.className = "veh-card";
      btn.style.width = "100%";
      btn.innerHTML = `<div class="veh-cat"></div><div style="font-size:13.5px;font-weight:600;margin-top:2px;white-space:normal"></div>`;
      btn.firstChild.textContent = `[${item.time}] ${item.speaker || "Dialog"}`;
      btn.lastChild.textContent = item.text;
      btn.onclick = () => replaySubtitle(item.speaker, item.text);
      box.appendChild(btn);
    }
  }
  document.getElementById("ft-sub").textContent = state.freeze_time
    ? t(`Frozen at ${s.frozen_time}`, `Zatrzymany na ${s.frozen_time}`)
    : t("Locks the in-game clock at the current hour", "Zatrzymuje zegar na obecnej godzinie");

  if (typeof s.money === "number" && s.money >= 0) {
    const formatted = "$" + s.money.toLocaleString(currentLang === "pl" ? "pl-PL" : "en-US");
    document.getElementById("money-live").textContent = formatted;
    document.getElementById("mini-money").textContent = formatted;
  } else {
    document.getElementById("money-live").textContent = "$—";
    document.getElementById("mini-money").textContent = "$—";
  }

  const mode = s.money_mode || "idle";
  const mb = document.getElementById("money-mode-badge");
  const cancelBtn = document.getElementById("money-cancel-btn");
  const controls = document.getElementById("money-controls");
  const presets = document.getElementById("money-presets");

  if (mode === "locked") {
    mb.textContent = t("✅ Locked", "✅ Przechwycony"); mb.className = "pill ok";
    cancelBtn.style.display = "inline-flex";
    cancelBtn.textContent = "↻ Reset";
    controls.style.display = "none";
    presets.style.opacity = "1";
  } else if (mode === "manual_scanning") {
    mb.textContent = t("🔄 MANUAL", "🔄 Tryb RĘCZNY"); mb.className = "pill";
    cancelBtn.style.display = "inline-flex";
    cancelBtn.textContent = t("✖ Cancel", "✖ Anuluj");
    controls.style.display = "none";
    presets.style.opacity = "0.45";
  } else if (mode === "auto_scanning" || mode === "auto_watching") {
    mb.textContent = mode === "auto_scanning" ? t("🔄 AUTO (scan)", "🔄 AUTO (skan)") : t("🤖 AUTO (waiting)", "🤖 AUTO (czeka)");
    mb.className = "pill";
    cancelBtn.style.display = "inline-flex";
    cancelBtn.textContent = t("✖ Cancel", "✖ Anuluj");
    controls.style.display = "none";
    presets.style.opacity = "0.45";
  } else {
    mb.textContent = t("No Wallet", "Brak portfela"); mb.className = "pill";
    cancelBtn.style.display = "none";
    controls.style.display = "block";
    presets.style.opacity = "0.45";
  }
  if (s.money_watch_note && mode !== "idle") {
    document.getElementById("money-info").textContent = s.money_watch_note;
  } else if (mode === "idle") {
    document.getElementById("money-info").textContent = t(
      "Choose a mode below: Manual (by exact cash) or Auto-Detect (works from $0).",
      "Wybierz tryb poniżej: Ręczny (po kwocie) lub Auto-wykrycie (od $0)."
    );
  }
}

/* The ELF serves index.html without substituting __DEFAULT_IP__ (only the Python
   server does), so fall back to the host we were loaded from and remember the
   last working target. */
function initIpField() {
  const ipEl = document.getElementById("ip");
  const portEl = document.getElementById("port");
  if (!ipEl) return;
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem("gta6-target") || "null"); } catch (e) { saved = null; }
  let ip = (ipEl.value || "").trim();
  if (ip.indexOf("__DEFAULT_IP__") >= 0) ip = "";
  if (saved && saved.ip) ip = saved.ip;
  if (!ip) ip = location.hostname || "127.0.0.1";
  ipEl.value = ip;
  if (saved && saved.port && portEl) portEl.value = saved.port;
  /* __DEFAULT_PORT__ is not valid for <input type="number">, so the ELF page
     arrives with an empty port field. */
  if (portEl && !parseInt(portEl.value, 10)) portEl.value = 744;
}

async function doConnect() {
  const ipEl = document.getElementById("ip");
  const portEl = document.getElementById("port");
  let ip = ipEl.value.trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
  let port = parseInt(portEl.value, 10) || 744;
  const m = ip.match(/^(\d{1,3}(?:\.\d{1,3}){3})(?::(\d+))?$/);
  if (m) { ip = m[1]; if (m[2]) { port = parseInt(m[2], 10); portEl.value = port; } }
  if (!ip || ip.indexOf("__DEFAULT_IP__") >= 0) {
    showToast(t("Enter the PS5 IP address first", "Najpierw wpisz adres IP konsoli PS5"), "err");
    ipEl.focus();
    return;
  }
  ipEl.value = ip;
  showToast(t(`Connecting to ${ip}...`, `Łączenie z ${ip}...`));
  const data = await callApi("/api/connect", { ip, port }, false, 20000);
  if (data && data.status && data.status.connected) {
    try { localStorage.setItem("gta6-target", JSON.stringify({ ip, port })); } catch (e) {}
  }
}

async function doDisconnect() {
  showToast(t("Disconnecting from PS5...", "Rozłączanie z PS5..."));
  await callApi("/api/disconnect", {});
}

async function doStopElf() {
  const ok = confirm(t(
    "Stop the ELF server on PS5? You will be able to upload a new GTA6WebTrainer.elf immediately.",
    "Zatrzymać serwer ELF na PS5? Będziesz mógł od razu wgrać nową wersję GTA6WebTrainer.elf."
  ));
  if (!ok) return;
  showToast(t("Stopping ELF server...", "Zatrzymywanie serwera ELF..."));
  await callApi("/api/shutdown", {});
}

async function refreshStatus() {
  /* Never poll while an action is pending: on the ELF the HTTP server is
     single-threaded, so a spawn blocks everything for seconds. */
  if (statusBusy || inFlight > 0 || document.hidden) return;
  statusBusy = true;
  try {
    const res = await fetch("/api/status", { cache: "no-store" });
    if (res.ok) applyStatus(await res.json());
  } catch (e) {
  } finally {
    statusBusy = false;
  }
}

function toggleBrowserSpeech() {
  browserSpeech = !browserSpeech;
  document.getElementById("sw-webtts").classList.toggle("on", browserSpeech);
  showToast(
    t("Browser voiceover: ", "Lektor w przeglądarce: ") + (browserSpeech ? t("ON", "WŁĄCZONY") : t("OFF", "WYŁĄCZONY")),
    "ok"
  );
  if (browserSpeech) speakInBrowser(t("Browser voiceover is ready.", "Polski lektor w przeglądarce gotowy."), true);
  else if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

function speakInBrowser(text, interrupt = false) {
  if (!("speechSynthesis" in window)) return;
  try {
    if (interrupt) window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = currentLang === "pl" ? "pl-PL" : "en-US";
    const rateVal = parseInt(document.getElementById("lek-rate").value, 10) || 195;
    u.rate = Math.max(0.7, Math.min(1.8, rateVal / 190));
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

function setLektorRate(val) {
  callApi("/api/lektor/rate", { rate: parseInt(val, 10) || 195 });
}

function testLektor() {
  const sample = t(
    "Welcome to Vice City! Local voiceover is working.",
    "Witaj w Vice City! Polski lektor działa lokalnie."
  );
  if (browserSpeech) speakInBrowser(sample, true);
  if (state.lektor_mac_say) callApi("/api/lektor/speak", { text: sample });
  if (!browserSpeech && !state.lektor_mac_say) {
    showToast(t("Enable Mac or Browser voiceover first", "Włącz lektora na Macu lub w przeglądarce"), "err");
  }
}

function replaySubtitle(speaker, text) {
  const line = (state.lektor_read_speaker && speaker) ? `${speaker}: ${text}` : text;
  if (browserSpeech) speakInBrowser(line, true);
  if (state.lektor_mac_say) callApi("/api/lektor/speak", { text: line }, true);
}

function setTime() {
  const hour = parseInt(document.getElementById("hour").value, 10) || 0;
  const minute = parseInt(document.getElementById("minute").value, 10) || 0;
  callApi("/api/time", { hour, minute });
}

async function toggleOpt(name) {
  const target = !state[name];
  pendingToggles[name] = { value: target, ts: Date.now() };
  state[name] = target;
  renderSwitch(name, target);
  const data = await callApi("/api/toggle", { name, enabled: target });
  delete pendingToggles[name];
  if (data && data.status) {
    applyStatus(data.status);
  } else {
    state[name] = !target;            /* request never landed — put the switch back */
    renderSwitch(name, state[name]);
    refreshStatus();
  }
}

function spawnVeh(name) {
  showToast(t(`Spawning ${name}...`, `Spawnowanie ${name}...`));
  callApi("/api/spawn", { name });
}

async function filterAvailableVehicles() {
  showToast(t("Scanning available vehicles...", "Skanuję dostępne pojazdy..."));
  const data = await callApi("/api/filter_vehicles", {});
  if (data && data.vehicles) {
    allVehicles = data.vehicles;
    renderCategories();
    renderVehicles();
  }
}

async function moneyFind() {
  const val = parseInt(document.getElementById("money-val").value, 10);
  if (isNaN(val) || val <= 0) {
    showToast(t("Enter an exact amount > 0 (use Auto-Detect for $0)", "Wpisz dokładną kwotę > 0 (dla $0 użyj trybu Auto)"), "err");
    return;
  }
  await callApi("/api/money/find", { amount: val });
}

async function moneyWatch() {
  const raw = document.getElementById("money-auto-val").value.trim();
  const amount = raw === "" ? NaN : parseInt(raw, 10);
  if (isNaN(amount) || amount < 0) {
    showToast(t("Enter your current cash first (0 or higher)", "Najpierw wpisz aktualny stan konta (0 lub więcej)"), "err");
    return;
  }
  await callApi("/api/money/watch", { amount });
}

async function moneyReset() {
  await callApi("/api/money/reset", {});
}

async function moneyAdd(delta) {
  await callApi("/api/money/add", { delta });
}

async function moneySet(amount) {
  await callApi("/api/money/set", { amount });
}

function renderCategories() {
  const bar = document.getElementById("veh-cats");
  bar.innerHTML = "";
  const counts = { Wszystkie: allVehicles.length };
  for (const v of allVehicles) {
    const c = v.category || "Inne";
    counts[c] = (counts[c] || 0) + 1;
  }
  const list = categories.length ? categories : Object.keys(counts);
  for (const cat of list) {
    const cnt = counts[cat] || 0;
    if (cat !== "Wszystkie" && cnt === 0) continue;
    const btn = document.createElement("button");
    btn.className = "chip" + (activeCategory === cat ? " active" : "");
    btn.textContent = `${catLabel(cat)} (${cnt})`;
    btn.onclick = () => {
      activeCategory = cat;
      renderCategories();
      renderVehicles();
    };
    bar.appendChild(btn);
  }
}

let favVehicles = [];
try { favVehicles = JSON.parse(localStorage.getItem("gta6-fav-vehicles") || "[]"); } catch (e) { favVehicles = []; }
if (!Array.isArray(favVehicles)) favVehicles = [];

function toggleFavVehicle(name, ev) {
  if (ev) ev.stopPropagation();
  const idx = favVehicles.indexOf(name);
  if (idx >= 0) favVehicles.splice(idx, 1);
  else favVehicles.push(name);
  try { localStorage.setItem("gta6-fav-vehicles", JSON.stringify(favVehicles)); } catch (e) {}
  renderFavorites();
  renderVehicles();
}

function renderFavorites() {
  const wrap = document.getElementById("fav-veh-wrap");
  const bar = document.getElementById("fav-veh");
  if (!wrap || !bar) return;
  if (!favVehicles.length) { wrap.style.display = "none"; return; }
  wrap.style.display = "block";
  bar.innerHTML = "";
  for (const name of favVehicles) {
    const v = allVehicles.find(x => x.name === name);
    const btn = document.createElement("button");
    btn.className = "chip active";
    btn.textContent = "⭐ " + (v ? (v.display || v.name) : name);
    btn.onclick = () => spawnVeh(name);
    bar.appendChild(btn);
  }
}

function renderVehicles() {
  const q = document.getElementById("veh-search").value.trim().toLowerCase();
  const filtered = allVehicles.filter(v => {
    if (activeCategory !== "Wszystkie" && (v.category || "Inne") !== activeCategory) return false;
    if (q) {
      const disp = (v.display || v.name).toLowerCase();
      if (!disp.includes(q) && !v.name.toLowerCase().includes(q)) return false;
    }
    return true;
  });
  document.getElementById("veh-count").textContent = filtered.length;
  const grid = document.getElementById("veh-grid");
  grid.innerHTML = "";
  for (const v of filtered) {
    const isFav = favVehicles.includes(v.name);
    const btn = document.createElement("button");
    btn.className = "veh-card";
    btn.innerHTML = `<div class="veh-name"></div><div class="veh-cat"></div>`;
    btn.firstChild.textContent = v.display || v.name;
    btn.lastChild.textContent = catLabel(v.category || "Inne");
    const star = document.createElement("span");
    star.className = "fav-star" + (isFav ? " on" : "");
    star.textContent = isFav ? "★" : "☆";
    star.title = isFav ? t("Remove from favorites", "Usuń z ulubionych") : t("Add to favorites", "Dodaj do ulubionych");
    star.onclick = (ev) => toggleFavVehicle(v.name, ev);
    btn.appendChild(star);
    btn.onclick = () => spawnVeh(v.name);
    grid.appendChild(btn);
  }
}

async function init() {
  applyLang();
  initIpField();
  switchTab(currentView);
  const res = await fetch("/api/vehicles");
  const data = await res.json();
  allVehicles = data.vehicles || [];
  categories = data.categories || [];
  const quick = document.getElementById("quick-veh");
  for (const name of (data.quick || [])) {
    const btn = document.createElement("button");
    btn.className = "chip";
    btn.textContent = "⚡ " + name;
    btn.onclick = () => spawnVeh(name);
    quick.appendChild(btn);
  }
  renderFavorites();
  renderCategories();
  renderVehicles();
  refreshStatus();
  setInterval(refreshStatus, 2000);
}
init();

/* ---------- DualSense / Gamepad & D-Pad Navigation ---------- */
(function initGamepadNav() {
  const TAB_ORDER = ["self", "vehicles", "world", "lektor", "money", "ps5"];
  let focusIdx = -1;
  let lastMove = 0;
  let prevButtons = [];

  function getFocusables() {
    const root = document.getElementById("main-root");
    if (!root) return [];
    const selector = ".tab-panel.active button:not([style*='display: none']), .tab-panel.active .switch-row";
    return Array.from(root.querySelectorAll(selector)).filter(el => el.offsetParent !== null);
  }

  function setFocus(idx) {
    const items = getFocusables();
    document.querySelectorAll(".gp-focus").forEach(el => el.classList.remove("gp-focus"));
    if (!items.length) { focusIdx = -1; return; }
    focusIdx = ((idx % items.length) + items.length) % items.length;
    const el = items[focusIdx];
    el.classList.add("gp-focus");
    el.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function stepTab(dir) {
    const tabs = currentLang === "pl"
      ? ["self", "vehicles", "world", "lektor", "money", "ps5"]
      : ["self", "vehicles", "world", "money", "ps5"];
    let cur = tabs.indexOf(currentView);
    if (cur < 0) cur = 0;
    const next = tabs[(cur + dir + tabs.length) % tabs.length];
    switchTab(next);
    setTimeout(() => setFocus(0), 30);
  }

  function pressSelected() {
    const items = getFocusables();
    if (focusIdx >= 0 && focusIdx < items.length) {
      items[focusIdx].click();
    } else if (items.length) {
      setFocus(0);
    }
  }

  /* Keyboard / PS5 browser D-pad fallback */
  window.addEventListener("keydown", (e) => {
    if (document.activeElement && document.activeElement.tagName === "INPUT") return;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); setFocus(focusIdx + 1); }
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); setFocus(focusIdx - 1); }
    else if (e.key === "Enter" || e.key === " ") {
      if (focusIdx >= 0) { e.preventDefault(); pressSelected(); }
    } else if (e.key === "PageUp") { e.preventDefault(); stepTab(-1); }
    else if (e.key === "PageDown") { e.preventDefault(); stepTab(1); }
  });

  /* Standard Gamepad API polling (DualSense: 0=Cross, 1=Circle, 4=L1, 5=R1, 12..15=D-pad) */
  function pollGamepad() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const gp = pads && Array.from(pads).find(Boolean);
    if (gp) {
      const now = performance.now();
      const pressed = (i) => gp.buttons[i] && gp.buttons[i].pressed;
      const justPressed = (i) => pressed(i) && !prevButtons[i];

      if (justPressed(4)) stepTab(-1);      // L1
      else if (justPressed(5)) stepTab(1);  // R1
      else if (justPressed(0)) pressSelected(); // Cross (X)
      else if (justPressed(1)) {            // Circle (O)
        document.querySelectorAll(".gp-focus").forEach(el => el.classList.remove("gp-focus"));
        focusIdx = -1;
      }

      const axY = gp.axes && gp.axes.length > 1 ? gp.axes[1] : 0;
      const axX = gp.axes && gp.axes.length > 0 ? gp.axes[0] : 0;
      const rStickY = gp.axes && gp.axes.length > 3 ? gp.axes[3] : 0;
      if (Math.abs(rStickY) > 0.18) {
        window.scrollBy(0, Math.round(rStickY * 24));
      }
      const down = pressed(13) || pressed(15) || axY > 0.6 || axX > 0.6;
      const up = pressed(12) || pressed(14) || axY < -0.6 || axX < -0.6;
      if ((down || up) && (now - lastMove) > 170) {
        lastMove = now;
        setFocus(focusIdx + (down ? 1 : -1));
      }
      prevButtons = gp.buttons.map(b => !!b.pressed);
    }
    requestAnimationFrame(pollGamepad);
  }
  requestAnimationFrame(pollGamepad);
})();
