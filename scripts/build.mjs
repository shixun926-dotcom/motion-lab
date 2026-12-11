/**
 * 校验 demos/ 完整性并产出 dist/
 * 用法：node scripts/build.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')
const REQUIRED = ['index.html', 'style.css', 'index.mjs', 'meta.json', 'source.json']

const { SETS } = await import(new URL('../src/registry.js', import.meta.url).href)

const problems = []
let count = 0
const seen = new Set()

for (const set of SETS) {
  for (const demo of set.demos) {
    count++
    const key = `${set.id}${demo.no}`
    if (seen.has(key)) problems.push(`编号重复: ${key}`)
    seen.add(key)

    const dir = path.join(ROOT, demo.path)
    if (!fs.existsSync(dir)) { problems.push(`目录缺失: ${demo.path}`); continue }
    for (const f of REQUIRED) {
      if (!fs.existsSync(path.join(dir, f))) problems.push(`${demo.path} 缺少 ${f}`)
    }
    try {
      const meta = JSON.parse(fs.readFileSync(path.join(dir, 'meta.json'), 'utf8'))
      if (meta.title !== demo.title) problems.push(`${demo.path} meta 标题与注册表不一致`)
    } catch {
      problems.push(`${demo.path}/meta.json 解析失败`)
    }
  }
}

if (count !== 108) problems.push(`demo 总数应为 108，实际 ${count}`)

if (problems.length) {
  console.error('校验未通过：\n- ' + problems.join('\n- '))
  process.exit(1)
}

/* 复制静态产物 */
fs.rmSync(DIST, { recursive: true, force: true })
fs.mkdirSync(DIST, { recursive: true })
for (const item of ['index.html', 'src', 'demos']) {
  fs.cpSync(path.join(ROOT, item), path.join(DIST, item), { recursive: true })
}
fs.writeFileSync(path.join(DIST, '.nojekyll'), '')

const bytes = (p) => {
  const st = fs.statSync(p)
  return st.isDirectory()
    ? fs.readdirSync(p).reduce((n, f) => n + bytes(path.join(p, f)), 0)
    : st.size
}
console.log(`校验通过：${SETS.length} 组 / ${count} 个动效`)
console.log(`产物：dist/  ${(bytes(DIST) / 1024 / 1024).toFixed(2)} MB`)
