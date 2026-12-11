// 各 demo 复用的数值滚动工具
export const countTo = (el, from, to, ms, suffix = '%') => {
  const t0 = performance.now();
  const tick = t => {
    const p = Math.max(0, Math.min(1, (t - t0) / ms));
    el.textContent = Math.round(from + (to - from) * p) + suffix;
    if(p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  setTimeout(() => { el.textContent = to + suffix; }, ms + 180);
};
