/** 30 步骤进度 — 交互逻辑。root 指向 `c30` 元素 */
function _mount(root, ui){
    const nds = [...root.querySelectorAll('.nd')];
    const fill = root.querySelector('.fill');
    let cur = 0;
    const paint = (i, animate) => {
      cur = i;
      nds.forEach((n, k) => n.classList.toggle('on', k <= i));
      fill.style.transition = animate ? '' : 'none';
      fill.style.width = (i / 3) * 100 + '%';
      if(!animate){ void fill.offsetWidth; fill.style.transition = ''; }
      ui.set(i);
    };
    root.querySelector('.stp').addEventListener('click', () => paint((cur + 1) % 4, true));
    paint(0, false);
    root.__state = i => paint(Math.max(0, Math.min(3, i|0)), true);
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