/** 12 待办清单 — 交互逻辑。root 指向 `e12` 元素 */
function _mount(root, ui){
    const its = [...root.querySelectorAll('.it')];
    const set = i => {
      its.forEach((it, k) => it.classList.toggle('done', i ? true : false));
      ui.set(i);
    };
    its.forEach(it => it.addEventListener('click', e => {
      e.stopPropagation();
      it.classList.toggle('done');
      ui.status(its.filter(x => x.classList.contains('done')).length + ' / 3 完成');
      ui.set(its.every(x => x.classList.contains('done')) ? 1 : 0);
    }));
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