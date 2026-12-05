---
title: 重症營養 Nutrition for Critically Ill Patients
aliases:
  - Nutrition for Critically Ill Patients
  - ICU nutrition
  - Critical care nutrition
  - 重症營養
  - Enteral nutrition
  - Parenteral nutrition
  - Refeeding syndrome
tags:
  - 重症
  - 營養
  - Hall Principles of Critical Care
---

> [!abstract] 一句話重點
> - **路徑**：沒有 severe shock 或 GI 禁忌 → **EN 優先**；==早期 EN（24–48 h 內）、慢慢加量，3–7 天才到目標==
> - **第一週不要餵滿**：
>   - 原書：ESPEN 2018 用公式估算時 < 70%；ASPEN 2016 一週內逐步加到目標
>   - 🆕 **ASPEN 2022：前 7–10 天 12–25 kcal/kg/day**；**ESPEN 2023：早期 ≤ 70% EE，day 3 後才 80–100%**
> - **蛋白質**：原書與 ASPEN 1.2–2.0 g/kg/day；🆕 ==EFFORT Protein、PRECISe、TARGET Protein 都顯示「更高蛋白」沒有好處==（AKI、器官衰竭重者可能有害）→ 依 ESPEN 2023 **逐步給到約 1.3 g/kg/day**
> - **PN**：EN 不可行 → ESPEN 3–7 天內開始；🆕 ASPEN 2022：==supplemental PN 不要在 ICU day 7 前開始==；EN 與 PN 等熱量時結果相同
> - **Shock**：==uncontrolled shock 先不餵==；控制後低劑量 trophic EN 起步，注意 bowel ischemia（🆕 NUTRIREA-3：shock 第一週低熱量低蛋白恢復較快）
> - **GRV 不要常規量**；GRV > 500 mL/6 h 才暫停並考慮 prokinetic（erythromycin 第一線）
> - **Refeeding syndrome**：hallmark 是 ==hypophosphatemia（開始餵後 72 h 內）==，處置＝補 P／K／Mg、**thiamine**、熱量限制約 500 kcal/day 幾天
> - **Immunonutrition 不常規用**；glutamine 只給 burn、trauma；高劑量 antioxidant 沒有缺乏就不給

> [!info] 這篇的來源與讀法
> - **主要來源**：Al-Dorzi HM, Arabi YM. Chapter 19: Nutrition for Critically Ill Patients. *Hall, Schmidt and Wood's Principles of Critical Care*, 5th ed（參考資料庫：`重症醫學/重症營養.pdf`）
> - 原書引用的是 **ASPEN/SCCM 2016**、**ESPEN 2018** 與 2015–2020 年的試驗；之後的新版已用 🆕 標出：
>   - **ASPEN 2022**（energy、protein、PN vs EN、supplemental PN、lipid emulsion 五題更新）
>   - **ESPEN 2023** practical and partially revised guideline
>   - **SSC 2026**（sepsis 的 EN、insulin 門檻、vitamin C）
>   - 新試驗：**EFFORT Protein 2023、NUTRIREA-3 2023、PRECISe 2024、TARGET Protein 2025**
> - 也參考 **ASPEN 2020 refeeding 共識**與 **Stoppe 2025（*Intensive Care Med*）專家建議**，用來把各指引整合成可操作的每日路線
> - **怎麼讀**：
>   1. **🔰 重症小白先讀**：觀念、時間軸、實戰演練、查房五問、出狀況處理、特殊病人、常見問題（**照著做就好**）
>   2. **🗺️ 總綱**：值班時一張圖做決定
>   3. **📚 原書深入**：依原書順序整理的證據與細節；原書圖表改用自己的版面，原圖在私人參考資料庫，只有你看得到

## 🔰 重症小白先讀：一頁搞懂 ICU 營養

> [!info] 這段在做什麼
> 營養的文獻很雜，因為試驗結果常常互相打架。這段把原書、ASPEN 2022、ESPEN 2023、SSC 2026 和 2023–2025 的大型試驗**整合成一條能照著做的路線**：先建立觀念 → 看時間軸 → 跟著一位病人走一遍 → 每天查房怎麼問 → 出狀況怎麼處理。細節與證據在下方「📚 原書深入」。

### 先建立一個觀念：重症早期，身體在「自己燒庫存」

- 重症頭幾天，壓力荷爾蒙讓身體**自己分解肌肉、自己製造 glucose**，而且這個過程**外給營養關不掉**
- 這時候硬把熱量和蛋白灌滿 → 身體用不掉 → hyperglycemia、urea 上升、refeeding、GI 併發症，還會抑制細胞自我修復（autophagy）
- 所以近十年的大型試驗（PermiT、EDEN、TARGET、EPaNIC、NUTRIREA-3、EFFORT Protein、PRECISe）結論幾乎一致：**==第一週少給一點、慢慢加，不會比較差，常常比較好==**
- 一週後病人進入恢復期，**這時候才真正需要把熱量和蛋白補上去**，幫助肌肉長回來

> [!tip] 一句話版本
> **「早期：餵腸子，不餵目標；晚期：才餵目標」**
> 前幾天 EN 的目的是保護腸黏膜、維持免疫（trophic），不是補足熱量

### 每次想 ICU 營養，只問四個問題

<div class="ov">
<div class="ov-head">🧭 ICU 營養四問：能不能 → 給多少 → 從哪裡 → 有沒有出事</div>
<div class="ov-grid">
<div class="ov-card"><div class="ov-t">① 能不能餵？</div><ul><li><b>Shock 還在惡化</b>（升壓劑一直加、lactate 上升）→ 先不餵</li><li>Active upper GI bleeding、bowel ischemia／obstruction、abdominal compartment syndrome → 先不餵</li><li>其他大多數 → <b>24–48 h 內開始 EN</b></li><li>沒有 bowel sound <b>不是</b>不餵的理由</li></ul></div>
<div class="ov-card"><div class="ov-t">② 給多少？</div><ul><li>看<b>住 ICU 第幾天</b>，不是看「目標算多少」</li><li>Day 1–4：很少（trophic）</li><li>Day 5–7：一半左右</li><li>Day 8 後：接近全量</li><li><b>病情又變差 → 退回 Day 1–2 的量</b></li></ul></div>
<div class="ov-card"><div class="ov-t">③ 從哪裡給？</div><ul><li><b>EN 優先</b>，一般用<b>胃</b>（NG／OG）</li><li>胃一直滯留、aspiration 高風險 → <b>postpyloric</b></li><li>EN 完全不能用 → PN（3–7 天內）</li><li>EN 有但不夠 → <b>第 7 天前不要急著加 PN</b></li></ul></div>
<div class="ov-card"><div class="ov-t">④ 有沒有出事？</div><ul><li><b>Phosphate</b>（refeeding）、K、Mg</li><li><b>Glucose</b>（≥ 180 mg/dL 給 insulin）</li><li>腹脹、vomiting、diarrhea</li><li>Triglyceride、肝指數（overfeeding）</li><li>升壓劑又加 → 想到 bowel ischemia</li></ul></div>
</div>
</div>

### 📅 時間軸：從入 ICU 到恢復期，每天大概餵多少

這是**整合後的實作路線**（穩定、逐漸好轉的一般內科 ICU 病人；體重用實際體重，肥胖見下方 👥）：

| 住 ICU | 熱量 | 蛋白質 | 怎麼做 |
| --- | --- | --- | --- |
| **Day 0** | 先不急 | — | 評估能不能餵、**refeeding 風險**、抽 **P／K／Mg** 基準值、放 NG 並**照 X-ray 確認** |
| **Day 1–2** | **==很少：≤ 5–10 kcal/kg/day==**（trophic，常見 10–20 mL/h） | 低（≤ 0.6 g/kg/day） | Shock 穩住就開始；**propofol、D5W 的熱量要算進去** |
| **Day 3–4** | 仍保守，穩定者開始往上加 | 約 0.8 g/kg/day | 每天加速度；refeeding 高風險者 P／K／Mg 每天 2 次 |
| **Day 5–7** | **15–20 kcal/kg/day** | 0.8–1.2 g/kg/day | 還在 ASPEN 2022「前 7–10 天 12–25 kcal/kg」範圍內 |
| **Day 8 後** | **20–25 kcal/kg/day**，恢復期再往上 | **==1.2–1.3 g/kg/day==** 以上 | EN 一直 < 60% 目標 → 這時候才考慮 supplemental PN |
| ⚠️ **任何一天又惡化** | **退回 ≤ 5–10 kcal/kg** | **退回 0.2–0.6 g/kg** | 升壓劑變多、器官衰竭加重 |

> [!info] 這張表怎麼來的
> - **熱量**：ASPEN 2022 前 7–10 天 12–25 kcal/kg/day；ESPEN 2023 早期 ≤ 70% EE、day 3 後才加；原書 trophic ＝ < 500 kcal/day
> - **分天數的量與「惡化就退回」**：Stoppe、Ridley、Lee 在 *Intensive Care Med* 2025 的專家建議（day 1–4 最多 5–10 kcal/kg 與 0.2–0.6 g/kg 蛋白；day 5–7 15–20 kcal/kg 與 0.8–1.0 g/kg；day 7 後 20–25 kcal/kg 與 1.0–1.2 g/kg），屬**專家意見**，不是指引
> - **蛋白慢慢加**：原書 PROTINVENT（day 1–2 < 0.8 → day 3–5 0.8–1.2 → 之後 > 1.2）；ESPEN 2023 1.3 g/kg/day 逐步給到；EFFORT、PRECISe、TARGET Protein 顯示更高沒好處
> - 有 indirect calorimetry 時，ESPEN：day 3 後給量到 EE 的 80–100%

### 🧮 實戰演練：一位 septic shock 病人從插管到拔管

> [!example] 情境
> 70 歲男性、170 cm、**70 kg**（BMI 24，用實際體重），pneumonia 引起 septic shock，插管。用 **propofol（1%）15 mL/h** 鎮靜。營養師建議配方：**1 kcal/mL 標準配方**，蛋白質依罐子標示（假設 **60 g/L**）。

**Day 0（入 ICU）：NE 0.3 µg/kg/min 還在往上加、lactate 5**

- ① 能不能餵？→ **Shock 還沒穩，先不餵**
- 該做的事：抽 **P／K／Mg、glucose** 當基準；放 NG 並**照 X-ray**；問病史有沒有**長期吃不下、酒精、體重下降**（refeeding 風險）
- 若有 refeeding 風險 → 給 glucose 或營養**之前**先補 **thiamine**

**Day 1：NE 降到 0.1 且穩定，lactate 下降**

- 可以開始 → **trophic EN 15 mL/h**
- 算一下今天的熱量：
  - EN：15 mL/h × 24 h × 1 kcal/mL ＝ **360 kcal**
  - ==Propofol：15 mL/h × 24 h × 1.1 kcal/mL ≈ 400 kcal==
  - 合計約 **760 kcal ≈ 11 kcal/kg** → 已經到 day 1–2 的上限，**EN 不要再加**
- 💡 **Propofol 是 10% 脂肪乳劑**，高劑量時一天可以多出好幾百 kcal，常常是 overfeeding 的元兇

**Day 3：護理師說「反抽 250 mL，要不要停？」**

- ASPEN：**不常規量 GRV**；**< 500 mL 且沒有腹脹、vomiting → 不要停**
- 檢查肚子、看有沒有排便；可以照常往上加

**Day 4：Phosphate 從 3.4 掉到 1.8 mg/dL**

- 開始餵後 72 h 內 P 大幅下降 → **refeeding hypophosphatemia**
- 處置：
  1. **熱量減半**（或退回 trophic），48 h 後再慢慢加（ESPEN 2023；ASPEN 2020 共識：減 50%、之後每 1–2 天加約 1/3 目標）
  2. 補 **phosphate**，同時補 **K、Mg**
  3. 補 **thiamine**
  4. P／K／Mg **每天 2–3 次**追蹤

**Day 6：Propofol 停了、病況穩定**

- 目標 **15–20 kcal/kg** ＝ 1,050–1,400 kcal → EN **50 mL/h**（1,200 kcal ≈ 17 kcal/kg）
- 蛋白：1.2 L × 60 g/L ＝ **72 g ≈ 1.0 g/kg** ✅ 符合 day 5–7 的量

**Day 9：拔管了，但吞嚥篩檢不過**

- 恢復期：目標 **20–25 kcal/kg** ＝ 1,400–1,750 kcal、蛋白 **≥ 1.3 g/kg ≈ 90 g**
- EN 調到 **70 mL/h** → 1,680 kcal、蛋白 1.68 L × 60 g/L ≈ **100 g**
- 若配方蛋白比較低（一般配方常在 40 g/L 上下）→ 熱量夠了蛋白卻不夠 → 換**高蛋白配方**或加**蛋白質補充品**，不要靠加熱量
- 拔管後 dysphagia 常見且和死亡相關 → **吞嚥恢復前繼續管灌**

> [!tip] 這個病人教了我們什麼
> 1. **Shock 沒穩不餵，穩了才 trophic**
> 2. **Propofol 要算熱量**
> 3. **GRV 250 不用停**
> 4. **餵了以後 P 掉 → refeeding → 減量＋補電解質＋thiamine**
> 5. **蛋白是一路慢慢加上去**，恢復期才給足

### 🩺 每天查房：營養五問

| # | 問題 | 看什麼 | 怎麼決定 |
| --- | --- | --- | --- |
| 1 | **今天能餵嗎？** | 升壓劑趨勢、lactate、腹部（脹、痛）、vomiting、排便 | 惡化 → 減量或暫停；穩定 → 繼續往上 |
| 2 | **昨天實際拿到多少？** | I/O 的 EN 量（常因檢查、手術、拔管 NPO 被中斷）、propofol、D5W | 算 **kcal/kg 與 g/kg 蛋白**，不是看醫囑寫多少 |
| 3 | **今天的目標是多少？** | 住 ICU 第幾天、病情趨勢 | 照上面的時間軸 |
| 4 | **抽血有沒有出事？** | **P、K、Mg**、glucose、BUN、TG、肝指數 | P 掉 → refeeding；BUN 一直升 → 蛋白太多或腎功能變差；TG 高 → 減脂肪（含 propofol） |
| 5 | **可以改口吃了嗎？** | 意識、吞嚥評估 | 拔管後先做吞嚥篩檢；能吃再慢慢減管灌 |

### 🚑 出狀況怎麼辦

| 狀況 | 先想到 | 怎麼處理 |
| --- | --- | --- |
| **GRV > 500 mL/6 h**、vomiting、腹脹 | Gastroparesis、opioid／sedative、電解質異常、腹壓上升 | 暫停、檢查肚子（必要時 KUB、量膀胱壓）、矯正 K／Mg；**IV erythromycin 100–250 mg TID**（第一線）或 **metoclopramide 10 mg 每天 2–3 次**，**約 3 天就停**（72 h 後效果下降）；持續 → **postpyloric** |
| **GRV < 500 mL、沒症狀** | 正常範圍 | **==不要停 EN==** |
| **Diarrhea** | ***C. difficile***、antibiotics、含 sorbitol 的口服液、laxatives、Mg 製劑 | **不要直接停 EN**；先找原因（驗 *C. difficile*、停 laxative）→ 換**含纖維配方** → 再不行換 **peptide 配方** → 排除感染後可用 loperamide |
| **餵了 72 h 內 P 大掉** | **Refeeding syndrome** | 熱量減半或退回 trophic、補 P／K／Mg、**thiamine**、48 h 後再慢慢加 |
| **Glucose 一直 > 180 mg/dL** | Overfeeding、D5W、類固醇、感染 | 開始 insulin（SSC 2026：≥ 180 mg/dL）；檢查熱量來源；給了 insulin 仍降不下來 → **減熱量** |
| **TG 很高、肝指數上升** | **Overfeeding**、**propofol**、PN 的 lipid | 減熱量或脂肪；考慮換鎮靜藥；PN lipid 不超過 1.5 g/kg/day；專家建議 TG > 4.5 mmol/L（約 400 mg/dL）時減熱量（Stoppe 2025） |
| **BUN 一直升、Cr 穩定** | 蛋白給太多（或 GI bleeding、脫水） | 減蛋白；AKI 沒有要透析時不要給高蛋白 |
| **升壓劑又往上加、腹脹、lactate 升** | ==Bowel ischemia（non-occlusive）== | **停 EN**、評估腹部（CT、外科會診）；退回 trophic 或 NPO |
| **常常因為檢查、手術 NPO** | 實際給量遠低於醫囑 | 減少不必要的禁食；考慮 volume-based 補量（依單位 protocol） |

### 👥 特殊病人速查

| 病人 | 重點 |
| --- | --- |
| **Septic shock** | 穩住才 trophic；SSC 2026 建議 **72 h 內早期 EN**；**不用 arginine** 配方、**不用 IV vitamin C** |
| **高劑量升壓劑** | 不要 jejunal feeding；NUTRIREA-3：第一週低熱量低蛋白恢復較快 |
| **AKI 未透析** | **==不要給高蛋白==**（EFFORT 次分析可能有害）；不需要特別限制到很低；電解質異常才用低 K／P 配方 |
| **HD、CRRT** | 蛋白**可以增加**（ASPEN 2016 最多 2.5 g/kg/day）；CRRT 會流失胺基酸 |
| **Cirrhosis、acute liver failure** | **不要限制蛋白**（1.2–2.0 g/kg/day 乾體重）；BCAA 沒證明減少 encephalopathy |
| **肥胖（BMI > 30）** | 熱量：ASPEN 2016 BMI 30–50 用 **11–14 kcal/kg 實際體重**；蛋白：ESPEN 2023 用 **1.3 g/kg adjusted BW**（adjusted BW ＝ IBW ＋ 超出部分的 20–25%；ESPEN 的 IBW ＝ 0.9 × 身高 cm − 100（男）或 − 106（女）） |
| **Refeeding 高風險**（長期沒吃、體重大減、酒精、anorexia、cancer 長期 vomiting） | 開始前補 **thiamine 100 mg**（嚴重飢餓、酒精等高風險者每天 100 mg、持續 5–7 天以上）；起始熱量 **10–20 kcal/kg**、每 1–2 天加約 1/3；前 72 h P／K／Mg 密集追蹤（ASPEN 2020） |
| **Severe acute pancreatitis** | **EN（NG 或 NJ）優於 TPN** |
| **Upper GI bleeding** | 止血、沒有再出血就可開始；**varices 出血後 3 天內盡量不放 feeding tube** |
| **Prone、NMB、ECMO** | **都可以早期 EN**；prone 時床頭約 30°、可考慮預防性 prokinetic |
| **NIV** | 常被忘記餵；可短暫換 HFNC 讓病人吃，或用 helmet NIV 放 NG |
| **TBI、stroke** | 早期 EN |
| **拔管後** | 先做**吞嚥篩檢**；dysphagia 期間繼續管灌 |

### 💬 護理師或家屬常問

> [!question]- 「病人 albumin 只有 2.0，是不是營養不良？要補 albumin 嗎？」
> - 重症時 albumin 低主要反映**發炎與疾病嚴重度**，不是營養狀態
> - 補 albumin **不是營養治療**；營養狀態用病史（體重減輕、進食量）、BMI、肌肉量評估

> [!question]- 「反抽 300 mL，要不要停餵？」
> - **< 500 mL 且沒有腹脹、vomiting → 不用停**（ASPEN 2016）
> - 很多 ICU 已經不常規反抽

> [!question]- 「要去做 CT，要不要停餵？」
> - 依檢查需求與單位規範；不需要的禁食盡量避免，因為 ICU 病人實際拿到的量常因中斷而遠低於醫囑

> [!question]- 「病人沒有腸音，可以餵嗎？」
> - **可以**；沒有 bowel sound 或有 diarrhea **都不是延後 EN 的理由**（ESICM 2017）
> - 要停的是 vomiting 嚴重、腹脹加劇、GRV > 500 mL/6 h、懷疑 bowel ischemia

> [!question]- 「病人瘦很多，可以快點餵滿嗎？」
> - 越瘦、越久沒吃，**refeeding 風險越高** → 反而要**慢**：先補 thiamine、從 10–20 kcal/kg 開始、密切追 P／K／Mg

> [!question]- 「要不要開 TPN 比較保險？」
> - EN 可以用就用 EN；EN 不夠時，**第 7 天前不要急著加 PN**（EPaNIC、ASPEN 2022）
> - EN 完全不能用（例如 bowel obstruction、ischemia）→ 3–7 天內開始 PN；嚴重 malnutrition 可更早、漸進

### 📝 開 EN 醫囑的範例（依單位 protocol 調整）

> [!example] 範例：70 kg、shock 已穩定的插管病人
> - **Route**：NG feeding（X-ray 確認位置）
> - **Formula**：1 kcal/mL 標準配方（依營養師建議）
> - **Rate**：continuous **15 mL/h**；腹部無異常時每天往上加，day 5–7 目標約 **50 mL/h**、day 8 後約 **60–70 mL/h**
> - **Aspiration 預防**：**床頭抬高 30–45°**
> - **GRV**：不常規反抽；若量 > 500 mL/6 h 或 vomiting、腹脹 → 暫停並通知醫師
> - **Lab**：P、K、Mg、glucose；refeeding 高風險者前 48–72 h **每天 2 次**
> - **Refeeding 高風險**：開始前 thiamine 100 mg
> - **每天重算**：EN 實際量＋propofol＋D5W → kcal/kg、蛋白 g/kg

## 🗺️ 總綱：ICU 病人怎麼餵

<div class="oncall">
<div class="oc-start">ICU 病人無法經口進食（或預期吃不夠）→ 先做 nutritional risk screening（refeeding 高風險？）</div>

<div class="oc-q"><span class="oc-n">1</span><div><span class="oc-qt">現在可以開始 EN 嗎？</span><small>原書引 ESICM 2017；ESPEN 2023 同方向</small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">先不要 EN</span><br/><b>Uncontrolled shock</b><br/>Uncontrolled 致命 hypoxemia、hypercapnia、acidosis<br/><b>Active upper GI bleeding</b><br/><b>Overt bowel ischemia</b>、bowel obstruction<br/><b>Abdominal compartment syndrome</b><br/>High-output fistula 沒有遠端 access<br/><b>Gastric aspirate &gt; 500 mL/6 h</b></div>
<div class="oc-box a"><span class="oc-ans">情況控制後低劑量起步</span><br/>Shock 用輸液＋升壓劑<b>穩住</b>後 → <b>trophic EN</b>（10–30 mL/h）<br/>GI bleeding 停止、沒有再出血跡象 → 可開始<br/>呼吸衰竭已代償 → 可開始<br/>⚠️ 監測 bowel ischemia（腹脹、lactate ↑）</div>
<div class="oc-box g"><span class="oc-ans">早期 EN（24–48 h）</span><br/>大多數 ICU 病人<br/><b>不因</b>沒有 bowel sound 或 diarrhea 就延後<br/>Prone、NMB、ECMO、TBI、stroke、open abdomen、腹部術後：都可早期 EN<br/>Severe pancreatitis：EN 優於 TPN</div>
</div>

<div class="oc-q"><span class="oc-n">2</span><div><span class="oc-qt">給多少？</span><small>原書表 19-6；🆕 ASPEN 2022、ESPEN 2023</small></div></div>
<div class="oc-rx">
<div class="oc-rxh">🍽️ 熱量與蛋白質目標（實際體重；肥胖見下方）</div>
<div class="oc-rr"><div class="oc-k k-r">D1–2</div><div class="oc-if">急性早期（ebb）</div><div class="oc-drug">低劑量 EN 起步；🆕 ESPEN 2023 早期 <b>≤ 70% EE</b>；蛋白質<b>低量起步</b>（不急著給滿）</div></div>
<div class="oc-rr"><div class="oc-k k-a">D3–7</div><div class="oc-if">急性晚期（flow）</div><div class="oc-drug">逐步加量；🆕 ASPEN 2022 <b>前 7–10 天 12–25 kcal/kg/day</b>；有 IC 時 day 3 後 <b>80–100% 量到的 EE</b>（ESPEN）</div></div>
<div class="oc-rr"><div class="oc-k k-g">蛋白</div><div class="oc-if">逐步加到</div><div class="oc-drug">🆕 ESPEN 2023 <b>1.3 g/kg/day</b>（ASPEN 2016/2022 範圍 1.2–2.0）；<b>不追求 ≥ 2 g/kg</b>（EFFORT、PRECISe、TARGET Protein 無益）</div></div>
<div class="oc-rr"><div class="oc-k k-b">Shock</div><div class="oc-if">升壓劑仍高</div><div class="oc-drug">🆕 NUTRIREA-3：第一週約 <b>6 kcal/kg、0.2–0.4 g/kg</b> 與標準量死亡率相同，但恢復較快、GI complication 較少</div></div>
<div class="oc-rf"><b>算法例</b>：60 kg → 第一週 12–25 kcal/kg ≈ <b>720–1,500 kcal/day</b>；1.0 kcal/mL 配方約 30–60 mL/h。<b>Propofol 也有熱量</b>（10% lipid，1.1 kcal/mL）要算進去</div>
</div>

<div class="oc-q"><span class="oc-n">3</span><div><span class="oc-qt">EN 不行或不夠，什麼時候上 PN？</span><small>原書 vs 🆕 新版</small></div></div>
<div class="oc-split">
<div class="oc-box b"><span class="oc-ans">EN 完全不可行</span><br/>ESPEN：<b>3–7 天內</b>開始 PN<br/><b>嚴重 malnutrition</b> 且 EN 禁忌 → 可早期、漸進式 PN<br/>🆕 ASPEN 2022：第一週 <b>PN 與 EN 結果相同</b>（等熱量時），兩者都可，重點是<b>避免 overfeeding</b></div>
<div class="oc-box a"><span class="oc-ans">EN 有但不夠（supplemental PN）</span><br/>原書：ASPEN 2016 一週後、且已盡力讓 EN &gt; 60% 仍不足才加 PN<br/>🆕 <b>ASPEN 2022：SPN 不要在 ICU day 7 前開始</b>（強建議）<br/>🆕 ESPEN 2023：個別評估，約 day 4–7 考慮<br/>依據：<b>EPaNIC</b>（晚給 PN 較好）</div>
</div>

<div class="oc-q"><span class="oc-n">4</span><div><span class="oc-qt">餵了之後監測什麼？</span><small>原書表 19-4、ESPEN 2023</small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">Refeeding</span><br/>高風險者 <b>P、K 每天 2 次 × 48 h</b>（ESPEN 2023：P／K／Mg 每天 2–3 次）<br/>P 掉 → <b>補 P／K／Mg、thiamine</b>、熱量限制約 <b>500 kcal/day</b> 數天（ESPEN：限制 48 h 再漸增）</div>
<div class="oc-box a"><span class="oc-ans">血糖</span><br/>前 48 h 每 4–6 h 測（ESPEN：至少每 4 h）<br/>目標 <b>145–180 mg/dL</b>（原書）<br/>🆕 SSC 2026：<b>glucose ≥ 180 mg/dL 才開始 insulin</b>（強建議）</div>
<div class="oc-box b"><span class="oc-ans">Intolerance</span><br/><b>不常規量 GRV</b>；GRV &lt; 500 mL 且沒有其他症狀 → <b>不要停</b><br/>&gt; 500 mL/6 h → 暫停、<b>IV erythromycin</b>（ESPEN 100–250 mg TID，24–48 h）或 metoclopramide<br/>持續不耐 → postpyloric feeding<br/>床頭抬高 30–45°</div>
</div>

<div class="oc-note">依 Hall's Principles of Critical Care 5th ed, Chapter 19 整理，自製；🆕＝ASPEN 2022、ESPEN 2023、SSC 2026 與 2023–2025 新試驗已更新原書建議</div>
</div>

## 📚 原書深入

> [!info] 以下依原書 Chapter 19 的順序整理
> 上面的小白版是「怎麼做」；以下是「為什麼」：名詞、病生理、評估工具、每個建議背後的試驗。新版指引已用 🆕 標在對應段落。

## 1. 名詞定義

<div class="orig-fig" data-src="重症醫學/nutrition-originals/table-01.png" data-label="Table 19-1"></div>

| 名詞 | 意思 | 記法 |
| --- | --- | --- |
| **Anabolic resistance** | 給了合成刺激（胺基酸），肌肉卻不會合成蛋白 | 重症早期「餵了也長不回去」的原因 |
| **Enteral feeding intolerance** | Bowel sound 異常或消失、vomiting、bowel dilatation、diarrhea、GI bleeding、high GRV | 定義不統一，常用 GRV 當替代指標 |
| **Refeeding syndrome** | 飢餓或嚴重 malnutrition 後重新給營養引起的代謝異常 | Hallmark＝**hypophosphatemia** |
| **Trophic feeding** | 每天 **< 500 kcal** | 目的是維持腸黏膜，不是補足熱量 |
| **Permissive underfeeding** | 給每日需求的 **40–60%** | PermiT trial 用的定義 |
| **Hypocaloric nutrition** | 刻意少給熱量（非蛋白熱量）的策略 | 蛋白可照給 |
| **Overfeeding** | 給超過需求，通常 **> 110%** | Hyperglycemia、肝功能異常、感染、weaning 延長、死亡率 ↑ |
| **Immunonutrition** | 用特定營養素調節免疫 | Glutamine、arginine、omega-3、antioxidants |

**Acute gastrointestinal injury（AGI，ESICM 分級）**：重症病人因急性疾病導致 GI 功能異常

| Grade | 意義 |
| --- | --- |
| I | 自限性，之後有 GI dysfunction 風險 |
| II（GI dysfunction） | 需要介入才能恢復 GI 功能 |
| III（GI failure） | 介入也無法恢復 |
| IV | GI failure 立即危及生命 |

- 分級越高死亡率越高，且獨立於 vasopressor 使用

（依原表內容重新整理）

## 2. 病生理

### 重症的三個代謝時期

| 時期 | 時間（大約，因人而異） | 特徵 |
| --- | --- | --- |
| **急性早期（ebb phase）** | Day 1–2 | Glucagon、cortisol、catecholamine ↑ → glycogenolysis、**gluconeogenesis**、**insulin resistance**、protein catabolism、anabolic resistance；血流動力學不穩 |
| **急性晚期（flow phase）** | Day 3–7 | **大量肌肉流失**，代謝異常逐漸穩定 |
| **恢復期（anabolic）** | 一週後，可持續數週到數月 | 轉為合成代謝 |
| **Chronic critical illness** | 沒恢復的人 | 持續 inflammation、immunosuppression、catabolism → 持續器官損傷、肌肉流失 |

> [!tip] 為什麼早期不能硬餵
> - Catabolic state **不能靠外給營養直接轉成 anabolic**
> - Overfeeding 會抑制 **autophagy**（清除受損胞器與蛋白聚集物的修復機制），可能妨礙器官衰竭恢復
> - 早期身體自己會做 glucose（endogenous production），外給的熱量疊上去容易 overfeeding

### Figure 19-1：宿主、急性疾病與營養支持的交互作用

<div class="orig-fig" data-src="重症醫學/nutrition-originals/figure-01.png" data-label="Figure 19-1"></div>

```mermaid
flowchart LR
  subgraph H["宿主與急性疾病"]
    H1["宿主背景<br/>年齡、慢性共病<br/>入院前 frailty、malnutrition"]
    H2["急性疾病<br/>Sepsis、trauma、shock"]
  end
  N["營養支持<br/>熱量（種類、劑量、時機）<br/>蛋白質（劑量、時機）<br/>微量營養素"]
  P1["Hyperinflammatory response<br/>Catecholamine、glucagon、cortisol ↑<br/>代謝紊亂、insulin resistance"]
  P2["Protein catabolism<br/>（主要在骨骼肌）<br/>Anabolic resistance"]
  P3["GI 變化<br/>（見 Figure 19-2）"]
  O["結果<br/>Immunosuppression<br/>傷口癒合差、weakness<br/>Morbidity、mortality ↑"]
  H1 --> P1
  H2 --> P1
  P1 --> P2
  P1 --> P3
  N --> P1
  N --> P2
  P2 --> O
  P3 --> O
  P1 --> O
```

（依原圖內容重新繪製）

### Figure 19-2：重症時腸道發生什麼事

<div class="orig-fig" data-src="重症醫學/nutrition-originals/figure-02.png" data-label="Figure 19-2"></div>

```mermaid
flowchart TB
  A["重症＋shock<br/>腸道 perfusion ↓"]
  B["Dysbiosis<br/>正常菌叢 → 院內致病菌過度生長"]
  C["Epithelial apoptosis<br/>Tight junction 鬆開"]
  D["Gut barrier 破壞<br/>Permeability ↑"]
  E["Inflammatory mediator、胰酶、FFA<br/>經 mesenteric lymph 進入全身"]
  F["Systemic inflammation<br/>→ 器官衰竭"]
  G["GI dysfunction<br/>Gastric emptying 延遲、dysmotility<br/>Stress ulcer<br/>長期禁食 → mucosal atrophy"]
  A --> C
  A --> G
  B --> F
  C --> D --> E --> F
  G --> D
```

（依原圖內容重新繪製）

- 腸道平時有消化、吸收、排泄、免疫、內分泌、屏障功能；重症時屏障被破壞，加上 **dysbiosis**，腸道變成全身發炎的來源
- 訊號也可經 **vagus nerve（gut-brain-immune axis）** 與 mesenteric lymph 傳出
- Gastric emptying 變慢、dysmotility 的原因：MODS、shock、**vasopressor、sedative、opioid**
- **禁食 ≥ 4 天** → duodenal mucosal atrophy、permeability 異常
- EN 的好處：維持腸黏膜完整、維持 microbiome 多樣性、維持腸道免疫與代謝功能
- 人工營養本身的副作用：tube 移位、aspiration pneumonia、bloodstream infection、diarrhea、腹壓上升、**intestinal ischemia**、liver steatosis、hyperglycemia、dyslipidemia、refeeding syndrome

## 3. Malnutrition 與營養評估

### 診斷：GLIM 兩步驟（2016）

1. **篩檢**：任何驗證過的工具找出高風險病人
2. **診斷與分級**：至少 **1 個 phenotypic ＋ 1 個 etiologic** 條件

| Phenotypic | Etiologic |
| --- | --- |
| 非刻意體重減輕 | 攝取或吸收減少 |
| 低 BMI | Inflammation 或疾病負擔 |
| 肌肉量減少 | |

- ICU malnutrition 盛行率 **38–78%**；與 ICU 住院天數、再入 ICU、感染、死亡率 ↑ 獨立相關
- 一項 6,518 人研究：protein-energy malnutrition 的 30 天死亡 adjusted OR 2.10

### 評估工具的限制

> [!warning] Albumin 不是營養指標
> - Albumin、prealbumin（transthyretin）、transferrin、RBP 在 **infection／inflammation 時肝臟合成下降**，也受水分、肝病、蛋白流失影響
> - **重症病人的 albumin 低，反映的多半是疾病嚴重度，不是營養狀態**
> - 體重也不可靠：輸液造成 fluid shift

| 工具 | 內容 | 重點 |
| --- | --- | --- |
| SGA、MNA、MUST 等 | 營養評估 | 原書列為 ICU 可用的驗證工具 |
| **NRS-2002** | 年齡、進食量、體重減輕、BMI、疾病嚴重度 | 入 ICU **≥ 5** 與死亡率相關 |
| **NUTRIC score** | 年齡、APACHE II、SOFA、共病數、住院到入 ICU 天數 | **不含直接營養指標**；觀察性研究：高分者多吃與死亡率較低相關 |

> [!warning] NUTRIC 的爭議
> PermiT 的 post-hoc 分析：不論 NUTRIC 高（> 4）或低，permissive underfeeding 與標準餵食的死亡率都沒差 → 目前**沒有 RCT 證明**用 NUTRIC 挑出來的高風險病人餵多比較好

## 4. 熱量需求怎麼估

### 最準：Indirect calorimetry（IC）

- 量 VO₂ 與 VCO₂，用 **Weir 公式**：EE（kcal/day）＝［3.941 × VO₂（L/min）＋ 1.11 × VCO₂（L/min）］× 1,440
- 但**沒有強證據證明用 IC 改善預後**（EAT-ICU：IC 引導、day 1 就給 100% → 負平衡較少，但 6 個月生活品質沒差）
- 不準的情況：躁動、體溫或 pH 不穩、**FiO₂ > 60%**、**RRT**、**ECMO**
- 實務：ICU 病人做 IC 的比例 < 1%

### 替代方法

- **Ventilator 的 VCO₂**：EE ≈ **8.19 × VCO₂（mL/min）**，比預測公式準，但不如 IC
- ESPEN：插管病人建議 IC；沒有就用 PA catheter 的 VO₂ 或呼吸器 VCO₂
- ASPEN 2016：預測公式或 **25–30 kcal/kg/day**

### 預測公式（Table 19-2 節選）

<div class="orig-fig" data-src="重症醫學/nutrition-originals/table-02.png" data-label="Table 19-2"></div>

| 公式 | 用途與重點 |
| --- | --- |
| **Penn State 2003** | 呼吸器病人；以 Mifflin-St Jeor 為基礎，再加 **Tmax（最高體溫）** 與 **minute ventilation**；部分專家認為呼吸器病人最適合 |
| **Penn State 2010** | 呼吸器病人、**≥ 60 歲且 BMI ≥ 30** |
| Mifflin-St Jeor | 男：10 × wt ＋ 6.25 × ht − 5 × age ＋ 5；女：最後改 − 161 |
| Harris-Benedict | 常乘上 stress factor 1.3 |
| Ireton-Jones | 有呼吸器版與自主呼吸肥胖者版，含 trauma、burn 加分 |
| **ACCP** | **25 kcal/kg**；BMI 16–25 用實際體重，BMI > 25 用理想體重 |

- 參考體重：非肥胖者用**病前乾體重**；肥胖（BMI > 30）用 **adjusted body weight**
- 公式的準確度：只有約 **1/3 病人**落在實測值 ±10% 內 → 只是起點

（依原表內容重新整理）

## 5. 什麼時候開始 EN

- 第一週熱量赤字累積很快 → 早期營養的理由
- **Early EN（24–48 h 內）**：多個系統性回顧顯示比延後好；在擇期手術、外科重症、pancreatitis 可降低感染、住院天數、死亡
- 指引：ESICM 2017 Grade 2C；ASPEN 2016 證據 very low——**方向一致，但證據不強**

### 特殊情況（Table 19-3）

<div class="orig-fig" data-src="重症醫學/nutrition-originals/table-03.png" data-label="Table 19-3"></div>

| 情況 | 建議 |
| --- | --- |
| **Upper GI bleeding** | 24 h 內早期 EN 不增加再出血與死亡；**出血停止、沒有再出血跡象就可開始** |
| **Severe acute pancreatitis** | **NG 或 NJ feeding 優於 TPN**；早期 EN 優於延後 |
| **Bowel ischemia** | **暫停 EN** |
| **Bowel obstruction** | **暫停 EN** |
| Open abdomen | 早期 EN |
| TBI | 早期 EN |
| Stroke（缺血或出血） | 早期 EN |
| 腹部創傷（GI 連續性保留或已修復） | 早期 EN |
| 腹部手術（含主動脈手術） | 早期 EN |
| 腹部或食道術後併發症、無法經口 | EN 優於 PN，除非 GI 不連續、阻塞或 abdominal compartment syndrome |

（依原表內容重新整理）

## 6. EN 的實作

### 標準流程（Table 19-4）

<div class="orig-fig" data-src="重症醫學/nutrition-originals/table-04.png" data-label="Table 19-4"></div>

| 步驟 | 目的 |
| --- | --- |
| 1. 營養風險篩檢 | 找出需要特別處理的人，尤其 **refeeding 高風險** |
| 2. 放 feeding tube（NG／OG／nasoenteral） | 開始前確認位置，**通常照 X-ray** |
| 3. 估熱量（**至少每週重估一次**） | 漸進達到需求 |
| 4. 估蛋白（原書：1.2–2.0 g/kg/day） | — |
| 5. 啟用 EN protocol | 安全加量、監測 intolerance |
| 6. 電解質 protocol：refeeding 高風險者 **P、K 每天 2 次 × 前 48 h**，其他人每天測（加 Na、Mg） | 抓出與預後不良相關的電解質異常 |
| 7. 預防 aspiration：**床頭抬高 30–45°**；胃餵 GRV 持續 **> 500 mL/6 h** 考慮 postpyloric | 減少 aspiration、提升餵食效率 |
| 8. Bowel protocol | 預防便秘與腹瀉 |

（依原表內容重新整理）

### Feeding tube

- 材質：silicone（軟、壁薄易壞）或 polyurethane（耐用）；成人 10–18 Fr
- 經鼻／口的管子用於短期（**4–6 週**）；預期 EN **> 4 週** → **gastrostomy**
- 確認位置：

> [!danger] Tube 位置確認
> - **聽診打氣、看抽出物、冒泡、石蕊紙、超音波、capnography 都不可靠**
> - Aspirate **pH < 5.5** 較可靠；**==X-ray 是 gold standard==**
> - 可能誤入 trachea、lung，甚至顱內；guidewire 重插從側孔穿出可造成穿孔
> - **Acute variceal bleeding 後 3 天內**盡量避免放 feeding tube

### 胃 vs 幽門後（postpyloric）

- 17 個 RCT 的 meta-analysis：postpyloric 多給約 **12%** 熱量、GRV 較少，但**死亡、肺炎、aspiration 沒差**
- **適合 postpyloric**：aspiration 風險高（嚴重 GERD、gastroparesis、gastric outlet obstruction）、胃十二指腸發炎、近端 fistula
- 放置成功率：自發或 prokinetic 協助只有 5–15%；**胃內打氣（air insufflation）** 成功率最高（約 88%）、prokinetic 次之；electromagnetic guide 約 85%
- ⚠️ **高劑量 vasopressor 時不要 jejunal feeding**：bowel ischemia 可達 8.5%、死亡率 46–100%

### 連續 vs 間歇

| 方式 | 做法 |
| --- | --- |
| **Continuous** | 幫浦 24 h；**多數 ICU 用這個** |
| Cyclic | 幫浦，休息 6–12 h |
| Intermittent | 每 4–6 h、20–60 分鐘 |
| Bolus | Syringe 4–10 分鐘 |

- 起始 **20–50 mL/h**，每 4–24 h 加 **10–25 mL/h** 到目標
- Continuous 較快達標、aspiration 可能較少；intermittent 較「生理」（刺激肌肉合成、腸道荷爾蒙）
- **沒有一種方式證明臨床較好**；intermittent 的血糖波動較大

## 7. PN vs EN

### PN 處方（Table 19-5，ESPEN）

<div class="orig-fig" data-src="重症醫學/nutrition-originals/table-05.png" data-label="Table 19-5"></div>

| 成分 | 建議 |
| --- | --- |
| **Glucose** | 最少 2 g/kg/day，24 h 輸注；**不超過 5 mg/kg/min** |
| **Amino acid** | 均衡配方，常用 1.2–2.0 g/kg/day（依指引而異） |
| **Lipid** | LCT 或 MCT emulsion，0.7–1.0 g/kg/day，12–24 h；**上限 1.5 g/kg/day**；可加 fish oil（EPA／DHA）0.1–0.2 g/kg/day |
| **電解質（每 L）** | Na 100–150、K 50–100、Mg 8–24、Ca 10–20、P 15–30 mEq；依血中濃度調整 |
| **維生素** | 商用綜合維他命；**vitamin K 要每週另外加一次**；部分病人要額外補（如透析者的 thiamine） |
| **微量元素** | Copper、zinc、selenium、chromium |

（依原表內容重新整理）

### PN 的優缺點

- 優點：給得到（EN 常被中斷）
- 缺點：貴、需要 CVC（pneumothorax、DVT、CLABSI）、代謝異常、容易 overfeeding、**繞過腸道**（沒有 EN 對黏膜的好處）

### 證據

| 試驗 | 設計 | 結果 |
| --- | --- | --- |
| **CALORIES** | 早期 EN vs 早期 PN（36 h 內） | 30 天死亡、感染**沒差** |
| **NUTRIREA-2** | **Shock** 插管病人，24 h 內 EN vs PN，day 1 就給滿 | 28 天死亡沒差；**EN 組 bowel ischemia 與 colonic pseudo-obstruction 約 4 倍** |
| Swiss SPN | EN 不足者加 PN | 院內感染較少 |
| **EPaNIC** | Supplemental PN 早（48 h 內）vs 晚（day 8 後），4,640 人 | **晚給 PN 較好**：較早活著離開 ICU、感染、cholestasis 較少、呼吸器與 RRT 較短 |
| PEPaNIC | 兒童，同上 | 晚給 PN 感染較少、ICU 較短 |
| EAT-ICU | IC 引導、含 SPN 給滿 vs 標準 | 6 個月功能沒差 |

- 早期 meta-analysis 說 EN 感染較少，但近年試驗 PN 與 EN **熱量相同時**感染沒差 → 血糖控制、CVC 照護進步、避免 overfeeding 讓 PN 變安全
- 原書引指引：ASPEN 2016 **第一週後**、已盡力讓 EN > 60% 仍不夠才加 PN（原書；已更新，見下方 🆕）；ESPEN 2018 EN 禁忌時 **3–7 天內**開始 PN

> [!info] 🆕 新版指引（ASPEN 2022、ESPEN 2023）
> - **ASPEN 2022**：
>   - 第一週 **PN 與 EN 當主要途徑結果相同**（證據高、強建議）→ EN 不可行或不耐受時用 PN，**重點是避免 overfeeding**（試驗用約 18–20 kcal/kg/day、蛋白 0.6–0.8 g/kg/day）
>   - **==Supplemental PN 不應在 ICU day 7 之前開始==**（證據高、強建議）；但試驗排除了 malnutrition 與肌肉量少的人，這些人要個別判斷
>   - Lipid emulsion：mixed-oil 或 100% soybean、fish oil 或非 fish oil 都可以；監測 triglyceride
> - **ESPEN 2023**：
>   - EN 禁忌 → **3–7 天內**開始 PN；嚴重 malnutrition 可早期漸進 PN
>   - 第一週 EN 吃不滿 → **個別評估**，約 day 4–7 考慮 SPN
>   - 早期不要一開始就給滿 EN 或 PN，**3–7 天內**才達到目標

## 8. 熱量目標

### 觀察性研究為何不可信

- **Immortal time bias**：要活得夠久才「達到目標」
- **Indication bias**：預後好的人被照顧得比較仔細
- 有些觀察性研究的效果大到不合理 → 多半是選擇偏差

### RCT

| 試驗 | 比較 | 結果 |
| --- | --- | --- |
| **PermiT** | Permissive underfeeding（40–60%）vs 標準（70–100%），**蛋白相同** | 90 天死亡**沒差** |
| **EDEN** | **ARDS**：trophic EN（15–25%）vs full EN 前 6 天 | Ventilator-free days、死亡、感染**沒差** |
| 另一 RCT | 15 vs 25 kcal/kg/day | 沒差 |
| **TARGET** | Energy-dense（1.5 kcal/mL）vs 1.0 kcal/mL，1 mL/kg/h，3,957 人 | 90 天死亡等所有結果**沒差** |

- 四篇系統性回顧：低 vs 高熱量**死亡沒差**；兩篇顯示低熱量 bloodstream infection、新 RRT 較少、呼吸器時間較短

### 指引的熱量建議（Table 19-6 熱量部分）

<div class="orig-fig" data-src="重症醫學/nutrition-originals/table-06a.png,重症醫學/nutrition-originals/table-06b.png" data-label="Table 19-6"></div>

| 指引 | 對象 | 建議 |
| --- | --- | --- |
| ASPEN 2016 | 一般 ICU | 無禁忌就早期 EN，**第一週內**逐步加到目標（原書；已更新，見下方 🆕） |
| ESPEN 2018 | ICU，尤其呼吸器病人 | 有 IC：**前 3 天 70%，day 3 後 80–100%**；用公式估：**< 70%** |
| ASPEN 2016 | **肥胖** | 有 IC：量到的 **65–70%**；用公式：BMI 30–50 → **11–14 kcal/kg 實際體重**；BMI > 50 → **22–25 kcal/kg 理想體重** |
| ASPEN 2016 | AKI | 和一般 ICU 一樣 |

（依原表內容重新整理）

> [!info] 🆕 新版指引（ASPEN 2022、ESPEN 2023）
> - **ASPEN 2022**：高 vs 低熱量結果沒差 → ==前 7–10 天 給 12–25 kcal/kg/day==（證據中等、弱建議）
>   - 血糖難控、respiratory acidosis、triglyceride 高時可再減量
>   - **Propofol 等 lipid 鎮靜劑的熱量要算進去**
> - **ESPEN 2023**：早期 **≤ 70% EE**（hypocaloric），**day 3 後**增加到 **80–100% 量到的 EE**；肥胖者沒有 IC 時用 **adjusted body weight** 估熱量

## 9. 蛋白質

### 支持「多給」的證據（多為觀察性）

- 早期熱量與蛋白不足 → psoas muscle 面積與密度下降
- 高 NUTRIC（≥ 4）者蛋白 ≥ 1.2 g/kg 與 28 天死亡較低相關
- 出院後 90 天死亡：住院期間每多 1 g/kg/day 蛋白，OR 0.83

### 反對「早期多給」的證據

- 高蛋白可能：**urea 生成 ↑**、刺激 **glucagon**（促進胺基酸分解）、**抑制 autophagy**
- **PEPaNIC** 預定分析（兒童）：第一週蛋白越多 → 感染越多、拔管與活著出 ICU 越慢
- **PROTINVENT**（回溯）：**前 3–5 天**高蛋白 → 長期死亡 ↑；**最低 6 個月死亡的模式是 day 1–2 < 0.8 → day 3–5 0.8–1.2 → day 5 後 > 1.2 g/kg/day**
- **PROCASEPT**：sepsis 病人 day 4–7 中等量（0.8–1.2）比高量（> 1.2）死亡較低
- 14 個 RCT 的 meta-analysis（3,238 人）：低 vs 高蛋白死亡沒差
- 直接比較的小型 RCT：較多蛋白改善 nitrogen balance、肌肉厚度，但**死亡、住院天數沒差**

### 原書結論

- 最佳劑量與時機**仍不清楚**
- 指引建議 **> 1.2 g/kg/day 實際體重**，但證據弱，且是 ICU 病人實際拿到的 2–3 倍
- 一般主張：**晚期多給，早期有爭議**；原書寫作時 EFFORT、TARGET-Protein 等試驗還在進行

### 指引的蛋白建議（Table 19-6 蛋白部分）

| 指引 | 對象 | 建議 |
| --- | --- | --- |
| ASPEN 2016 | 一般 ICU | **1.2–2.0 g/kg/day 實際體重** |
| ASPEN 2016 | 肥胖 | BMI 30–40：**2.0 g/kg/day 理想體重**；BMI ≥ 40：**最多 2.5 g/kg/day 理想體重** |
| ASPEN 2016 | AKI 未透析 | 同一般（1.2–2.0） |
| ASPEN 2016 | **HD 或 CRRT** | 增加，**最多 2.5 g/kg/day** |
| ASPEN 2015 | Cirrhosis、acute liver failure | **==不要限制蛋白==**（1.2–2.0 g/kg/day 乾體重） |
| ASPEN 2015 | Burn | 1.2–2.0 g/kg/day |
| ESPEN 2018 | 一般 ICU | **1.3 g/kg/day**，逐步給到 |

（依原表內容重新整理）

> [!info] 🆕 新試驗與新版指引（2022–2025）
> 原書寫作時還在進行的高蛋白試驗，結果都**沒有好處**：
>
> | 試驗 | 比較 | 結果 |
> | --- | --- | --- |
> | **EFFORT Protein**（*Lancet* 2023） | 高營養風險呼吸器病人：**≥ 2.2 vs ≤ 1.2 g/kg/day** | 活著出院時間**沒改善**；**AKI 與器官衰竭分數高者，高蛋白可能有害** |
> | **PRECISe**（*Lancet* 2024） | 呼吸器病人 EN：**2.0 vs 1.3 g/kg/day**（等熱量、雙盲） | 高蛋白組 180 天內**生活品質較差**，功能沒改善 |
> | **TARGET Protein**（*JAMA* 2025） | 3,397 人，高蛋白配方（100 g/L）vs 一般（63 g/L） | **沒有好處** |
>
> - **ESPEN 2023**：蛋白 **1.3 g/kg/day 逐步給到**（2023 年修訂項目之一）；肥胖者沒有其他測量時用 **1.3 g/kg adjusted body weight/day**
> - **ASPEN 2022**：資料不足，維持 **1.2–2.0 g/kg/day**，但強調**個別化**
> - 實務：==早期低量、隨病情穩定逐步增加；不要刻意追求 ≥ 2 g/kg/day，尤其 AKI 未透析、器官衰竭重的病人==

## 10. 高營養風險的病人

- 理論上高風險者最需要給滿，但**RCT 沒有證實**
  - PermiT post-hoc：用 NUTRIC、BMI、transferrin、phosphate、UUN、nitrogen balance 定義的高風險者，underfeeding 與標準餵食死亡相同
  - TOP-UP pilot：PN 補滿 vs 只有 EN，高低 NUTRIC 都沒差
- 反而有證據顯示**急性期多給可能有害**：
  - Refeeding（EN 開始 72 h 內 hypophosphatemia）的 RCT：**限制熱量**組 60 天存活較高
  - EPaNIC：晚給 PN 的好處在**最重症**者也存在
- 結論：怎麼找出高風險者、給滿是好是壞，目前都不清楚

## 11. 特殊族群

### Shock 與 acute GI injury

- Vasopressor → 腸道低灌流；此時 EN 增加腸道代謝需求 → **demand-supply mismatch** → 可能 bowel ischemia、加重發炎
- 多數早期 EN 試驗**排除了高劑量升壓劑與嚴重 AGI**，且都**慢慢加量**（10–30 mL/h）
- **NUTRIREA-2**（shock、day 1 就給滿）：EN 組 vomiting、diarrhea、**bowel ischemia（2% vs < 1%）**、colonic pseudo-obstruction 較多
- 日本資料庫（52,563 人）：NE **< 0.1 及 0.1–0.3 µg/kg/min** 早期 EN 與 28 天死亡較低相關；**≥ 0.3** 沒差
- **ESICM 2017**：uncontrolled shock 等情況延後 EN；**shock 控制、呼吸衰竭代償、出血停止**後，從低速 trophic 開始；**不因 bowel sound 消失或 diarrhea 就延後**

> [!info] 🆕 新試驗與新版指引
> - **NUTRIREA-3**（*Lancet Respir Med* 2023，3,044 位呼吸器＋升壓劑的 shock 病人）：前 7 天 **低熱量低蛋白（6 kcal/kg、0.2–0.4 g/kg）vs 標準（25 kcal/kg、1.0–1.3 g/kg）**
>   - 死亡率**沒差**
>   - **低量組較快可以離開 ICU、併發症（vomiting、diarrhea、bowel ischemia 等）較少**
> - **ESPEN 2023**：shock 未控制就延後 EN；用輸液＋升壓劑控制後開始**低劑量 EN**，同時注意 bowel ischemia
> - **SSC 2026**：sepsis／septic shock 建議**早期 EN（72 h 內）**（條件式、證據非常低）

### NIV

- 很多 NIV 病人根本沒被餵（第一天約 40–60%）
- 法國觀察性研究：NIV 時 EN 與 28 天死亡較高、ventilator-free days 較少相關
- 解法（證據不足）：短暫改 **HFNC** 讓病人吃東西；**helmet NIV** 可以放 NG 管

### Prone position

- Feeding intolerance 較常見（約 25%），但系統性回顧顯示 prone vs supine 的 VAP、住院天數、死亡沒差
- 做法：**prone 時可以 EN**；床頭（reverse Trendelenburg）最多抬約 **30°**、**考慮常規 prokinetic**、密切監測 intolerance
- 一項前後比較：逐步加速＋頭高 25°＋預防性 erythromycin → 能給更多量，GRV、vomiting、VAP 沒增加

### Neuromuscular blocker

- Continuous NMB 會降低 EE；SCCM 沒有特別的營養建議
- 早期 EN 與較低死亡相關（觀察性），GRV 與 cisatracurium 無關 → **沒有嚴重 GI dysfunction 就可早期 EN**

### ECMO

- IC 會受 ECMO 的 O₂／CO₂ 交換干擾；公式可能高估或低估
- 早期 EN 與較低死亡、**較少** mesenteric ischemia 相關（觀察性）→ **逐步加量**
- 德國 2019 指引：用**體重公式**估熱量、不用 IC；沒有嚴重腸道功能異常或血流動力學不穩時可用 EN
- 🆕 ESPEN 2023：**prone 與 ECMO 都建議早期 EN**

### COVID-19

- 原則同一般 ICU：早期 EN、標準 polymeric 配方、trophic 起步
- 避免增加人員暴露的做法：**不量 GRV、不做 IC**

## 12. 提高營養攝取與配方選擇

### Feeding protocol

- **PEP uP**（加拿大）：熱量 60% vs 50%、蛋白 61% vs 50%；但 RCT 中 vomiting 較多（32% vs 12%）
- 加蛋白補充品、高蛋白配方可提高蛋白達成率
- **Protocol 增加攝取，但沒有降低死亡**

### 配方

| 類型 | 重點 |
| --- | --- |
| **Standard（polymeric）** | 完整蛋白、部分水解澱粉、LCT；符合基本需求 |
| **Diabetes-specific** | 減少 insulin 需求與血糖波動，一項 RCT 降低 ICU 感染 |
| AKI 用（低 K、低 P） | **有明顯電解質異常**時才用 |
| **BCAA**（valine、leucine、isoleucine） | Hepatic encephalopathy 有時使用，但**沒證據減少 encephalopathy** |
| **Elemental／semi-elemental（peptide）** | GI intolerance 時常考慮，但證據矛盾（SPIRIT：diarrhea 沒差）；**升壓劑 shock** 時可考慮 |

## 13. Immunonutrition

| 營養素 | 證據 | 結論 |
| --- | --- | --- |
| **Arginine** | Severe sepsis／septic shock 用含 arginine 等的配方**死亡率較高** | **Sepsis 不要用** |
| **Glutamine** | **REDOXS**：多重器官衰竭給高劑量（0.6 g/kg/day，EN＋PN）**死亡增加**；一般 ICU 無益；**burn**、trauma 有益 | 只給 **burn（> 20% TBSA）、trauma** |
| **Omega-3（EN）** | **OMEGA trial**（ALI）：沒好處、可能有害；meta-analysis 改善 ARDS 氧合與呼吸器天數，但死亡沒差；**bolus 給或配低蛋白時有害** | 不常規高劑量 |
| **Fish oil（IV lipid）** | 49 個 RCT：感染少 40%、ICU 與住院天數較短，死亡沒差（低品質） | 可加在 PN（0.1–0.2 g/kg/day） |
| **MetaPlus**（glutamine＋fish oil＋antioxidants 高蛋白 EN） | 感染沒差；**內科次族群 6 個月死亡 54% vs 35%** | 不要用 |

- **ASPEN 2016**：immune-modulating 配方不常規用，保留給 **TBI** 與**手術前後**病人；sepsis 不補 arginine
- **ESPEN 2018／2023**：不常規額外補 enteral glutamine 與高劑量 omega-3；例外是 **trauma 與 burn（> 20% TBSA）** 的 glutamine；不穩定或肝腎衰竭者**不要給 parenteral glutamine**

## 14. 微量營養素

- 理論：oxidative stress 是 ARDS、ischemia-reperfusion、sepsis MODS 的核心，重症病人 antioxidant 濃度常低
- 但近年試驗**沒好處**：
  - **REDOXS**：antioxidants 28 天死亡沒差
  - **IV selenium**（21 個 RCT）：死亡、感染、住院天數、腎功能、呼吸器天數都沒差
- **Thiamine**：malnutrition、**alcohol use disorder**、嚴重代謝壓力者**可能受益**
- Zinc：重症時會惡化，但補充是否有益不清楚
- **ESPEN 2018／2023**：**==沒有證實缺乏，就不給高劑量 antioxidant==**（copper、selenium、zinc、vitamin E、C）；PN 每天都要給微量營養素

> [!info] 🆕 新版指引（SSC 2026、ESPEN 2023）
> - **SSC 2026**：sepsis／septic shock **不建議 IV vitamin C**（條件式、證據低）；**不建議用 vitamin D 治療 sepsis**（一般營養中的低劑量補充不在此限）
> - **ESPEN 2023**：高風險病人檢驗 **vitamin D**（2023 年合併修訂的項目）

## 15. Enteral feeding intolerance

- 盛行率約 **38%**；「GRV 太大」的定義從 75 到 500 mL 都有（中位數 250 mL）
- Intolerance 與死亡、ICU 天數 ↑ 相關

### GRV 要不要量

- 不量 GRV 的 RCT：**VAP 沒增加**
- 5 個研究 meta-analysis：不量 → **intolerance 減少**、死亡與 VAP 沒差
- 前後研究：不量之後給更多 EN、少用 prokinetic

> [!tip] ASPEN 2016 的做法
> - **==不要把 GRV 當常規監測==**
> - **GRV < 500 mL 且沒有其他 intolerance 症狀 → 不要停 EN**

### Prokinetics

- 13 個 RCT（metoclopramide、erythromycin、domperidone）：GRV 與 intolerance 減少，**vomiting、diarrhea、肺炎、死亡沒差**
- PROMOTE：ulimorelin（ghrelin agonist）vs metoclopramide 沒差
- 🆕 ESPEN 2023 劑量：**IV erythromycin 第一線，100–250 mg TID，24–48 h**（day 3 就停）；IV metoclopramide 單用或合併 erythromycin 是替代

### Diarrhea 與便秘

- 主要原因：**dysbiosis、antibiotics、配方**（難吸收的可發酵成分、缺少某些纖維）
- 先找**可治療的原因**（例如 *C. difficile*、藥物）；沒找到 → 換配方、加 **loperamide**
- ASPEN 2016：持續 diarrhea 用**含混合纖維的商用配方**；沒反應再用 **small peptide 配方**
- 用 bowel protocol 預防便秘

## 16. Refeeding syndrome

| 項目 | 內容 |
| --- | --- |
| 發生 | 急性或慢性熱量缺乏後，重新給 EN 或 PN |
| **Hallmark** | **Hypophosphatemia**：P **0.32–1 mmol/L（約 1–3.1 mg/dL）**，或比基準**下降 > 30%** 或 > 0.16 mmol/L，**通常在開始餵後 72 h 內** |
| 合併 | **低 Mg、低 K** → GI、肺、心臟併發症；**thiamine 缺乏**常被誘發 |
| 發生率 | 0–80%（定義差異大） |
| 預後 | 住院較久、死亡率較高 |
| 處置 | **補電解質＋vitamin B1**、控制血糖（必要時 insulin）；**==熱量限制約 500 kcal/day 幾天==**與預後改善相關 |

- 機轉：給 glucose → **insulin ↑** → glucose、phosphate、K、Mg **移入細胞**（合成 ATP、2,3-DPG）
- 🆕 ESPEN 2023：P、K、Mg **每天 2–3 次**；出現 refeeding hypophosphatemia → **限制熱量 48 h，之後漸增**

> [!danger] Thiamine 先於 glucose
> 高風險病人（malnutrition、alcohol use disorder、長期 vomiting、cancer）開始營養或給 glucose 前先補 **thiamine**，避免誘發 Wernicke encephalopathy（見下方考題 114-145）

## 17. 營養期間的監測

- **早期**最需要密切監測：部分病人會有不良代謝反應（INTACT trial 的電解質異常）
- 晚期也要避免 over- 與 underfeeding
- **血糖**：前 48 h 及穩定前每 **4–6 h** 測；目標 **145–180 mg/dL（8–10 mmol/L）**
  - 🆕 **SSC 2026**：sepsis／septic shock **glucose ≥ 180 mg/dL 才開始 insulin**（強建議、證據中等）；ESPEN 2023：**> 10 mmol/L（180 mg/dL）** 開始 insulin、前兩天至少每 4 h 測
- **電解質**：Na、K、Mg、P；最佳頻率不明，**早期多數至少每天**；依 refeeding 風險、insulin、RRT 調整
- **肝指數異常、hypertriglyceridemia → 想到 overfeeding**，重新評估熱量來源（含 propofol）
- 身體組成（BIA、超音波、CT）：有潛力但未證實
- **拔管後 dysphagia**：拔管 3 h 內篩檢約 12% 異常，60% 持續到出院，是 28 及 90 天死亡的獨立預測因子 → **需要時繼續人工餵食直到吞嚥恢復**

## Pearls & Pitfalls

> [!tip] Pearl
> - **第一週少給一點沒關係**：PermiT、EDEN、TARGET、NUTRIREA-3 都顯示少給不會更差
> - **蛋白也是慢慢加**：day 1–2 < 0.8 → day 3–5 0.8–1.2 → 之後 > 1.2 g/kg/day（PROTINVENT 的模式），新版 ESPEN 目標約 1.3
> - **Propofol 是 1.1 kcal/mL 的脂肪**，算熱量時別漏掉
> - **Prone、NMB、ECMO 都可以早期 EN**
> - Feeding tube 位置以 **X-ray** 確認

> [!warning] Pitfall
> - 用 **albumin、prealbumin** 判斷 ICU 病人的營養狀態
> - 因為**沒有 bowel sound** 就不開始 EN
> - **常規量 GRV**、GRV 200–300 mL 就停餵
> - Shock 還沒穩、升壓劑還在加就**一口氣給滿 EN**，或在高劑量升壓劑下 **jejunal feeding**
> - 第一週 EN 不夠就**急著加 supplemental PN**（EPaNIC；ASPEN 2022 day 7 前不要）
> - 為了「保肌肉」給到 **≥ 2 g/kg/day 蛋白**（EFFORT、PRECISe 無益，AKI 可能有害）
> - **Sepsis 給含 arginine** 的 immunonutrition；多重器官衰竭給高劑量 glutamine
> - Malnutrition 病人**沒先補 thiamine、沒追 phosphate** 就開始給熱量
> - Cirrhosis 病人**限制蛋白**

## 🎯 內專考點

> [!example] 出題規律
> 內專很少直接考 ICU 熱量與蛋白劑量，主要從其他科考營養觀念：**pancreatitis 選 EN 不選 TPN**（考 2 次）、**refeeding 低血磷的機轉**、**管灌不能預防 aspiration**、**疑似 Wernicke 先給 IV thiamine**。

題號格式為「年份-題號」，可到 [內專刷題網站](http://imboard.dirty-wolf.com/) 用「依年份練習」→「跳題」查看原題與詳解。每張卡片點開即可看到內容。

### EN 優於 TPN

> [!note]- 106-059｜酒精性 acute pancreatitis、暫時無法進食 → 下一步治療
> **情境**：34 歲女性，酒精相關 pancreatitis
> - 上腹痛轉移到背部、噁心、vomiting 5 天
> - 38.2℃、HR 101、腹部壓痛、**bowel sound hypoactive**
> - WBC 15,400、lipase 924、amylase 388
> - CT：pancreas diffuse edema＋peripancreatic fluid，**沒有 necrosis**
>
> **問**：最適合的下一步？（nasojejunal tube EN／IV imipenem／pancreatic debridement／parenteral nutrition／oral metronidazole）
>
> **答**：**Nasojejunal feeding tube 的 enteral nutrition**
>
> **重點**：
> - 病人短期內無法經口 → **GI 途徑營養優先於 TPN**；TPN 只在 GI 途徑不可行、不耐受或熱量不足時才用
> - 發燒與 WBC 高是 SIRS，**沒有感染證據不給 antibiotics**（imipenem、metronidazole 錯）
> - **沒有 necrosis 就沒有清創對象**；即使 infected necrosis 也盡量延後到約 4 週
> - 輕症者能吃就早點經口吃，不必一律放鼻腸管（PYTHON trial）

> [!note]- 109-061｜輕症 gallstone pancreatitis 的處置（TPN 是干擾選項）
> **情境**：55 歲男性，6 週內兩次飯後右上腹痛
> - 黃疸、腹部 tenderness 無 guarding、bowel sound hypoactive、**無發燒**
> - 超音波：gallstone，**無 cholecystitis、CBD 不擴張**
> - 補液 12 h 後 bilirubin、ALT、lipase 快速下降
>
> **問**：最適當處置？（出院前 cholecystectomy／CCK-HIDA／ERCP＋sphincterotomy／IV imipenem／TPN）
>
> **答**：**出院前進行 cholecystectomy**
>
> **重點**：
> - 輕症 gallstone pancreatitis → **同次住院切膽囊**預防復發（PONCHO trial）
> - 沒有 cholangitis 或持續阻塞 → 不做緊急 ERCP；沒有感染 → 不給 antibiotics
> - **輕症 → 24–48 h 內依耐受度經口進食**，不需要 TPN

### Refeeding syndrome

> [!note]- 110-060｜T1DM 體重減輕後給 PN，第 3 天 P 0.8 → 機轉
> **情境**：26 歲 type 1 DM 女性
> - 一個月食慾差、體重減 3 kg（6%）
> - 入院因 anorexia 給 **partial parenteral nutrition**
> - **第 3 天 phosphate 0.8 mg/dL**
>
> **問**：急性低血磷最可能的機轉？（DKA 急性期／hungry bone／primary hypoparathyroidism／renal phosphate wasting／磷移入細胞內）
>
> **答**：**Shift of phosphorus into intracellular stores**
>
> **重點**：
> - **Refeeding syndrome**：malnutrition 後重新給熱量 → **insulin ↑** → glucose 與 phosphate 進入細胞
> - DKA **治療前**血磷常正常或偏高，治療後才低
> - Hungry bone 是副甲狀腺／甲狀腺術後；hypoparathyroidism 是**高**血磷；renal wasting 要有尿磷流失證據
> - 預防：低熱量起始、**給 glucose 前補 thiamine**、密切追 P／K／Mg

### 管灌與 aspiration

> [!note]- 108-024｜Aspiration pneumonia 何者錯誤（管灌可避免吸入？）
> **情境**：關於 aspiration pneumonia 的五個敘述
>
> **問**：哪些錯誤？
> - (1) 近年 anaerobes 的重要性漸漸高於 aerobes → **錯**
> - (2) COPD 是危險因子 → 對
> - (3) **Tube feeding 很安全，可避免吞嚥不佳者發生 aspiration pneumonia** → **錯**
> - (4) 吸入大量酸性胃內容物才容易 chemical pneumonitis → 對（考年觀點）
> - (5) 社區型可用 ampicillin-sulbactam、ertapenem 或 FQ → 對
>
> **答**：**(1)+(3)**
>
> **重點**：
> - **管灌不能消除吸入風險**：胃內容物仍可逆流吸入 → 本篇 Table 19-4 的預防方法是**床頭抬高 30–45°**、持續大量 GRV 考慮 postpyloric
> - 社區型 aspiration pneumonia 以 aerobes 與 CAP 常見菌為主，不常規加 anaerobic coverage（除非 lung abscess、empyema）

### Thiamine

> [!note]- 114-145｜胃癌長期 vomiting、confusion＋ataxia＋nystagmus → 優先處置
> **情境**：68 歲男性，gastric cancer
> - 兩個月 anorexia、持續 vomiting、體重明顯下降
> - 近日 confusion、走路不穩、反應遲鈍
> - PE：**nystagmus、cerebellar gait**
>
> **問**：疑似 Wernicke encephalopathy，優先安排？
> - (1) Brain MRI → **優先**
> - (2) 高劑量 IV thiamine → **優先**
> - (3) CT angiography → 非優先
> - (4) 感染與免疫相關血液檢查 → 非優先
>
> **答**：**(1)+(2)**
>
> **重點**：
> - Wernicke 不只發生在酒精使用者：**cancer、持續 vomiting、malnutrition** 都是風險
> - **疑似就立即給 IV thiamine（200 mg TID），先於任何 carbohydrate**；抽血驗 thiamine 不可延遲給藥
> - MRI 用來支持診斷
> - 連結本篇：malnutrition 病人開始營養（refeeding）前要先補 thiamine

### 模擬題

> [!question]- 模擬題 1（點開作答）
> 一位 65 歲、60 kg 男性因 septic shock 插管，入 ICU 第 1 天 norepinephrine 0.4 µg/kg/min 仍在往上調，乳酸 6 mmol/L。下列關於營養的處置，何者**最適當**？
>
> (A) 立即經 nasojejunal tube 給 25 kcal/kg/day 的 EN
> (B) 立即開始 TPN，第 1 天就給滿熱量
> (C) 暫緩 EN，待 shock 控制後以低速 trophic EN 開始，逐步加量
> (D) 因為沒有 bowel sound，至少等到排氣後再開始 EN
> (E) 先給 2.0 g/kg/day 高蛋白配方預防肌肉流失
>
> > [!success]- 答案與詳解
> > **答案：(C)**
> >
> > - **Uncontrolled shock** 時 EN 可能造成 demand-supply mismatch 與 bowel ischemia → 先暫緩；控制後低劑量起步（ESICM 2017、ESPEN 2023）
> > - (A) 錯：高劑量升壓劑下 **jejunal feeding** 與 bowel ischemia、高死亡率相關；NUTRIREA-2 day 1 給滿 EN 也增加 bowel ischemia
> > - (B) 錯：急性早期不要給滿（ESPEN 2023 ≤ 70%；ASPEN 2022 12–25 kcal/kg 且避免 overfeeding）
> > - (D) 錯：**不因 bowel sound 消失就延後 EN**
> > - (E) 錯：早期高蛋白沒有好處（EFFORT、PRECISe），蛋白應逐步增加

> [!question]- 模擬題 2（點開作答）
> 下列關於重症營養的敘述，何者**錯誤**？
>
> (A) 依 ASPEN 2022，EN 不足時的 supplemental PN 不應在 ICU 第 7 天前開始
> (B) 依 ASPEN 2016，GRV < 500 mL 且無其他 intolerance 症狀時不應停止 EN
> (C) 確認 feeding tube 位置最可靠的方法是聽診打氣聲
> (D) Refeeding syndrome 的 hallmark 是 hypophosphatemia，通常在開始餵食 72 小時內出現
> (E) Glutamine 的額外補充保留給 burn 與 trauma 病人
>
> > [!success]- 答案與詳解
> > **答案：(C)**
> >
> > - 聽診打氣、看抽出物、石蕊紙、capnography 都**不可靠**；pH < 5.5 較可靠，**X-ray 是 gold standard**
> > - (A) 對：EPaNIC 證據，ASPEN 2022 強建議
> > - (B) 對：GRV 不當常規監測
> > - (D) 對：P 下降 > 30% 或 < 1 mmol/L，72 h 內
> > - (E) 對：REDOXS 顯示多重器官衰竭給高劑量 glutamine 死亡增加；ESPEN 只建議 burn（> 20% TBSA）與 trauma

## 相關筆記

- [[critical-care/icu-sedation|ICU 止痛、鎮靜與肌肉鬆弛劑]]（propofol 熱量與高 TG）
- [[critical-care/icu-book/index|The ICU Book 總覽]]
- [[critical-care/icu-book/icu-10-iv-fluids|ICU Book ⑩ 靜脈輸液]]（D5W、propofol 以外的熱量來源）
- [[critical-care/ards|ARDS]]（EDEN、prone 時的 EN）
- [[critical-care/ccu-orientation/ccu-1-workflow|CCU：每日流程]]（低血磷與拔管、refeeding）
- [[gastroenterology/acute-pancreatitis|急性胰臟炎]]（EN 優於 TPN）
- [[nephrology/calcium-phosphate-disorders|鈣磷鎂異常]]（refeeding 低血磷）
- [[endocrinology/dka-hhs|DKA 與 HHS]]（insulin 治療後低血磷）

## 參考資料

- Al-Dorzi HM, Arabi YM. Chapter 19: Nutrition for Critically Ill Patients. In: Schmidt GA, Kress JP, Douglas IS, eds. *Hall, Schmidt and Wood's Principles of Critical Care*. 5th ed. McGraw Hill; 2024.（參考資料庫：`重症醫學/重症營養.pdf`）
- Compher C, Bingham AL, McCall M, et al. Guidelines for the provision of nutrition support therapy in the adult critically ill patient: the American Society for Parenteral and Enteral Nutrition. *JPEN J Parenter Enteral Nutr*. 2022;46:12–41. doi:10.1002/jpen.2267
- Singer P, Reintam Blaser A, Berger MM, et al. ESPEN practical and partially revised guideline: clinical nutrition in the intensive care unit. *Clin Nutr*. 2023;42:1671–1689.
- Prescott HC, Antonelli M, Alhazzani W, et al. Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2026. *Crit Care Med*. 2026. doi:10.1097/CCM.0000000000007075
- Heyland DK, Patel J, Compher C, et al. The effect of higher protein dosing in critically ill patients with high nutritional risk (EFFORT Protein). *Lancet*. 2023;401:568–576.
- Bels JLM, Thiessen S, van Gassel RJJ, et al. Effect of high versus standard protein provision on functional recovery in people with critical illness (PRECISe). *Lancet*. 2024;404:659–669.
- Summers MJ, Chapple LS, et al. Augmented enteral protein during critical illness: the TARGET Protein randomized clinical trial. *JAMA*. 2025;334:319–328.
- Reignier J, Plantefeve G, Mira JP, et al. Low versus standard calorie and protein feeding in ventilated adults with shock (NUTRIREA-3). *Lancet Respir Med*. 2023;11:602–612.
- Stoppe C, Ridley EJ, Lee ZY. Rethinking energy and protein provision for critically ill patients. *Intensive Care Med*. 2025;51:167–170.（專家建議，用於時間軸與「惡化就退回」）
- da Silva JSV, Seres DS, Sabino K, et al. ASPEN consensus recommendations for refeeding syndrome. *Nutr Clin Pract*. 2020;35:178–195.
- Singer P, Blaser AR, Berger MM, et al. ESPEN guideline on clinical nutrition in the intensive care unit. *Clin Nutr*. 2019;38:48–79.（原書引用版）
- McClave SA, Taylor BE, Martindale RG, et al. Guidelines for the provision and assessment of nutrition support therapy in the adult critically ill patient: SCCM and ASPEN. *JPEN*. 2016;40:159–211.（原書引用版）
- 內專考題：[內專刷題網站](http://imboard.dirty-wolf.com/)（106-059、109-061、110-060、108-024、114-145）
