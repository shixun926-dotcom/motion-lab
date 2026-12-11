/** 25 警示 — 交互逻辑。root 指向 `d25` 元素 */
function _mount(root, ui){
    const w = root.querySelector('.warn');
    const set = i => {
      if(!i){ w.classList.remove('hit'); w.style.color = ''; ui.set(0); return; }
      w.classList.remove('hit'); void w.offsetWidth; w.classList.add('hit');
      ui.set(1);
      setTimeout(() => { w.classList.remove('hit'); w.style.color = ''; ui.set(0); }, 900);
    };
    w.addEventListener('click', () => set(1));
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