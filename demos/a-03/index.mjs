/** 03 密码强度 — 交互逻辑。root 指向 `d03` 元素 */
function _mount(root, ui){
    const bars = [...root.querySelectorAll('.segs i')];
    const lab = root.querySelector('.plabel');
    const cfg = [null,{n:1,c:'#ff6f61',t:'弱'},{n:3,c:'#f5c05e',t:'中'},{n:4,c:'#7de2a5',t:'强'}];
    let lv = 0;
    const set = i => {
      lv = i ? (lv % 3) + 1 : 0;
      const c = cfg[lv];
      bars.forEach((b, k) => {
        setTimeout(() => {
          b.classList.toggle('on', k < (c ? c.n : 0));
          b.style.background = k < (c ? c.n : 0) ? c.c : 'rgba(255,255,255,.13)';
          if(k < (c ? c.n : 0)) b.style.boxShadow = '0 0 10px -2px ' + c.c;
        }, k * 55);
      });
      lab.textContent = c ? c.t : '空';
      lab.style.color = c ? c.c : '#8a8a8a';
      ui.set(lv > 2 ? 1 : 0);
    };
    root.querySelector('.pwd').addEventListener('click', () => set(1));
    root.__state = i => { lv = i ? 2 : 0; set(1); };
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