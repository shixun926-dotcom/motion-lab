/**
 * 生成 docs/preview/{a,b,c}.png —— README 用的三组预览图。
 *
 * 需要本机已装 Edge / Chrome；puppeteer-core 只负责驱动，不下载浏览器。
 * 用法：npm i -D puppeteer-core && node scripts/cover.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import http from 'node:http'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'docs', 'preview')
const PORT = 5179

const CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/microsoft-edge'
].filter(Boolean)

const executablePath = CANDIDATES.find((p) => fs.existsSync(p))
if (!executablePath) {
  console.error('未找到浏览器。请设置 CHROME_PATH 环境变量后重试。')
  process.exit(1)
}

let puppeteer
try {
  ;({ default: puppeteer } = await import('puppeteer-core'))
} catch {
  console.error('缺少依赖。请先运行：npm i -D puppeteer-core')
  process.exit(1)
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
}

const server = http.createServer((req, res) => {
  const url = decodeURIComponent((req.url || '/').split('?')[0].split('#')[0])
  const target = path.join(ROOT, url === '/' ? '/index.html' : url)
  if (!target.startsWith(ROOT) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    res.writeHead(404)
    res.end()
    return
  }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(target)] || 'application/octet-stream' })
  fs.createReadStream(target).pipe(res)
})
await new Promise((r) => server.listen(PORT, r))

fs.mkdirSync(OUT, { recursive: true })

const browser = await puppeteer.launch({ executablePath, headless: 'new', args: ['--no-sandbox'] })
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 980, deviceScaleFactor: 1 })

for (const id of ['a', 'b', 'c']) {
  await page.goto(`http://localhost:${PORT}/index.html#/${id}`, { waitUntil: 'networkidle0' })
  await page.evaluate(() => {
    // 截屏前隐藏动画延迟，避免卡片淡入未完成
    document.querySelectorAll('.card').forEach((c) => (c.style.animation = 'none'))
  })
  await new Promise((r) => setTimeout(r, 450))
  const file = path.join(OUT, `${id}.png`)
  await page.screenshot({ path: file })
  console.log('写入', path.relative(ROOT, file))
}

await browser.close()
server.close()
