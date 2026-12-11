/** 19 弹性琴弦 — 交互逻辑。root 指向 `e19` 元素 */
function _mount(root, ui){
    const path = root.querySelector('path');
    let raf;
    const pluck = () => {
      cancelAnimationFrame(raf);
      const t0 = performance.now();
      const tick = t => {
        const p = Math.max(0, Math.min(1.4, (t - t0) / 1000));
        const amp = Math.sin(p * Math.PI * 5) * Math.exp(-p * 2.6) * 46;
        path.setAttribute('d', 'M8 48 Q 100 ' + (48 + amp).toFixed(2) + ' 192 48');
        if(p < 1.4) raf = requestAnimationFrame(tick);
        else path.setAttribute('d', 'M8 48 Q 100 48 192 48');
      };
      raf = requestAnimationFrame(tick);
      ui.set(1); setTimeout(() => ui.set(0), 1500);
    };
    root.querySelector('svg').addEventListener('click', pluck);
    root.__state = i => { if(i) pluck(); else { cancelAnimationFrame(raf); path.setAttribute('d','M8 48 Q 100 48 192 48'); ui.set(0); } };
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