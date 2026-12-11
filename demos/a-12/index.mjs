/** 12 在线状态 — 交互逻辑。root 指向 `d12` 元素 */
function _mount(root, ui){
    const p = root.querySelector('.pres'), st = root.querySelector('.st');
    const set = i => {
      p.classList.toggle('away', i === 1);
      st.textContent = i ? '离开' : '在线';
      p.classList.remove('hit'); void p.offsetWidth; p.classList.add('hit');
      ui.set(i);
    };
    p.addEventListener('click', () => set(p.classList.contains('away') ? 0 : 1));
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