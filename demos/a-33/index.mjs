/** 33 下一首 — 交互逻辑。root 指向 `d33` 元素 */
function _mount(root, ui){
    const mv = root.querySelector('.mv'), sub = root.querySelector('.sub');
    const titles = [['晴天','夜曲'],['夜曲','稻香']];
    let n = 0;
    const set = i => {
      n++;
      mv.classList.remove('go'); void mv.offsetWidth; mv.classList.add('go');
      setTimeout(() => {
        const t = mv.querySelectorAll('.ti b');
        t[0].textContent = titles[n % 2][0];
        t[1].textContent = titles[n % 2][1];
        sub.textContent = '周杰伦 · 循环';
        mv.classList.remove('go');
      }, 460);
      ui.set(1);
      setTimeout(() => ui.set(0), 900);
    };
    mv.addEventListener('click', () => set(1));
    root.__state = i => { if(!i){ mv.classList.remove('go'); ui.set(0); return; } set(1); };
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