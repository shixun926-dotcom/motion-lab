/** 23 波形拖动 — 交互逻辑。root 指向 `e23` 元素 */
function _mount(root, ui){
    const bars = [...root.querySelectorAll('i')], head = root.querySelector('.head');
    const hs = [16,28,42,24,54,36,62,44,70,38,58,30,48,22,34,18];
    bars.forEach((b, i) => { b.style.height = hs[i] + 'px'; });
    let raf;
    const run = () => {
      cancelAnimationFrame(raf);
      const t0 = performance.now(), W = 188;
      const tick = t => {
        const p = Math.max(0, Math.min(1, (t - t0) / 2200));
        const x = 12 + p * W;
        head.style.left = x + 'px';
        bars.forEach((b, i) => {
          const bx = 12 + (i + .5) * (W / bars.length);
          const near = Math.abs(bx - x) < 26;
          b.style.background = near ? '#f6f6f6' : '#4a4a4a';
          b.style.transform = near ? 'scaleY(1.22)' : 'scaleY(1)';
        });
        if(p < 1) raf = requestAnimationFrame(tick);
        else { bars.forEach(b => { b.style.background = '#4a4a4a'; b.style.transform = 'scaleY(1)'; }); ui.set(0); }
      };
      raf = requestAnimationFrame(tick);
      ui.set(1);
    };
    root.addEventListener('click', run);
    root.__state = i => { if(i) run(); else { cancelAnimationFrame(raf); head.style.left = '12px'; bars.forEach(b => { b.style.background = '#4a4a4a'; b.style.transform = 'scaleY(1)'; }); ui.set(0); } };
  }
/** 统一入口：mount(根元素, { set(state), status(text) }) */
export function mount(root, ui = { set() {}, status() {} }) {
  return _mount(root, ui)
}
export default mount
const boot = () => {
  const host = document.querySelector('[data-demo-root]')
  if (!host || host.dataset.booted) return
  host.dataset.booted = '1'
  const target = host.querySelector('.demo') || host
  mount(target, { set() {}, status() {} })
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot)
else boot()