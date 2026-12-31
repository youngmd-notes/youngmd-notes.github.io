# 內科筆記網站：給 Claude 的工作規則

這個 repo 是 Young（內科住院醫師）的個人醫學筆記網站，使用 **Quartz 4** 建置，網址是 https://youngmd-notes.github.io 。
Young 會用自然語言下指令（例如「新增一篇 SIADH 筆記」），由 Claude 直接修改並上線。

## 發佈方式

- **直接推送到 `main`**，不需要開 PR（Young 選擇直接上線）
- 推送後 GitHub Actions 會自動建置並部署，約 1–2 分鐘後網站更新
- 推送前先執行 `npm ci`（若尚未安裝）和 `npx quartz build`，確認沒有錯誤
- commit 訊息用繁體中文，簡短說明改了什麼
- 完成後告訴 Young 改了哪些筆記，以及網址

## 檔案結構

- 所有筆記都在 `content/` 裡
- 分類資料夾（資料夾名稱 = 網址，用英文小寫加連字號）：

| 資料夾 | 分類 |
| --- | --- |
| `nephrology` | 腎臟科 |
| `cardiology` | 心臟科 |
| `pulmonology` | 胸腔科 |
| `infectious-disease` | 感染科 |
| `gastroenterology` | 腸胃肝膽科 |
| `endocrinology` | 內分泌科 |
| `hematology-oncology` | 血液腫瘤科 |
| `neurology` | 神經科 |
| `critical-care` | 重症醫學 |
| `emergency-medicine` | 急診醫學 |
| `pharmacology` | 藥物 |
| `teaching` | 教學資源 |
| `trinetx` | TriNetX 研究（競賽準備、研究設計） |
| `nejm-cases` | NEJM 個案分享（獨立專區，見下方） |
| `pocket-medicine` | 小麻 Pocket Medicine（獨立專區，依原書逐章整理） |
| `approach` | Approach 大全（獨立專區，依主訴整理 Harrison Cardinal Manifestations 系列的 approach 小筆記，一個主訴一篇） |

- 每個分類資料夾有一個 `index.md`，設定分類的顯示名稱
- 新增分類時：建立資料夾和 `index.md`（frontmatter 寫 `description`，首頁分類卡片會顯示），並把資料夾名稱加進：
  - `quartz.layout.ts` 裡 Explorer 的 `order` 陣列（兩處都要改）
  - `quartz/components/TopNav.tsx`（頂端分類列）與 `quartz/components/HomeDashboard.tsx`（首頁分類卡片）的 `CATEGORIES`
  - `quartz/styles/custom.scss` 的 `$cat-icons`（左側欄圖示）
  - 本檔的表格
- **首頁**（`content/index.md`）的統計、最近更新、分類卡片、最常考考點都由 `HomeDashboard` 在建置時自動產生，不要手動加分類表格；「值班快速入口」清單在 `HomeDashboard.tsx` 的 `ONCALL`
- `content/templates/` 是筆記模板，不會出現在網站上
- **大主題分篇**：同一主題分成多篇時，在分類下建子資料夾（例如 `cardiology/atrial-fibrillation/`），`index.md` 當主題總覽頁（`cssclasses: [hide-listing]` 隱藏自動清單，用 `.af-cards` 卡片連到各分篇），分篇放在同一資料夾；左側選單會自動變成「分類 → 主題 → 分篇」三層
  - 搬移既有筆記時，在 aliases 加上舊網址（例如 `cardiology/舊檔名`），舊連結會自動轉址
  - 子資料夾內的筆記互相連結時，**一律寫完整路徑**（例如 `[[cardiology/atrial-fibrillation/af-esc-2024-2-anticoagulation|…]]`）：舊網址 alias 會讓只寫檔名的連結變得有歧義，導向不存在的頁面
  - 主題的內專考點可另開一篇分篇（例如 `atrial-fibrillation/af-exam.md`），每組考點加「📖 對照」連到相關指引圖表

## 筆記格式規則

- **檔名**：英文小寫加連字號，例如 `acute-kidney-injury.md`
- **title**：`中文名稱 English Name`，例如 `急性腎損傷 Acute Kidney Injury`
- 新的疾病筆記依照 `content/templates/disease-note.md` 的架構
- 一開頭放 `> [!abstract] 一句話重點`，內容**分行條列**（每點一個重點，相關的細項用縮排子項目或編號步驟），不要寫成一整段長句
- 用提示框標示重點：`> [!tip] Pearl`、`> [!warning] Pitfall`、`> [!danger]`（劑量上限等關鍵安全資訊）
- **螢光筆重點**：用 `==文字==` 標出最該記住的內容（安全上限與致命錯誤、治療順序與關鍵劑量、常見陷阱、內專反覆考的點），一篇約 5–20 處，不要整段塗滿
  - 語法只認純文字：要粗體就寫 `**==文字==**`（粗體在外），不要寫 `==**文字**==`；螢光筆內不可含 `=`
- 鑑別診斷、治療比較盡量用表格；診斷流程可用 Mermaid flowchart
- **臨床計算機**：電解質、酸鹼相關筆記可放 `<div class="calc" data-title="標題"></div>`，自動產生計算機（校正血鈉、effective／total osmolality、osmolal gap、AG、白蛋白校正 AG、delta ratio、Winter）；可加 `data-example="na=151,glu=525,bun=62"` 預先帶入考題數值（欄位：na、cl、hco3、glu、bun、alb、mosm、pco2）
- 醫學名詞保留英文，說明用繁體中文：疾病、症狀徵象、檢查、檢驗異常、病理名詞一律用英文（例如 immunosuppression、new-onset seizure、focal neurologic deficit、mass effect、LP、CSF、ring enhancement、hepatosplenomegaly），推理與解釋的句子用中文；目標像「CT 顯示 ring enhancement＋大量 edema → 指向 abscess」，不要整串中文術語，也不要中英重複
- 用 `[[檔名]]` 連結相關筆記；新增筆記時，也要回頭在相關的舊筆記加上連結
- 結尾附上「相關筆記」和「參考資料」（作者、標題、期刊、年份）

## 醫學內容規則

- 內容必須正確，以主要指引或權威文獻為依據；不確定的數值要查證，不可憑記憶亂寫
- 藥物劑量要寫清楚單位、途徑、頻率，必要時註明腎功能調整
- **絕對不可以放任何病人可辨識資訊**（姓名、病歷號、日期、照片、罕見病況組合）。Young 提供的病例內容若含這類資訊，要先去識別化，並提醒他
- 這是公開網站，任何人都看得到

## 寫作方式（Young 多次要求，不用再提醒）

- **連貫的推理，不要碎片**：依「機轉 → 診斷 → 治療」把前因後果寫出來，讓人讀完知道為什麼這樣做；不要只堆簡短片語，也不要同一件事在多處重複
- **縮寫第一次出現就定義**：筆記開頭先交代會用到的名詞與縮寫（例如 AVS、EVS），之後才使用
- **急性期用藥一次寫完整**：藥名、劑量、途徑、頻率、最大劑量（含 mannitol、hypertonic saline 這類），集中在一處，不要讓讀者到處拼湊
- **總綱（主題總覽）是值班決策流程圖**：比照心臟科筆記的總綱，值班時看一眼就能做決定；並把站上相關舊筆記的決策思路併進來（例如把 AF 筆記的抗凝判斷併入抗心律不整藥總綱）
- **教科書章節合成**：重點是內容本身，整理成第一線可用的清楚思路；裁切原圖是輔助，不能只做裁圖
- **Paper／指引合成**：原文 Table／Figure 的私人原圖（`orig-fig`）與 `## 🎯 內專考點` 都要一併完成，不必等 Young 開口
- **Approach 大全**（`content/approach/`）：名詞先定義 → 逐步推理 → 自己畫的分步示意圖（檢查手法要寫到可以當晚用在病人身上）；新章節比照 `dizziness.md` 的模式
- **急診生存**（`emergency-medicine/ed-survival/`）：Young 是急診新手，內容要手機上值班可用；他新上傳的檔案以節錄原圖為主（含院內系統操作截圖頁），做法比照該資料夾現有筆記
- **離線版**：Young 說要搭飛機或要離線看時，把指定筆記輸出成手機版面的 PDF，折疊的答案全部展開

## 醫院實際環境（筆記要寫他真的會用到的）

所有值班流程與處置，**以 Young 醫院實際有的設備與藥物為主**；指引提到但院內沒有的，放在後面並註明「院內無」。

- **呼吸器**：SERVO-i，只用 Pressure control（PC）與 PS，完全不用 Volume control；PC 以 Ti（秒）設定，I:E 只是顯示結果。呼吸器與 ICU 筆記一律從 PC 的角度寫
- **抗心律不整藥（院內有）**：IV esmolol 或 landiolol、口服 propafenone／flecainide、IV isoproterenol；IV procainamide 院內無
- 之後 Young 提到院內有或沒有的藥物、設備，**直接補進這一節**，再回頭修正受影響的筆記

## 更新紀錄

- 每次新增或修改筆記，在 `CHANGELOG.md` 最上方加一行：日期、哪篇筆記、改了什麼
- **只要動到劑量、上限或治療順序，一定寫出改前與改後的數值及依據來源**，讓 Young 之後能追查

## 查筆記（Young 問任何臨床問題，一律先查）

- **Young 2026-12-31 指定**：臨床問題（診斷、處置、用藥劑量、值班怎麼辦）不必他說「查筆記」，一律先搜筆記；筆記沒有的再由 Claude 依主要指引補充（數值查證、註明來源），不用先問
- 先跑 `node scripts/find-notes.mjs 關鍵字…`（英文術語、縮寫、中文名稱都試），它會列出最相關的筆記與命中的段落行號；再去讀那些段落，不要只憑檔名猜
- **答案以筆記內容為準**，每個重點後面附該筆記的網址，讓 Young 能點進去看全文
- 筆記沒寫到的部分要**明講「筆記沒有這段」**，可以另外補充，但要和筆記內容分開標示，不可混在一起當成筆記說的
- 發現筆記之間互相矛盾、或內容已被新版指引取代，直接告訴 Young，問他要不要更新

## 用 Paper 或 Textbook 合成筆記

Young 會提供 paper、指引或 textbook 內容，請 Claude 讀取後整理成筆記：

- **主要來源：私人 repo `youngmd-notes/notes-sources`**，依分類資料夾（腎臟科、心臟科……）存放 PDF。Young 說「讀參考資料裡的 XX」時，就到這裡找（先連上這個 repo）
- 也可能直接在對話中上傳檔案

### 寫或更新任何筆記時的固定流程（Young 不用特別提醒）

1. **先查參考資料庫**：連上 `notes-sources`，到對應分類資料夾找相關 PDF（也看檔名、其他資料夾是否有相關章節）。有就以它為**主要依據**；Young 在對話中上傳的檔案同樣優先
2. **沒有或不夠時，上網補充**：找主要指引或權威文獻（學會指引、Diabetes Care、NEJM、UpToDate 引用的原始文獻等），數值一定查證原文，不可憑記憶；在「參考資料」註明來源
3. **說法不同時**：以參考資料庫的內容為準，照實呈現，不另外比對統一
4. **有更新版本的指引就直接更新**（Young 2026-11 指定，不用再問）：參考資料庫的來源（例如 textbook 或舊版指引）若有內容已被**更新版本的學會指引**或 FDA 新核准取代，**直接在筆記中改成新版建議**：
   - 用 `> [!info] 🆕 新版指引（指引名稱 年份）` 提示框寫出新建議，放在被取代的段落旁邊；一句話重點、決策圖也要改成新版
   - 原書內容保留，被取代的句子後面加「（原書；已更新，見下方 🆕）」
   - 新指引的數值一定查證（學會官網、期刊、FDA），在「參考資料」列出新指引
   - 完成時告訴 Young 改了哪些地方、依據哪些新指引
5. **最後補內專考點**：照下方「內專考古題」規則；若當下無法連到 Young 筆電的瀏覽器，在 `## 🎯 內專考點` 寫一行「待補」，並告訴 Young
6. 完成時告訴 Young 這篇用了哪些來源（參考資料庫的哪個檔案、哪些網路來源）


- **用自己的話重新整理**，不可以整段照抄原文；表格、流程圖也要重新組織，不可以直接複製原書的圖表
  - 原文的 figure（流程圖、示意圖）要依內容**重新繪製**：用 Mermaid（flowchart、mindmap）或 HTML 圖表，換成自己的版面與配色，標示「依原圖內容重新繪製」；不可貼原圖截圖。療程長短類可用 `.tl` 時間軸樣式（見 AF 指引筆記 Figure 14）
  - **自製 SVG 圖**：`<text>` 的顏色一定要寫成 `style="fill:#xxx"`（不能只寫 `fill="#xxx"` 屬性）：`quartz/styles/base.scss` 對 `text` 元素統一設了 `fill: var(--darkgray)`，會把屬性顏色蓋掉，白字、紅字、綠字都會變成深灰；推送前用瀏覽器截圖確認顏色
  - Mermaid 圖在推送前先用本機 mermaid（與網站同版 11.4.0）渲染驗證，避免網站上出現錯誤框
- **私人原圖（只有 Young 看得到）**：原圖裁切成 PNG 放在私人 repo `notes-sources`（例如 `心臟科/af-originals/`），筆記中在對應的 Table／Figure 標題下放 `<div class="orig-fig" data-src="心臟科/af-originals/figure-03.png" data-label="Figure 3"></div>`（多頁用逗號分隔）。網站只放路徑，圖片由 Young 瀏覽器用他自己的 GitHub 權杖從私人 repo 讀取；**原圖檔案絕對不可放進這個公開 repo**
  - 裁切用 PyMuPDF：figure 以紅色外框＋圖說為範圍；table 以表格儲存格結構＋表註為範圍；逐張目視檢查，跨欄或跨頁的表要分段
- 原文引用每篇最多一句短句（15 字以內），並加上出處
- 「參考資料」寫明來源（作者、標題、期刊或書名、年份、章節）
- **不要把 PDF 或原文檔案放進這個 repo**（公開 repo，有版權問題）
- 如果主題已經有筆記，優先**合併、更新**舊筆記，而不是另開一篇；更新時保留原有內容，標出新增的重點
- 參考資料怎麼寫，筆記就照實呈現；不需要另外和其他來源或考古題比對、統一

## NEJM 個案分享專區（`content/nejm-cases/`）

- 來源：私人 repo `notes-sources` 的 `NEJM cases/` 資料夾（NEJM Evidence Morning Report PDF）
- 專區內再分次專子資料夾（`cardiology`、`pulmonology`、`infectious-disease`、`gastroenterology`、`endocrinology`、`nephrology`、`hematology-oncology`、`rheumatology-immunology`、`neurology`、`dermatology`、`urology`、`obstetrics-gynecology`、`pediatrics`），一個個案一篇
- **筆記名稱 = 最終診斷**（`中文診斷 English Diagnosis`）；檔名用診斷的英文
- frontmatter 必填：`nejm_title`（原文標題）、`nejm_doi`、`nejm_year`、`chief`（病人怎麼來，一句話）、`pivot`（推理轉折點，一句話）、tags 含 `NEJM個案`
- 內容**以作者的推理邏輯為主軸**（依 medical-ddx-reasoning 框架）：個案一覽 → 多個 Checkpoint（每個檢查先寫「為什麼做」，鑑別診斷用 🔴 HIGH／🟠 POSSIBLE／⚪ LOW／❌ RULED OUT／✅ CONFIRMED 標狀態）→ `> [!important] 🔀 轉折點` → 鑑別診斷演變表 → 治療與結果 → `## 🧭 推理全程回顧` 表 → Pearls & Pitfalls → 相關筆記 → 參考資料（附 DOI 與參考資料庫檔名）
- **作者問的三個問題是精髓**：每題做成一個 `> [!question] Q1｜問題` 區塊，依序寫「**作者的用意**」（忠實呈現原文 rationale）→「**為什麼這樣問**」（詳細延伸：機轉、不同答案各指向什麼，盡量用「如果答案是… → 想到…」表格）→「**病人的答案**」→「**→ 推理結果**」（哪些診斷上升、下降）；區塊前用一段話交代問問題時已知的資訊與三題的分工
  - 問題用自己的話忠實改寫，不逐字照抄原文
- 全部用自己的話寫，不放原文、原圖、原表；不需要內專考點區塊
- 總覽頁與各次專目錄頁由 `node scripts/build-nejm-index.mjs` **自動產生**（讀 frontmatter 的 chief、pivot），不要手動編輯；新增個案後執行一次再建置（GitHub Actions 部署時也會自動執行）

## 內專考古題

參考來源：[內專刷題網站](http://imboard.dirty-wolf.com/)，2000 題（104 年起），每題有次專科與主題標籤（例如 `Na-Water`、`AcidBase`、`AKI-Prerenal-ATN`）。

- 讀取方式：用 Young 筆電上的內建瀏覽器打開網站（需先按同意免責聲明），題庫資料在網站載入的 `assets/questions.*.js` 和 `assets/explanations.*.js`，可用 JavaScript 依 `topic` 或關鍵字篩選
- 疾病筆記結尾（「相關筆記」之前）加上 **`## 🎯 內專考點`** 區塊：
  - `> [!example] 出題規律`：一兩句話說明這個主題怎麼考
  - 一行說明題號格式「年份-題號」與刷題網站連結、查詢方式（網站每題沒有獨立網址）
  - 依考點分小標題（`###`），**每一題做成一張「題目重點卡」**，用可折疊的 `> [!note]- 題號｜一句話描述`：
    - **情境**：病人背景與所有關鍵數據（生命徵象、檢驗值），用自己的話條列
    - **問**：問什麼，選項用簡短詞語列出（找錯誤題可逐項標對錯）
    - **答**：正確答案
    - **重點**：為什麼對，以及主要干擾選項為什麼錯（依網站詳解的觀點整理）
  - 內容相同的重複考題合併成一張卡，標題寫兩個題號
  - 最後 `### 模擬題`：1–2 題 **Claude 自己出的模擬題**，用 `> [!question]-` 和巢狀 `> [!success]-` 放答案與詳解
- 重點卡全部用自己的話寫，**不在公開網站放題目原文、選項原文或網站詳解原文**
- 考古題的答案與詳解怎麼寫就照實整理考點，**不需要**和參考資料比對或標出差異
- `content/exam-index.md`（內專考點總覽）由 `node scripts/build-exam-index.mjs` 自動產生，**不要手動編輯**；新增或修改考點後執行一次再建置（GitHub Actions 部署時也會自動執行）
- 考點卡格式要維持 `> [!note]- 題號｜描述`、「**答**：」「**重點**：」開頭，「何者錯誤」題的選項用「→ 對／錯」標示，測驗模式才能正確遮住答案

## 安裝到手機桌面（PWA）

- `quartz/static/manifest.webmanifest`、`quartz/static/icon-*.png`、`content/sw.js` 讓網站可以加到手機桌面；左上「加到桌面」按鈕由 `InstallApp` 元件提供
- `sw.js` 採 network-first：有網路一定抓最新版，沒網路才用看過的頁面；改動 `sw.js` 邏輯時把 `CACHE` 版本號加一

## 本機預覽

```bash
npm ci
npx quartz build --serve   # http://localhost:8080
```
