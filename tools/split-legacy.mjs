/**
 * 一次性迁移脚本：把单文件 36-motion-lab.html 拆成 demos/ 目录结构。
 *
 * 产物：
 *   demos/{a|b|c}-NN/{index.html,style.css,index.mjs,meta.json,source.json}
 *   src/app.css      — 外壳样式（画廊 + 标注台）
 *   src/registry.js  — 108 组元数据清单
 *   src/_shared.mjs  — 各 demo 复用的工具函数
 *
 * 迁移完成后本脚本只作为来源存档，不参与日常构建。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC_FILE = process.argv[2] || 'D:/WorkDemo/UI-Share/ui-lab/36-motion-lab.html'

const raw = fs.readFileSync(SRC_FILE, 'utf8')

/* ---------------- 1. 抽取样式与数据 ---------------- */

const styleStart = raw.indexOf('<style>')
const styleEnd = raw.indexOf('</style>')
if (styleStart < 0 || styleEnd < 0) throw new Error('找不到 <style> 块')
const rawCss = raw.slice(styleStart + 7, styleEnd)

const scriptStart = raw.lastIndexOf('<script>')
const scriptEnd = raw.lastIndexOf('</script>')
const script = raw.slice(scriptStart + 8, scriptEnd)
const dataEnd = script.indexOf('const SETS = [')
const dataCode = script.slice(0, dataEnd)

const data = new Function(dataCode + '; return { DEMOS, SET_B, SET_C }')()
const GROUPS = [
  { id: 'a', name: '基础交互', demos: data.DEMOS },
  { id: 'b', name: '材质手感', demos: data.SET_B },
  { id: 'c', name: '系统控件', demos: data.SET_C }
]

/* ---------------- 2. CSS 分词 ---------------- */

/** 把 CSS 切成注释与规则两类片段，保留原始顺序 */
function tokenize(css) {
  const out = []
  let i = 0
  while (i < css.length) {
    // 跳过空白，否则注释会被 indexOf('{') 吞进选择器
    while (i < css.length && /\s/.test(css[i])) i++
    if (i >= css.length) break
    if (css.startsWith('/*', i)) {
      const end = css.indexOf('*/', i)
      const stop = end < 0 ? css.length : end + 2
      out.push({ kind: 'comment', text: css.slice(i, stop) })
      i = stop
      continue
    }
    const brace = css.indexOf('{', i)
    if (brace < 0) break
    let depth = 0
    let k = brace
    for (; k < css.length; k++) {
      if (css[k] === '{') depth++
      else if (css[k] === '}') {
        depth--
        if (depth === 0) { k++; break }
      }
    }
    const head = css.slice(i, brace).trim()
    // 无块级 at 规则（@import / @charset）单独成段
    out.push({ kind: 'rule', text: css.slice(i, k), selector: head })
    i = k
  }
  return out
}

const tokens = tokenize(rawCss)

const BOUNDARY = /\/\*\s*={3,}[\s\S]*?={3,}\s*\*\//
const NUMBERED = /\/\*\s*={3,}\s*(\d{2})\s+/

/** 按大注释切块，并在块上标记归属的 A 组编号 */
let currentA = null
const chromeParts = []
const aCss = new Map()
const bCss = new Map()
const orphanKeyframes = []

for (const tk of tokens) {
  if (tk.kind === 'comment') {
    if (BOUNDARY.test(tk.text)) {
      const m = tk.text.match(NUMBERED)
      currentA = m ? m[1] : null
    }
    continue
  }
  const sel = tk.selector || ''
  if (sel.startsWith('@keyframes')) {
    orphanKeyframes.push(tk.text)
    continue
  }
  const eMatch = sel.match(/\.e(\d{2})\b/)
  if (eMatch) {
    const list = bCss.get(eMatch[1]) || []
    list.push(tk.text)
    bCss.set(eMatch[1], list)
    continue
  }
  if (currentA) {
    const list = aCss.get(currentA) || []
    list.push(tk.text)
    aCss.set(currentA, list)
    continue
  }
  chromeParts.push(tk.text)
}

/** 把仍未被认领的 @keyframes 按引用关系分给对应 demo */
function collectKeyframeNames(css) {
  const names = new Set()
  const re = /animation(?:-name)?\s*:\s*([^;}]+)/g
  let m
  while ((m = re.exec(css))) {
    for (const part of m[1].split(',')) {
      for (const word of part.trim().split(/\s+/)) {
        if (/^[a-zA-Z_][\w-]*$/.test(word)) names.add(word)
      }
    }
  }
  return names
}

const allDemoCss = new Map()
for (const [no, parts] of aCss) allDemoCss.set('a' + no, parts.join('\n'))
for (const [no, parts] of bCss) allDemoCss.set('b' + no, parts.join('\n'))
for (const g of GROUPS) {
  for (const d of g.demos) {
    const key = g.id + d.no
    if (!allDemoCss.has(key)) allDemoCss.set(key, '')
    // 部分 demo 把样式内联在对象里，与全局块合并
    if (d.css && d.css.trim()) allDemoCss.set(key, (allDemoCss.get(key) || '') + '\n' + d.css)
  }
}

const byKey = new Map()
for (const g of GROUPS) for (const d of g.demos) byKey.set(g.id + d.no, d)

const keyframeOwner = new Map()
for (const kf of orphanKeyframes) {
  const name = (kf.match(/@keyframes\s+([\w-]+)/) || [])[1]
  if (!name) continue
  let owner = null
  for (const [key, css] of allDemoCss) {
    if (collectKeyframeNames(css).has(name)) { owner = key; break }
  }
  if (owner) {
    allDemoCss.set(owner, allDemoCss.get(owner) + '\n' + kf)
    keyframeOwner.set(name, owner)
  } else {
    chromeParts.push(kf)
  }
}

/* ---------------- 3. 作用域化 ---------------- */

/** 拆分逗号分隔的选择器（忽略括号内的逗号） */
function splitSelectors(sel) {
  const out = []
  let depth = 0
  let buf = ''
  for (const ch of sel) {
    if (ch === '(' || ch === '[') depth++
    else if (ch === ')' || ch === ']') depth--
    if (ch === ',' && depth === 0) { out.push(buf); buf = '' } else buf += ch
  }
  if (buf.trim()) out.push(buf)
  return out.map((s) => s.trim()).filter(Boolean)
}

const cssVarRoot = `:root{
  --sans:"Inter","PingFang SC","HarmonyOS Sans","Microsoft YaHei",-apple-system,BlinkMacSystemFont,sans-serif;
  --mono:"SFMono-Regular",ui-monospace,"JetBrains Mono",Menlo,Consolas,monospace;
  --spring:cubic-bezier(.34,1.42,.56,1);
  --spring-soft:cubic-bezier(.3,1.2,.5,1);
  --ease:cubic-bezier(.22,1,.36,1);
}`

function scopeKeyframes(css, scope) {
  const names = new Set()
  const re = /@keyframes\s+([\w-]+)/g
  let m
  while ((m = re.exec(css))) names.add(m[1])
  if (!names.size) return css
  let out = css.replace(/@keyframes\s+([\w-]+)/g, (_, n) => `@keyframes ${scope}-${n}`)
  // 只在 animation / animation-name 的值里替换，避免误伤同名类选择器
  out = out.replace(/(animation(?:-name)?\s*:\s*)([^;}]+)/g, (whole, head, value) => {
    let next = value
    for (const n of names) {
      next = next.replace(new RegExp(`\\b${n}\\b`, 'g'), `${scope}-${n}`)
    }
    return head + next
  })
  return out
}

function scopeCss(css, scope) {
  const scoped = scopeKeyframes(css, scope)
  const tokens = tokenize(scoped)
  const out = []
  for (const tk of tokens) {
    if (tk.kind === 'comment') continue
    const sel = tk.selector || ''
    if (sel.startsWith('@')) {
      // @media 等嵌套块：递归处理内部
      const open = tk.text.indexOf('{')
      const inner = tk.text.slice(open + 1, tk.text.lastIndexOf('}'))
      out.push(`${sel}{${scopeCss(inner, scope)}}`)
      continue
    }
    const body = tk.text.slice(tk.text.indexOf('{') + 1, tk.text.lastIndexOf('}'))
    const parts = splitSelectors(sel)
      .filter((s) => !/^(:root|html|body|\*|from|to|\d+%)$/.test(s))
      .map((s) => `.${scope} ${s}`)
    if (!parts.length) continue
    out.push(`${parts.join(', ')}{${body.trim()}}`)
  }
  return out.join('\n')
}

/* ---------------- 4. 输出 ---------------- */

fs.mkdirSync(path.join(ROOT, 'demos'), { recursive: true })
fs.mkdirSync(path.join(ROOT, 'src'), { recursive: true })

const registry = []
const report = { written: 0, missingCss: [] }

for (const g of GROUPS) {
  const setEntry = { id: g.id, name: g.name, demos: [] }
  for (const d of g.demos) {
    const key = g.id + d.no
    const scope = `ml-${g.id}${d.no}`
    const dirName = `${g.id}-${d.no}`
    const dir = path.join(ROOT, 'demos', dirName)
    fs.mkdirSync(dir, { recursive: true })

    const scopedCss = scopeCss(allDemoCss.get(key) || '', scope)
    if (!scopedCss.trim()) report.missingCss.push(dirName)

    const mountSrc = String(d.mount || '').trim()
    const usesCountTo = /\bcountTo\b/.test(mountSrc)

    // mount 的 toString() 是方法简写 `mount(root, ui){...}`，改名为内部函数
    const innerName = mountSrc.replace(/^mount\s*\(/, '_mount(')

    const js = [
      usesCountTo ? `import { countTo } from '../_shared.mjs'` : '',
      `/** ${d.no} ${d.title} — 交互逻辑。root 指向 \`${(d.html.match(/class="demo ([a-z0-9]+)"/) || [])[1] || 'demo'}\` 元素 */`,
      `function ${innerName}`,
      '',
      '/** 统一入口：mount(根元素, { set(state), status(text) }) */',
      'export function mount(root, ui = { set() {}, status() {} }) {',
      '  return _mount(root, ui)',
      '}',
      'export default mount',
      '',
      'const boot = () => {',
      "  const host = document.querySelector('[data-demo-root]')",
      '  if (!host || host.dataset.booted) return',
      "  host.dataset.booted = '1'",
      "  const target = host.querySelector('.demo') || host",
      '  mount(target, { set() {}, status() {} })',
      '}',
      "if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot)",
      'else boot()',
      ''
    ].filter(Boolean).join('\n')

    fs.writeFileSync(path.join(dir, 'index.mjs'), js)
    fs.writeFileSync(path.join(dir, 'style.css'), cssVarRoot + '\n\n' + scopedCss + '\n')

    const shell = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${d.no} · ${d.title} — motion-lab</title>
<style>
  :root{ --bg:#080808; --fg:#ededed }
  html,body{height:100%}
  body{margin:0; display:grid; place-items:center; background:var(--bg); color:var(--fg);
    font-family:var(--sans); -webkit-font-smoothing:antialiased}
  .ml-scope{display:contents}
</style>
<link rel="stylesheet" href="style.css" />
</head>
<body>
<div class="ml-scope ${scope}" data-demo-root>
${d.html}
</div>
<script type="module" src="index.mjs"></script>
</body>
</html>
`
    fs.writeFileSync(path.join(dir, 'index.html'), shell)

    const meta = {
      no: d.no,
      group: g.id,
      title: d.title,
      desc: d.desc || [],
      states: d.states || [],
      act: d.act || '',
      ghost: d.ghost || '开',
      icon: d.icon || '',
      dir: dirName
    }
    fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(meta, null, 2) + '\n')

    const source = { html: d.html.trim(), css: scopedCss, js: mountSrc }
    fs.writeFileSync(path.join(dir, 'source.json'), JSON.stringify(source, null, 2) + '\n')

    setEntry.demos.push({ ...meta, path: `demos/${dirName}` })
    report.written++
  }
  registry.push(setEntry)
}

const sharedSrc = dataCode.match(/const countTo[\s\S]*?\n};/)
fs.writeFileSync(
  path.join(ROOT, 'src', '_shared.mjs'),
  '// 各 demo 复用的数值滚动工具\nexport ' + (sharedSrc ? sharedSrc[0].replace(/^const /, 'const ') : 'const noop = () => {}\n') + '\n'
)

fs.writeFileSync(
  path.join(ROOT, 'src', 'registry.js'),
  '// 由 tools/split-legacy.mjs 生成，勿手改\nexport const SETS = ' + JSON.stringify(registry, null, 2) + '\n'
)

fs.writeFileSync(path.join(ROOT, 'src', 'app.css'), chromeParts.join('\n\n') + '\n')

console.log('写入 demo 数:', report.written)
console.log('缺少样式:', report.missingCss.length ? report.missingCss.join(', ') : '无')
console.log('chrome 规则块:', chromeParts.length)
console.log('未认领 keyframes:', orphanKeyframes.length - keyframeOwner.size)
