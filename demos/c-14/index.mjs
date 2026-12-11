import { countTo } from '../_shared.mjs'
/** 14 电池充电 — 交互逻辑。root 指向 `c14` 元素 */
function _mount(root, ui){
    const lvl = root.querySelector('.lvl'), pct = root.querySelector('.pct');
    pct.textContent = '2%';
    const set = i => {
      root.classList.toggle('go', !!i);
      lvl.style.width = i ? 'calc(100% - 1px)' : '3%';
      const to = i ? 100 : 2;
      if(parseInt(pct.textContent, 10) !== to) countTo(pct, i ? 2 : 100, to, 900);
      ui.set(i);
    };
    root.querySelector('.bat').addEventListener('click', () => set(root.classList.contains('go') ? 0 : 1));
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