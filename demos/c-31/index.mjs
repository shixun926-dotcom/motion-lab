/** 31 文字解码 — 交互逻辑。root 指向 `c31` 元素 */
function _mount(root, ui){
    const tx = root.querySelector('.tx');
    const pool = '设计感甲乙丙丁戊己庚辛壬癸01#&*';
    let timer = null;
    const settle = () => {
      clearInterval(timer); timer = null;
      tx.textContent = '设计感';
    };
    const set = i => {
      root.classList.toggle('go', !!i);
      clearInterval(timer);
      if(!i){ settle(); ui.set(0); return; }
      let n = 0;
      timer = setInterval(() => {
        n++;
        if(n > 9){ settle(); return; }
        tx.textContent = [...'设计感'].map(() => pool[Math.floor(Math.random() * pool.length)]).join('');
      }, 62);
      setTimeout(() => { if(timer){ settle(); } }, 700);
      ui.set(1);
    };
    root.querySelector('.dc').addEventListener('click', () => set(root.classList.contains('go') ? 0 : 1));
    root.__state = i => { root.classList.toggle('go', !!i); if(!i) settle(); else set(1); if(!i) ui.set(0); };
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