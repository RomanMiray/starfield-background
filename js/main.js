import { initStarfield } from "./background/starfield.js";

const starfield = initStarfield({
  starCount: Math.min(3200, Math.round(window.innerWidth * window.innerHeight / 140)),
});
const initialSettings = starfield.getSettings();
const controls = document.querySelectorAll("[data-setting]");

function formatValue(input) {
  const value = Number(input.value);
  const unit = input.dataset.unit ?? "";
  return `${value.toFixed(input.step === "1" ? 0 : 1)}${unit}`;
}

controls.forEach(input => {
  input.value = initialSettings[input.dataset.setting];
  const output = document.querySelector(`[data-value-for="${input.dataset.setting}"]`);
  output.textContent = formatValue(input);

  input.addEventListener("input", () => {
    const value = input.step === "1" ? parseInt(input.value, 10) : parseFloat(input.value);
    output.textContent = formatValue(input);
    starfield.update({ [input.dataset.setting]: value });
  });
});

document.querySelector("[data-reset]").addEventListener("click", () => {
  controls.forEach(input => {
    input.value = initialSettings[input.dataset.setting];
    input.dispatchEvent(new Event("input"));
  });
});
