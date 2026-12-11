/** 36 取色器 — 交互逻辑。root 指向 `d36` 元素 */
function _mount(root, ui){
    const chip = root.querySelector('.chip'), hex = root.querySelector('.hex'), sws = [...root.querySelectorAll('.sws i')];
    const setHex = (c, k) => {
      chip.style.background = c;
      chip.classList.remove('pop'); void chip.offsetWidth; chip.classList.add('pop');
      hex.textContent = c.toUpperCase();
      sws.forEach((s, i) => s.classList.toggle('on', i === k));
      ui.set(1);
    };
    sws.forEach((s, i) => s.addEventListener('click', e => { e.stopPropagation(); setHex(s.dataset.c, i); }));
    root.querySelector('.picker').addEventListener('click', () => {
      const k = Math.floor(Math.random() * sws.length);
      setHex(sws[k].dataset.c, k);
    });
    root.__state = i => {
      if(!i){ chip.style.background = '#f4f4f4'; hex.textContent = '#F4F4F4'; sws.forEach(s => s.classList.remove('on')); ui.set(0); }
      else setHex('#7d9bff', 2);
    };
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