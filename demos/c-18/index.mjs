/** 18 翻页日历 — 交互逻辑。root 指向 `c18` 元素 */
function _mount(root, ui){
    const cal = root.querySelector('.cal'), leaf = root.querySelector('.leaf'), d = root.querySelector('.d');
    d.textContent = '14';
    const set = i => {
      if(!i){
        leaf.style.transition = 'none';
        leaf.style.transform = 'rotateX(0)';
        d.textContent = '14';
        void leaf.offsetWidth;
        leaf.style.transition = '';
        ui.set(0);
        return;
      }
      leaf.style.transition = 'transform .3s ease-in';
      leaf.style.transform = 'rotateX(-92deg)';
      setTimeout(() => {
        d.textContent = '15';
        leaf.style.transition = 'transform .42s cubic-bezier(.2,1.3,.4,1)';
        leaf.style.transform = 'rotateX(0)';
      }, 300);
      ui.set(1);
    };
    cal.addEventListener('click', () => set(root.classList.contains('go') ? (root.classList.remove('go'), 0) : (root.classList.add('go'), 1)));
    root.__state = i => { root.classList.toggle('go', !!i); set(i); };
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