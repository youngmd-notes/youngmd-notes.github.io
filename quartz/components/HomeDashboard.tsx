import fs from "fs"
import path from "path"
import { slug as slugAnchor } from "github-slugger"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { resolveRelative, FullSlug } from "../util/path"
import { classNames } from "../util/lang"
// @ts-ignore
import script from "./scripts/homedashboard.inline"
import styles from "./styles/homedashboard.scss"

// 首頁儀表板：搜尋、統計、最近更新、值班快速入口、分類卡片、最常考考點（建置時自動產生）
const CATEGORIES: [string, string, string][] = [
  ["nephrology", "💧", "腎臟科"],
  ["cardiology", "❤️", "心臟科"],
  ["pulmonology", "🫁", "胸腔科"],
  ["infectious-disease", "🦠", "感染科"],
  ["gastroenterology", "🩺", "腸胃肝膽科"],
  ["endocrinology", "🦋", "內分泌科"],
  ["hematology-oncology", "🩸", "血液腫瘤科"],
  ["neurology", "🧠", "神經科"],
  ["critical-care", "🏥", "重症醫學"],
  ["emergency-medicine", "🚑", "急診醫學"],
  ["pharmacology", "💊", "藥物"],
  ["teaching", "🎓", "教學資源"],
  ["trinetx", "📊", "TriNetX 研究"],
  ["nejm-cases", "📰", "NEJM 個案分享"],
  ["pocket-medicine", "📕", "小麻 Pocket Medicine"],
  ["approach", "🧭", "Approach 大全"],
]
const ICON: Record<string, string> = Object.fromEntries(CATEGORIES.map(([c, i]) => [c, i]))

// 值班快速入口（要增減就改這裡）
const ONCALL: [string, string][] = [
  ["emergency-medicine/ed-survival/index", "急診生存"],
  ["emergency-medicine/obgyn-emergencies/index", "婦產科急診"],
  ["emergency-medicine/neuro-emergencies/index", "神經科急診"],
  ["emergency-medicine/cardiac-rhythm/index", "心律不整"],
  ["cardiology/resuscitation-aha-2025/index", "CPR／ACLS"],
  ["cardiology/acs-esc-2023/index", "ACS"],
  ["cardiology/atrial-fibrillation/index", "AF"],
  ["cardiology/heart-failure-esc-2026/index", "急性心衰竭"],
  ["cardiology/pulmonary-embolism-esc/index", "PE"],
  ["gastroenterology/upper-gi-bleeding-acg/index", "UGIB"],
  ["gastroenterology/acute-pancreatitis", "胰臟炎"],
  ["nephrology/hyponatremia", "低血鈉"],
  ["endocrinology/dka-hhs", "DKA／HHS"],
  ["neurology/seizure-management", "Seizure"],
  ["critical-care/ventilator-troubleshooting", "呼吸器 alarm"],
  ["emergency-medicine/poisoning-general-management", "中毒"],
  ["critical-care/ards", "ARDS"],
  ["critical-care/icu-sedation", "ICU 鎮靜"],
  ["critical-care/aortic-dissection", "主動脈剝離"],
  ["critical-care/massive-hemoptysis", "大量咳血"],
  ["infectious-disease/pneumonia/index", "肺炎"],
]

const isNote = (s: string) =>
  !s.startsWith("templates/") &&
  !s.startsWith("tags/") &&
  s !== "index" &&
  s !== "exam-index" &&
  s !== "404" &&
  !/^[^/]+\/index$/.test(s)

type ExamRow = { topic: string; target: string; count: number; note?: string }
function readExamIndex(): { total: string | null; rows: ExamRow[] } {
  try {
    const t = fs.readFileSync(path.join("content", "exam-index.md"), "utf8")
    const total = t.match(/共整理 \*\*(\d+) 次考題\*\*/)?.[1] ?? null
    const rows: ExamRow[] = []
    const sec = t.split("## 最常考的考點")[1] ?? ""
    for (const line of sec.split("\n")) {
      if (line.startsWith("## ")) break
      const m = line.match(/^\| \[\[([^\]#]+)#([^\]\\|]+)\\?\|([^\]]+)\]\] \| .*? \| (\d+) \|/)
      if (m) rows.push({ target: `${m[1]}#${slugAnchor(m[2])}`, topic: m[3], count: Number(m[4]) })
      if (rows.length >= 6) break
    }
    return { total, rows }
  } catch {
    return { total: null, rows: [] }
  }
}

const HomeDashboard: QuartzComponent = ({
  displayClass,
  fileData,
  allFiles,
}: QuartzComponentProps) => {
  const here = fileData.slug as FullSlug
  const notes = allFiles.filter((f) => f.slug && isNote(f.slug))
  const slugs = new Set(allFiles.map((f) => f.slug))
  const { total, rows } = readExamIndex()
  const zhOf = (title?: string) => (title ?? "").split(/\s+(?=[A-Za-z(])/)[0]
  for (const r of rows) {
    const noteSlug = r.target.split("#")[0]
    const note = allFiles.find((f) => f.slug === noteSlug)
    const parent = noteSlug.includes("/")
      ? allFiles.find((f) => f.slug === noteSlug.replace(/\/[^/]+$/, "/index"))
      : undefined
    const useParent = /exam$/.test(noteSlug) && parent
    r.note = zhOf((useParent ? parent : note)?.frontmatter?.title as string | undefined)
  }

  const time = (f: (typeof allFiles)[number]) =>
    new Date((f.dates?.modified ?? f.dates?.created ?? 0) as any).getTime()
  const recent = [...notes].sort((a, b) => time(b) - time(a)).slice(0, 8)
  // 本週更新（用 git 的最後修改時間；新增日期在 CI 上不可靠）
  const weekAgo = Date.now() - 7 * 864e5
  const updatedThisWeek = notes.filter((f) => time(f) > weekAgo).length
  const md = (f: (typeof allFiles)[number]) => {
    const d = new Date((f.dates?.modified ?? f.dates?.created ?? 0) as any)
    return `${d.getMonth() + 1}/${String(d.getDate()).padStart(2, "0")}`
  }

  return (
    <div class={classNames(displayClass, "home-dash")}>
      <p class="hd-lead">我的內科學習筆記：臨床常用的疾病、藥物與教學資源，持續更新中。</p>
      <div class="hd-stats">
        <span>
          <b>{notes.length}</b> 篇筆記
        </span>
        {total && (
          <span>
            <b>{total}</b> 次內專考題
          </span>
        )}
        {updatedThisWeek > 0 && (
          <span>
            本週更新 <b>{updatedThisWeek}</b> 篇
          </span>
        )}
      </div>
      <button class="hd-search" type="button" aria-label="搜尋">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7"></circle>
          <path d="m20 20-3.5-3.5"></path>
        </svg>
        搜尋疾病、藥物、考點…
        <kbd>Ctrl K</kbd>
      </button>

      <div class="hd-two">
        <section class="hd-card">
          <h3>🆕 最近更新</h3>
          <ul class="hd-recent">
            {recent.map((f) => (
              <li>
                <a href={resolveRelative(here, f.slug!)}>
                  <span class="hd-ic">{ICON[f.slug!.split("/")[0]] ?? "📄"}</span>
                  <span class="hd-t">{f.frontmatter?.title}</span>
                </a>
                <span class="hd-date">{md(f)}</span>
              </li>
            ))}
          </ul>
        </section>
        <section class="hd-card">
          <h3>🚨 值班快速入口</h3>
          <div class="hd-chips">
            {ONCALL.filter(([s]) => slugs.has(s as FullSlug)).map(([s, label]) => (
              <a href={resolveRelative(here, s as FullSlug)}>
                <span class="hd-ic">{ICON[s.split("/")[0]]}</span>
                {label}
              </a>
            ))}
          </div>
        </section>
      </div>

      <section>
        <h3 class="hd-h">📂 筆記分類</h3>
        <div class="hd-cats">
          {CATEGORIES.map(([cat, icon, name]) => {
            const idx = allFiles.find((f) => f.slug === `${cat}/index`)
            const n = notes.filter((f) => f.slug!.startsWith(cat + "/")).length
            const desc = (idx?.frontmatter?.description as string | undefined) ?? ""
            return (
              <a class="hd-cat" href={resolveRelative(here, `${cat}/index` as FullSlug)}>
                <div class="hd-cat-top">
                  <span class="hd-ic">{icon}</span>
                  <b>{name}</b>
                  <span class="hd-n">{n} 篇</span>
                </div>
                {desc && <div class="hd-desc">{desc}</div>}
              </a>
            )
          })}
        </div>
      </section>

      {rows.length > 0 && (
        <section class="hd-card">
          <h3>🎯 最常考的考點</h3>
          <ol class="hd-exam">
            {rows.map((r) => (
              <li>
                {r.note && <span class="hd-from">{r.note}</span>}
                <a
                  href={
                    resolveRelative(here, r.target.split("#")[0] as FullSlug) +
                    "#" +
                    r.target.split("#")[1]
                  }
                >
                  {r.topic}
                </a>
                <span class="hd-cnt">{r.count} 次</span>
              </li>
            ))}
          </ol>
          <a class="hd-more" href={resolveRelative(here, "exam-index" as FullSlug)}>
            看全部考點 →
          </a>
        </section>
      )}
    </div>
  )
}

HomeDashboard.css = styles
HomeDashboard.afterDOMLoaded = script

export default (() => HomeDashboard) satisfies QuartzComponentConstructor
