/** 02 牛顿摆 — 交互逻辑。root 指向 `d02` 元素 */
function _mount(root, ui){
    const row = root.querySelector('.row');
    let t;
    const play = () => {
      row.classList.remove('go'); void row.offsetWidth; row.classList.add('go');
      ui.set(1);
      clearTimeout(t);
      t = setTimeout(() => { row.classList.remove('go'); ui.set(0); }, 1500);
    };
    root.querySelector('.cradle').addEventListener('click', play);
    root.__state = i => i === 1 ? play() : (row.classList.remove('go'), ui.set(0));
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