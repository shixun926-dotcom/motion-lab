/** 20 卵石评分 — 交互逻辑。root 指向 `e20` 元素 */
function _mount(root, ui){
    const pbs = [...root.querySelectorAll('.pbs i')], n = root.querySelector('.n');
    const set = k => {
      pbs.forEach((p, i) => {
        p.classList.toggle('on', i < k);
        if(i < k){ p.style.transform = 'scale(1)'; void p.offsetWidth; }
      });
      n.textContent = k + ' / 5';
      ui.set(k === 5 ? 0 : 1);
      ui.status(k + ' / 5 颗');
    };
    pbs.forEach((p, i) => p.addEventListener('click', () => set(i + 1)));
    set(5);
    root.__state = i => set(i ? 3 : 5);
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