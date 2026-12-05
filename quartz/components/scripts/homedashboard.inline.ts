// 首頁大搜尋框：點了就打開網站內建搜尋
document.addEventListener("nav", () => {
  const box = document.querySelector(".home-dash .hd-search") as HTMLElement | null
  if (!box) return
  const open = () =>
    (document.querySelector(".search .search-button") as HTMLElement | null)?.click()
  box.addEventListener("click", open)
  window.addCleanup(() => box.removeEventListener("click", open))
})
