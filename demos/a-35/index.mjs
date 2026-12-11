/** 35 定位 — 交互逻辑。root 指向 `d35` 元素 */
function _mount(root, ui){
    const l = root.querySelector('.loc'), lab = root.querySelector('.lab');
    const set = i => {
      l.classList.remove('go'); void l.offsetWidth;
      if(!i){ l.classList.remove('on'); lab.textContent = '点击定位'; ui.set(0); return; }
      l.classList.add('go','on');
      lab.textContent = '定位精度 ±5m';
      ui.set(1);
    };
    l.addEventListener('click', () => { set(1); setTimeout(() => l.classList.remove('go'), 1100); });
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