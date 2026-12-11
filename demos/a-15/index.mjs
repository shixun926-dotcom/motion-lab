/** 15 面容识别 — 交互逻辑。root 指向 `d15` 元素 */
function _mount(root, ui){
    const f = root.querySelector('.face');
    let t;
    const set = i => {
      clearTimeout(t);
      f.classList.remove('scan','done');
      if(!i){ ui.set(0); return; }
      void f.offsetWidth; f.classList.add('scan'); ui.set(0);
      t = setTimeout(() => { f.classList.remove('scan'); f.classList.add('done'); ui.set(1); }, 1080);
    };
    f.addEventListener('click', () => { if(!f.classList.contains('scan')) set(f.classList.contains('done') ? 0 : 1); });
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