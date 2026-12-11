/** 13 磁力点阵 — 交互逻辑。root 指向 `e13` 元素 */
function _mount(root, ui){
    const N = 55;
    const dots = [];
    for(let i = 0; i < N; i++){ const d = document.createElement('i'); root.appendChild(d); dots.push(d); }
    let t;
    const burst = (cx, cy) => {
      clearTimeout(t);
      dots.forEach(d => d.classList.remove('on'));
      dots.forEach((d, i) => {
        const x = i % 11, y = Math.floor(i / 11);
        const dist = Math.hypot(x - cx, y - cy);
        setTimeout(() => d.classList.add('on'), dist * 38);
      });
      t = setTimeout(() => { dots.forEach(d => d.classList.remove('on')); ui.set(0); }, 1400);
      ui.set(1);
    };
    root.addEventListener('click', e => {
      const r = root.getBoundingClientRect();
      const cx = Math.round(((e.clientX - r.left) / r.width) * 10);
      const cy = Math.round(((e.clientY - r.top) / r.height) * 5);
      burst(Math.max(0, Math.min(10, cx)), Math.max(0, Math.min(5, cy)));
    });
    root.__state = i => { if(i) burst(5, 2); else { clearTimeout(t); dots.forEach(d => d.classList.remove('on')); ui.set(0); } };
    setTimeout(() => burst(5, 2), 200);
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