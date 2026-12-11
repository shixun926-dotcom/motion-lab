/** 11 输入校验 — 交互逻辑。root 指向 `d11` 元素 */
function _mount(root, ui){
    const field = root.querySelector('.field'), box = root.querySelector('.box'),
          txt = root.querySelector('.val-t'), msg = root.querySelector('.msg');
    let step = 0, timer;
    const type = (str, cb) => {
      clearInterval(timer); txt.textContent = ''; field.classList.add('typing');
      let k = 0;
      timer = setInterval(() => {
        txt.textContent = str.slice(0, ++k);
        if(k >= str.length){ clearInterval(timer); field.classList.remove('typing'); cb && cb(); }
      }, 45);
    };
    const set = i => {
      box.classList.remove('err','ok'); msg.classList.remove('err','ok');
      if(i === 0){
        step = 0; txt.textContent = ''; msg.textContent = '请输入邮箱'; ui.set(0); return;
      }
      // 先演示错误，再通过
      type('abcd', () => {
        box.classList.add('err'); msg.classList.add('err'); msg.textContent = '缺少 @ 与域名';
        setTimeout(() => {
          box.classList.remove('err'); msg.classList.remove('err');
          type('hello@mail.com', () => {
            box.classList.add('ok'); msg.classList.add('ok'); msg.textContent = '格式正确';
            ui.set(1);
          });
        }, 900);
      });
    };
    box.addEventListener('click', () => set(step === 0 ? 1 : 0));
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