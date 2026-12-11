/** 08 故事进度 — 交互逻辑。root 指向 `d08` 元素 */
function _mount(root, ui){
    const st = root.querySelector('.story');
    let raf, t0, run = false;
    const frame = () => {
      const p = Math.min((performance.now() - t0) / 3200, 1);
      st.style.setProperty('--p', (p * 100).toFixed(1));
      if(p < 1) raf = requestAnimationFrame(frame);
      else { run = false; st.classList.add('done'); ui.set(0); }
    };
    const set = i => {
      cancelAnimationFrame(raf);
      st.classList.remove('done');
      if(i === 1){
        run = true; t0 = performance.now(); st.style.setProperty('--p', 0);
        raf = requestAnimationFrame(frame); ui.set(1);
      } else { st.style.setProperty('--p', 0); ui.set(0); }
    };
    st.addEventListener('click', () => set(run ? 0 : 1));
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