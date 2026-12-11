import { countTo } from '../_shared.mjs'
/** 05 分段圆环 — 交互逻辑。root 指向 `c05` 元素 */
function _mount(root, ui){
    const C = 2 * Math.PI * 42;
    const prog = root.querySelector('.prog');
    const pc = root.querySelector('.pc');
    prog.style.strokeDasharray = C;
    prog.style.strokeDashoffset = C * .92;
    pc.textContent = '8%';
    const set = i => {
      const p = i ? .68 : .08;
      prog.style.strokeDashoffset = C * (1 - p);
      const to = Math.round(p * 100);
      if(parseInt(pc.textContent, 10) !== to) countTo(pc, i ? 8 : 68, to, 820);
      ui.set(i);
    };
    root.querySelector('.ring05').addEventListener('click', () => set(root.classList.contains('go') ? 0 : (root.classList.add('go'), 1)));
    root.__state = i => { root.classList.toggle('go', !!i); set(i); };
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