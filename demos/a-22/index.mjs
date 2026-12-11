/** 22 同步 — 交互逻辑。root 指向 `d22` 元素 */
function _mount(root, ui){
    const s = root.querySelector('.sync'), tx = root.querySelector('.tx');
    let t;
    const set = i => {
      clearTimeout(t);
      if(!i){ s.classList.remove('go'); tx.textContent = '同步中…'; ui.set(0); return; }
      s.classList.remove('go'); void s.offsetWidth; s.classList.add('go');
      tx.textContent = '同步中…';
      ui.set(0);
      t = setTimeout(() => { tx.textContent = '已同步'; ui.set(1); }, 780);
    };
    s.addEventListener('click', () => set(s.classList.contains('go') ? 0 : 1));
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