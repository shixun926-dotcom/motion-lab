/** 29 线性加载 — 交互逻辑。root 指向 `d29` 元素 */
function _mount(root, ui){
    const p = root.querySelector('.prog'), bar = p.querySelector('.track i'), pct = p.querySelector('.pct');
    let timer;
    const set = i => {
      clearInterval(timer);
      p.classList.remove('done');
      if(!i){ bar.style.width = '0'; pct.textContent = '0%'; ui.set(0); return; }
      let v = 0; bar.style.width = '0';
      timer = setInterval(() => {
        v += 4;
        bar.style.width = v + '%';
        pct.textContent = v + '%';
        if(v >= 100){ clearInterval(timer); p.classList.add('done'); ui.set(1); }
      }, 36);
    };
    p.addEventListener('click', () => set(p.classList.contains('done') ? 0 : 1));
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