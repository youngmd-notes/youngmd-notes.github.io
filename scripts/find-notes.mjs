// 在所有筆記中找出和問題最相關的幾篇，給「查筆記」用（Claude 回答 Young 的問題前先跑這支）
// 用法：
//   node scripts/find-notes.mjs AF RVR rate control      → 列出最相關的 8 篇與命中的段落標題、行號
//   node scripts/find-notes.mjs --top 15 hyponatremia    → 改變列出的篇數
//   node scripts/find-notes.mjs --index                  → 印出全站索引（每篇一行：路徑｜標題｜別名｜標籤）
// 關鍵字不分大小寫；中英文都可以，多個關鍵字用空白分開。
import fs from "node:fs"
import path from "node:path"

const CONTENT = "content"
const SITE = "https://youngmd-notes.github.io"
const SKIP = new Set(["templates"])

const args = process.argv.slice(2)
let top = 8
let indexMode = false
const terms = []
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--index") indexMode = true
  else if (args[i] === "--top") top = Number(args[++i]) || top
  else terms.push(args[i].toLowerCase())
}
if (!indexMode && terms.length === 0) {
  console.error("用法：node scripts/find-notes.mjs [--top N] 關鍵字…　或　--index")
  process.exit(1)
}

const files = []
const walk = (dir) => {
  for (const f of fs.readdirSync(dir).sort()) {
    const full = path.join(dir, f)
    if (fs.statSync(full).isDirectory()) {
      if (dir === CONTENT && SKIP.has(f)) continue
      walk(full)
    } else if (f.endsWith(".md")) files.push(full)
  }
}
walk(CONTENT)

const parse = (file) => {
  const text = fs.readFileSync(file, "utf8")
  const fm = text.match(/^---\n([\s\S]*?)\n---/)
  const head = fm ? fm[1] : ""
  const title = head.match(/^title:\s*(.+)$/m)?.[1].trim().replace(/^["']|["']$/g, "") ?? ""
  const list = (key) => {
    const m = head.match(new RegExp(`^${key}:\\s*\\n((?:\\s+-\\s.*\\n?)+)`, "m"))
    return m ? m[1].split("\n").map((l) => l.replace(/^\s+-\s*/, "").trim()).filter(Boolean) : []
  }
  const rel = path.relative(CONTENT, file).replace(/\\/g, "/")
  const slug = rel.replace(/\.md$/, "").replace(/(^|\/)index$/, "$1")
  return {
    file: `content/${rel}`,
    url: `${SITE}/${slug}`,
    title,
    aliases: list("aliases"),
    tags: list("tags"),
    lines: text.split("\n"),
  }
}

const notes = files.map(parse)

if (indexMode) {
  for (const n of notes)
    console.log(`${n.file}｜${n.title}｜${n.aliases.join("、")}｜${n.tags.join("、")}`)
  console.error(`共 ${notes.length} 篇`)
  process.exit(0)
}

const count = (hay, needle) => {
  let c = 0
  let i = hay.indexOf(needle)
  while (i !== -1) {
    c++
    i = hay.indexOf(needle, i + needle.length)
  }
  return c
}

const results = []
for (const n of notes) {
  const titleL = n.title.toLowerCase()
  const metaL = [...n.aliases, ...n.tags, n.file].join(" ").toLowerCase()
  let score = 0
  let matched = 0
  const sections = new Map() // 段落標題 → { line, hits }
  for (const t of terms) {
    let s = count(titleL, t) * 20 + count(metaL, t) * 10
    let heading = "（開頭）"
    let headingLine = 1
    n.lines.forEach((line, idx) => {
      const h = line.match(/^#{2,4}\s+(.+)/)
      if (h) {
        heading = h[1].trim()
        headingLine = idx + 1
      }
      const c = count(line.toLowerCase(), t)
      if (!c) return
      s += h ? c * 5 : Math.min(c, 3)
      const sec = sections.get(heading) ?? { line: headingLine, hits: 0 }
      sec.hits += c
      sections.set(heading, sec)
    })
    if (s > 0) matched++
    score += s
  }
  if (!score) continue
  // 同時命中多個關鍵字的筆記排前面
  score *= 1 + (matched - 1) * 1.5
  results.push({ n, score, matched, sections })
}

results.sort((a, b) => b.score - a.score)
if (!results.length) {
  console.log("找不到相關筆記。換個關鍵字（英文術語、縮寫、中文名稱都試試），或用 --index 看全站清單。")
  process.exit(0)
}

for (const r of results.slice(0, top)) {
  console.log(`\n■ ${r.n.title}　（命中 ${r.matched}/${terms.length} 個關鍵字）`)
  console.log(`  檔案：${r.n.file}`)
  console.log(`  網址：${r.n.url}`)
  const secs = [...r.sections.entries()].sort((a, b) => b[1].hits - a[1].hits).slice(0, 6)
  for (const [name, s] of secs) console.log(`  · 第 ${s.line} 行｜${name}（${s.hits}）`)
}
console.log(`\n共 ${results.length} 篇命中，列出前 ${Math.min(top, results.length)} 篇。`)
