// @ts-ignore
import script from "./scripts/sidebartoggle.inline"
import styles from "./styles/sidebartoggle.scss"
import { QuartzComponent, QuartzComponentConstructor } from "./types"

// 左右側欄收合按鈕：收起後中間內容變寬；狀態記在 localStorage
const SidebarToggle: QuartzComponent = () => {
  return (
    <div class="sb-toggles">
      <button class="sb-toggle sb-left" type="button" data-side="left" title="收起左欄" aria-label="收起左欄">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m15 6-6 6 6 6" />
        </svg>
      </button>
      <button class="sb-toggle sb-right" type="button" data-side="right" title="收起右欄" aria-label="收起右欄">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m9 6 6 6-6 6" />
        </svg>
      </button>
    </div>
  )
}

SidebarToggle.beforeDOMLoaded = script
SidebarToggle.css = styles

export default (() => SidebarToggle) satisfies QuartzComponentConstructor
