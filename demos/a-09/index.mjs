/** 09 表情回应 — 交互逻辑。root 指向 `d09` 元素 */
function _mount(root, ui){
    const box = root.querySelector('.react'), pill = root.querySelector('.pill'),
          cnt = root.querySelector('.cnt');
    let n = 0;
    pill.addEventListener('click', e => {
      e.stopPropagation();
      box.classList.toggle('open');
    });
    root.querySelectorAll('.tray button').forEach(b => b.addEventListener('click', e => {
      e.stopPropagation();
      n++;
      cnt.textContent = n;
      pill.style.transform = 'scale(.94)';
      setTimeout(() => pill.style.transform = '', 160);
      box.classList.remove('open');
      ui.set(1);
    }));
    root.__state = i => { if(!i){ n = 0; cnt.textContent = ''; box.classList.remove('open'); ui.set(0); } };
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