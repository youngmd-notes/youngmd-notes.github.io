---
title: 重症社區型肺炎 Severe Community-Acquired Pneumonia
aliases:
  - Severe CAP
  - SCAP
  - Severe community-acquired pneumonia
  - 重症肺炎
  - 嚴重社區型肺炎
  - ICU 肺炎
tags:
  - 重症
  - 感染科
  - 胸腔科
  - 肺炎
  - Hall Principles of Critical Care
---

> [!abstract] 一句話重點
> - **Severe CAP 定義**：**需要呼吸器**或**需要升壓劑的休克**（major criteria），或 **ATS/IDSA minor criteria ≥ 3 項**
> - **Minor criteria**：**==confusion、BUN > 20、RR ≥ 30、雙側浸潤、P/F ≤ 250==**、血小板低、低體溫、白血球低、需大量輸液的低血壓 → **越多項越需要 ICU**；**從病房才轉 ICU 的死亡率比一開始就進 ICU 高**
> - **病原**：**多數找不到**；找到時**最常是病毒**；細菌以 **S. pneumoniae、S. aureus** 最多；**Legionella、GNB** 在重症較多；**抗藥菌很少（< 3%）**
> - **經驗性抗生素**：**==ceftriaxone 2 g IV qd＋azithromycin 500 mg qd==**（或＋levofloxacin 750 mg／moxifloxacin 400 mg qd；**懷疑 TB 先別用 FQ**）；**macrolide 合併**對菌血症肺炎鏈球菌、重症效果較好；劑量與已知病原用藥見下方 **💊 用藥與劑量速查**
> - **==HCAP 已廢除==**：MRSA／Pseudomonas 只在**當地驗證的危險因子**（之前培養長過、90 天內住院＋IV 抗生素）時才經驗性覆蓋，**培養或 PCR 陰性就降階**
> - **Toxin 型 S. aureus**（流感後、壞死或 cavity、咳血、neutropenia、皮疹）→ 加 **clindamycin 或 linezolid**（抑制蛋白合成、抑制毒素）
> - **檢查**：血液培養、**下呼吸道檢體**（插管後盡快 BAL 或 ETA）、**肺炎鏈球菌與 Legionella 尿液抗原**、**病毒 PCR**（流感季必做）；**PCT 不用來決定要不要給抗生素**
> - 🆕 **類固醇**：原書認為有爭議；**ATS 2025、SCCM 2024 建議 severe CAP 給 corticosteroid**（CAPE COD：**hydrocortisone 200 mg/day**，28 天死亡 6.2% vs 11.9%）；**流感肺炎不給**
> - **療程**：達**臨床穩定**即可停，**至少 5 天**；5 天還不穩定 → 找 **empyema、膿瘍、心內膜炎、院內感染**

> [!info] 這篇的來源與讀法
> - **主要來源**：Pickens CI, Wunderink RG, Waterer GW. Chapter 69: Severe Community-Acquired Pneumonia. *Hall, Schmidt and Wood's Principles of Critical Care*, 5th ed（參考資料庫：`重症醫學/Severe CAP.pdf`）
> - 原書依據 **ATS/IDSA 2019 CAP 指引**；之後的新版已用 🆕 標出：
>   - **ATS 2025 CAP 指引**（severe CAP 給類固醇、流感除外；病毒陽性仍給經驗性抗生素；療程）
>   - **SCCM 2024 corticosteroid focused update**、**CAPE COD 2023**
> - **藥物劑量**：原書只列藥名，劑量整合自 **台灣肺炎診治指引 2018**（見 💊 用藥與劑量速查）
> - 和 [[infectious-disease/pneumonia/index|台灣肺炎診治指引]] 分工：那個系列是**台灣 2018 指引**的 CAP、HAP、VAP 全貌（CURB-65 用藥、特殊病原、疫苗）與 36 題內專考點；這篇是 **ICU 層級的 CAP**：誰要進 ICU、重症的病原與檢查、合併治療、類固醇、併發症
> - **怎麼讀**：🔰 重症小白先讀（照著做）→ 🗺️ 總綱（值班一張圖）→ 📚 原書深入（為什麼）

## 🔰 重症小白先讀：肺炎病人越來越喘、血壓往下掉

> [!info] 這段在做什麼
> 把原書整合成一條能照著做的路線。實際藥物與劑量依院內藥典、當地抗藥性與感染科意見調整。

### 先建立兩個觀念

1. **重症 CAP 死於兩件事：呼吸衰竭與休克** → 早點認出「會惡化的人」，**直接進 ICU 比在病房惡化再轉好**（原書：最多一半的 ICU CAP 是從病房轉來，死亡率更高）
2. **重症 CAP 很少是抗藥菌**：經驗性治療仍以 **β-lactam＋macrolide** 為主；廣效藥（anti-MRSA、anti-Pseudomonas）**只在有危險因子時用、培養陰性就降階**——過度廣效（HCAP 時代）反而增加死亡

> [!tip] 一句話版本
> **「數 minor criteria → 抽血培養、拿下呼吸道檢體、驗尿液抗原與病毒 PCR → ceftriaxone＋azithromycin（危險因子才加 MRSA、Pseudomonas）→ 符合嚴重度給 hydrocortisone（流感除外）→ 穩定就停，至少 5 天」**

### 四個問題

<div class="ov">
<div class="ov-head">🧭 重症 CAP 四問：要進 ICU 嗎 → 什麼菌 → 用什麼藥 → 好不起來為什麼</div>
<div class="ov-grid">
<div class="ov-card"><div class="ov-t">① 要進 ICU 嗎？</div><ul><li><b>Major</b>：呼吸器、升壓劑</li><li><b>Minor ≥ 3</b>：confusion、BUN &gt; 20、RR ≥ 30、雙側浸潤、P/F ≤ 250、PLT 低、低體溫、WBC 低、需大量輸液</li><li>其他：lactate、pH &lt; 7.30、Na &lt; 130、低 albumin、WBC &gt; 20k</li></ul></div>
<div class="ov-card"><div class="ov-t">② 什麼菌？</div><ul><li>最常：<b>病毒</b>（流感、RSV、hMPV、COVID）</li><li>細菌：<b>S. pneumoniae、S. aureus</b></li><li>重症較多：<b>Legionella</b>、<b>Klebsiella、E. coli</b></li><li>少見：Pseudomonas（嚴重肺病）、<b>CA-MRSA</b></li><li>台灣：颱風後 <b>melioidosis</b>、TB</li></ul></div>
<div class="ov-card"><div class="ov-t">③ 用什麼藥？</div><ul><li><b>Ceftriaxone＋azithromycin</b></li><li>替代：ceftriaxone＋FQ</li><li>危險因子 → 加 MRSA（linezolid／vancomycin）、Pseudomonas（pip/tazo、cefepime）</li><li>流感 → <b>oseltamivir</b></li><li>🆕 severe CAP → <b>hydrocortisone</b></li></ul></div>
<div class="ov-card"><div class="ov-t">④ 好不起來為什麼？</div><ul><li><b>Empyema</b>、parapneumonic effusion</li><li>肺膿瘍、壞死性肺炎</li><li>心內膜炎、腦膜炎、關節炎</li><li>院內感染、藥物熱</li><li><b>不是肺炎</b>（mimics）、TB、黴菌</li></ul></div>
</div>
</div>

### 🧮 實戰演練：流感季的重症肺炎

> [!info] 虛構病例，自行設計；原書沒有這個病例

> [!example] 情境
> 58 歲男性、**70 kg**，COPD、每天喝酒。發燒 5 天、喘 2 天。到院時意識稍混亂，T 39.1°C、**BP 92/58**、HR 118、**RR 34**、SpO₂ 86%（NRM）。**BUN 32**、Cr 1.6、WBC 3,200、**血小板 96,000**、Na 128、lactate 3.8。CXR：**雙側**浸潤，左下葉 consolidation。

**第 0 分鐘：嚴重度**

- Major criteria：目前還沒插管、還沒用升壓劑
- **Minor criteria**：confusion ✓、BUN > 20 ✓、RR ≥ 30 ✓、雙側浸潤 ✓、P/F 很可能 ≤ 250 ✓、血小板低 ✓、WBC 低 ✓ → **7 項** → **直接進 ICU**
- 其他高風險：lactate 3.8、Na 128
- **WBC 低**在重症 CAP 是壞兆頭（細菌性休克、酒癮、流感後 S. aureus）

**第 15 分鐘：呼吸與循環**

- 氧氣：HFNC 或 NIV 短暫嘗試；**意識不清、休克、分泌物多 → 不要拖，插管**（NIV 失敗也增加吸入風險）
- 多數 CAP 到院時**血容量不足** → **插管前後很容易休克** → 先輸液、準備升壓劑
- 插管後 → 肺保護通氣（見 [[critical-care/ards|ARDS]]）

**第 30 分鐘：檢查（不延誤抗生素）**

- **兩套血液培養**
- **下呼吸道檢體**：插管後**盡快 ETA 或 BAL**（Gram stain、培養、多套 PCR）
- **尿液抗原**：肺炎鏈球菌、**Legionella**（只測 serogroup 1）
- **呼吸道病毒 PCR**：流感季**一定要做**
- 血液：CBC、肝腎、lactate、PCT（可當基準，不用來決定給不給抗生素）

**第 45 分鐘：抗生素**

- **Ceftriaxone 2 g IV qd＋azithromycin 500 mg qd**（劑型依院內藥典；劑量細節見 💊 用藥速查）
- 有沒有要加 MRSA、Pseudomonas？
  - 這個病人：**COPD＋酒癮**是 GNB 風險；沒有之前培養長 MRSA 或 Pseudomonas、近 90 天沒住院打 IV 抗生素 → 原書與 ATS/IDSA：**不常規覆蓋**；但若當地資料支持、或 Gram stain 看到 GNB → 可考慮 anti-pseudomonal β-lactam，等培養降階
- **流感 PCR 陽性** → 加 **oseltamivir**；**流感後**的重症肺炎要想 **S. aureus**（壞死、cavity、咳血）→ 加 **linezolid** 或 vancomycin＋clindamycin

**第 2 小時：類固醇？**

- 🆕 **ATS 2025、SCCM 2024**：severe CAP **建議 corticosteroid**；依 CAPE COD：**hydrocortisone 200 mg/day**（4 或 7 天後減量，總共 8 或 14 天），**24 小時內開始**
- **==流感 PCR 陽性 → 不給==**（ATS 2025 不建議流感肺炎用類固醇；原書：回溯研究預後較差）
- 這個病人流感 PCR 陰性、休克 → 開始 hydrocortisone

**第 3–5 天：降階與療程**

- 痰培養 **S. pneumoniae**、PCR 沒有 MRSA 或 Pseudomonas → **降階**為 ceftriaxone（**菌血症肺炎鏈球菌建議繼續 macrolide 合併**）
- 達**臨床穩定**（退燒、HR、RR、BP、SpO₂、意識、可進食）就停，**至少 5 天**
- 第 5 天還不穩定 → **胸部超音波或 CT 找 empyema**、膿瘍；重新培養

> [!tip] 這個病人教了我們什麼
> 1. **Minor criteria 數一數**：**==≥ 3 項就進 ICU==**，**不要等插管或休克**
> 2. **CAP 病人入院時多半脫水** → 插管前後準備好升壓劑
> 3. **Ceftriaxone＋azithromycin** 是基本盤；廣效藥要有理由、要降階
> 4. 🆕 **Severe CAP 給 hydrocortisone，但流感除外**

### 🩺 每天查房：重症 CAP 五問

| # | 問題 | 看什麼 | 怎麼決定 |
| --- | --- | --- | --- |
| 1 | **病原找到了嗎？** | 血液與下呼吸道培養、**PCR**、尿液抗原、病毒 PCR | 找到 → **換成最窄的藥**（toxin 型例外）；MRSA／Pseudomonas PCR 陰性 → **停廣效藥** |
| 2 | **臨床穩定了嗎？** | T、HR、RR、BP、SpO₂、意識、進食 | 穩定 → 改口服、準備停藥（**至少 5 天**） |
| 3 | **Macrolide 要不要繼續？** | 菌血症肺炎鏈球菌？QTc？ | 菌血症肺炎鏈球菌 → **繼續合併**；非菌血症 → 便宜、毒性低，繼續合理 |
| 4 | **有沒有併發症？** | **肋膜積液**（變多？）、新的發燒、心臟（troponin、心律不整）、AKI | 積液 → **抽**（不能只看大小）；複雜性 → **引流＋tPA/DNase** |
| 5 | **類固醇與藥物副作用？** | 血糖、**vancomycin／pip-tazo 的 AKI**、QTc（macrolide、FQ） | 依副作用調整 |

### 🚑 出狀況怎麼辦

| 狀況 | 先想到 | 怎麼處理 |
| --- | --- | --- |
| **流感後好轉又惡化、雙側 cavity、咳血** | **S. aureus（toxin 型、CA-MRSA）** | **Linezolid** 或 vancomycin＋**clindamycin**；MSSA → cefazolin ± clindamycin |
| **肺炎＋低血鈉、腹瀉、意識改變、β-lactam 無效** | **Legionella** | **FQ**（重症比 macrolide 快）或 azithromycin；尿液抗原（只測 serogroup 1）、PCR |
| **治療 3–5 天仍高燒、積液變多** | **Empyema、complicated parapneumonic effusion** | **胸水抽吸**；複雜性 → **chest tube＋tPA/DNase**；不完全 → 再放管或 **VATS** |
| **插管前後血壓掉** | **低血容量＋正壓通氣**；之後：**acute cor pulmonale**（高 PEEP） | 輸液、升壓劑；高 PEEP 造成的 → echo 看 RV、調整 PEEP |
| **CO₂ 滯留** | 呼吸肌疲乏、septic encephalopathy、COPD、睡眠呼吸中止 | 和嚴重低血氧一樣危險 → NIV 或插管 |
| **BAL neutrophil < 50%** | **不像細菌性肺炎** | 想病毒、HP、eosinophilic pneumonia、出血、organizing pneumonia（見 Table 69-4） |
| **低 PCT 的重症「肺炎」** | **非細菌**或 **CAP mimic** | 重新檢視診斷（Table 69-2） |
| **肺炎住院後胸痛、心律不整、心衰竭** | **急性心臟事件**（肺炎鏈球菌肺炎最多 20%） | ECG、troponin；出院前評估心血管風險 |
| **颱風後、糖尿病、敗血性休克＋肺炎** | **Melioidosis**（B. pseudomallei） | 依當地流行病學經驗覆蓋（ceftazidime 或 carbapenem）；見 [[infectious-disease/pneumonia/pna-4-special-pathogens|特殊病原]] |
| **用 FQ 單獨治療後才發現 TB** | **TB 延遲診斷** | 台灣是 TB 流行區：cavity、慢性病程、移民或高風險 → 痰 AFB、TB PCR |

### 👥 特殊病人速查

| 病人 | 重點 |
| --- | --- |
| **COPD、bronchiectasis** | **Pseudomonas**、H. influenzae、GNB；COPD 是 SCAP 最常見共病（最多一半） |
| **酒癮** | S. pneumoniae、**Klebsiella**、厭氧菌（吸入）；**anaerobic pleuropneumonia**（膿瘍、膿胸） |
| **流感季** | 經驗性 **oseltamivir**；流感後 **S. aureus**；🆕 **流感肺炎不給類固醇** |
| **長期透析、近期住院** | **MRSA** 風險（不是 Pseudomonas）——原書舉例 HCAP 一刀切的問題 |
| **免疫不全** | 廣泛病毒 PCR；BAL 細胞分類可能不典型；想 PCP、黴菌 |
| **插管時吸入** | 小量口咽吸入 → **24 小時 β-lactam** 可降低早期 VAP；大量胃酸吸入 → **pneumonitis（ARDS）**，不一定是感染 |
| **IgG 缺乏** | CAP 常是首發表現 → **IVIG** |

### 💬 護理師常問

> [!question]- 「肺炎病人為什麼要驗尿？」
> - **肺炎鏈球菌與 Legionella 尿液抗原**：和血液、痰培養互補（培養陰性時尿液抗原可能陽性，反之亦然）
> - **Legionella 尿液抗原只測 serogroup 1**，陰性不能完全排除

> [!question]- 「病毒 PCR 陽性了，抗生素可以停嗎？」
> - 原書：目前指引對**已知重症病毒肺炎仍建議經驗性抗生素**；但 COVID 資料顯示插管時合併細菌感染 < 25%，用準確的細菌診斷工具（下呼吸道培養、PCR）陰性時，不給抗生素不會比較差
> - 🆕 ATS 2025：病毒陽性的 CAP 仍**建議經驗性抗菌治療**（條件式），依臨床情境決定；培養與 PCR 陰性時考慮停

> [!question]- 「PCT 很高，要不要升級抗生素？」
> - **不要只看 PCT**：重症病毒肺炎（流感、COVID）PCT 也會高
> - **低 PCT** 在重症病人反而有意義：提示**非細菌**或**不是肺炎**
> - 指引**不建議用 PCT 決定是否開始抗生素**

> [!question]- 「肋膜積液變多，是不是膿胸？」
> - **不一定**：重症病人大量輸液常造成 **transudate** → **要抽**才知道
> - 持續發燒或積液增加 → 一定要評估

### 📝 醫囑範例（依院內藥典、當地抗藥性調整）

> [!example] 範例 A：Severe CAP，無 MRSA／Pseudomonas 危險因子（70 kg，Cr 1.6 → CrCl 約 45）
> - **Ceftriaxone 2 g IV q24h**（不需腎調整）
> - ＋ **azithromycin 500 mg qd**（台灣 2018 指引表列為口服；院內有 IV 劑型可用 IV；QTc 監測）
>   - 或 **clarithromycin 500 mg IV/PO q12h**
>   - 或改合併 **levofloxacin 750 mg IV**：CrCl 20–49 時改 **q48h**（依仿單）；**懷疑 TB 先不用 FQ**
> - 流感季、PCR 陽性：**oseltamivir 75 mg PO/NG bid × 5 天**；CrCl 30–60 → **30 mg bid**
> - 🆕 **Hydrocortisone 200 mg/day IV**（CAPE COD：符合嚴重度 **24 小時內**開始；第 4 天評估，改善 → 共 8 天，未改善 → 7 天全劑量後減量共 14 天），**流感除外**；監測血糖
> - 檢查：血液培養 × 2、**ETA 或 BAL**（Gram stain、培養、多套 PCR）、**尿液肺炎鏈球菌與 Legionella 抗原**、呼吸道病毒 PCR、lactate

> [!example] 範例 B：有 Pseudomonas＋MRSA 危險因子（過去痰培養長過、90 天內住院＋IV 抗生素）
> - **Piperacillin/tazobactam 4.5 g IV q6h**（或 **cefepime 2 g IV q8h**、meropenem 1 g IV q8h）——依腎功能調整
>   - 台灣 2018：可再加 **levofloxacin 750 mg IV qd、ciprofloxacin 400 mg IV q8–12h 或 amikacin 15–20 mg/kg IV qd**，藥敏出來**降成單一有效藥**
> - ＋ **linezolid 600 mg IV q12h**（不需腎調整），或 **vancomycin 15–20 mg/kg IV q8–12h**（依 AUC／trough 調整）
> - ＋ **azithromycin**（覆蓋 Legionella 與免疫調節）
> - **48–72 小時**依培養、MRSA nasal PCR／多套 PCR **降階**

> [!example] 範例 C：流感後壞死性肺炎、疑 toxin 型 S. aureus
> - **Linezolid 600 mg IV q12h**（同時抑制毒素）；或 vancomycin＋**clindamycin 600 mg IV q8h**
> - 培養為 **MSSA** → **cefazolin 2 g IV q8h**（或 oxacillin 2 g IV q4–6h）± clindamycin
> - **Oseltamivir 75 mg bid**；**不給類固醇**（流感）

## 🗺️ 總綱：重症 CAP 值班一張圖

<div class="oncall">
<div class="oc-start">CAP 病人：先算嚴重度（major／minor criteria）、ABC、lactate；<b>休克者 1 小時內給抗生素</b>（SSC），抗生素前抽血液培養，不要為了檢體延誤</div>

<div class="oc-q"><span class="oc-n">1</span><div><span class="oc-qt">要進 ICU 嗎？</span><small>原書 Table 69-5（ATS/IDSA minor criteria）</small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">Major → ICU</span><br/><b>需要呼吸器</b><br/><b>需要升壓劑的休克</b></div>
<div class="oc-box a"><span class="oc-ans">Minor ≥ 3 → ICU</span><br/>Confusion、<b>BUN &gt; 20</b>、<b>RR ≥ 30</b>、雙側浸潤、<b>P/F ≤ 250</b><br/>PLT 低、低體溫、WBC 低、需大量輸液<br/>越多項越危險</div>
<div class="oc-box b"><span class="oc-ans">其他風險訊號</span><br/>Lactate↑、pH &lt; 7.30–7.35<br/>Na &lt; 130、低 albumin<br/>WBC &gt; 20k、低血糖<br/>PSI、CURB-65 是預測死亡，<b>不是</b>判斷 ICU</div>
</div>

<div class="oc-q"><span class="oc-n">2</span><div><span class="oc-qt">送什麼檢查？</span><small>原書；ATS/IDSA 2019</small></div></div>
<div class="oc-split three">
<div class="oc-box b"><span class="oc-ans">一定要</span><br/><b>血液培養</b>（SCAP、要覆蓋 MRSA／Pseudomonas、之前長過、90 天內住院＋IV 抗生素）<br/><b>下呼吸道檢體</b>（插管後盡快）</div>
<div class="oc-box a"><span class="oc-ans">快速診斷</span><br/><b>尿液抗原</b>：肺炎鏈球菌、Legionella（serogroup 1）<br/><b>病毒 PCR</b>：流感季必做、免疫不全做廣泛套組<br/><b>細菌多套 PCR</b>：可排除 MRSA、Pseudomonas → 提早降階；可測 <b>CTX-M（ESBL）</b></div>
<div class="oc-box b"><span class="oc-ans">BAL 細胞分類</span><br/>Neutrophil <b>&gt; 80%</b> → 細菌性肺炎<br/><b>&lt; 50%</b> → 不太像細菌<br/>Lymphocyte、eosinophil 高 → 想病毒、HP、藥物、eosinophilic pneumonia</div>
</div>

<div class="oc-rx">
<div class="oc-rxh">💊 抗生素（依原書 Table 69-6 內容重新整理；🆕 ATS 2025、SCCM 2024）</div>
<div class="oc-rr"><div class="oc-k k-o">標準</div><div class="oc-if"><b>經驗性</b><br/>無抗藥菌危險因子</div><div class="oc-drug"><b>Ceftriaxone 2 g IV qd＋azithromycin 500 mg qd</b>（或 clarithromycin 500 mg q12h）｜替代：ceftriaxone＋<b>levofloxacin 750 mg qd</b> 或 moxifloxacin 400 mg qd（<b>先排除 TB</b>）｜其他 β-lactam：cefotaxime 1–2 g q8h、amox/clav 1.2 g q8h、amp/sulb 1.5–3 g q6h｜有 GNB 風險或最近用過 macrolide → FQ 合併</div></div>
<div class="oc-rr"><div class="oc-k k-r">廣效</div><div class="oc-if"><b>當地驗證的危險因子</b><br/>之前長過、90 天內住院＋IV 抗生素</div><div class="oc-drug"><b>MRSA</b>：<b>linezolid 600 mg q12h</b>、vancomycin 15–20 mg/kg q8–12h（AUC）、teicoplanin｜<b>Pseudomonas</b>：<b>pip/tazo 4.5 g q6h</b>、<b>cefepime 2 g q8h</b>、ceftazidime 2 g q8h、meropenem 1 g q8h（± levofloxacin 750 mg、ciprofloxacin 400 mg q8–12h 或 amikacin 15–20 mg/kg qd）｜<b>培養或 PCR 陰性 → 降階</b>（ICU 本身不是 MRSA 適應症）</div></div>
<div class="oc-rr"><div class="oc-k k-a">Toxin</div><div class="oc-if"><b>Toxin 型 S. aureus</b><br/>Table 69-7</div><div class="oc-drug">到院時 cavity、早期壞死、大量純咳血、快速增加的積液、neutropenia、血小板低、類曬傷或紅斑皮疹 → <b>linezolid 600 mg q12h</b> 或加 <b>clindamycin 600 mg q8h</b>（抑制毒素）</div></div>
<div class="oc-rr"><div class="oc-k k-g">輔助</div><div class="oc-if"><b>抗病毒、類固醇</b></div><div class="oc-drug">流感 → <b>oseltamivir 75 mg bid × 5 天</b>（CrCl 30–60：30 mg bid）｜🆕 Severe CAP → <b>hydrocortisone 200 mg/day</b>（CAPE COD，8 或 14 天含減量）；<b>流感不給</b>｜IgG 缺乏 → IVIG</div></div>
<div class="oc-rf"><b>療程</b>：臨床穩定即停，<b>至少 5 天</b>（台灣 2018：重度 7 天）；<b>IV 2–4 天、穩定後可改口服</b>；菌血症肺炎鏈球菌 10–14 天、Legionella 重症可到 21 天、melioidosis 強化期 ≥ 14 天＋根除期；5 天不穩定 → 找 empyema、膿瘍、心內膜炎、院內感染、藥物熱、mimic</div>
</div>

<div class="oc-q"><span class="oc-n">3</span><div><span class="oc-qt">好不起來？</span><small>原書 Complications；Table 69-2</small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">Empyema</span><br/>持續發燒、積液變多 → <b>抽</b><br/>Chest tube＋<b>tPA/DNase</b><br/>不完全 → 再放管或 <b>VATS</b></div>
<div class="oc-box a"><span class="oc-ans">轉移性感染、心臟</span><br/>心內膜炎、關節炎、腦膜炎<br/>肺炎鏈球菌肺炎最多 <b>20%</b> 有 MI、心衰竭、心律不整</div>
<div class="oc-box b"><span class="oc-ans">不是肺炎？</span><br/>心衰竭、PE、HP、AE-IPF、eosinophilic pneumonia、vasculitis、腫瘤<br/>TB、黴菌<br/>→ CT、BAL、血清學</div>
</div>

<div class="oc-note">依 Hall's Principles of Critical Care 5th ed, Chapter 69 整理，自製；🆕＝ATS 2025 CAP 指引、SCCM 2024 corticosteroid focused update</div>
</div>

## 💊 用藥與劑量速查（整合台灣肺炎診治指引 2018）

> [!info] 這段的來源
> - 劑量主要依 **台灣肺炎診治指引 2018**（表 2.7.1 經驗性、表 2.7.2 已知病原、類鼻疽治療），並對照原書 Table 69-6 的藥物選擇；完整內容見 [[infectious-disease/pneumonia/pna-3-cap-treatment|CAP 與 HCAP 治療]]、[[infectious-disease/pneumonia/pna-4-special-pathogens|特殊病原]]
> - 劑量都是**腎功能正常的成人**；腎功能差依下方「腎功能」表與藥師調整
> - 原書（Hall）只列藥名、沒有劑量；兩者選藥方向一致：**β-lactam＋macrolide 為首選**

### 1. ICU 經驗性用藥（CURB-65 4–5、severe CAP）

| 組成 | 藥物與劑量 | 重點 |
| --- | --- | --- |
| **β-lactam（擇一）** | **Ceftriaxone 2 g IV qd**（原書首選）<br/>Cefotaxime 1–2 g IV q8h<br/>Amox/clav 1.2 g IV q8h<br/>Ampicillin/sulbactam 1.5–3 g IV q6h<br/>Cefuroxime 1.5 g IV q8h<br/>Ertapenem 1 g IV qd（ESBL 風險、**沒有** Pseudomonas 風險時） | 原書：流行病學研究 **cephalosporin 死亡略低於 penicillin** |
| **＋ macrolide**（首選合併） | **Azithromycin 500 mg qd**（3–5 天）<br/>**Clarithromycin 500 mg IV/PO q12h** | 菌血症肺炎鏈球菌、重症合併 macrolide 較好；**台灣 2018 指引：當時 macrolide 只有口服，重症吸收不穩** → BL＋FQ 並列；院內有 IV 劑型依藥典 |
| **或＋ respiratory FQ** | **Levofloxacin 750 mg IV qd**<br/>**Moxifloxacin 400 mg IV qd** | GNB 風險（酒癮、嚴重肺病、bronchiectasis）、最近用過 macrolide、Legionella；**==懷疑 TB 先不用 FQ==**（延遲診斷約 19 天、FQ 抗藥風險約 2.8 倍） |

> [!warning] 台灣的抗藥性
> - **S. pneumoniae 對 azithromycin 已不可靠**：macrolide **不單用**，一定和 β-lactam 合併
> - **H. influenzae**：ampicillin 抗藥約 56% → **不經驗性用 ampicillin**
> - **M. catarrhalis** 幾乎都產 β-lactamase → 用 amox/clav
> - **K. pneumoniae**：台灣 CAP 菌血症最常見的 GN 菌，死亡率高於肺炎鏈球菌

### 2. 有危險因子才加的藥

| 情境 | 藥物與劑量 | 重點 |
| --- | --- | --- |
| **Pseudomonas 風險**（過去培養長過、90 天內住院＋IV 抗生素；台灣 2018 另列嚴重肺病 FEV₁ < 30%、近 2 週口服類固醇 > 10 mg/day） | **Piperacillin/tazobactam 4.5 g IV q6–8h**<br/>**Cefepime 2 g IV q8h**<br/>Ceftazidime 2 g IV q8h<br/>Cefoperazone/sulbactam 4 g IV q12h<br/>Meropenem 1 g IV q8h；imipenem 500 mg q6h–1 g q8h<br/>**± ciprofloxacin 400 mg IV q8–12h、levofloxacin 750 mg IV qd 或 amikacin 15–20 mg/kg IV qd** | 台灣 2018：一開始**兩種** anti-pseudomonal 藥，藥敏出來**降成單一有效藥**；原書：多數是過度治療，**培養或 PCR 陰性就停** |
| **MRSA 風險**（過去培養長過、90 天內住院＋IV 抗生素） | **Linezolid 600 mg IV/PO q12h**（原書首選）<br/>**Vancomycin 15–20 mg/kg IV q8–12h**（依 AUC／trough）<br/>Teicoplanin 6–12 mg/kg IV q12h × 3–5 劑後 qd<br/>Ceftaroline 600 mg IV q12h | **Vancomycin MIC ≥ 2 → 改 linezolid**；linezolid 可**抑制毒素**，副作用骨髓抑制；vancomycin 腎毒性 |
| **Toxin 型 S. aureus**（Table 69-7：cavity、壞死、咳血、快速積液、neutropenia、皮疹） | **Linezolid 600 mg q12h**，或 β-lactam／vancomycin＋**clindamycin 600 mg IV q8h** | 原書：沒用抑制蛋白合成的藥死亡率明顯較高 |
| **吸入、厭氧菌風險**（肺膿瘍、膿胸） | **Amox/clav 1.2 g IV q8h**、**ampicillin/sulbactam 1.5–3 g IV q6h**、moxifloxacin 400 mg qd、ertapenem 1 g qd<br/>或 cephalosporin＋**metronidazole 500 mg IV q8h** | 🆕 ATS/IDSA 2019：**不常規加 anaerobe coverage**，除非懷疑 lung abscess 或 empyema |
| **流感** | **Oseltamivir 75 mg PO/NG bid × 5 天**<br/>無法口服：peramivir 600 mg IV | 不必等檢驗、快篩陰性也照給（有適應症時）；**不常規加倍劑量**、肥胖與 ECMO 不需調整 |

### 3. 已知病原的用藥（台灣 2018 表 2.7.2，挑 ICU 常見者）

| 病原 | 首選與劑量 | 另選 | 療程 |
| --- | --- | --- | --- |
| **S. pneumoniae**（penicillin MIC < 2） | **Penicillin G 2–3 MU IV q4h**；ampicillin 2 g IV q6h；amox/clav 1.2 g IV q12h | **Ceftriaxone 1–2 g IV**（q12–24h）；cefotaxime 1–2 g q8h；levofloxacin 750 mg qd；moxifloxacin 400 mg qd | 5–7 天；**==菌血症 10–14 天==**；重症（菌血症、休克、呼吸衰竭）可合併兩種 |
| S. pneumoniae（penicillin MIC ≥ 2） | Ceftriaxone、cefotaxime、vancomycin、linezolid、FQ；高劑量 amoxicillin 3 g/day（MIC ≤ 4） | — | 同上 |
| **MSSA** | **Cefazolin 2 g IV q8h**；oxacillin 2 g IV q4–6h | Clindamycin 600 mg q8h；levofloxacin 750 mg qd | **7–14 天**；菌血症可延長到 4 週 |
| **MRSA** | **Linezolid 600 mg q12h**；**vancomycin 15–20 mg/kg q8–12h**（免疫不全 q6h）± rifampicin | TMP-SMX（TMP 8–20 mg/kg/day IV 分 q6–12h）；ceftaroline | 7–14 天 |
| **Legionella** | **Levofloxacin 750 mg IV/PO qd**；**moxifloxacin 400 mg qd**；**azithromycin 1 g D1 → 500 mg qd** | Clarithromycin 500 mg q12h；doxycycline 100 mg q12h | **7–10 天**；**免疫不全或重症 21 天**；**β-lactam 無效**；重症 FQ 比 macrolide 好 |
| **Mycoplasma** | Doxycycline 100 mg q12h；azithromycin 500 mg D1 → 250 mg qd（5 天）；levofloxacin 750 mg qd | 亞洲 macrolide 抗藥高 → doxycycline、minocycline 或 FQ | 5–14 天（依藥） |
| **Enterobacterales**（全敏感，含 Klebsiella） | **Ceftriaxone 2 g IV qd**；cefotaxime 2 g q6–8h；cefepime 2 g q8h；ertapenem 1 g qd | Pip/tazo 4.5 g q6h；FQ | 7–10 天 |
| **ESBL** | **Carbapenem**（ertapenem 1 g qd；重症 meropenem 1 g q8h） | FQ（依藥敏） | 7–10 天 |
| **P. aeruginosa** | **Anti-pseudomonal β-lactam**（pip/tazo 4.5 g q6h、cefepime 2 g q8h、ceftazidime 2 g q8h、meropenem 1 g q8h）＋ ciprofloxacin 400 mg q8–12h、levofloxacin 750 mg qd 或 amikacin 20 mg/kg/day | 藥敏後單一有效藥 | 7–10 天 |
| **H. influenzae**（產 β-lactamase） | Amox/clav 1.2 g q8h | **Ceftriaxone 2 g qd**；FQ | 7–14 天 |
| **Acinetobacter** | Carbapenem（原書） | Ampicillin/sulbactam、minocycline | 依藥敏 |
| **Melioidosis**（B. pseudomallei） | 強化期：**ceftazidime 50 mg/kg（最高 2 g）IV q6h** 或 **meropenem 25 mg/kg（最高 1 g）IV q8h**（重症偏好 meropenem）；深部感染加 TMP-SMX | 根除期：**TMP-SMX PO 依體重**（40–60 kg 240/1200 mg q12h、> 60 kg 320/1600 mg q12h）＋ folic acid | 強化期 **≥ 14 天**（重症、深部膿瘍 4–8 週）＋根除期 **3–6 個月** |

### 4. 腎功能：哪些要調整？

| 不需依腎功能調整 | 需要調整（依 CrCl、透析方式與藥師） |
| --- | --- |
| **Ceftriaxone**、**azithromycin**、**moxifloxacin**、**linezolid**、clindamycin、doxycycline、metronidazole（嚴重肝病另計） | **Levofloxacin**（CrCl < 50 延長間隔）、**cefepime**、**ceftazidime**、**piperacillin/tazobactam**、**meropenem**、imipenem、ertapenem、cefazolin、amox/clav、ampicillin/sulbactam、**vancomycin**（依血中濃度）、**amikacin**（依血中濃度）、clarithromycin（CrCl < 30）、TMP-SMX、**oseltamivir** |

> [!info] Oseltamivir 的腎功能劑量（Tamiflu 仿單；詳見 [[infectious-disease/influenza-idsa/flu-2-treatment|流感治療]]）
> | CrCl | 治療（× 5 天） |
> | --- | --- |
> | > 60 | 75 mg bid |
> | > 30–60 | **30 mg bid** |
> | > 10–30 | **30 mg qd** |
> | 血液透析 | 30 mg 立即，之後每次透析後 30 mg |
> | CRRT | 通常要減量（依藥師） |

> [!danger] ICU 用藥安全
> - **Cefepime**：腎功能差沒減量 → **neurotoxicity、NCSE**（見 [[critical-care/icu-seizures|ICU 的 Seizure]]）
> - **Vancomycin＋piperacillin/tazobactam**：AKI 風險增加（原書列為 CAP 病人 AKI 的原因）
> - **Macrolide、FQ**：**QTc**；合併其他延長 QT 的藥時追 ECG
> - **Linezolid**：血小板低（> 2 週風險高）、和 SSRI 併用的 serotonin syndrome

### 5. 療程、改口服、類固醇

| 主題 | 台灣 2018 | 原書（ATS/IDSA 2019） | 🆕 ATS 2025 |
| --- | --- | --- | --- |
| **總療程** | 達臨床穩定後輕中度 **5–7 天**、**重度 7 天** | **達臨床穩定即停，至少 5 天** | 非嚴重 **3–5 天**；**嚴重 ≥ 5 天** |
| **改口服** | **IV 2–4 天**、達臨床穩定後可改口服（不論嚴重度） | — | — |
| **延長** | MRSA、melioidosis、黴菌、初始治療無效；菌血症肺炎鏈球菌 10–14 天；Legionella 重症 21 天 | 5 天不穩定 → 找 empyema、膿瘍、心內膜炎 | 需長療程的病原、併發症、MDR 風險不縮短 |
| **類固醇** | 未討論 | 有爭議，不全面使用 | **Severe CAP 建議**；非嚴重、流感不建議 |

- **臨床穩定**（台灣 2018）：T ≤ 37.8°C、HR ≤ 100、RR ≤ 24、SBP ≥ 90、room air SpO₂ ≥ 90% 或 PaO₂ ≥ 60、**能經口進食**、**意識正常**（後兩項是改口服與出院的條件）
- **常見改口服**：amox/clav 1–2 g PO q12h（或 625 mg tid）、cefuroxime 500 mg PO q12h、levofloxacin 750 mg PO qd、moxifloxacin 400 mg PO qd、linezolid 600 mg PO q12h（生體可用率接近 100%）
- **Hydrocortisone（CAPE COD）**：**200 mg/day IV**，符合嚴重度後 **24 小時內**開始；第 4 天評估——改善 → 4 天全劑量後減量（共 **8 天**）；未改善 → 7 天全劑量後減量（共 **14 天**）

## 📚 原書深入

> [!info] 以下依原書 Chapter 69 的順序整理
> 上面的小白版是「怎麼做」；以下是「為什麼」：定義、流行病學、病生理、病原、診斷、ICU 收治標準、治療證據與併發症。新版指引已用 🆕 標在對應段落。

## 1. 原書重點（Key points）

- 肺炎是 ICU 最常見的入院原因之一，多半因為**即將呼吸衰竭或血行動力學不穩**
- **CAP 是全球感染性死亡第一名**
- **HCAP 已不存在**：使用 HCAP 造成廣效抗生素過度使用
- **Severe CAP**：需要**呼吸器**及／或**需要升壓劑的休克**，或 **≥ 3 項 ATS minor criteria**
- **從病房轉 ICU** 的死亡率高於同樣嚴重、一開始就進 ICU 的病人；minor criteria 越多，越需要 ICU
- 住院 SCAP 的病原檢查**多數陰性**；找到時**最常是病毒**；細菌以 **S. pneumoniae、S. aureus** 最多
- SCAP **很少是多重抗藥菌**；沒有危險因子時經驗性治療是 **β-lactam＋macrolide**

## 2. 定義

**肺炎**

- 宿主對**肺泡或呼吸性細支氣管**層級的異常微生物（或異常數量）產生的免疫反應
- 和 bronchitis、URI 不同（影像沒有肺泡浸潤）；但 CT、肺超音波可在**正常 CXR** 上看到肺泡實質化 → CXR 正常的「支氣管炎」可能其實是肺炎
- 肺泡層級本來就有細菌（microbiome）；**S. pneumoniae、S. aureus** 本身是正常菌叢 → 吸入、結構改變、抗生素造成 **dysbiosis** → 共生菌過度生長
- 臨床表現（發燒、白血球、微血管滲漏）來自**宿主反應** → 免疫不全者不典型；宿主反應強度決定 **septic shock、ARDS、AKI** 等併發症

**Community-acquired 與 HCAP**

- HCAP 原本為了涵蓋安養院、復健、LTAC 等在院外發生、但病原像 HAP（MRSA、Pseudomonas、抗藥 Enterobacteriaceae）的病人
- 問題：定義來自社區發生的菌血症 → **過度敏感**、**沒有區分不同抗藥菌**（例如**長期透析**是 MRSA 風險，但不是 Pseudomonas 或 Acinetobacter 風險）、一個危險因子就同時覆蓋 MRSA 與抗藥 GNB；後來資料顯示**兩個以上危險因子**才值得廣效
- 回溯研究：依 HCAP 給廣效藥 → **死亡增加**
- **ATS/IDSA 2019 不再使用 HCAP**；更敏感的診斷工具讓經驗性覆蓋抗藥菌的需求下降
- **48 小時**分 CAP 與 HAP 是任意的：到院時 CXR 變化小或意識混亂而漏診、48 小時後才發現的，仍以**社區病原**治療

**Aspiration（吸入）**

<div class="orig-fig" data-src="重症醫學/severe-cap-originals/table-01.png" data-label="Table 69-1"></div>

| 症候群 | 感染性？ | 主要病原 | 臨床情境 |
| --- | --- | --- | --- |
| **Anaerobic pleuropneumonia** | 是 | **厭氧菌** | 過去曾失去意識（酒癮、癲癇） |
| **大量胃內容物吸入**：低 pH | 否 | — | **ARDS（aspiration pneumonitis）** |
| 大量：bland、管灌食 | 是／否 | — | 胃 pH 不低時可能是肺炎；膽汁或中度低 pH → pneumonitis；或只是 atelectasis（之後肺炎風險高） |
| 大量：小腸內容物 | 是 | **GNB、厭氧菌** | **小腸阻塞、ileus** |
| **小量口咽吸入** | 是 | 厭氧菌、正常菌叢、上呼吸道移生菌 | 失去意識或無法保護呼吸道（中風、鎮靜、代謝性腦病）→ **aspiration pneumonia** |
| 小量胃內容物 | 否 | — | GERD；急性：支氣管痙攣、咳嗽；慢性：咳嗽、bronchiolitis obliterans、肺纖維化 |

- 依原表內容重新整理

<div class="orig-fig" data-src="重症醫學/severe-cap-originals/figure-01.png" data-label="Figure 69-1"></div>

- **Anaerobic pleuropneumonia**（舊文獻的「aspiration pneumonia」）：口腔厭氧菌、常合併**肺膿瘍、膿胸**；口臭、嚴重牙齦炎；大量吸入發生在就醫前**數天到數月**；藥物或酒精濫用、癲癇；**penicillin 或 clindamycin** 長療程；現在較少見但常需 ICU
  - 原書 Figure 69-1：CXR 胸腔內氣液面、CT 肋膜腔周邊增強與壞死性肺炎（影像，僅存私人原圖）
- **插管前後的吸入**：
  - 大量胃內容物：**==除非合併小腸阻塞、ileus 或管灌，多半不是感染==**；低 pH 或膽汁 → ARDS
  - **小量口咽吸入**：CAP、HAP、很多 VAP 的主因；BAL **amylase** 很高、口腔菌叢多菌培養 → 典型；不是立刻肺炎，但**早期 VAP 風險高** → **24 小時 β-lactam** 可降低之後的 VAP（RCT 與觀察性研究）

## 3. 流行病學

| 項目 | 原書數字 |
| --- | --- |
| 美國 CAP 住院 | 2019 年約 **150 萬**成人；每 10 萬人 248–649 例 |
| 死亡 | 約 5 萬（死亡證明低估）；住院 CAP 的死亡**只約一半直接由肺炎造成** |
| 需 ICU | 住院 CAP 的 **10–23%** |
| 死亡率 | 一般病房約 **10%**；**ICU 30–60%** |
| 花費 | 病房平均住院 6 天；ICU 23 天 |
| 出院後 | 數月到數年的死亡風險仍高於同齡 |

- **最重要的住院與死亡決定因子：慢性共病**
- SCAP 最常見共病：**COPD（最多一半）**，其次**酒癮**、慢性心臟病、糖尿病

## 4. 病生理

**宿主防禦**

| 層級 | 重點 |
| --- | --- |
| **解剖** | 氣道逐級分支、轉角、變窄 → 吸入的氣膠先沉積 |
| **氣道** | **黏液纖毛清除**（CF、原發性纖毛異常）；抽菸與病毒感染是危險因子；上皮分泌 defensins、lactoferrin、lysozyme、cathelicidins、IgA、補體 |
| **肺泡** | **肺泡巨噬細胞**是核心：清除、分泌 cytokine 招募 neutrophil、抗原呈現；上皮細胞以 **TLR、NOD receptor** 辨識病原；IgG、補體、**SP-A、SP-D**；**凝血**：fibrin 困住細菌——**血小板低、FDP 高與預後差有關** |
| **血管** | 防止菌血症：**預存抗體**（疫苗主要預防侵襲性疾病）、opsonization（MBL、補體缺乏 → 菌血症）、**脾臟**清除莢膜菌；**NETosis** 幫忙清除但可能增加 ARDS |

**病毒性肺炎**：接觸、飛沫（> 5 µm）、氣膠（< 5 µm）傳播；目標是 **pneumocyte** → 複製、肺泡傷害、發炎、水腫；CD4、CD8 T cell 反應；**阻塞性肺病**病人常因**支氣管痙攣**而需要 ICU（肺炎本身可能很輕）

**氣體交換**

- **呼吸急促**是最常見的肺炎徵象；**RR** 是 CAP／HAP 嚴重度最好的獨立預測因子之一
- 低血氧：**lobar pneumonia → shunt**；細菌產物阻斷**低氧性肺血管收縮**；**SCAP 是 ECMO 最常見的診斷**；黏液、支氣管痙攣、血管痙攣、微血栓 → V/Q mismatch
- **高碳酸血症**：死亡率幾乎和嚴重低血氧一樣；多因**呼吸肌疲乏**或 **septic encephalopathy** 降低呼吸驅動（合併尿毒或肝病更明顯）；合併 COPD、嚴重 OSA；插管後**高 PEEP 過度擴張**增加死腔

**呼吸衰竭**：**ICU 入院最常見原因**；shunt＋V/Q mismatch＋SIRS 提高呼吸驅動＋實質化降低順應性＋分泌物增加阻力 → **呼吸功大增**；肋膜痛限制呼吸

**其他器官**

| 器官 | 原書重點 |
| --- | --- |
| **低血壓** | Septic shock；**到院時大多低血容量** → **插管、正壓通氣時常休克**；插管後：過度擴張與高胸內壓造成 **acute cor pulmonale** |
| **腦病** | 譫妄最多 **45%**；**老人可能只以意識改變表現**（發燒、喘、咳嗽較少）；**譫妄是院內死亡的獨立預測因子** |
| **AKI** | 增加死亡與 MAKE；**BUN** 幾乎在所有嚴重度分數裡；原因：低血容量、sepsis、**抗生素（vancomycin、piperacillin/tazobactam）**、感染後腎絲球腎炎、其他藥物 |

## 5. 臨床診斷

- 三組條件：
  1. **感染證據**：發燒、畏寒、低體溫；白血球高、低或未成熟白血球；其他 biomarker
  2. **侷限在肺**：痰增加、變膿或咳血；喘、胸部不適；囉音或實質化
  3. **異常 CXR**
- 例外：**老人以意識混亂**表現、兒童以喘鳴表現；三項都缺仍可能是肺炎（包括 CXR 正常）
- 老人常**不發燒**、退燒藥會掩蓋；到院時「正常」CXR 可能因**低血容量**，補水後浸潤才出現；CT 或肺超音波可看到細微異常

<div class="orig-fig" data-src="重症醫學/severe-cap-originals/table-02.png" data-label="Table 69-2"></div>

**CAP 的鑑別診斷**（依原表內容重新整理）

| 類別 | 疾病 |
| --- | --- |
| 氣道 | **AE-COPD**；中央氣道阻塞＋atelectasis（肺癌、異物、良性腺瘤）；bronchiectasis；bronchogenic cyst |
| 心血管 | **非典型肺水腫**；**PE／肺梗塞** |
| 免疫、間質 | **Hypersensitivity pneumonitis**（過敏性肺泡炎、藥物）；**AE-IPF**；**acute eosinophilic pneumonia**；**vasculitis** |
| 腫瘤 | Bronchoalveolar carcinoma |

- 肺炎「模仿者」常是**另一原因的浸潤（尤其心衰竭）＋另一個感染或發炎**；vasculitis 血清學、CT、**BAL** 可分辨大多數

## 6. 病原

<div class="orig-fig" data-src="重症醫學/severe-cap-originals/table-03.png" data-label="Table 69-3"></div>

**入 ICU 的 CAP 病原**（依原表內容重新整理）

| 常見 | 較少見 | 罕見 |
| --- | --- | --- |
| **S. pneumoniae** | H. influenzae | B. pseudomallei（地區性） |
| **S. aureus** | **Enterobacterales** | F. tularensis（地區性） |
| **Legionella**（地區性） | **P. aeruginosa** | SARS coronavirus |
| 其他 streptococci | C. pneumoniae | Parainfluenza |
| **Influenza** | M. pneumoniae | Adenovirus |
| RSV（尤其兒童） | Acinetobacter（地區性） | Hantavirus（地區性） |
| **SARS-CoV-2** | Human metapneumovirus | Mucormycosis |
| | Aspergillus | 地方性黴菌（地區性） |
| | | **M. tuberculosis** |

**細菌**

- **S. pneumoniae** 仍是第一名，但比例在 SCAP 中下降（**conjugate 疫苗**效果）
- **S. aureus**、其他 streptococci（包括 **S. mitis**）在 **2009 H1N1、COVID-19** 時較常見（繼發細菌感染）
- 重症 vs 輕症：**Legionella** 在 SCAP 較多；**Mycoplasma、C. pneumoniae 少很多**；**E. coli、Klebsiella** 在重症較多（地區差異）；抽菸多的社區 Haemophilus、Enterobacterales 較多
- **P. aeruginosa**：CAP 一直 **< 5%**；和**嚴重慢性氣道疾病**有關
- **知道當地病原很重要**：hantavirus、coccidioidomycosis、**melioidosis**、Acinetobacter、L. longbeachae、tularemia 在某些地區很重要
- **CA-MRSA**：死亡率高，常有 **PVL** 等外毒素；**USA300** 對 **clindamycin、tetracycline** 抗藥比例高；都會區快速惡化的壞死性肺炎、休克、膿胸；危險因子：**90 天內住院或 IV 抗生素**；有**當地驗證的危險因子**時，指引建議等檢查結果期間經驗性覆蓋 MRSA 與 Pseudomonas
- **分子診斷**：S. pyogenes、S. mitis、S. agalactiae、**S. milleri** 也是 CAP 病原（過去被當口腔菌叢）；部分對 penicillin 較抗藥 → 可能解釋培養陰性病人的 penicillin 失敗

**病毒**

- **EPIC 研究**：住院成人 CAP **只驗到病毒 22%**、**只驗到細菌 11%**
- 常見：**rhinovirus／enterovirus、influenza A/B、hMPV、RSV**
- 病毒性肺炎是 **ARDS** 常見原因（H5N1、H1N1；HSV、CMV 也會）
- **Multiplex PCR** 可測最多 20 種病毒，幾乎取代病毒培養
- **Influenza**：多年來**需要 ICU 的 CAP 最重要病因**；HA 結合 type 2 pneumocyte 的 glycan → 肺炎；12–2 月高峰；疫苗與抗病毒藥降低發生與死亡
- **Coronavirus**：SARS（2002）、MERS（2012，死亡最高 50%）、SARS-CoV-2

**黴菌與其他**

- **地方性黴菌**：培養陰性或經驗性治療失敗時要想；暴露後數天到數週發病；縱膈或肺門淋巴結、cavity
- **TB**：TB 流行國家是急性 CAP 的重要原因；原本未診斷的 TB 因 cavity 破裂或新感染 HIV 而急性表現；**當成一般細菌性 CAP（尤其用 FQ）而延遲診斷 → 預後差**

## 7. 病原診斷

- 一般臨床：血液培養＋偶爾痰培養，**< 15%** 找到病原；加上尿液抗原與下呼吸道檢體，住院成人 CAP 仍有 **62%** 找不到
- **ICU 較容易找到**：菌血症比例高、病原不會被一劑抗生素清除、插管後容易拿到下呼吸道檢體
- **ATS/IDSA 2019**：SCAP、經驗性治療 MRSA 或 Pseudomonas、之前感染過 MRSA 或 Pseudomonas、**90 天內住院或 IV 抗生素** → **血液培養＋下呼吸道檢體**；但這些危險因子**一直高估**抗藥菌的頻率
- **尿液抗原**：肺炎鏈球菌（和培養互補）；**Legionella**：比痰培養敏感，但**只測 L. pneumophila serogroup 1**
- **BAL**：比 ETA 好，**插管後盡快**做；細胞分類對鑑別很有幫助

<div class="orig-fig" data-src="重症醫學/severe-cap-originals/table-04.png" data-label="Table 69-4"></div>

**BAL 細胞分類**（依原表內容重新整理）

| 細胞 | 比例 | 鑑別 |
| --- | --- | --- |
| **Neutrophil** | **> 80%** | **細菌性肺炎**、aspiration pneumonitis（BAL amylase > 400–500 mg/dL）、DAD、膠原血管疾病 |
| | 3–50% | **不太可能是細菌性肺炎**、病毒性肺炎 |
| **Lymphocyte** | > 10% | 病毒性肺炎、**HP**、cellular NSIP |
| | > 25% | 病毒、organizing pneumonia、腫瘤、藥物、sarcoidosis、放射線肺炎 |
| **Eosinophil** | > 5% | 氣喘、藥物、ABPA、EGPA |
| | **> 25%** | **Acute／chronic eosinophilic pneumonia** |
| **Macrophage** | > 85% | 健康肺（非肺炎）、TB、地方性黴菌 |
| **上皮細胞** | > 5% | 技術不佳的 BAL、aspiration pneumonitis |

- 免疫抑制、白血球低時細胞分類可能不異常；病毒可以是 neutrophil 或 lymphocyte 為主

**PCR**

- **病毒 PCR 是標準**：流感季常規做；**免疫不全做廣泛套組**；鼻咽陰性時下呼吸道可能陽性
- **細菌 PCR**：Mycoplasma、C. pneumoniae 已是標準，Legionella 越來越常用
  - 更重要的角色：**排除 MRSA、P. aeruginosa → 提早降階**（回溯研究：最多 **65%** 可降階）；PCR 陰性的重症病毒肺炎可安全停所有抗生素
  - 可測 **CTX-M**（ESBL 基因）→ 改用 ceftriaxone 以外的藥

## 8. Biomarkers

- **PCT**：干擾素（病毒感染時）會抑制 PCT → 理論上分辨細菌與病毒
  - 但 LRTI 的 RCT：只有 15% CAP 被建議不給抗生素，**超過一半醫師推翻建議**
  - 後續研究：分辨細菌與病毒的敏感度、特異度**不足**；部分 PCT 高的其實是病毒（2009 H1N1、COVID 都是）
  - **ICU 中 PCT 高幫助不大**；**PCT 低 → 提示非細菌或 CAP mimic**
  - 指引**==不建議用 PCT 決定初始抗生素==**
- **CRP** 更不特異；**troponin、BNP** 與預後有關（CAP 常有心臟併發症）

## 9. ICU 收治標準

- 已經需要呼吸器或升壓劑的病人不需要決策工具；重點是找出**在病房會惡化**的人
- 限制：醫療限制決定（不一定是 DNR）、各院 ICU 床位與收治意願不同 → 以**需要升壓劑或呼吸器**當驗證終點
- **PSI、CURB-65、CRB-65** 能預測 30 天死亡，**==但不能決定 ICU==**
- **IDSA/ATS 2007 minor criteria** 在回溯研究預測良好；CURXO、SMART-COP、REA-ICU、CAP-PIRO 也類似
- **≥ 3 項 minor criteria**：幾乎所有直接進 ICU 或在病房惡化轉 ICU 的病人都有；但很多 3 項的人在病房也安全 → **項目越多風險越高**
- 沒有前瞻 RCT 證明依分數收 ICU 能降低死亡（只有前後比較的品質改善研究支持）

<div class="orig-fig" data-src="重症醫學/severe-cap-originals/table-05.png" data-label="Table 69-5"></div>

| IDSA/ATS minor criteria | 其他標準 |
| --- | --- |
| **Confusion** | Lactic acidosis |
| **Uremia（BUN > 20 mg/dL）** | pH < 7.30–7.35 |
| **RR > 30／min**（原表） | 低 albumin |
| **雙側浸潤** | Hyponatremia（< 130） |
| **Hypoxemia（P/F < 250）**（原表） | Leukocytosis > 20,000 |
| Thrombocytopenia＊ | Hypoglycemia＊ |
| 需積極輸液的低血壓 | |
| Hypothermia＊ | |
| Leukopenia＊ | |

- 依原表內容重新整理；＊未經多變項分析驗證

**Biomarker 輔助 ICU 決策**

- PCT 和 PSI、CURB-65 的嚴重度相關；**PCT < 0.1** 不論 PSI 都預後好；PSI V 且 **PCT > 0.5** 死亡率增加
- 但 PCT 不能預測 severe sepsis；加在 minor criteria 上**沒有額外鑑別力**（少數 3 項＋低 PCT 在病房也好）→ 目前**未證實**

## 10. 治療

### 經驗性抗生素

<div class="orig-fig" data-src="重症醫學/severe-cap-originals/table-06.png" data-label="Table 69-6"></div>

| 情境 | 首選 | 替代 |
| --- | --- | --- |
| **標準經驗性** | **Ceftriaxone＋azithromycin** | Ceftriaxone＋FQ |
| MSSA | **Cefazolin**（± clindamycin，懷疑 toxin 時） | Oxacillin |
| **MRSA** | **Linezolid** | Ceftaroline；vancomycin＋clindamycin |
| S. pneumoniae | Ceftriaxone＋azithromycin | Amoxicillin＋azithromycin |
| 其他 Streptococcus | Ceftriaxone（toxin 型考慮加 azithromycin） | Amoxicillin |
| **Legionella** | **FQ** | Azithromycin |
| Mycoplasma | FQ 或 azithromycin（依當地 macrolide 抗藥） | — |
| Enterobacterales（全敏感） | Ceftriaxone | Cefazolin |
| **ESBL** | **Carbapenem** | FQ |
| **P. aeruginosa** | **Piperacillin/tazobactam** | Cefepime |
| Acinetobacter | Carbapenem | Ampicillin/sulbactam、minocycline |

- 依原表內容重新整理；藥敏結果出來一律以藥敏為準

**為什麼 cephalosporin？為什麼合併？**

- 大型流行病學研究：**cephalosporin（ceftriaxone）死亡略低於 penicillin**；抗藥較少、好用；趨勢早於 penicillin 抗藥時代；菌血症肺炎鏈球菌 20% 死亡者都沒有 β-lactam 抗藥
- **重症合併 vs 單一治療**只有一個 RCT：呼吸器病人單用 quinolone 有較差趨勢（排除低血壓）→ 合併治療主要來自**回溯研究**，結果一致：**重症單一治療預後較差**
  - 已確定病原可考慮單一（**菌血症肺炎鏈球菌可能例外**）；**嚴重 Legionella：FQ 比 macrolide 恢復快**
- **Macrolide 合併的好處不是覆蓋非典型菌**（重症非典型少，除非 Legionella 多的地區）：
  - 菌血症肺炎鏈球菌：**macrolide 合併**較好（越嚴重越明顯）；FQ 合併較不一致
  - → **首選 macrolide 合併**，除非有 **GNB 風險（酒癮、嚴重阻塞性肺病、bronchiectasis）**或最近用過 macrolide
  - 非菌血症證據較少，但便宜、毒性低 → 繼續合理
  - 好處和 β-lactam 抗藥或 macrolide 感受性無關 → 可能是 **免疫調節**、**azithromycin 抑制 pneumolysin**（及其他 streptococcal 外毒素）

**Toxin 型 S. aureus**

<div class="orig-fig" data-src="重症醫學/severe-cap-originals/table-07.png" data-label="Table 69-7"></div>

| 提示 toxin 型肺炎（尤其 S. aureus）的表現 | |
| --- | --- |
| **到院時就有 cavity** | **Neutropenia** |
| **早期壞死性浸潤** | **Thrombocytopenia** |
| **大量純咳血** | 沒有曝曬的**類曬傷皮疹** |
| **快速增加的肋膜積液** | 紅斑斑疹 |

- 依原表內容重新整理；**PVL** 是好的標記（不一定是最重要的毒素）；CA-MRSA 也有
- 回溯研究：**==沒用抑制蛋白合成的藥（clindamycin、linezolid）死亡率明顯較高==**
- Gram stain 特徵、多處培養陽性；快速診斷 → 早點窄化＋考慮抗毒素合併

### 經驗性廣效治療

- 核心問題：要不要因 MRSA、Pseudomonas 加或換廣效藥？大多數 Enterobacterales 與典型 CAP 病原對 cephalosporin、呼吸道 FQ 敏感
- 危險因子（包括已不用的 HCAP）**不敏感也不特異** → 仍然嚴重過度治療（這些抗藥菌通常 **< 3%**）
- **==只因為進 ICU 就覆蓋 MRSA → 預後沒有更好==**；要 **10 項 MRSA 危險因子中 ≥ 6 項**（只有 1.3% 病人）才看到死亡好處
- 抗藥菌通常會從呼吸道培養長出 → **ATS/IDSA：培養陰性就降階**；分子診斷可**安全停藥甚至避免**廣效藥；CTX-M 可避免 GNB 治療不足

### 特定病原治療

- 找到病原 → **換成最特異、最窄的藥**（**抗毒素治療除外**）；以藥敏為準

### 經驗性抗病毒

- 流感季：類流感症狀、在肺炎出現前就可能需要抗病毒藥；**2009 H1N1：早期抗病毒降低死亡**
- 快速分子診斷普及後，經驗性治療的重要性下降
- **重症病毒肺炎的問題是細菌重複感染**：指引建議已知重症病毒肺炎**仍給經驗性抗生素**（原書；已更新，見下方 🆕）；COVID 插管病人合併細菌感染 **< 25%**，準確診斷工具陰性時不給抗生素不會比較差

> [!info] 🆕 新版指引（ATS 2025 Diagnosis and Management of CAP）
> - **病毒檢驗陽性的 CAP**：仍建議**經驗性抗菌治療**（條件式；依臨床情境權衡）
> - **非嚴重 CAP、3 天內改善**：最短可 **3 天**；嚴重 CAP 依穩定度決定（至少 5 天）
> - **住院的 severe CAP：建議 systemic corticosteroid**；**非嚴重 CAP、流感造成的 severe CAP：不建議**
> - 詳見 [[infectious-disease/pneumonia/pna-3-cap-treatment|CAP 與 HCAP 治療]]

### 療程

- 輕中度：RCT 顯示 **> 5 天沒有比 5 天好**；更輕可更短
- **重症沒有研究**；傳統 7–10 天
- **ATS/IDSA 2019**：用驗證過的**臨床穩定**評估，**達穩定即停、至少 5 天**
- **==5 天內沒穩定 → 重新評估==**：empyema、肺膿瘍、心內膜炎、他處院內感染
- **PCT 指引**：RCT 中位療程 **5 vs 12 天**；但嚴重或菌血症 CAP 的 PCT 可 > 0.25 超過一週 → 價值可能限於輕中度；severe sepsis 中多數仍可在 7–10 天內停
- → PCT **不常規**用在標準療程（ICU 7–10 天、輕症 5–7 天）；**複雜病例**、排除**藥物熱**與非感染性持續 SIRS 時有幫助

### 輔助治療

**類固醇**（原書；已更新，見下方 🆕）

- 原書：**非常有爭議**
  - 統合分析顯示 SCAP 有好處，但只有一個高品質研究；唯一大型多中心 SCAP 研究**沒有好處**
  - 病因是重要干擾：細菌 vs 病毒、不同病毒間也不同——**重症流感回溯研究預後較差**、**COVID 平台試驗有好處**
  - 地方性黴菌、TB、對類固醇有反應的 CAP mimic 增加混淆
  - → **只用在有較強證據的病因與情境**，不要所有 SCAP 都給

> [!info] 🆕 新版指引（ATS 2025 CAP 指引；SCCM 2024 corticosteroid focused update；CAPE COD 2023）
> - **CAPE COD**（NEJM 2023，法國 31 家 ICU，795 人）：severe CAP 給 **hydrocortisone 200 mg/day IV**，**4 或 7 天**（依臨床改善）後減量，總共 **8 或 14 天**
>   - **==28 天死亡 6.2% vs 11.9%==**
>   - 原本沒插管者需要插管 **18.0% vs 29.5%**；原本沒升壓劑者需要升壓劑 15.3% vs 25.0%
>   - 主要排除 **流感**、septic shock 已在用類固醇等族群；hydrocortisone 組需要較多 insulin
> - **SCCM 2024**：建議住院的 **severe（細菌性）CAP** 使用 corticosteroid
> - **ATS 2025**：**建議 severe CAP 住院病人給 systemic corticosteroid**；**不建議**用在**非嚴重 CAP** 和**流感造成的 severe CAP**
> - 爭議：**ESCAPe**（methylprednisolone 40 mg/day，美國退伍軍人）與 **REMAP-CAP** 沒有看到好處 → 劑量、時機、族群可能是關鍵；實務上**照 CAPE COD 的條件與劑量**

**免疫球蛋白**

- **原發或後天體液免疫缺乏**：明確適應症（CAP 常是 IgG 缺乏的首發表現）
- 多株抗體、恢復期血漿：在流感、COVID 等重症 CAP 效果很小
- 針對細菌毒力因子的單株抗體（S. aureus α-toxin）：未來可能

## 11. 併發症

**Empyema 與 parapneumonic effusion**

- 重症較常見：病原包括 **CA-MRSA、Pseudomonas**、肺炎鏈球菌、厭氧菌；分子診斷顯示 **S. milleri 比 S. pneumoniae 更常見**
- **持續發燒或積液增加 → 要想**；但重症大量輸液常造成 **transudate** → **==積液變多不一定是感染，要抽==**；兒童沒有先天心臟病或腎病時，CAP 的積液幾乎都是感染性
- **充分引流是關鍵**：
  - 單純或低毒性病原：單純 chest tube，甚至抽吸時完全引流（要密切追蹤）
  - 很多重症需要更多：**chest tube＋tPA＋DNase**（DNase 溶解造成分隔的 neutrophil NETs）
  - 引流不完全：再影像引導放管＋再溶栓，或 **VATS**（壁層肋膜纖維化、肺無法完全擴張需 decortication 時較佳）

**轉移性感染**

- 門診抗生素普及、經驗性治療快 → 比過去少
- 仍有 **心內膜炎、敗血性關節炎、腦膜炎**；免疫不全風險最高

<div class="orig-fig" data-src="重症醫學/severe-cap-originals/figure-02.png" data-label="Figure 69-2"></div>

- **CA-MRSA** 的 CXR 常沿 **bronchovascular bundle** 出現**圓形 cavitary 浸潤** → 常懷疑右心心內膜炎，但大多數檢查都是陰性
  - 原書 Figure 69-2：沿支氣管血管束的圓形壞死性肺炎＋少量積液，12 小時內變成大量膿胸需要 decortication；多次 echo（包括 TEE）都沒有心內膜炎（CT 影像，僅存私人原圖）

**急性心臟事件**

- CAP 的急性心血管併發症比其他 sepsis 多：**肺炎鏈球菌肺炎最多 20%** 住院時發生 **AMI、新發心衰竭、新發心律不整**
- 部分有**心肌微膿瘍**
- 風險延續到出院後（促凝血 cytokine 持續升高）→ **出院前評估心血管危險因子**

## 12. 預防

- 一次 **菌血症肺炎鏈球菌肺炎** → 再發風險是一般人第一次發生的 **50 倍**（可能有遺傳因素，尤其沒有血液腫瘤或 HIV 者）
- → 即使不是高風險族群，也**可能需要 pneumococcal conjugate 疫苗**與**每年流感疫苗**
- 住院早期或出院時打疫苗的效果不明（見 [[infectious-disease/pneumonia/pna-1-definition-prevention|肺炎定義與預防]]）

## Pearls & Pitfalls

> [!tip] Pearls
> - **Minor criteria ≥ 3 → ICU**；**從病房轉 ICU 的死亡率較高**
> - **重症 CAP 多數找不到病原**；找到時最常是**病毒**
> - **Ceftriaxone＋azithromycin**；菌血症肺炎鏈球菌**繼續 macrolide**
> - **嚴重 Legionella 用 FQ**
> - **Toxin 型 S. aureus 加 clindamycin 或 linezolid**
> - **PCR 陰性可提早降階廣效藥**
> - **低 PCT 的重症病人 → 想非細菌或 mimic**
> - **BAL neutrophil > 80% → 細菌；< 50% → 不像細菌**
> - 🆕 **Severe CAP 給 hydrocortisone（流感除外）**

> [!warning] Pitfalls
> - **只因為進 ICU 就覆蓋 MRSA、Pseudomonas**：沒有好處、增加死亡風險（HCAP 的教訓）
> - **用 PSI、CURB-65 決定要不要 ICU**：它們預測死亡，不預測 ICU 需求
> - **依 PCT 決定給不給抗生素**
> - **積液變多就當膿胸**：重症常是 transudate，要抽
> - **單用 FQ 治療 cavitary「肺炎」**：可能延誤 TB 診斷
> - **插管前沒準備升壓劑**：CAP 病人多半低血容量
> - **流感肺炎給類固醇**

> [!danger] 安全重點
> - **休克病人抗生素 1 小時內**（Surviving Sepsis Campaign），不要為了檢體延誤
> - **Vancomycin、piperacillin/tazobactam**：注意 AKI（原書）
> - **Macrolide、FQ**：QTc

## 🎯 內專考點

> [!example] 出題規律
> 重症 CAP 相關的內專題集中在：**流感後的 S. aureus／CA-MRSA**（cavity、年輕健康人）、**Legionella**（β-lactam 無效、低血鈉、尿液抗原只測 serogroup 1）、**CURB-65 計分**、**重症 CAP 要加做的檢查**（尿液抗原）、**類固醇**、**Pseudomonas 用藥**與台灣的 **melioidosis**。以下卡片與 [[infectious-disease/pneumonia/pna-exam|肺炎內專考點]] 相同，挑出和重症相關的題目；其他題（病原與暴露配對、HAP／VAP、疫苗）見該篇。

題號格式「年份-題號」，可到 [內專刷題網站](http://imboard.dirty-wolf.com/) 用「依科目 → 感染」或「胸腔」找到該題（網站每題沒有獨立網址）。

### 嚴重度與檢查

> [!note]- 113-031｜COPD 老人肺炎：算 CURB-65
> **情境**：69 歲男性，COPD、HTN，腎功能原本正常
> - 發燒、喘、黃膿痰 3 天；**時間定向障礙**
> - T 38.5°C、HR 115、**RR 25**、**BP 88/55**、SpO₂ 92%
> - RUL consolidation；WBC 13,000、**BUN 35**、Cr 1.4
>
> **問**：CURB-65 分數與處置？
>
> **答**：**(E) 4 分，嚴重肺炎，可能需要 ICU**
>
> **重點**：Confusion 1＋BUN 35（> 20）1＋RR 25（< 30）0＋BP 88/55 1＋69 歲 1 ＝ **4 分**（原始研究 30 天死亡約 41.5%）。陷阱是 RR 25 不算分。

> [!note]- 111-081｜插管＋休克的重症 CAP，還要加做什麼？
> **情境**：46 歲男性，發燒、畏寒、黃痰 5 天，呼吸困難加劇 1 天
> - 急診**插管**、已抽 2 套血液培養並給經驗性抗生素
> - T 39°C、**BP 86/50**、HR 132、RR 28、BMI 28.5；雙下肺 bronchial breath sound
> - Hb 11、**WBC 4,200**、**PLT 95,000**；CXR **雙下肺＋左中葉** consolidation
>
> **問**：除了 ETA Gram stain 與培養，最適合再做？支氣管鏡定量培養／*Legionella* 與 pneumococcus 尿液抗原／*Legionella* 血清抗體／肺切片／不用再查
>
> **答**：**(B) 尿液抗原**
>
> **重點**：**Severe CAP**（major：插管、休克；minor：multilobar、PLT < 100k）→ 建議做**兩種尿液抗原**，快速且不受抗生素影響；血清抗體要配對、只能回溯；支氣管鏡不是初始常規。

### 流感後肺炎與 CA-MRSA

> [!note]- 107-108｜流感肺炎好轉後又發燒，雙側 cavitary 浸潤
> **情境**：75 歲男性，HTN
> - 3 週前流感肺炎，呼吸道症狀 5 天前已恢復，近 2 天又咳嗽、喘、灰黃痰
> - T 38.3°C、BP 140/86、HR 90、RR 26、**SpO₂ 90%（room air）**；雙側 crackles
> - CXR：**雙側 cavitary infiltrates**
>
> **問**：最可能的病原？*Legionella*／*S. aureus*／*P. aeruginosa*／*P. jirovecii*／*S. pneumoniae*
>
> **答**：**(B) *S. aureus***
>
> **重點**：流感改善後 2–14 天再惡化 → 繼發細菌性肺炎；**cavitation → *S. aureus***
> - *S. pneumoniae*：流感後最常見，但很少 cavitation
> - *Legionella*：可有 cavity，但不是流感後典型
> - *P. aeruginosa*：HAP、bronchiectasis、免疫不全
> - PCP：免疫不全、雙側 GGO，典型無 cavity

> [!note]- 108-111｜CA-MRSA 肺炎：病人多為透析患者？
> **問**：CA-MRSA 肺炎何者最不適當？
> - 易 cavitation 或壞死 → 對（PVL）
> - 病人多為慢性透析患者 → 錯
> - 較年輕、之前健康 → 對
> - 咳血、肌肉痠痛、皮疹 → 對
> - 除 oxacillin 外多數抗生素有感受性 → 對
>
> **答**：**(B) 多為透析患者**
>
> **重點**：透析、長照、近期住院或手術、導管是 **HA-MRSA** 危險因子；**CA-MRSA 多是年輕健康人，常在流感後**，對 TMP-SMX、doxycycline、clindamycin 多仍有效。

> [!note]- 112-090｜CA-MRSA 肺炎好發年長者？
> **問**：CA-MRSA 肺炎何者最不適當？
> - CXR cavitary 或壞死 → 對
> - 可合併流感 → 對
> - 咳血、紅疹 → 對
> - 易發生於年長者、年輕健康者少見 → 錯
> - Oxacillin 抗藥，clindamycin 可輔助 → 對
>
> **答**：**(D) 好發年長者**
>
> **重點**：PVL＋necrotizing pneumonia 的病人**中位年齡約 15 歲**，多數之前健康、常有流感前驅；clindamycin、linezolid 可**抑制毒素**。

### Legionella

> [!note]- 105-108、112-077｜Legionellosis 何者為非？（兩題相同）
> **問**：
> - 嗜氧 GNB，主要是 *L. pneumophila* → 對
> - 吸入受汙染水源，潛伏期 2–10 天 → 對（嚴格說是 aerosol，一般不人傳人）
> - 免疫低下者易感染，用 10–14 天三代 cephalosporin（ceftriaxone）有效 → 錯
> - 醫院供水可用 chlorine dioxide 或 copper-silver ionization 消毒 → 對
> - 可有肺外感染（peritonitis、pyelonephritis）→ 對
>
> **答**：**(C) Ceftriaxone 有效**
>
> **重點**：*Legionella* 是**細胞內菌（alveolar macrophage）**，**β-lactam 無效**；用 **azithromycin 或 levofloxacin**。

> [!note]- 106-102｜Legionellosis 何者為非？（14–21 天三代 cephalosporin）
> **問**：
> - 典型檢驗：WBC↑、AST／ALT↑、**低血鈉、低血磷**、cold agglutinin 陰性 → 對
> - 25–42°C 水環境最適合，吸入受汙染水源 → 對
> - 免疫低下及慢性肺病老人易感染，14–21 天三代 cephalosporin 有效 → 錯
> - 器官移植後 3 個月內高風險，CXR 易見 cavitation → 對
> - 可有腹膜炎、皮膚軟組織感染 → 對
>
> **答**：**(C)**
>
> **重點**：同上，β-lactam 無效；cold agglutinin 陰性可和 *Mycoplasma* 區分。

> [!note]- 108-114｜典型退伍軍人症：高血鈉、低血鉀？
> **問**：何者最不適當？
> - 高燒 > 40°C、diarrhea → 對
> - 尿液抗原敏感度約 70% → 對
> - 合併高血鈉與低血鉀 → 錯
> - 痰很多 PMN 但 Gram stain 找不到菌 → 對
> - 與受汙染水源接觸有關 → 對
>
> **答**：**(C) 高血鈉、低血鉀**
>
> **重點**：典型是 **hyponatremia** 與 **hypophosphatemia**。

> [!note]- 108-119｜Legionella 的可選藥物，最完整的組合？
> **問**：(1) macrolides (2) quinolones (3) tetracyclines (4) cephalosporins (5) TMP-SMX，最完整組合？
>
> **答**：**(D) (1)＋(2)＋(3)＋(5)**
>
> **重點**：有細胞內活性的藥都可以：macrolide、FQ、doxycycline、TMP-SMX（替代）；**cephalosporin 無效**。

### 治療：類固醇、Pseudomonas、吸入、melioidosis

> [!note]- 112-024｜CAP 敘述何者錯？（類固醇）
> **問**：
> - 尿液 pneumococcal antigen 用過抗生素後仍可能陽性 → 對
> - 初期 PCT 正常不能排除肺炎 → 對（不用 PCT 決定是否開始抗生素）
> - 近期住院或用抗生素要想 penicillin-resistant pneumococcus → 對
> - 合併 bronchiectasis 要想 *P. aeruginosa* → 對
> - ICU 嚴重 CAP，24 h 內給 hydrocortisone 200 mg/day 4 或 7 天再減量，無法改善 28 天存活 → 錯
>
> **答**：**(E)**
>
> **重點**：**CAPE COD**（2023）：28 天死亡 **6.2% vs 11.9%**，也減少後續插管與升壓劑；ATS 2025 因此建議**嚴重 CAP 給類固醇**。

> [!note]- 107-105｜哪些抗生素可以治療 *P. aeruginosa*？
> **問**：(1) moxifloxacin (2) cefepime (3) cefoxitin (4) ertapenem (5) ceftazidime
>
> **答**：**(E) (2)＋(5)**
>
> **重點**：**Moxifloxacin**（用 cipro 或 levo 才有抗綠膿）、**cefoxitin**（cephamycin，cover 厭氧菌）、**ertapenem（不 cover Pseudomonas、Acinetobacter、Enterococcus）**都無效。

> [!note]- 108-024｜吸入性肺炎的錯誤敘述
> **問**：(1) 近年厭氧菌重要性漸高於好氧菌 (2) COPD 是危險因子 (3) 管灌很安全，可避免吞嚥差者吸入 (4) 只有吸入大量酸性胃內容物才容易 chemical pneumonitis (5) 社區型可用 ampicillin-sulbactam、ertapenem 或 levofloxacin、moxifloxacin。錯誤的組合？
>
> **答**：**(B) (1)＋(3)**
>
> **重點**：(1) 錯——近年**好氧菌（GNB、*S. aureus*）角色反而上升**，厭氧菌重要性下降；(3) 錯——**管灌不能預防吸入**；(2)(4)(5) 對。

> [!note]- 114-083｜颱風後清理家園，腳膿瘍＋雙側肺炎
> **情境**：53 歲男性，**颱風後清理家園時腳受傷**，數日後腳部膿瘍與**雙側肺炎**
>
> **問**：何者錯誤？
> - 最可能是 *B. pseudomallei*，GN、safety-pin 狀 → 對
> - 經傷口接觸汙染土壤或水，有時吸入 → 對
> - 可導致嚴重肺炎、敗血症、休克 → 對
> - Ceftazidime 2–4 週即可完全治癒 → 錯
> - DM、慢性肺病、CKD、thalassemia、免疫抑制是高風險 → 對
>
> **答**：**(D) Ceftazidime 2–4 週即可治癒**
>
> **重點**：Melioidosis 要**兩階段**：強化期 IV ceftazidime 或 meropenem **≥ 14 天**＋**根除期口服 TMP-SMX 3–6 個月**；省略根除期復發率高。

### 模擬題

> [!question]- 模擬題 1｜誰要進 ICU？
> 72 歲女性 CAP，意識稍混亂，RR 32/min，BP 104/62 mmHg，BUN 28 mg/dL，P/F 230，CXR 單側右下葉浸潤，血小板 180,000/µL。下列敘述何者**最適當**？
> (A) CURB-65 只有 4 分以下，可住一般病房
> (B) 符合 ATS/IDSA minor criteria 4 項，應考慮直接收 ICU
> (C) 必須等到需要升壓劑才符合 severe CAP
> (D) 用 PSI 分數決定是否進 ICU 最可靠
> (E) PCT 低於 0.5 就可以安全住一般病房
>
> > [!success]- 答案與詳解
> > **答案：(B)**
> >
> > - Minor criteria：**confusion、RR ≥ 30、BUN > 20、P/F ≤ 250** → **4 項**（≥ 3 項 = severe CAP）
> > - (A) 錯：CURB-65（confusion 1＋BUN 1＋RR 1＋年齡 1 = 4 分）也高；且 CURB-65、PSI 預測死亡，**不是 ICU 決策工具**
> > - (C) 錯：major（呼吸器、升壓劑）**或** minor ≥ 3 都算
> > - (D) 錯：PSI 預測 30 天死亡，不能定義 ICU 需求
> > - (E) 錯：PCT 加在 minor criteria 上沒有額外鑑別力
> >
> > 原書強調：**從病房才轉 ICU 的死亡率比直接進 ICU 高**

> [!question]- 模擬題 2｜重症 CAP 的經驗性治療
> 48 歲男性，無共病、近一年未住院或用 IV 抗生素，因 CAP 合併休克插管入 ICU。流感 PCR 陰性。下列經驗性處置何者**最適當**？
> (A) Vancomycin＋meropenem，因為入 ICU 就要涵蓋 MRSA 與 Pseudomonas
> (B) Ceftriaxone＋azithromycin，並考慮 hydrocortisone
> (C) 單用 levofloxacin
> (D) Ceftriaxone 單一治療
> (E) 先等 PCT 結果再決定是否給抗生素
>
> > [!success]- 答案與詳解
> > **答案：(B)**
> >
> > - 沒有抗藥菌危險因子 → **β-lactam＋macrolide**；🆕 ATS 2025、SCCM 2024：severe CAP 建議 corticosteroid（CAPE COD：hydrocortisone 200 mg/day），**流感除外**
> > - (A) 錯：**只因進 ICU 就覆蓋 MRSA 沒有好處**（HCAP 的教訓），培養陰性也要降階
> > - (C) 錯：重症單用 quinolone 在 RCT 有較差趨勢；回溯研究也顯示重症單一治療較差
> > - (D) 錯：重症建議合併（macrolide 對菌血症肺炎鏈球菌、重症較好）
> > - (E) 錯：**PCT 不用來決定初始抗生素**；休克病人要盡快給

## 相關筆記

- [[infectious-disease/pneumonia/index|台灣肺炎診治指引總覽]]（CAP、HAP、VAP 全貌與 CURB-65 用藥）
- [[infectious-disease/pneumonia/pna-2-cap-diagnosis|CAP 診斷]]（病原與危險因子、檢查）
- [[infectious-disease/pneumonia/pna-3-cap-treatment|CAP 與 HCAP 治療]]（ATS 2025 療程與類固醇）
- [[infectious-disease/pneumonia/pna-4-special-pathogens|特殊病原]]（melioidosis、PCP、黴菌）
- [[infectious-disease/pneumonia/pna-exam|肺炎內專考點]]
- [[infectious-disease/influenza-idsa/index|流感 IDSA]]（oseltamivir、流感後細菌性肺炎）
- [[critical-care/ards|ARDS]]（肺炎造成的 ARDS、肺保護通氣）
- [[critical-care/massive-hemoptysis|大咯血]]（壞死性肺炎的咳血）

## 參考資料

- Pickens CI, Wunderink RG, Waterer GW. Chapter 69: Severe Community-Acquired Pneumonia. In: Schmidt GA, Kress JP, Douglas IS, eds. *Hall, Schmidt and Wood's Principles of Critical Care*. 5th ed. McGraw Hill; 2024.（Table 69-1～69-7、Figure 69-1、69-2；參考資料庫：`重症醫學/Severe CAP.pdf`）
- Metlay JP, Waterer GW, Long AC, et al. Diagnosis and treatment of adults with community-acquired pneumonia. An official clinical practice guideline of the ATS and IDSA. *Am J Respir Crit Care Med*. 2019;200(7):e45–e67.
- Mandell LA, Wunderink RG, Anzueto A, et al. IDSA/ATS consensus guidelines on the management of community-acquired pneumonia in adults. *Clin Infect Dis*. 2007;44(Suppl 2):S27–S72.
- Jain S, Self WH, Wunderink RG, et al. Community-acquired pneumonia requiring hospitalization among U.S. adults（EPIC）. *N Engl J Med*. 2015;373(5):415–427.
- Brown SM, Jones BE, Jephson AR, Dean NC. Validation of the IDSA/ATS 2007 guidelines for severe community-acquired pneumonia. *Crit Care Med*. 2009;37(12):3010–3016.
- Cavallazzi R, Furmanek S, Arnold FW, et al. The burden of community-acquired pneumonia requiring admission to ICU in the United States. *Chest*. 2020;158(3):1008–1016.
- 🆕 Jones BE, Ramirez JA, Oren E, et al. Diagnosis and management of community-acquired pneumonia. An official American Thoracic Society clinical practice guideline. *Am J Respir Crit Care Med*. Published online July 18, 2025. doi:10.1164/rccm.202507-1692ST
- 🆕 Chaudhuri D, Nei AM, Rochwerg B, et al. 2024 focused update: guidelines on use of corticosteroids in sepsis, acute respiratory distress syndrome, and community-acquired pneumonia. *Crit Care Med*. 2024;52(5):e219–e233.
- 🆕 Dequin PF, Meziani F, Quenot JP, et al. Hydrocortisone in severe community-acquired pneumonia（CAPE COD）. *N Engl J Med*. 2023;388(21):1931–1941.
- 台灣感染症醫學會、台灣胸腔暨重症加護醫學會。台灣肺炎診治指引 2018。第二章 2-7-1 經驗性抗生素、2-7-2 已知病原菌治療（含類鼻疽）。（參考資料庫：感染科／台灣肺炎指引.pdf；💊 用藥與劑量速查的主要依據）
- Uyeki TM, et al. Clinical Practice Guidelines by the IDSA: 2018 Update on Diagnosis, Treatment, Chemoprophylaxis, and Institutional Outbreak Management of Seasonal Influenza. *Clin Infect Dis*. 2019;68(6):e1–e47；Genentech. TAMIFLU (oseltamivir) Prescribing Information（腎功能劑量）.
- Levaquin (levofloxacin) Prescribing Information. U.S. FDA（腎功能劑量）.
- 內專考題：[內專刷題網站](http://imboard.dirty-wolf.com/)（113-031、111-081、107-108、108-111、112-090、105-108、112-077、106-102、108-114、108-119、112-024、107-105、108-024、114-083）
