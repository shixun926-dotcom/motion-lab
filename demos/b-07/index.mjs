/** 07 圆点公转 — 交互逻辑。root 指向 `e07` 元素 */
function _mount(root, ui){
    const set = i => {
      const sp = root.querySelector('.spin');
      if(i){ sp.style.animation = 'none'; void sp.offsetWidth; sp.style.animation = ''; }
      root.classList.toggle('go', !!i); ui.set(i);
    };
    root.querySelector('.orb').addEventListener('click', () => set(1));
    root.__state = set;
    setTimeout(() => {}, 0);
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