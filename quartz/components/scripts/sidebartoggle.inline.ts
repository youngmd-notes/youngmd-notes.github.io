// 左右側欄收合：狀態存 localStorage，頁面載入前先套用，避免閃一下
const SB_KEY = { left: "sb-hide-left", right: "sb-hide-right" } as const
type Side = keyof typeof SB_KEY

function sbRead(side: Side): boolean {
  try {
    return localStorage.getItem(SB_KEY[side]) === "1"
  } catch {
    return false
  }
}

function sbApply(side: Side, hidden: boolean) {
  const attr = `data-hide-${side}`
  if (hidden) document.documentElement.setAttribute(attr, "1")
  else document.documentElement.removeAttribute(attr)
}

sbApply("left", sbRead("left"))
sbApply("right", sbRead("right"))

function sbLabel(btn: HTMLElement, side: Side, hidden: boolean) {
  const name = side === "left" ? "左欄" : "右欄"
  const text = hidden ? `展開${name}` : `收起${name}`
  btn.title = text
  btn.setAttribute("aria-label", text)
  btn.setAttribute("aria-expanded", hidden ? "false" : "true")
}

document.addEventListener("nav", () => {
  const box = document.querySelector(".sb-toggles") as HTMLElement | null
  const center = document.querySelector(".page > #quartz-body > .center") as HTMLElement | null
  if (!box || !center) return
  // 移到中間欄最上面，讓按鈕能 sticky 跟著捲動
  if (box.parentElement !== center) center.insertBefore(box, center.firstChild)

  for (const btn of Array.from(box.querySelectorAll<HTMLElement>(".sb-toggle"))) {
    const side = btn.dataset.side as Side
    sbLabel(btn, side, sbRead(side))
    const onClick = () => {
      const hidden = !document.documentElement.hasAttribute(`data-hide-${side}`)
      sbApply(side, hidden)
      sbLabel(btn, side, hidden)
      try {
        localStorage.setItem(SB_KEY[side], hidden ? "1" : "0")
      } catch {}
      // 讓圖譜、表格等依寬度重新排版
      window.dispatchEvent(new Event("resize"))
    }
    btn.addEventListener("click", onClick)
    window.addCleanup(() => btn.removeEventListener("click", onClick))
  }
})
