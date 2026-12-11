/** 14 单选跳跳 — 交互逻辑。root 指向 `d14` 元素 */
function _mount(root, ui){
    const opts = [...root.querySelectorAll('.opt')];
    const pick = k => {
      opts.forEach((o, i) => {
        o.classList.toggle('on', i === k);
        o.classList.remove('jump');
      });
      void opts[k].offsetWidth;
      opts[k].classList.add('jump');
      ui.set(1);
    };
    opts.forEach((o, i) => o.addEventListener('click', () => pick(i)));
    root.__state = i => i ? pick(1) : (opts.forEach((o, k) => o.classList.toggle('on', k === 0)), ui.set(0));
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