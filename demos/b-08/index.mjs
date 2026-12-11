/** 08 方块缩放 — 交互逻辑。root 指向 `e08` 元素 */
function _mount(root, ui){
    const play = () => { root.classList.remove('go'); void root.offsetWidth; root.classList.add('go'); ui.set(1); };
    root.addEventListener('click', play);
    root.__state = i => { root.classList.remove('go'); ui.set(i); if(i) setTimeout(play, 0); };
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