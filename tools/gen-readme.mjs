import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const { SETS } = await import(new URL('../src/registry.js', import.meta.url).href)

const SITE = 'https://wenheblue.cn/zh/projects/motion-lab'
const REPO = 'https://github.com/shixun926-dotcom/motion-lab'
const DESC = {
  a: '窗口、表单、列表里每天都见的那种反馈动作：关注、点赞、校验、折叠。',
  b: '表面质感与物理手感：融合、吸附、惯性、磁吸、弹性。',
  c: '把系统级控件做成可演示形态：开关、滑块、选择器、播放器、加载态。'
}

const rows = (g) =>
  g.demos
    .map((d) => `| ${d.no} | **${d.title}** | ${d.desc.join('；')} | [${d.dir}](${d.path}) |`)
    .join('\n')

let out = `# motion-lab

108 组原生交互动效，三组各 36 个。零依赖、零构建、可直接复制到项目里用。

**在线体验（可逐组点击、可看源码）→ <${SITE}>**

每一组都是一个独立目录，\`index.html\` 双击即可运行，不需要安装任何东西。

<p align="center">
  <img src="docs/preview/a.png" alt="基础交互 36 组" width="100%">
</p>

## 三组划分

| 组 | 目录 | 数量 | 说明 |
| --- | --- | --- | --- |
${SETS.map((g) => `| ${g.name} | \`demos/${g.id}-*\` | ${g.demos.length} | ${DESC[g.id]} |`).join('\n')}

## 快速开始

\`\`\`bash
git clone ${REPO}.git
cd motion-lab
node scripts/serve.mjs    # → http://localhost:5173/
\`\`\`

没有 Node 也能看：直接用浏览器打开 \`index.html\`，或用任意静态服务器托管根目录。

想单独看某一组：

\`\`\`
demos/a-01/index.html
\`\`\`

## 怎么用其中一组

\`\`\`
demos/a-01/
├── index.html    结构（外层只包一层作用域节点）
├── style.css     样式（选择器已加 .ml-a01 前缀）
├── index.mjs     交互（export mount(root, ui)）
├── meta.json     编号 / 名称 / 状态位 / 一句话说明
└── source.json   展示站读取的源码快照
\`\`\`

三步拿走：

1. 把 \`style.css\` 里的 \`.ml-a01\` 换成你自己的作用域类名，或直接删掉这一层前缀（注意和项目里同名类冲突）。
2. 把 \`index.html\` 中 \`[data-demo-root]\` 里面的结构搬进你的页面。
3. \`import { mount } from './index.mjs'\` 后传入根元素即可；不需要交互的组可以直接忽略 \`index.mjs\`。

\`mount(root, ui)\` 的 \`ui\` 是可选的，用来把内部状态回传给外部（\`ui.set(i)\` / \`ui.status(text)\`）。不传就什么都不做。

## 全部索引

<details open>
<summary>01 基础交互 · 36 组</summary>

| # | 名称 | 动效说明 | 源码 |
| --- | --- | --- | --- |
${rows(SETS[0])}

</details>

<details>
<summary>02 材质手感 · 36 组</summary>

| # | 名称 | 动效说明 | 源码 |
| --- | --- | --- | --- |
${rows(SETS[1])}

</details>

<details>
<summary>03 系统控件 · 36 组</summary>

| # | 名称 | 动效说明 | 源码 |
| --- | --- | --- | --- |
${rows(SETS[2])}

</details>

## 实现说明

- **零依赖。** 没有框架、没有构建、没有运行时库。动效由 CSS transition / animation 加少量原生 JS 状态切换构成。
- **样式自带作用域。** 每个 demo 的选择器都加了 \`.ml-<id>\` 前缀，\`@keyframes\` 也按同样规则改名，同一页面里并存多组不会互相污染。
- **尺寸由内容决定。** 详情页里的「实时尺寸」是读取元素的真实 \`offsetWidth / offsetHeight\`，不是写死的标注。
- **尊重系统的减弱动效设置。** \`prefers-reduced-motion: reduce\` 下过渡与动画被压到 0.001ms。
- **没有预制动画时长魔法。** 弹性统一用 \`cubic-bezier(.34,1.42,.56,1)\`，缓出用 \`cubic-bezier(.22,1,.36,1)\`，两者定义在 \`src/app.css\` 的 \`:root\` 里。

## 目录

\`\`\`
.
├── index.html          画廊 + 标注台（单页应用，hash 路由）
├── src/
│   ├── app.js          路由、渲染、源码抽屉
│   ├── app.css         外壳样式
│   ├── panel.css       详情页控件与源码面板
│   ├── registry.js     108 组清单（由 demos 生成）
│   └── _shared.mjs     少量共用工具
├── demos/              108 个独立目录
├── scripts/
│   ├── serve.mjs       本地预览
│   ├── build.mjs       校验 + 产出 dist/
│   └── cover.mjs       生成 README 预览图
└── tools/              迁移与生成脚本（归档用）
\`\`\`

## 许可

[MIT](LICENSE)。随便用、商用也行，不用署名。
`

fs.writeFileSync(path.join(ROOT, 'README.md'), out)
console.log('README.md 已生成，行数：', out.split('\n').length)
