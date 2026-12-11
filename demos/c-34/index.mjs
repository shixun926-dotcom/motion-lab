/** 34 标签多选 — 交互逻辑。root 指向 `c34` 元素 */
function _mount(root, ui){
    const chs = [...root.querySelectorAll('.ch')];
    let g = 0;
    const paint = i => {
      g = i;
      chs.forEach(c => c.classList.toggle('on', Number(c.dataset.g) === i));
      ui.set(i);
    };
    chs.forEach(c => c.addEventListener('click', e => { e.stopPropagation(); paint(Number(c.dataset.g)); }));
    root.querySelector('.chs').addEventListener('click', () => paint(g ? 0 : 1));
    paint(0);
    root.__state = i => paint(i ? 1 : 0);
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