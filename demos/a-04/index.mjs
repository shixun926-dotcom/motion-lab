/** 04 角标 — 交互逻辑。root 指向 `d04` 元素 */
function _mount(root, ui){
    const wrap = root.querySelector('.bellwrap');
    const badge = root.querySelector('.badge');
    let n = 0;
    const hit = () => {
      n = n >= 9 ? 0 : n + 1;
      badge.textContent = n;
      wrap.classList.remove('hit'); void wrap.offsetWidth; wrap.classList.add('hit');
      badge.classList.remove('pop'); void badge.offsetWidth; badge.classList.add('pop');
      ui.set(n ? 1 : 0);
      clearTimeout(wrap._t); wrap._t = setTimeout(() => wrap.classList.remove('hit'), 850);
    };
    wrap.addEventListener('click', hit);
    root.__state = i => { if(!i){ n = 0; badge.textContent = '0'; ui.set(0); } else hit(); };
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