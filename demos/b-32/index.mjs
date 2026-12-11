/** 32 档位旋钮 — 交互逻辑。root 指向 `e32` 元素 */
function _mount(root, ui){
    const ptr = root.querySelector('.ptr'), val = root.querySelector('.val');
    let n = 8;
    const go = k => {
      n = 8 + k;
      ptr.style.transform = 'rotate(' + (k * 36) + 'deg)';
      val.textContent = n;
      ui.set(k);
    };
    root.querySelector('.dl').addEventListener('click', () => go(n === 11 ? 0 : n - 8 + 1));
    go(0);
    root.__state = i => go(i ? 1 : 0);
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