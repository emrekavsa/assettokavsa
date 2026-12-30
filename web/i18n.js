// Lightweight client-side TR / EN UI localization.
const STORAGE_KEY = "nightdrive-lang";

const MESSAGES = {
  tr: {
    "loading.label": "Yükleniyor…",
    "menu.settings": "Ayarlar",
    "menu.single": "Tek oyuncu",
    "menu.multi": "Çok oyunculu",
    "menu.skin": "Kaplama",
    "menu.spawn": "Başlangıç noktası",
    "menu.warming": "Hazırlanıyor…",
    "menu.skin_loading": "Kaplama yükleniyor…",
    "menu.play": "Oyna",
    "mp.name.placeholder": "Oyuncu adı",
    "mp.create": "Oda kur",
    "mp.code.placeholder": "Oda kodu",
    "mp.join": "Katıl",
    "mp.leave": "Odadan ayrıl",
    "mp.traffic.on": "Trafik: Açık",
    "mp.traffic.off": "Trafik: Kapalı",
    "mp.hint": "Oyuncu adını girip oda kur veya kodla katıl",
    "mp.reconnecting": "Bağlantı koptu, yeniden bağlanılıyor…",
    "mp.disconnected": "Oda bağlantısı kesildi.",
    "mp.room_status": "ODA {code} · {count} oyuncu · {rtt} ms",
    "mp.left": "Odadan ayrıldın. Yeni oda kur veya kodla katıl.",
    "mp.err.name_empty": "Önce oyuncu adını gir.",
    "mp.err.name_short": "Oyuncu adı en az 2 karakter olmalı.",
    "mp.err.code_len": "4 haneli oda kodunu gir.",
    "mp.opening": "Oda açılıyor…",
    "mp.joining": "Odaya katılınıyor…",
    "mp.connecting_slow": "Sunucuya bağlanılıyor… İlk bağlantı biraz sürebilir.",
    "mp.err.spawn_missing": "Odanın başlangıç noktası bu sürümde yok.",
    "mp.err.spot_busy": "Başlangıç yerin dolu. Biraz sonra tekrar dene.",
    "mp.err.spot_none": "Boş başlangıç yeri yok.",
    "mp.err.spot_invalid": "Başlangıç yeri doğrulanamadı.",
    "respawn.title": "Başlangıç noktası",
    "respawn.cancel": "Vazgeç",
    "respawn.go": "Onayla",
    "gamepad.title": "Gamepad ayarları",
    "gamepad.reset": "<kbd>LB</kbd> Varsayılan",
    "gamepad.left_stick": "Sol analog",
    "gamepad.shaped": "İşlenen giriş",
    "gamepad.wheel": "Direksiyon",
    "gamepad.speed": "Hız",
    "gamepad.stick_input": "Çubuk girişi",
    "gamepad.steering_speed": "Direksiyon hızı",
    "gamepad.steering_filter": "Ters yön hızı",
    "gamepad.speed_sens": "Hıza duyarlılık",
    "gamepad.gamma": "Gama eğrisi",
    "gamepad.deadzone": "Ölü bölge",
    "gamepad.return_speed": "Merkeze dönüş",
    "gamepad.footer": "<kbd>↑ ↓</kbd> Seç <kbd>← →</kbd> Ayarla <kbd>L3</kbd> Kapat",
    "apps.camera": "Kamera",
    "apps.env": "Saat/Hava",
    "apps.sound": "Ses",
    "apps.traffic": "Trafik",
    "camera.title": "Kamera ayarları",
    "camera.save": "Kaydet",
    "camera.unsaved": "Kaydedilmemiş değişiklikler",
    "env.world": "DÜNYA",
    "env.title": "Saat & hava",
    "env.time": "Günün saati",
    "env.period.night": "GECE",
    "env.weather": "Hava durumu",
    "env.weather.clear": "Açık",
    "env.weather.cloudy": "Bulutlu",
    "env.weather.nebula": "Nebula",
    "env.weather.rain": "Yağmurlu",
    "env.weather.storm": "Fırtına",
    "env.status": "Saat ve hava canlı uygulanır.",
    "common.default": "Varsayılan",
    "common.save": "Kaydet",
    "sound.title": "Ses ayarları",
    "traffic.title": "Trafik ayarları",
    "traffic.on": "Trafik: açık",
    "traffic.off": "Trafik: kapalı",
    "traffic.density": "Yoğunluk: {val}",
    "traffic.pace": "Hız: {val}%",
    "traffic.aggression": "Sürüş tarzı: {val}%",
    "touch.brake": "FREN",
    "touch.throttle": "GAZ",
    "perf.target": "hedef 120",
    "perf.live": "Rust + wgpu · canlı",
    "perf.tiles": "Harita karo",
    "perf.lights": "Aktif ışık",
    "perf.traffic": "Trafik",
    "pause.resume": "Devam et",
    "pause.restart": "Yeniden başla",
    "pause.settings": "Ayarlar",
    "pause.quit": "Ana menü",
    "settings.language": "Dil",
    "settings.volume": "Ses düzeyi",
    "settings.fps_limit": "Kare hızı sınırı",
    "settings.fps_60": "60 FPS (sessiz)",
    "settings.fps_unlimited": "Sınırsız",
    "settings.haptics": "Titreşim",
    "settings.haptics_strength": "Titreşim gücü",
    "settings.done": "Tamam",
    "controls.throttle": "<kbd>W / ↑</kbd> Gaz",
    "controls.brake": "<kbd>S / ↓</kbd> Fren",
    "controls.steer": "<kbd>A D / ← →</kbd> Direksiyon",
    "controls.handbrake": "<kbd>SPACE</kbd> El freni",
    "controls.shift": "<kbd>Q / E</kbd> Vites − / +",
    "controls.reset": "<kbd>R</kbd> Yeniden başla",
    "controls.map": "<kbd>M</kbd> Tam harita",
    "controls.fullscreen": "<kbd>F</kbd> Tam ekran",
    "controls.lights": "<kbd>L</kbd> Farlar",
    "controls.wipers": "<kbd>B / V</kbd> Silecek + / −",
    "controls.horn": "<kbd>H</kbd> Korna",
    "controls.perf": "<kbd>F3</kbd> Performans ayrıntısı",
    "controls.camera": "<kbd>Tab</kbd> Kamera değiştir",
    "xbox.steer": "<kbd>Sol çubuk</kbd> Direksiyon",
    "xbox.camera": "<kbd>Sağ çubuk</kbd> Kamera",
    "xbox.pedals": "<kbd>RT / LT</kbd> Gaz / Fren",
    "xbox.shift": "<kbd>X / A</kbd> Vites − / +",
    "xbox.handbrake": "<kbd>B</kbd> El freni",
    "xbox.horn": "<kbd>Y</kbd> Korna",
    "xbox.tuning": "<kbd>L3</kbd> Direksiyon test paneli",
    "xbox.lights": "<kbd>Yön takımı ↑</kbd> Farlar",
    "xbox.pause": "<kbd>Menü</kbd> Duraklat",
    "xbox.nav": "<kbd>Yön takımı</kbd> Gezin · <kbd>A</kbd> Seç · <kbd>B</kbd> Geri",
    "music.connect": "Spotify’ı bağla",
    "music.disconnect": "Bağlantıyı kes",
    "music.connecting": "Yardımcıya bağlanıyor…",
    "music.connected": "Spotify’a bağlı",
    "music.disconnected": "Müzik bağlantısı kesildi.",
    "music.waiting": "Spotify yardımcısı bekleniyor…",
    "music.check": "Spotify masaüstü uygulamasını, yardımcıyı ve tarayıcının yerel bağlantı iznini kontrol et.",
    "music.setup": "Yardımcıyı kur",
    "sound.master": "Genel",
    "sound.engine": "Motor",
    "sound.tires": "Lastik",
    "sound.wind": "Rüzgâr",
    "camera.fov": "Görüş açısı",
    "camera.x": "Sağ / sol",
    "camera.y": "Yukarı / aşağı",
    "camera.forward": "İleri / geri",
    "camera.yaw": "Yaw",
    "camera.pitch": "Pitch",
    "camera.read_err": "Kayıt okunamadı; varsayılanlar kullanılıyor.",
    "camera.saved": "Bu tarayıcıya kaydedildi.",
    "camera.save_err": "Kaydedilemedi; tarayıcı depolamasını kontrol et.",
    "camera.reset_ok": "Varsayılan kamera ayarları kaydedildi.",
    "camera.reset_err": "Varsayılan uygulandı ama kaydedilemedi.",
    "error.title": "yol henüz açılmadı",
    "error.note": "tarayıcı veya bağlantı sorunu",
    "error.retry": "Tekrar dene",
    "toast.skin_fail": "Kaplama yüklenemedi. Tekrar dene.",
    "toast.recovered": "Araç başlangıç noktasına döndü.",
    "toast.tyre_fail": "Lastik değiştirilemedi",
    "toast.tyre": "LASTİK {name}",
    "toast.lights.0": "FARLAR KAPALI",
    "toast.lights.1": "KISA FAR",
    "toast.lights.2": "UZUN FAR",
    "toast.wipers.0": "SİLECEK OTO",
    "toast.wipers.1": "SİLECEK YAVAŞ",
    "toast.wipers.2": "SİLECEK HIZLI",
    "cam.0": "Kokpit",
    "cam.1": "Takip kamerası",
    "cam.2": "Kaput kamerası",
    "cam.3": "Tampon kamerası",
  },
  en: {
    "loading.label": "Loading…",
    "menu.settings": "Settings",
    "menu.single": "Single player",
    "menu.multi": "Multiplayer",
    "menu.skin": "Paint",
    "menu.spawn": "Spawn point",
    "menu.warming": "Preparing…",
    "menu.skin_loading": "Loading paint…",
    "menu.play": "Play",
    "mp.name.placeholder": "Player name",
    "mp.create": "Create room",
    "mp.code.placeholder": "Room code",
    "mp.join": "Join",
    "mp.leave": "Leave room",
    "mp.traffic.on": "Traffic: On",
    "mp.traffic.off": "Traffic: Off",
    "mp.hint": "Enter your name to create a room or join with a code",
    "mp.reconnecting": "Connection lost, reconnecting…",
    "mp.disconnected": "Disconnected from room.",
    "mp.room_status": "ROOM {code} · {count} players · {rtt} ms",
    "mp.left": "Left the room. Create a new room or join with a code.",
    "mp.err.name_empty": "Enter your player name first.",
    "mp.err.name_short": "Player name must be at least 2 characters.",
    "mp.err.code_len": "Enter the 4-character room code.",
    "mp.opening": "Creating room…",
    "mp.joining": "Joining room…",
    "mp.connecting_slow": "Connecting to server… First connection may take a moment.",
    "mp.err.spawn_missing": "Room spawn point is not available in this build.",
    "mp.err.spot_busy": "Your spawn spot is occupied. Try again shortly.",
    "mp.err.spot_none": "No free spawn spots available.",
    "mp.err.spot_invalid": "Could not verify spawn spot.",
    "respawn.title": "Spawn point",
    "respawn.cancel": "Cancel",
    "respawn.go": "Confirm",
    "gamepad.title": "Gamepad tuning",
    "gamepad.reset": "<kbd>LB</kbd> Default",
    "gamepad.left_stick": "Left stick",
    "gamepad.shaped": "Shaped input",
    "gamepad.wheel": "Steering",
    "gamepad.speed": "Speed",
    "gamepad.stick_input": "Stick input",
    "gamepad.steering_speed": "Steering speed",
    "gamepad.steering_filter": "Counter-steer speed",
    "gamepad.speed_sens": "Speed sensitivity",
    "gamepad.gamma": "Gamma curve",
    "gamepad.deadzone": "Deadzone",
    "gamepad.return_speed": "Return to center",
    "gamepad.footer": "<kbd>↑ ↓</kbd> Select <kbd>← →</kbd> Adjust <kbd>L3</kbd> Close",
    "apps.camera": "Camera",
    "apps.env": "Time/Weather",
    "apps.sound": "Sound",
    "apps.traffic": "Traffic",
    "camera.title": "Camera settings",
    "camera.save": "Save",
    "camera.unsaved": "Unsaved changes",
    "env.world": "WORLD",
    "env.title": "Time & weather",
    "env.time": "Time of day",
    "env.period.night": "NIGHT",
    "env.weather": "Weather",
    "env.weather.clear": "Clear",
    "env.weather.cloudy": "Cloudy",
    "env.weather.nebula": "Nebula",
    "env.weather.rain": "Rain",
    "env.weather.storm": "Storm",
    "env.status": "Time and weather apply live.",
    "common.default": "Default",
    "common.save": "Save",
    "sound.title": "Sound settings",
    "traffic.title": "Traffic settings",
    "traffic.on": "Traffic: on",
    "traffic.off": "Traffic: off",
    "traffic.density": "Density: {val}",
    "traffic.pace": "Pace: {val}%",
    "traffic.aggression": "Aggression: {val}%",
    "touch.brake": "BRAKE",
    "touch.throttle": "GAS",
    "perf.target": "target 120",
    "perf.live": "Rust + wgpu · live",
    "perf.tiles": "Map tiles",
    "perf.lights": "Active lights",
    "perf.traffic": "Traffic",
    "pause.resume": "Resume",
    "pause.restart": "Restart",
    "pause.settings": "Settings",
    "pause.quit": "Main menu",
    "settings.language": "Language",
    "settings.volume": "Volume",
    "settings.fps_limit": "Frame rate limit",
    "settings.fps_60": "60 FPS (quiet)",
    "settings.fps_unlimited": "Unlimited",
    "settings.haptics": "Vibration",
    "settings.haptics_strength": "Vibration strength",
    "settings.done": "Done",
    "controls.throttle": "<kbd>W / ↑</kbd> Throttle",
    "controls.brake": "<kbd>S / ↓</kbd> Brake",
    "controls.steer": "<kbd>A D / ← →</kbd> Steer",
    "controls.handbrake": "<kbd>SPACE</kbd> Handbrake",
    "controls.shift": "<kbd>Q / E</kbd> Shift − / +",
    "controls.reset": "<kbd>R</kbd> Reset car",
    "controls.map": "<kbd>M</kbd> Full map",
    "controls.fullscreen": "<kbd>F</kbd> Fullscreen",
    "controls.lights": "<kbd>L</kbd> Headlights",
    "controls.wipers": "<kbd>B / V</kbd> Wipers + / −",
    "controls.horn": "<kbd>H</kbd> Horn",
    "controls.perf": "<kbd>F3</kbd> Performance details",
    "controls.camera": "<kbd>Tab</kbd> Cycle camera",
    "xbox.steer": "<kbd>Left stick</kbd> Steer",
    "xbox.camera": "<kbd>Right stick</kbd> Camera",
    "xbox.pedals": "<kbd>RT / LT</kbd> Throttle / Brake",
    "xbox.shift": "<kbd>X / A</kbd> Shift − / +",
    "xbox.handbrake": "<kbd>B</kbd> Handbrake",
    "xbox.horn": "<kbd>Y</kbd> Horn",
    "xbox.tuning": "<kbd>L3</kbd> Steering tuning",
    "xbox.lights": "<kbd>D-Pad ↑</kbd> Headlights",
    "xbox.pause": "<kbd>Menu</kbd> Pause",
    "xbox.nav": "<kbd>D-Pad</kbd> Navigate · <kbd>A</kbd> Select · <kbd>B</kbd> Back",
    "music.connect": "Connect Spotify",
    "music.disconnect": "Disconnect",
    "music.connecting": "Connecting to helper…",
    "music.connected": "Connected to Spotify",
    "music.disconnected": "Music connection lost.",
    "music.waiting": "Waiting for Spotify helper…",
    "music.check": "Check the Spotify desktop app, helper, and browser local network permission.",
    "music.setup": "Install helper",
    "sound.master": "Master",
    "sound.engine": "Engine",
    "sound.tires": "Tyres",
    "sound.wind": "Wind",
    "camera.fov": "Field of view",
    "camera.x": "Left / right",
    "camera.y": "Up / down",
    "camera.forward": "Forward / back",
    "camera.yaw": "Yaw",
    "camera.pitch": "Pitch",
    "camera.read_err": "Could not read saved settings; using defaults.",
    "camera.saved": "Saved to this browser.",
    "camera.save_err": "Could not save; check browser storage.",
    "camera.reset_ok": "Default camera settings saved.",
    "camera.reset_err": "Defaults applied but could not be saved.",
    "error.title": "road could not open yet",
    "error.note": "browser or connection issue",
    "error.retry": "Try again",
    "toast.skin_fail": "Could not load paint. Try again.",
    "toast.recovered": "Car returned to spawn point.",
    "toast.tyre_fail": "Could not change tyres",
    "toast.tyre": "TYRES {name}",
    "toast.lights.0": "HEADLIGHTS OFF",
    "toast.lights.1": "LOW BEAMS",
    "toast.lights.2": "HIGH BEAMS",
    "toast.wipers.0": "WIPERS AUTO",
    "toast.wipers.1": "WIPERS SLOW",
    "toast.wipers.2": "WIPERS FAST",
    "cam.0": "Cockpit",
    "cam.1": "Chase camera",
    "cam.2": "Hood camera",
    "cam.3": "Bumper camera",
  },
};

function detectLang() {
  try {
    const param = new URLSearchParams(location.search).get("lang");
    if (param === "tr" || param === "en") return param;
  } catch {}
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "tr" || saved === "en") return saved;
  } catch {}
  const nav = (typeof navigator !== "undefined" ? navigator.language || "" : "").toLowerCase();
  return nav.startsWith("tr") ? "tr" : "en";
}

let currentLang = detectLang();
const listeners = new Set();

export function getLang() {
  return currentLang;
}

export function t(key, vars = null) {
  const dict = MESSAGES[currentLang] || MESSAGES.en;
  let str = dict[key] ?? MESSAGES.tr[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
  }
  return str;
}

export function applyDomTranslations(root = document) {
  if (typeof document !== "undefined") {
    document.documentElement.lang = currentLang;
  }
  for (const el of root.querySelectorAll("[data-i18n]")) {
    el.textContent = t(el.dataset.i18n);
  }
  for (const el of root.querySelectorAll("[data-i18n-html]")) {
    el.innerHTML = t(el.dataset.i18nHtml);
  }
  for (const el of root.querySelectorAll("[data-i18n-placeholder]")) {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  }
  const toggleBtn = root.getElementById?.("lang-toggle");
  if (toggleBtn) {
    toggleBtn.textContent = currentLang === "tr" ? "EN" : "TR";
    toggleBtn.title = currentLang === "tr" ? "Switch to English" : "Türkçeye geç";
  }
  const selectEl = root.getElementById?.("language-select");
  if (selectEl && selectEl.value !== currentLang) {
    selectEl.value = currentLang;
  }
}

export function setLang(lang) {
  if (lang !== "tr" && lang !== "en") return;
  currentLang = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {}
  applyDomTranslations();
  for (const fn of listeners) {
    try { fn(lang); } catch {}
  }
}

export function onLangChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function initI18n() {
  applyDomTranslations();
  const toggleBtn = document.getElementById("lang-toggle");
  toggleBtn?.addEventListener("click", () => setLang(currentLang === "tr" ? "en" : "tr"));
  const selectEl = document.getElementById("language-select");
  selectEl?.addEventListener("change", () => setLang(selectEl.value));
}
