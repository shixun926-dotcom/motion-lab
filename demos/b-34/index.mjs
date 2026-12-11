/** 34 滚轮计数器 — 交互逻辑。root 指向 `e34` 元素 */
function _mount(root, ui){
    const num = root.querySelector('.num');
    let v = 53;
    const roll = dir => {
      const nv = Math.max(0, Math.min(99, v + dir));
      if(nv === v) return;
      const old = num.querySelector('span:last-child');
      const s = document.createElement('span');
      s.textContent = nv;
      s.style.transform = 'translateY(' + (dir > 0 ? '110%' : '-110%') + ')';
      s.style.opacity = '0';
      num.appendChild(s);
      setTimeout(() => {
        s.style.transform = 'translateY(0)'; s.style.opacity = '1';
        if(old){ old.style.transform = 'translateY(' + (dir > 0 ? '-110%' : '110%') + ')'; old.style.opacity = '0'; setTimeout(() => old.remove(), 460); }
      }, 20);
      v = nv;
      ui.set(v % 2);
      ui.status('计数 ' + nv);
    };
    root.querySelectorAll('button').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); roll(Number(b.dataset.d)); }));
    root.__state = i => { const t = i ? 54 : 53; if(t !== v) roll(t > v ? 1 : -1); };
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