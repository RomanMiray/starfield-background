const DENSITY = 1 / 140;
const MAX_STARS = 3200;

export function createStars(w, h, starCount) {
  const count = Math.min(MAX_STARS, starCount ?? Math.round(w * h * DENSITY));
  return Array.from({ length: count }, () => {
    const r = 0.3 + Math.random() * 0.55;
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      r,
      baseAlpha: 0.25 + Math.random() * 0.6,
      speed1: 0.2 + Math.random() * 0.7,
      phase1: Math.random() * Math.PI * 2,
      speed2: 0.6 + Math.random() * 1.4,
      phase2: Math.random() * Math.PI * 2,
      driftAngle: Math.random() * Math.PI * 2,
      driftSpeed: r * (4.5 + Math.random() * 6),
    };
  });
}

export function driftStar(s, dt, w, h, speed = 1) {
  s.x += Math.cos(s.driftAngle) * s.driftSpeed * dt * speed;
  s.y += Math.sin(s.driftAngle) * s.driftSpeed * dt * speed;
  if (s.x < -2) s.x += w + 4;
  else if (s.x > w + 2) s.x -= w + 4;
  if (s.y < -2) s.y += h + 4;
  else if (s.y > h + 2) s.y -= h + 4;
}

export function starAlpha(s, t, reduceMotion, brightness = 1, twinkleSpeed = 1) {
  const wave = Math.sin(t * twinkleSpeed * s.speed1 + s.phase1) * 0.6
    + Math.sin(t * twinkleSpeed * s.speed2 + s.phase2) * 0.4;
  const twinkle = reduceMotion ? 1 : 0.5 + 0.5 * wave;
  return s.baseAlpha * (0.05 + 0.95 * twinkle) * brightness;
}

export function drawStar(ctx, s, alpha, size = 1) {
  ctx.beginPath();
  ctx.fillStyle = `rgba(255,255,255,${alpha})`;
  ctx.arc(s.x, s.y, s.r * size, 0, Math.PI * 2);
  ctx.fill();
}
