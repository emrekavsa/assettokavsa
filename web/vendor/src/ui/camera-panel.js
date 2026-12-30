import { t, onLangChange } from "../../../i18n.js";

const signed = (value, digits, unit) => `${value >= 0 ? "+" : ""}${value.toFixed(digits)}${unit}`;
const CAMERA_FIELDS = [
  { key: "fov", min: 40, max: 120, step: 1, format: value => `${Math.round(value)}°` },
  { key: "x", min: -0.5, max: 0.5, step: 0.01, format: value => signed(value, 2, " m") },
  { key: "y", min: -0.5, max: 0.5, step: 0.01, format: value => signed(value, 2, " m") },
  { key: "forward", min: -0.5, max: 0.5, step: 0.01, format: value => signed(value, 2, " m") },
  { key: "yaw", min: -45, max: 45, step: 0.5, format: value => signed(value, 1, "°") },
  { key: "pitch", min: -45, max: 45, step: 0.5, format: value => signed(value, 1, "°") },
];

/** Owns camera control inputs, persistence and live application. */
export function mountCameraPanel({
  app,
  status,
  saveButton,
  resetButton,
  storageKey,
  defaults,
  normalize,
  getSettings,
  setSettings,
  getScene,
  hasReadError,
  clearReadError,
  onRender,
}) {
  const rows = new Map();
  const list = app.querySelector("[data-camera-list]");
  for (const field of CAMERA_FIELDS) {
    const row = document.createElement("label");
    row.className = "mini-row";
    row.innerHTML = `<input type="range" min="${field.min}" max="${field.max}" step="${field.step}" aria-label="${t(`camera.${field.key}`)}"><output></output>`;
    list.append(row);
    rows.set(field.key, { input: row.querySelector("input"), output: row.querySelector("output"), field });
  }

  let statusKey = "camera.unsaved";
  function updateInputs() {
    const settings = getSettings();
    for (const { input, output, field } of rows.values()) {
      const label = t(`camera.${field.key}`);
      input.value = String(settings[field.key]);
      input.setAttribute("aria-label", label);
      output.textContent = `${label}: ${field.format(settings[field.key])}`;
    }
  }

  function setStatus(key) {
    statusKey = key;
    status.textContent = t(key);
  }

  function applyChange(key, value) {
    setSettings(normalize({ ...getSettings(), [key]: value }));
    updateInputs();
    getScene()?.setCameraSettings(getSettings());
    onRender();
    setStatus("camera.unsaved");
  }

  function save(settings, successKey, failureKey) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(settings));
      clearReadError();
      setStatus(successKey);
    } catch (error) {
      console.error("Could not save camera settings.", error);
      setStatus(failureKey);
    }
  }

  updateInputs();
  if (hasReadError()) setStatus("camera.read_err");
  onLangChange(() => {
    updateInputs();
    status.textContent = t(statusKey);
  });

  for (const [key, { input }] of rows) input.addEventListener("input", () => applyChange(key, Number(input.value)));
  saveButton.addEventListener("click", () => {
    save(getSettings(), "camera.saved", "camera.save_err");
  });
  resetButton.addEventListener("click", () => {
    const settings = { ...defaults };
    setSettings(settings);
    updateInputs();
    getScene()?.setCameraSettings(settings);
    onRender();
    save(settings, "camera.reset_ok", "camera.reset_err");
  });
}
