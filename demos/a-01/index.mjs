/** 01 关注按钮 — 交互逻辑。root 指向 `d01` 元素 */
function _mount(root, ui){
    const b = root.querySelector('.follow');
    b.addEventListener('pointerdown', () => b.classList.add('press'));
    ['pointerup','pointerleave','pointercancel'].forEach(e => b.addEventListener(e, () => b.classList.remove('press')));
    const set = i => {
      b.setAttribute('aria-pressed', i === 1 ? 'true' : 'false');
      b.classList.remove('ping'); void b.offsetWidth; b.classList.add('ping');
      ui.set(i);
    };
    b.addEventListener('click', () => set(b.getAttribute('aria-pressed') === 'true' ? 0 : 1));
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