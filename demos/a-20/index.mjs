/** 20 拖放上传 — 交互逻辑。root 指向 `d20` 元素 */
function _mount(root, ui){
    const drop = root.querySelector('.drop'), bar = drop.querySelector('.bar2 i'), tx = drop.querySelector('.tx2');
    let t1, t2;
    const set = i => {
      clearTimeout(t1); clearTimeout(t2);
      drop.classList.remove('ok','drag');
      if(!i){ bar.style.width = '0'; tx.textContent = '拖放或点击上传'; ui.set(0); return; }
      tx.textContent = '正在上传…';
      bar.style.width = '0'; void bar.offsetWidth; bar.style.width = '100%';
      ui.set(0);
      t1 = setTimeout(() => { drop.classList.add('ok'); tx.textContent = 'report.pdf · 2.4MB'; ui.set(1); }, 1050);
    };
    drop.addEventListener('click', () => { if(!drop.classList.contains('ok')) set(1); else set(0); });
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