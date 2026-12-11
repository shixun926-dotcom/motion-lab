/** 11 加入购物车 — 交互逻辑。root 指向 `c11` 元素 */
function _mount(root, ui){
    const bdg = root.querySelector('.bdg');
    const set = i => {
      root.classList.toggle('go', !!i);
      bdg.textContent = i ? '2' : '1';
      ui.set(i);
    };
    root.addEventListener('click', () => {
      set(root.classList.contains('go') ? 0 : 1);
    });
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