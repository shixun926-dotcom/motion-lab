/** 26 多米诺 — 交互逻辑。root 指向 `e26` 元素 */
function _mount(root, ui){
    const set = i => {
      root.classList.toggle('go', !!i);
      [...root.children].forEach((b, k) => b.style.transitionDelay = i ? (k * 60) + 'ms' : (7 - k) * 18 + 'ms');
      ui.set(i);
    };
    root.addEventListener('click', () => set(root.classList.contains('go') ? 0 : 1));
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