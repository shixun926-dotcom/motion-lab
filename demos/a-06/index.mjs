/** 06 麦克风静音 — 交互逻辑。root 指向 `d06` 元素 */
function _mount(root, ui){
    const box = root.querySelector('.micbox');
    const st = root.querySelector('.st');
    const set = i => {
      box.classList.toggle('muted', i === 1);
      st.textContent = i ? '静音中' : '录音中';
      ui.set(i);
    };
    box.addEventListener('click', () => set(box.classList.contains('muted') ? 0 : 1));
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