import { SETS } from './registry.js'

const REPO = 'https://github.com/shixun926-dotcom/motion-lab'
const BRANCH = 'main'

/* ---------------- 环境 ---------------- */
const params = new URLSearchParams(location.search)
if (params.has('embed')) document.documentElement.dataset.embed = ''

/* ---------------- 画廊 ---------------- */
const grid = document.getElementById('grid')
const tabsEl = document.getElementById('tabs')
let gallerySet = 'a'
let curSet = SETS[0]
let curDemo = null
let curState = 0

const setOf = (id) => SETS.find((x) => x.id === id) || SETS[0]

function paintTabs() {
  ;[...tabsEl.children].forEach((b) => b.setAttribute('aria-selected', String(b.dataset.s === gallerySet)))
}

function renderGrid() {
  const s = setOf(gallerySet)
  grid.innerHTML = s.demos
    .map(
      (d, i) => `
  <div class="card" data-n="${d.no}" style="--i:${i}">
    <span class="no">${d.no}</span>
    <span class="soon">点击体验</span>
    <div class="slot"><div class="ic"><svg viewBox="0 0 24 24">${d.icon}</svg></div></div>
    <div class="cap-t">${d.title}</div>
  </div>`
    )
    .join('')
  paintTabs()
  document.getElementById('gcount').textContent = s.demos.length
  document.getElementById('gset').textContent = s.name + ' · 点击卡片进入标注台'
}

/* ---------------- 标注台 ---------------- */
const mountEl = document.getElementById('mount')
const segEl = document.getElementById('seg')
const wVal = document.getElementById('wVal')
const hVal = document.getElementById('hVal')
const mW = document.getElementById('mW')
const mH = document.getElementById('mH')
const dState = document.getElementById('dState')
const nameOf = { a: '基础交互', b: '材质手感', c: '系统控件' }

function paintSeg() {
  ;[...segEl.children].forEach((b, i) => b.setAttribute('aria-selected', String(i === curState)))
}

const modules = new Map()
function loadModule(dir) {
  if (!modules.has(dir)) {
    const url = new URL(`../demos/${dir}/index.mjs`, import.meta.url).href
    modules.set(dir, import(/* @vite-ignore */ url))
  }
  return modules.get(dir)
}

function ensureCss(dir) {
  const sel = `link[data-demo-css="${dir}"]`
  if (document.querySelector(sel)) return
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = `demos/${dir}/style.css`
  link.dataset.demoCss = dir
  document.head.appendChild(link)
}

let openToken = 0

async function openDetail(setId, no) {
  const s = setOf(setId)
  const d = s.demos.find((x) => x.no === no) || s.demos[0]
  const token = ++openToken
  curSet = s
  gallerySet = s.id
  curDemo = d
  curState = 0

  document.getElementById('dTitle').textContent = d.title
  document.getElementById('dGhost').textContent = d.ghost
  document.getElementById('dDesc').innerHTML = d.desc.map((t) => `<li>${t}</li>`).join('')
  document.getElementById('dNo').textContent = d.no + ' / ' + s.demos.length
  document.getElementById('navLab').textContent = d.no + ' / ' + s.demos.length
  document.getElementById('dSec').textContent = s.name + ' · 第 ' + Number(d.no) + ' 节'
  document.getElementById('dAct').textContent = d.act
  document.getElementById('openSingle').href = `demos/${d.dir}/index.html`
  document.getElementById('sdScope').textContent = '作用域 .ml-' + s.id + d.no
  document.getElementById('sdRepo').href = `${REPO}/blob/${BRANCH}/demos/${d.dir}`
  document.title = d.no + ' · ' + d.title + ' — motion-lab'
  closeSource()

  ensureCss(d.dir)
  const [mod, src] = await Promise.all([loadModule(d.dir), ensureSource(d.dir)])
  if (token !== openToken) return

  segEl.innerHTML = ''
  const ui = {
    set(i) {
      curState = i
      paintSeg()
      dState.textContent = d.states[i] || '—'
    },
    status(t) {
      dState.textContent = t
    }
  }

  mountEl.innerHTML = ''
  const scopeEl = document.createElement('div')
  scopeEl.className = `ml-scope ml-${s.id}${d.no}`
  scopeEl.innerHTML = src.html
  mountEl.appendChild(scopeEl)

  const root = scopeEl.querySelector('.demo') || scopeEl
  d.states.forEach((label, i) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.textContent = label
    b.addEventListener('click', () => (root.__state ? root.__state(i) : ui.set(i)))
    segEl.appendChild(b)
  })

  mod.mount(root, ui)
  if (root.__state) root.__state(0)
  else ui.set(0)
  paintSeg()
  resetMeter()
}

/* ---------------- 源码抽屉 ---------------- */
const drawer = document.getElementById('srcDrawer')
const codeEl = document.getElementById('sdCode')
const sdTabs = document.getElementById('sdTabs')
let sourceCache = new Map()
let curTab = 'html'
let rawSource = null

const ESC = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])

const LANG = {
  html: [
    [/<!--[\s\S]*?-->/y, 'cm'],
    [/<\/?[a-zA-Z][\w-]*/y, 'tg'],
    [/[\w-]+(?==)/y, 'at'],
    [/"[^"]*"/y, 'st']
  ],
  css: [
    [/\/\*[\s\S]*?\*\//y, 'cm'],
    [/@[\w-]+/y, 'at'],
    [/-{0,2}[a-zA-Z][\w-]*(?=\s*:)/y, 'at'],
    [/"[^"]*"|'[^']*'/y, 'st']
  ],
  js: [
    [/\/\*[\s\S]*?\*\//y, 'cm'],
    [/\/\/[^\n]*/y, 'cm'],
    [/'[^'\n]*'|"[^"\n]*"|`[^`]*`/y, 'st'],
    [
      /\b(const|let|var|function|return|if|else|for|of|in|new|this|true|false|null|await|async|export|import|default)\b/y,
      'kw'
    ]
  ]
}

function highlight(src, lang) {
  const pats = LANG[lang] || []
  let out = ''
  let i = 0
  while (i < src.length) {
    let best = null
    for (const [re, cls] of pats) {
      re.lastIndex = i
      const m = re.exec(src)
      if (m && m.index === i && (!best || m[0].length > best[0].length)) best = [m[0], cls]
    }
    if (best) {
      out += `<span class="${best[1]}">${ESC(best[0])}</span>`
      i += best[0].length
    } else {
      out += ESC(src[i])
      i++
    }
  }
  return out
}

async function ensureSource(dir) {
  if (sourceCache.has(dir)) return sourceCache.get(dir)
  const url = new URL(`../demos/${dir}/source.json`, import.meta.url).href
  const data = await fetch(url).then((r) => r.json())
  sourceCache.set(dir, data)
  return data
}

async function openSource() {
  if (!curDemo) return
  drawer.classList.add('on')
  drawer.setAttribute('aria-hidden', 'false')
  codeEl.textContent = '读取中…'
  try {
    rawSource = await ensureSource(curDemo.dir)
    paintSource()
  } catch (e) {
    codeEl.textContent =
      '无法读取源码文件。请通过 HTTP 访问（本地可直接打开 demos/' + curDemo.dir + '/ 查看）：\n' + String(e)
  }
}

function paintSource() {
  if (!rawSource) return
  const flag = document.getElementById('sdScope')
  const label = { html: 'fragment', css: 'scoped', js: 'logic' }[curTab]
  flag.textContent = '作用域 .ml-' + curSet.id + curDemo.no + ' · ' + label
  codeEl.innerHTML = highlight(rawSource[curTab] || '', curTab)
  ;[...sdTabs.children].forEach((b) => b.setAttribute('aria-selected', String(b.dataset.t === curTab)))
}

function closeSource() {
  drawer.classList.remove('on')
  drawer.setAttribute('aria-hidden', 'true')
}

document.getElementById('openSrc').addEventListener('click', openSource)
document.getElementById('sdClose').addEventListener('click', closeSource)
sdTabs.addEventListener('click', (e) => {
  const b = e.target.closest('button')
  if (!b) return
  curTab = b.dataset.t
  paintSource()
})
document.getElementById('sdCopy').addEventListener('click', async (e) => {
  if (!rawSource) return
  const btn = e.currentTarget
  try {
    await navigator.clipboard.writeText(rawSource[curTab] || '')
    btn.textContent = '已复制'
  } catch {
    btn.textContent = '复制失败'
  }
  setTimeout(() => (btn.textContent = '复制'), 1400)
})

/* ---------------- 实时尺寸 ---------------- */
let last = { w: -1, h: -1 }
function resetMeter() {
  last = { w: -1, h: -1 }
}
function meter() {
  const el = mountEl.querySelector('.demo') || mountEl
  if (el) {
    const w = el.offsetWidth
    const h = el.offsetHeight
    if (Math.abs(w - last.w) > 0.05 || Math.abs(h - last.h) > 0.05) {
      last = { w, h }
      wVal.textContent = w.toFixed(1)
      mW.textContent = w.toFixed(1)
      hVal.textContent = h.toFixed(1)
      mH.textContent = h.toFixed(1)
    }
  }
  requestAnimationFrame(meter)
}
requestAnimationFrame(meter)

/* ---------------- 节拍 ---------------- */
const beats = [...document.querySelectorAll('#beats i')]
let bi = 0
setInterval(() => {
  beats.forEach((i) => i.classList.remove('beat'))
  beats[bi % beats.length].classList.add('beat')
  bi++
}, 60000 / 140.8)

/* ---------------- 路由 ---------------- */
const vg = document.getElementById('v-gallery')
const vd = document.getElementById('v-detail')

function parseHash() {
  const h = location.hash
  let m = h.match(/^#\/([abc])\/(\d{1,2})/)
  if (m) return { set: m[1], no: m[2].padStart(2, '0') }
  m = h.match(/^#\/?([abc])$/)
  if (m) return { set: m[1], no: null }
  m = h.match(/^#\/(\d{1,2})/)
  if (m) return { set: 'a', no: m[1].padStart(2, '0') }
  return null
}

function route() {
  const r = parseHash()
  const detail = !!(r && r.no)
  vg.classList.toggle('on', !detail)
  vd.classList.toggle('on', detail)
  if (detail) openDetail(r.set, r.no)
  else {
    if (r && r.set) gallerySet = r.set
    renderGrid()
    document.title = 'motion-lab · 108 组 UI 交互动效'
  }
  window.scrollTo(0, 0)
}
window.addEventListener('hashchange', route)
route()

tabsEl.addEventListener('click', (e) => {
  const b = e.target.closest('button')
  if (!b) return
  gallerySet = b.dataset.s
  renderGrid()
  if (location.hash && location.hash !== '#') location.hash = '#/' + b.dataset.s
})

grid.addEventListener('click', (e) => {
  const card = e.target.closest('.card')
  if (card) location.hash = '#/' + gallerySet + '/' + card.dataset.n
})
document.getElementById('backHome').addEventListener('click', (e) => {
  e.preventDefault()
  location.hash = ''
})

const idxOf = (no) => curSet.demos.findIndex((d) => d.no === no)
const step = (k) => {
  const arr = curSet.demos
  const d = arr[(k + arr.length) % arr.length]
  location.hash = '#/' + curSet.id + '/' + d.no
}
document.getElementById('navPrev').addEventListener('click', (e) => {
  e.preventDefault()
  step(idxOf(curDemo.no) - 1)
})
document.getElementById('navNext').addEventListener('click', (e) => {
  e.preventDefault()
  step(idxOf(curDemo.no) + 1)
})
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (drawer.classList.contains('on')) return closeSource()
    if (location.hash) {
      location.hash = ''
      return
    }
  }
  if (!location.hash || !curDemo) return
  const i = idxOf(curDemo.no)
  if (e.key === 'ArrowRight') step(i + 1)
  if (e.key === 'ArrowLeft') step(i - 1)
})
