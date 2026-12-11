/** 04 数据标签页 — 交互逻辑。root 指向 `e04` 元素 */
function _mount(root, ui){
    const tabs = [...root.querySelectorAll('.tabs button')];
    const bars = [...root.querySelectorAll('.bars i')];
    const data = [
      [.28,.46,.34,.62,.52,.78,.64],
      [.42,.32,.58,.7,.48,.86,.6],
      [.55,.68,.5,.82,.72,.9,.66],
      [.36,.5,.66,.44,.8,.58,.92]
    ];
    const paint = (k, animate) => {
      tabs.forEach((t, i) => t.setAttribute('aria-selected', String(i === k)));
      bars.forEach((b, i) => {
        if(animate){
          b.style.transition = 'none'; b.style.transform = 'scaleY(.15)';
          void b.offsetWidth;
          b.style.transition = '';
        }
        b.style.transform = 'scaleY(' + data[k][i] + ')';
        b.style.transitionDelay = animate ? (i * 45) + 'ms' : '0ms';
      });
      ui.set(k);
    };
    tabs.forEach((t, i) => t.addEventListener('click', () => paint(i, true)));
    bars.forEach(b => b.style.transform = 'scaleY(.15)');
    paint(0, true);
    root.__state = i => paint(i, true);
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