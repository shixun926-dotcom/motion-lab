/** 18 音量 — 交互逻辑。root 指向 `d18` 元素 */
function _mount(root, ui){
    const v = root.querySelector('.vol'), lv = root.querySelector('.lv');
    const set = i => {
      v.classList.toggle('mute', i === 1);
      lv.textContent = i ? '—' : '60';
      ui.set(i);
    };
    v.addEventListener('click', () => set(v.classList.contains('mute') ? 0 : 1));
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