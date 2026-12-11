/** 22 网格吸附 — 交互逻辑。root 指向 `e22` 元素 */
function _mount(root, ui){
    const sq = root.querySelector('.sq');
    const cells = [[3,3],[33,3],[63,3],[93,3],[3,33],[63,63],[93,93],[33,63],[93,33],[33,93]];
    let k = 0;
    const go = () => {
      k = (k + 1) % cells.length;
      sq.style.left = cells[k][0] + 'px';
      sq.style.top = cells[k][1] + 'px';
      root.classList.remove('go'); void root.offsetWidth; root.classList.add('go');
      ui.set(1); setTimeout(() => ui.set(0), 600);
    };
    root.addEventListener('click', go);
    root.__state = i => { if(i) go(); else ui.set(0); };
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