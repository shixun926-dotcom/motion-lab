/** 09 蠕虫指示点 — 交互逻辑。root 指向 `e09` 元素 */
function _mount(root, ui){
    const dots = [...root.querySelectorAll('.row i')];
    const worm = root.querySelector('.worm');
    let cur = 0;
    const go = i => {
      cur = i;
      dots.forEach((d, k) => d.classList.toggle('on', k <= i));
      worm.style.transform = 'translateX(' + (i * 16) + 'px)';
      ui.set(i);
    };
    root.querySelector('.row').addEventListener('click', () => go((cur + 1) % dots.length));
    go(0);
    root.__state = i => go(i ? 1 : 0);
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