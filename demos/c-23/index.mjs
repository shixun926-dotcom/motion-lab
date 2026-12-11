/** 23 指纹扫描 — 交互逻辑。root 指向 `c23` 元素 */
function _mount(root, ui){
    const lbl = root.querySelector('.lbl');
    const set = i => { root.classList.toggle('go', !!i); lbl.textContent = i ? '验证通过' : '待验证'; ui.set(i); };
    root.querySelector('.fp').addEventListener('click', () => set(root.classList.contains('go') ? 0 : 1));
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