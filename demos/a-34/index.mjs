/** 34 拖动排序 — 交互逻辑。root 指向 `d34` 元素 */
function _mount(root, ui){
    const list = root.querySelector('.draglist'), rows = [...list.children], H = 37;
    let busy = false;
    const set = i => {
      if(busy) return;
      if(!i){ rows.forEach(r => { r.style.transform = ''; r.classList.remove('lift'); }); list.append(...rows); ui.set(0); return; }
      const a = rows[0], b = rows[1];
      busy = true;
      a.classList.add('lift');
      a.style.transform = `translateY(${H}px)`;
      b.style.transform = `translateY(-${H}px)`;
      setTimeout(() => {
        list.insertBefore(b, a);
        rows.forEach(r => r.style.transform = '');
        a.classList.remove('lift');
        busy = false;
        ui.set(1);
        setTimeout(() => ui.set(0), 900);
      }, 520);
    };
    list.addEventListener('click', () => set(1));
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