import { drawNebulae } from "./nebula.js";
import { createStars, driftStar, starAlpha, drawStar } from "./stars.js";

export function initStarfield(options = {}) {
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const settings = {
    starCount: Math.min(3200, Math.round(window.innerWidth * window.innerHeight / 140)),
    nebulaCount: 8 + Math.floor(Math.random() * 3),
    nebulaBrightness: 1,
    starSpeed: 1,
    starSize: 1,
    starBrightness: 1,
    twinkleSpeed: 1,
    ...options,
  };

  const canvas = document.createElement("canvas");
  canvas.id = "stars-canvas";
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");

  const nebulaCanvas = document.createElement("canvas");
  const nebulaCtx = nebulaCanvas.getContext("2d");

  let stars = [];
  let w = 0, h = 0, dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    nebulaCanvas.width = canvas.width;
    nebulaCanvas.height = canvas.height;
    drawNebulae(
      nebulaCtx,
      nebulaCanvas.width,
      nebulaCanvas.height,
      settings.nebulaCount,
      settings.nebulaBrightness,
    );
    stars = createStars(w, h, settings.starCount);
  }

  let lastTimestamp = 0;

  function frame(timestamp) {
    const dt = lastTimestamp ? Math.min((timestamp - lastTimestamp) / 1000, 0.1) : 0;
    lastTimestamp = timestamp;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(nebulaCanvas, 0, 0);
    ctx.restore();

    const t = timestamp / 1000;
    for (const s of stars) {
      if (!reduceMotion && dt) driftStar(s, dt, w, h, settings.starSpeed);
      drawStar(
        ctx,
        s,
        starAlpha(s, t, reduceMotion, settings.starBrightness, settings.twinkleSpeed),
        settings.starSize,
      );
    }

    requestAnimationFrame(frame);
  }

  window.addEventListener("resize", resize, { passive: true });
  resize();
  requestAnimationFrame(frame);

  return {
    getSettings() {
      return { ...settings };
    },
    update(nextSettings) {
      const rebuildStars = nextSettings.starCount !== undefined;
      const redrawNebulae = nextSettings.nebulaCount !== undefined
        || nextSettings.nebulaBrightness !== undefined;
      Object.assign(settings, nextSettings);

      if (rebuildStars) stars = createStars(w, h, settings.starCount);
      if (redrawNebulae) {
        drawNebulae(
          nebulaCtx,
          nebulaCanvas.width,
          nebulaCanvas.height,
          settings.nebulaCount,
          settings.nebulaBrightness,
        );
      }
    },
  };
}
