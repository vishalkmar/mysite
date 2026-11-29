/*
 * Device-aware rendering budget for canvas / WebGL backgrounds.
 *
 * Full-screen shaders cost GPU time per pixel. On a phone with devicePixelRatio 3, rendering
 * at native resolution means 9× the pixels of a 1× canvas — for soft gradients, glows and
 * particles that look the same at 1.5×. Capping the canvas resolution keeps every animation
 * identical in motion and composition while removing most of the per-frame cost.
 *
 * Low-end devices (≤ 4 GB RAM, ≤ 4 CPU cores, or Data Saver on) render at 1×.
 */
const nav = typeof navigator !== "undefined" ? navigator : {};

export const isLowEndDevice = (() => {
  try {
    const memory = nav.deviceMemory;          // Chrome/Android only; undefined elsewhere
    const cores = nav.hardwareConcurrency;
    const saveData = nav.connection?.saveData;
    return Boolean(saveData || (memory && memory <= 4) || (cores && cores <= 4));
  } catch {
    return false;
  }
})();

/* Pixel ratio for a canvas: never above `cap`, and 1 on low-end devices. */
export function canvasPixelRatio(cap = 1.5) {
  const native = (typeof window !== "undefined" && window.devicePixelRatio) || 1;
  return Math.min(native, isLowEndDevice ? 1 : cap);
}
