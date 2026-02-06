const rRange = document.getElementById("rRange");
const gRange = document.getElementById("gRange");
const bRange = document.getElementById("bRange");

const rInput = document.getElementById("rInput");
const gInput = document.getElementById("gInput");
const bInput = document.getElementById("bInput");

const colorPicker = document.getElementById("colorPicker");

const rValue = document.getElementById("rValue");
const gValue = document.getElementById("gValue");
const bValue = document.getElementById("bValue");

const colorBox = document.getElementById("colorBox");
const rgbText = document.getElementById("rgbText");
const hexText = document.getElementById("hexText");

const copyBtn = document.getElementById("copyBtn");
const copyMsg = document.getElementById("copyMsg");

function clamp255(n) {
  const num = Number(n);
  if (Number.isNaN(num)) return 0;
  return Math.min(255, Math.max(0, Math.round(num)));
}

function toHex2(n) {
  const hex = Number(n).toString(16).toUpperCase();
  return hex.length === 1 ? "0" + hex : hex;
}

function rgbToHex(r, g, b) {
  return `#${toHex2(r)}${toHex2(g)}${toHex2(b)}`;
}

function hexToRgb(hex) {
  // Espera formato #RRGGBB
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return { r, g, b };
}

function updateUIFromValues(r, g, b) {
  // Limpiar mensaje de copiado si algo cambia
  copyMsg.textContent = "";

  // Sincroniza sliders + inputs numéricos
  rRange.value = r; gRange.value = g; bRange.value = b;
  rInput.value = r; gInput.value = g; bInput.value = b;

  // Badges
  rValue.textContent = r;
  gValue.textContent = g;
  bValue.textContent = b;

  // Textos y color
  const rgb = `rgb(${r}, ${g}, ${b})`;
  const hex = rgbToHex(r, g, b);

  colorBox.style.backgroundColor = rgb;
  rgbText.textContent = rgb;
  hexText.textContent = hex;

  // Sincroniza el color picker
  if (colorPicker) colorPicker.value = hex;
}

function readRGBFromRanges() {
  return {
    r: clamp255(rRange.value),
    g: clamp255(gRange.value),
    b: clamp255(bRange.value),
  };
}

function onRangeInput() {
  const { r, g, b } = readRGBFromRanges();
  updateUIFromValues(r, g, b);
}

function onNumberInput() {
  const r = clamp255(rInput.value);
  const g = clamp255(gInput.value);
  const b = clamp255(bInput.value);
  updateUIFromValues(r, g, b);
}

function onNumberBlur(e) {
  e.target.value = clamp255(e.target.value);
  onNumberInput();
}

function onColorPick() {
  const { r, g, b } = hexToRgb(colorPicker.value);
  updateUIFromValues(r, g, b);
}

async function copyHex() {
  const text = hexText.textContent;
  try {
    await navigator.clipboard.writeText(text);
    copyMsg.textContent = `Copiado: ${text}`;
  } catch {
    const temp = document.createElement("input");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    copyMsg.textContent = `Copiado: ${text}`;
  }
}

// Listeners sliders
[rRange, gRange, bRange].forEach(el => el.addEventListener("input", onRangeInput));

// Listeners inputs numéricos
[rInput, gInput, bInput].forEach(el => {
  el.addEventListener("input", onNumberInput);
  el.addEventListener("blur", onNumberBlur);
});

// Listener color picker
if (colorPicker) {
  colorPicker.addEventListener("input", onColorPick);
}

copyBtn.addEventListener("click", copyHex);

// Inicializar
updateUIFromValues(0, 0, 0);
