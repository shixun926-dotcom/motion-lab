/** 33 头像堆叠 — 交互逻辑。root 指向 `c33` 元素 */
function _mount(root, ui){
    const lbl = root.querySelector('.lbl'), more = root.querySelector('.more');
    const set = i => {
      root.classList.toggle('go', !!i);
      lbl.textContent = i ? '9 人正在查看' : '8 人正在查看';
      more.textContent = i ? '+6' : '+5';
      ui.set(i);
    };
    root.querySelector('.av').addEventListener('click', () => set(root.classList.contains('go') ? 0 : 1));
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