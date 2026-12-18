// Wind over individual pine crowns. Coordinates refer to the 700px-wide cover.
export async function animatePines(signal: AbortSignal) {
  const scene = document.querySelector(".scene .villa")!;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const img = new Image();
  img.src = getComputedStyle(scene).backgroundImage.slice(5, -2);
  try {
    await img.decode();
  } catch {
    return;
  }
  if (signal.aborted) return;
  const field = document.createElement("div");
  field.className = "pines";
  field.setAttribute("aria-hidden", "true");
  scene.append(field);
  const scale = img.naturalWidth / 700;
  // left edge, right edge, crown, anchor, maximum displacement
  const trees = [
    [0, 71, 37, 149, 2.8],
    [66, 100, 76, 160, 1.6],
    [90, 147, 36, 183, 3.8],
    [146, 201, 76, 204, 3.5],
    [194, 250, 89, 205, 3.1],
    [272, 315, 108, 174, 2.25],
    [311, 330, 145, 166, 1],
    [354, 392, 152, 202, 1.85],
    [402, 434, 160, 193, 1.35],
    [671, 705, 240, 341, 2.1],
  ];
  const parts = trees.map(([left, right, tip, base, amount], i) => {
    const canvas = document.createElement("canvas");
    const x = Math.round(left * scale),
      y = Math.round(tip * scale);
    const w = (canvas.width = Math.round((right - left) * scale));
    const h = (canvas.height = Math.round((base - tip) * scale));
    canvas.style.cssText =
      "left:" +
      (100 * x) / img.width +
      "%;top:" +
      (100 * y) / img.height +
      "%;width:" +
      (100 * w) / img.width +
      "%;height:" +
      (100 * h) / img.height +
      "%";
    field.append(canvas);
    const ctx = canvas.getContext("2d")!;
    return (t: number) => {
      const time = t - left * 0.004;
      const gust = 0.68 + 0.32 * Math.sin(time * 0.91);
      const bend =
        gust *
        (0.8 * Math.sin(time * 1.63) + 0.39 * Math.sin(time * 2.8 + i * 0.41));
      ctx.clearRect(0, 0, w, h);
      for (let row = 0; row < h; row += 3) {
        const v = row / h;
        const ripple =
          0.075 * Math.sin(time * 5 - v * 13 + i) +
          0.034 * Math.sin(time * 7.1 + v * 35);
        const dx = scale * amount * Math.pow(1 - v, 1.45) * (bend + ripple);
        ctx.drawImage(img, x - dx, y + row, w, 3, 0, row, w, 3);
      }
    };
  });
  let visible = false,
    frame = 0,
    last = -100;
  function paint(ms: number) {
    if (ms - last >= 32) {
      for (const part of parts) part(ms / 1000);
      last = ms;
    }
    frame = requestAnimationFrame(paint);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden && !still.matches)
      frame = requestAnimationFrame(paint);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(scene);
  document.addEventListener("visibilitychange", sync, { signal });
  still.addEventListener("change", sync, { signal });
  signal.addEventListener("abort", () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    field.remove();
  });
}
