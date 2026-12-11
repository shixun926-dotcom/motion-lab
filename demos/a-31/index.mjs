/** 31 亮度 — 交互逻辑。root 指向 `d31` 元素 */
function _mount(root, ui){
    const br = root.querySelector('.br'), fill = br.querySelector('.fill'),
          kn = br.querySelector('.knob2'), glow = br.querySelector('.glow'), bv = br.querySelector('.bv');
    const setPct = p => {
      fill.style.width = p + '%';
      kn.style.left = p + '%';
      bv.textContent = Math.round(p) + '%';
      glow.style.opacity = .18 + p / 100 * .8;
      glow.style.transform = `scale(${.6 + p / 100 * .8})`;
    };
    br.addEventListener('click', e => {
      const s = br.querySelector('.slider').getBoundingClientRect();
      const p = Math.min(100, Math.max(0, ((e.clientX - s.left) / s.width) * 100));
      setPct(p);
      ui.set(p > 50 ? 1 : 0);
    });
    root.__state = i => { setPct(i ? 70 : 30); ui.set(i); };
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