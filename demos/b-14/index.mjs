/** 14 下载进度环 — 交互逻辑。root 指向 `e14` 元素 */
function _mount(root, ui){
    const fg = root.querySelector('.fgc'), p = root.querySelector('.p');
    let raf;
    const set = i => {
      cancelAnimationFrame(raf);
      if(parseInt(p.textContent, 10) === (i ? 100 : 0)) return;
      fg.style.strokeDashoffset = i ? '0' : '339';
      const from = parseInt(p.textContent, 10) || 0, to = i ? 100 : 0, t0 = performance.now();
      setTimeout(() => { p.textContent = to + '%'; }, 1500);
      const tick = t => {
        const k = Math.max(0, Math.min(1, (t - t0) / 1400));
        p.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 2))) + '%';
        if(k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      ui.set(i);
    };
    root.querySelector('.mid').addEventListener('click', () => set(p.textContent === '100%' ? 0 : 1));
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