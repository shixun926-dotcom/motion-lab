/** 28 新消息提示 — 交互逻辑。root 指向 `d28` 元素 */
function _mount(root, ui){
    const box = root.querySelector('.msgbox'), un = root.querySelector('.unread');
    let n = 3;
    const set = i => {
      if(i === 0){ n = 3; un.textContent = n; box.classList.remove('hit'); ui.set(0); return; }
      n = Math.max(1, n - 1);
      un.textContent = n;
      box.classList.remove('hit'); void box.offsetWidth; box.classList.add('hit');
      un.classList.remove('pop'); void un.offsetWidth; un.classList.add('pop');
      ui.set(1);
      setTimeout(() => {
        box.classList.remove('hit');
        un.classList.remove('pop');
        ui.set(0);
      }, 620);
    };
    box.addEventListener('click', () => set(1));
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