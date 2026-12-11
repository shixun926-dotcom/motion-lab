/** 30 置顶 — 交互逻辑。root 指向 `d30` 元素 */
function _mount(root, ui){
    const box = root.querySelector('.rows');
    const rows = [...box.children];
    const H = 37;
    let busy = false;
    const set = i => {
      if(busy) return;
      if(!i){ rows.forEach(r => r.style.transform = ''); box.append(...rows); rows[2].classList.remove('top'); ui.set(0); return; }
      const last = rows[rows.length - 1];
      busy = true;
      last.style.transform = `translateY(-${H * (rows.length - 1)}px)`;
      last.style.zIndex = 2;
      rows.slice(0, -1).forEach(r => r.style.transform = `translateY(${H}px)`);
      setTimeout(() => {
        box.prepend(last);
        rows.forEach(r => r.style.transform = '');
        last.classList.add('top');
        busy = false;
        ui.set(1);
        setTimeout(() => { last.classList.remove('top'); ui.set(0); }, 900);
      }, 520);
    };
    box.addEventListener('click', () => set(1));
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