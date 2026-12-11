/** 13 下划线标签 — 交互逻辑。root 指向 `c13` 元素 */
function _mount(root, ui){
    const tb = root.querySelector('.tb');
    const btns = [...tb.querySelectorAll('button')];
    const ul = tb.querySelector('.ul');
    let cur = 0;
    const paint = (i, animate) => {
      cur = i;
      btns.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
      const b = btns[i];
      ul.style.transition = animate ? '' : 'none';
      ul.style.width = b.offsetWidth + 'px';
      ul.style.transform = 'translateX(' + b.offsetLeft + 'px)';
      if(!animate) { void ul.offsetWidth; ul.style.transition = ''; }
      ui.set(i);
    };
    btns.forEach((b, i) => b.addEventListener('click', e => { e.stopPropagation(); paint(i, true); }));
    tb.addEventListener('click', () => paint((cur + 1) % 3, true));
    paint(0, false);
    root.__state = i => paint(Math.max(0, Math.min(2, i|0)), true);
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