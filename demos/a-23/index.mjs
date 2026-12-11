/** 23 签名板 — 交互逻辑。root 指向 `d23` 元素 */
function _mount(root, ui){
    const pad = root.querySelector('.pad');
    const set = i => { pad.classList.toggle('ink', i === 1); ui.set(i); };
    pad.addEventListener('click', () => set(pad.classList.contains('ink') ? 0 : 1));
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