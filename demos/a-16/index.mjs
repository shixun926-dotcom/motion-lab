/** 16 展开全文 — 交互逻辑。root 指向 `d16` 元素 */
function _mount(root, ui){
    const art = root.querySelector('.art'), label = root.querySelector('.more span');
    const set = i => {
      art.classList.toggle('open', i === 1);
      label.textContent = i ? '收起' : '展开全文';
      ui.set(i);
    };
    art.addEventListener('click', () => set(art.classList.contains('open') ? 0 : 1));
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