/** 03 翘板开关 — 交互逻辑。root 指向 `e03` 元素 */
function _mount(root, ui){
    const hs = [...root.querySelectorAll('.half')];
    const set = i => { hs.forEach((h, k) => h.classList.toggle('on', k === i)); root.classList.toggle('go', i === 1); ui.set(i); };
    hs.forEach((h, i) => h.addEventListener('click', () => set(i)));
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