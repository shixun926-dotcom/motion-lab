/** 07 地图选点 — 交互逻辑。root 指向 `d07` 元素 */
function _mount(root, ui){
    const map = root.querySelector('.map'), pin = root.querySelector('.pin'),
          rip = root.querySelector('.rip'), tag = root.querySelector('.tag');
    map.addEventListener('click', e => {
      const r = map.getBoundingClientRect();
      const x = Math.min(Math.max(e.clientX - r.left, 14), r.width - 14);
      const y = Math.min(Math.max(e.clientY - r.top, 24), r.height - 8);
      pin.style.left = x + 'px'; pin.style.top = y + 'px';
      pin.classList.remove('drop'); void pin.offsetWidth; pin.classList.add('drop');
      rip.style.left = x + 'px'; rip.style.top = y + 'px';
      rip.classList.remove('go'); void rip.offsetWidth; rip.classList.add('go');
      tag.textContent = `x ${Math.round(x)} · y ${Math.round(y)}`;
      ui.set(1);
    });
    root.__state = i => { if(!i){ pin.style.left = '50%'; pin.style.top = '50%'; tag.textContent = 'x 0 · y 0'; ui.set(0); } };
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