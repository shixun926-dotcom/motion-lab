/** 25 粘滞标签栏 — 交互逻辑。root 指向 `e25` 元素 */
function _mount(root, ui){
    const btns = [...root.querySelectorAll('button')], blob = root.querySelector('.blob');
    let cur = 0;
    const go = i => {
      cur = i;
      btns.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
      const b = btns[i];
      blob.style.width = b.offsetWidth + 'px';
      blob.style.transform = 'translateX(' + (b.offsetLeft - 4) + 'px)';
      ui.set(i);
    };
    btns.forEach((b, i) => b.addEventListener('click', () => go(i)));
    go(0);
    root.__state = i => go(i);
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