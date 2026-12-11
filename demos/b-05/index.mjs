/** 05 潮汐进度 — 交互逻辑。root 指向 `e05` 元素 */
function _mount(root, ui){
    const num = root.querySelector('.num');
    let raf;
    const count = to => {
      cancelAnimationFrame(raf);
      const from = parseInt(num.textContent, 10) || 0, t0 = performance.now();
      const tick = t => {
        const p = Math.max(0, Math.min(1, (t - t0) / 900));
        num.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))) + '%';
        if(p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const set = i => {
      root.classList.toggle('go', !!i);
      const t = i ? 84 : 0;
      if(parseInt(num.textContent, 10) !== t){
        count(t);
        setTimeout(() => { num.textContent = t + '%'; }, 980);
      }
      ui.set(i);
    };
    root.querySelector('.wl').addEventListener('click', () => set(root.classList.contains('go') ? 0 : 1));
    num.textContent = '0%';
    root.__state = set;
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