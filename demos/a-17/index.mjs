/** 17 顶 — 交互逻辑。root 指向 `d17` 元素 */
function _mount(root, ui){
    const up = root.querySelector('.up'), num = root.querySelector('.num');
    const set = i => {
      up.classList.toggle('on', i === 1);
      num.textContent = i ? '129' : '128';
      num.classList.remove('bump'); void num.offsetWidth; num.classList.add('bump');
      ui.set(i);
    };
    up.addEventListener('click', () => set(up.classList.contains('on') ? 0 : 1));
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