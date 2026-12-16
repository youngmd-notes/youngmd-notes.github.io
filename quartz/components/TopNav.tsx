import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { resolveRelative, FullSlug } from "../util/path"
import { classNames } from "../util/lang"
import styles from "./styles/topnav.scss"

// 頂端「筆記分類」導覽列：所有分類一排排開，目前所在分類亮起來
const CATEGORIES: [string, string, string][] = [
  ["nephrology", "💧", "腎臟"],
  ["cardiology", "❤️", "心臟"],
  ["pulmonology", "🫁", "胸腔"],
  ["infectious-disease", "🦠", "感染"],
  ["gastroenterology", "🩺", "腸胃肝膽"],
  ["endocrinology", "🦋", "內分泌"],
  ["hematology-oncology", "🩸", "血液腫瘤"],
  ["neurology", "🧠", "神經"],
  ["critical-care", "🏥", "重症"],
  ["emergency-medicine", "🚑", "急診"],
  ["pharmacology", "💊", "藥物"],
  ["teaching", "🎓", "教學"],
  ["trinetx", "📊", "TriNetX"],
  ["nejm-cases", "📰", "NEJM"],
  ["pocket-medicine", "📕", "小麻"],
  ["approach", "🧭", "Approach"],
]

const TopNav: QuartzComponent = ({ displayClass, fileData }: QuartzComponentProps) => {
  const slug = fileData.slug as FullSlug
  const top = slug.split("/")[0]
  return (
    <nav class={classNames(displayClass, "topnav")} aria-label="筆記分類">
      <ul>
        {CATEGORIES.map(([cat, icon, name]) => (
          <li>
            <a
              href={resolveRelative(slug, `${cat}/index` as FullSlug)}
              class={top === cat ? "active" : ""}
              aria-current={top === cat ? "page" : undefined}
            >
              <span class="tn-icon" aria-hidden="true">
                {icon}
              </span>
              {name}
            </a>
          </li>
        ))}
        <li class="tn-exam">
          <a
            href={resolveRelative(slug, "exam-index" as FullSlug)}
            class={slug === "exam-index" ? "active" : ""}
          >
            <span class="tn-icon" aria-hidden="true">
              🎯
            </span>
            考點總覽
          </a>
        </li>
      </ul>
    </nav>
  )
}

TopNav.css = styles

export default (() => TopNav) satisfies QuartzComponentConstructor
