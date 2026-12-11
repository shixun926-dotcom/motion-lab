/** 10 抛硬币 — 交互逻辑。root 指向 `e10` 元素 */
function _mount(root, ui){
    const res = root.querySelector('.res');
    let face = 0;
    const go = () => {
      face = 1 - face;
      root.classList.remove('go'); void root.offsetWidth; root.classList.add('go');
      res.textContent = face ? '反面' : '正面';
      ui.set(face);
    };
    root.querySelector('.coin').addEventListener('click', go);
    root.__state = i => { face = i; root.classList.remove('go'); void root.offsetWidth; root.classList.add('go'); res.textContent = i ? '反面' : '正面'; ui.set(i); };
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