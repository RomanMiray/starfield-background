const PALETTE = [
  [255, 95, 162],
  [120, 150, 255],
  [170, 130, 255],
];

export function drawNebulae(ctx, width, height, count = 9, brightness = 1) {
  ctx.clearRect(0, 0, width, height);

  for (let i = 0; i < count; i++) {
    const [r, g, b] = PALETTE[i % PALETTE.length];
    const cx = Math.random() * width;
    const cy = Math.random() * height;
    const radius = Math.min(width, height) * (0.3 + Math.random() * 0.4);

    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    grad.addColorStop(0, `rgba(${r},${g},${b},${0.05 * brightness})`);
    grad.addColorStop(0.45, `rgba(${r},${g},${b},${0.022 * brightness})`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
  }
}
