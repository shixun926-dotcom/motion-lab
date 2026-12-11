/** 24 景深堆叠 — 交互逻辑。root 指向 `e24` 元素 */
function _mount(root, ui){
    const cards = [...root.querySelectorAll('.st')];
    let shift = 0;
    const paint = () => {
      cards.forEach((c, i) => c.dataset.p = String((i - shift + 3) % 3));
      ui.set(shift % 2);
    };
    root.addEventListener('click', () => { shift++; paint(); });
    paint();
    root.__state = i => { shift = i ? 1 : 0; paint(); };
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