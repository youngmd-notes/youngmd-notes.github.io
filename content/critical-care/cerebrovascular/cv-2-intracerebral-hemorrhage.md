---
title: ②腦內出血 Intracerebral Hemorrhage
aliases:
  - Intracerebral hemorrhage
  - ICH
  - 腦出血
  - 腦內出血
  - Cerebral amyloid angiopathy
tags:
  - 重症
  - 神經科
  - Hall Principles of Critical Care
---

> [!abstract] 一句話重點
> - **位置看原因**：**深部**（putamen、thalamus、pons、cerebellum）＝**長期高血壓**；**葉狀**＝想到 **CAA**（老人）、血管畸形、抗凝劑、腫瘤
> - **每個 ICH 都要問凝血**：PT、aPTT、血小板＋**問用藥**（**DOAC 驗不出來**）→ 盡快用專一藥物反轉；**吃抗血小板藥的 ICH 輸血小板反而有害**
> - **血壓**：原書 RCT 顯示 SBP < 140 沒有比 < 180 好；🆕 **INTERACT3 照護組合**（SBP < 140、血糖、體溫、反轉）**改善 6 個月預後**；🆕 避免 SBP < 130
> - **手術**：幕上**傳統開顱沒好處**；**小腦出血壓迫腦幹**可考慮；🆕 **ENRICH**：葉狀出血 30–80 mL、24 h 內**微創手術**改善預後
> - 血腫周圍的「水腫」（PHH）**和梗塞的水腫不同**，幾週內變大但**通常不造成惡化**
> - **不預防性用抗癲癇藥**；cEEG 沒有改善預後

> [!info] 這篇在回答什麼
> 1. 這個出血**是什麼原因**？（位置、年紀、用藥）
> 2. 怎麼**阻止血腫變大**？（凝血、血壓、止血藥）
> 3. **什麼時候要開刀**、ICP 怎麼處理、**什麼時候可以重新抗凝**？

> [!tip] 💊 劑量一次查
> 這篇提到的所有藥物（溶栓劑、降壓藥、反轉劑、mannitol、高張食鹽水、nimodipine…）的**劑量、途徑、頻率、上限**整理在 [[critical-care/cerebrovascular/cv-5-drug-dosing|⑤急性期用藥與劑量]]

> [!tip] 💡 先抓主線：ICH 的敵人是「血腫還在長」
> 小血管破掉後，血腫在**前幾個小時**還會繼續變大（hematoma expansion），變越大預後越差。所以急性期所有處置都在做同一件事：**讓血盡快停**——
> - 凝血有問題 → **反轉**（最有效、最急）
> - 血壓高 → **降**（推動出血的壓力）
> - 凝血正常的人給止血藥（rFVIIa、TXA）→ 血腫小一點，但**預後沒有改善**
>
> 沒吃抗凝劑的人，**12 h 後**血腫很少再長；**吃口服抗凝劑的人，可以持續好幾天**——這就是反轉這麼重要的原因。

## 原因

- **最常見：深部出血**（basal ganglia、thalamus、pons、cerebellum），中老年**長期高血壓**；也和糖尿病、男性、非白人有關；**< 45 歲**偶爾是血管畸形

<div class="orig-fig" data-src="重症醫學/cerebrovascular-originals/figure-04.png" data-label="Figure 86-4"></div>

*原圖：高血壓性出血的典型位置——A putamen、B thalamus、C pons、D cerebellum*

- **葉狀（lobar）出血**：高血壓也是危險因子，但**比深部出血更常找到其他原因**
  - **Cerebral amyloid angiopathy（CAA）**：**60–90 多歲**越來越重要；出血在皮質下白質；MRI 常看到**以前葉狀的微出血**（高血壓型的微出血在 basal ganglia、thalamus）；也和**凸面蜘蛛膜下腔出血**、**superficial siderosis** 有關
  - **血管畸形**（AVM）

<div class="orig-fig" data-src="重症醫學/cerebrovascular-originals/figure-05.png,重症醫學/cerebrovascular-originals/figure-06.png" data-label="Figure 86-5、86-6"></div>

*原圖：Figure 86-5 右半球葉狀出血，血管攝影見大型 AVM；Figure 86-6 SWI 上大型葉狀出血＋多處微出血＋superficial siderosis（CAA）*

- **抗凝劑、溶栓劑**：任何位置都可能
- **ICU 特別注意**：後天出血傾向（抗凝劑、溶栓劑、**血小板低**）→ **一定要驗**
- 原發或轉移性腦瘤**偶爾**以 ICH 表現

| 線索 | 深部出血 | 葉狀出血 |
| --- | --- | --- |
| 典型病人 | 中老年、長期高血壓 | **老人（CAA）**、年輕人（AVM） |
| 位置 | putamen、thalamus、pons、cerebellum | 皮質下白質 |
| MRI 微出血 | basal ganglia、thalamus | **葉狀**；superficial siderosis |
| 要另外找 | < 45 歲 → 血管畸形 | 血管畸形、腫瘤、抗凝劑 |

## 急性處置：原書的提醒

- 和 AIS 不同，**原書寫作時沒有任何 ICH 的 RCT 顯示改善預後**；RCT 只找出「沒效的治療」
- 指引的建議來自觀察研究、病生理推論、其他疾病外推、專家意見；**陰性 RCT 的事後與次族群分析不能當作有效的證據**
- （原書；已更新，見下方 🆕 INTERACT3 與 ENRICH）

> [!info] 🆕 新版證據：ICH 第一次有 RCT 顯示改善預後
> - **INTERACT3（Lancet 2023）**：121 家醫院、7,036 人，stepped-wedge cluster RCT，比較「照護組合」vs 一般照護
>   - 組合內容（異常時 **1 小時內**達標、維持 7 天）：
>     - **SBP < 140 mmHg**
>     - 血糖：**沒有糖尿病 6.1–7.8 mmol/L（110–140 mg/dL）**、**糖尿病 7.8–10.0 mmol/L（140–180 mg/dL）**
>     - **體溫 ≤ 37.5°C**
>     - **Warfarin 反轉到 INR < 1.5**
>   - 6 個月功能預後較好（common OR **0.86**），嚴重不良事件也較少
> - **ENRICH（NEJM 2024）**：葉狀或前 basal ganglia 出血、**30–80 mL**、**LKN 24 h 內**，**微創 parafascicular 手術**＋內科治療 vs 內科治療 → 180 天功能預後較好；**效果主要來自葉狀出血**（前 basal ganglia 因無效提早停收）

## 初始評估與支持

- **約三分之一** ICH 病人因為意識差、無法保護呼吸道要插管；常用 **GCS ≤ 8** 當插管指標
- 插管時用**能抑制氣管反射的藥**，避免 ICP 上升
- 插管與鎮靜時可能需要等張輸液

## 血壓

> [!tip] 💡 白話
> 血壓推動出血，所以 ICH 要降壓；問題是**降到多少**。原書時代的 RCT 告訴我們「降到 140 沒有比 180 好」，但也證明「快速降到 140 大致安全」。後來 INTERACT3 把降壓和血糖、體溫、反轉**綁在一起、限時達標**，終於看到預後改善。實務上就是：**早點降、降到約 140、不要降過頭**。

- 急性 ICH 血壓高很常見，**最佳處置未知**
- 原書：多個大型 RCT 比較 6 h 內 SBP **< 180 vs < 140**，3 個月死亡或失能**沒有差別**；< 180 這個目標本身來自專家意見
  - 這些試驗大多收 SBP < 220；**SBP > 220 的 228 人**次族群結果同樣中性
  - 事後分析（24 h 內實際血壓 vs 預後）只能幫忙設計未來試驗，不能證明某個目標有效
  - 快速降到 < 140 大致可耐受，但**初始 SBP > 220、降得太猛**的人會有**神經學與腎功能惡化** → 密切監測
- 合併 ACS、急性心衰竭時另外需要降壓
- （原書；已更新，見下方 🆕）

> [!info] 🆕 新版建議
> - **INTERACT3**：SBP **< 140**，1 小時內達標（見上方）
> - 2025 AHA 高血壓指引（依綜述整理）：ICH 時 SBP **150–220 → 降到 130–140 並維持至少 7 天，< 130 就停降壓藥**；**SBP > 220 → 先降到 160–180**，**避免 < 130**
> - 2022 AHA/ASA ICH 指引相關整理：**發病 2 h 內開始、1 h 內達標**可能減少血腫擴大；SBP ≥ 220 者**前 6 h 降幅不要超過 40 mmHg**

## 凝血異常

- **所有 ICH 都要想凝血**：**立即抽 aPTT、PT、血小板**
- **==DOAC 造成的凝血異常常規檢驗驗不出來 → 一定要仔細問用藥與出血病史==**
- **盡快用專一藥物矯正**：

| 藥物 | 原書的反轉 | 🆕 更新 |
| --- | --- | --- |
| **Heparin** | **Protamine** | — |
| **Warfarin（VKA）** | **Vitamin K＋4F-PCC** | 2022 AHA/ASA：**INR ≥ 2.0 → 4F-PCC 25–50 IU/kg**（Class 1）；INR 1.3–1.9 → 10–20 IU/kg（2b）；**都加 IV vitamin K** |
| **Dabigatran** | **Idarucizumab** | 沒有 idarucizumab → PCC 或 aPCC、**透析**；2 h 內吃的 → 活性碳 |
| **Apixaban、rivaroxaban** | **Andexanet alfa**（原書時 edoxaban 尚未核准） | 🆕 **andexanet 2025-12 退出美國市場**（FDA：風險大於效益）→ **4F-PCC**（或 aPCC） |

- **出血擴大的時間**：沒吃抗凝劑 → **12 h 後很少**；**吃口服抗凝劑 → 可持續數天**
- **==7 天內吃過抗血小板藥的 ICH，輸血小板有害==**：3 個月死亡或失能 **72% vs 56%**（PATCH）

> [!tip] 怎麼給、給多少
> PCC 劑量、idarucizumab 5 g、protamine 的算法見 [[critical-care/bleeding-disorders/bd-3-factors-anticoagulants|抗凝劑反轉]]

## 止血藥

- **凝血正常的人**用促凝藥減少血腫擴大：**rFVIIa、TXA** 在 phase III RCT 中**血腫小一點，但臨床預後沒差**

## 手術

- **小腦出血**：傳統上接受開顱清除，但只有非隨機資料
  - Meta-analysis：**0–14 mL 保守治療功能較好**；**≥ 15 mL 手術降低死亡但功能沒有較好**
  - 目前無法確定誰會受益；**有症狀的腦幹壓迫、沒有腦室延伸或梗塞** → 合理的手術候選人
- **幕上 ICH（淺部或深部）**：RCT 顯示**開顱清除沒有好處**
- **微創清除**（立體定位溶栓、抽吸、內視鏡）：多個 RCT 正面，但**品質差**；較新的大型 phase III（**MISTIE III**，≥ 30 mL、72 h 內、導管抽吸＋血塊內 alteplase，506 人）**1 年死亡或失能沒差**
- 🆕 **ENRICH**：葉狀出血 30–80 mL、24 h 內 → 微創手術改善預後（見上方）

## ICP 增加

- 原因：**血塊的 mass effect**，或**腦室阻塞／腦室出血造成水腦**
- **血腫周圍低密度（PHH）**：CT 低密度、T2 高訊號，常被叫做「水腫」，但**和梗塞的水腫幾乎沒有共通點**
  - 之後幾週 PHH 會變大，但**不造成臨床惡化或半腦腫脹**；病理上腦含水量也沒有持續增加；ICP 監測顯示 **2 週內很少惡化**

<div class="orig-fig" data-src="重症醫學/cerebrovascular-originals/figure-07.png" data-label="Figure 86-7"></div>

*原圖：第 2 天與第 8 天 CT，血腫周圍低密度變大，但沒有 mass effect*

- 處置：床頭 30°（證據不足）、**mannitol 或高張食鹽水**（降 ICP，預後沒差；NCS 2020 在 ICH **偏好高張食鹽水**；劑量見 [[critical-care/cerebrovascular/cv-5-drug-dosing#D. 腦水腫與 ICP 升高（三種中風共用）|⑤用藥 D]]）、**類固醇沒用**、**短暫中度過度換氣（PaCO₂ 30–34）**
- **去顱減壓（不清血塊）**：研究品質差、無法評估；**ICH 的 ICP 變化和梗塞完全不同，梗塞的資料不能外推**
- ICP 監測與治療的價值未知
- **EVD**（水腦或腦室出血）：價值未知；**EVD 加 alteplase 沖洗**（CLEAR III）**180 天死亡或失能沒差**

## 何時重新抗凝

- **機械瓣**：觀察研究顯示 **3–6 天**重新開始可能最好
- **沒有機械瓣**（41 人）：中位 **7 天**（IQR 6–12）開始口服抗凝，**沒有血腫擴大**

## 支持性照護

| 項目 | 原書重點 |
| --- | --- |
| **中風病房** | 比一般病房**減少死亡或依賴**；ICU vs 中風病房、神經 ICU vs 一般 ICU 是否更好不清楚 |
| **心臟** | **最多 4%** 有 MI、VF、急性心衰竭 → **troponin、心電監測** |
| **長期血壓** | 長期降壓**減少 ICH 復發與缺血性中風**；2018 AHA 高血壓指引：SBP > 180 或 DBP > 120 → **1 週內開始兩種不同類一線口服藥**，1 個月再評估 |
| **血糖** | 沒有 ICH 專門 RCT；神經重症 19 個 RCT meta-analysis：**積極控制死亡率沒差**（🆕 INTERACT3 組合有血糖目標） |
| **體溫** | 發燒和預後差相關，但**誘導正常體溫沒有被證明有好處**；找感染（🆕 INTERACT3 組合 ≤ 37.5°C） |
| **癲癇** | 第一週臨床癲癇 **8%**；cEEG 抓到非痙攣性 **約 20%**、NCSE **≥ 9%** |
| **cEEG** | RCT（364 人）：cEEG 抓到較多癲癇（15.7% vs 4.4%）、改藥較多，但 **6 個月死亡率沒差**（ICH 次族群也沒差），存活者 mRS 反而 routine EEG 組較好 → **不支持 cEEG** |
| **預防性抗癲癇藥** | **不預防癲癇、不改善功能，可能讓認知變差** → **不給** |
| **尿管** | 不常規放 |
| **吞嚥** | 篩檢；前 7 天 NG，長期 → PEG |
| **DVT 預防** | **IPC**；預防性抗凝（4 個研究、1,000 人）：**PE 1.7% vs 2.9%**，DVT 沒差，死亡率有下降趨勢 → **證據弱但支持**使用 |
| **目標設定** | 預後評分幫助溝通；**病人偏好最重要** |

> [!tip] 這一章的分篇
> [[critical-care/cerebrovascular/index|總覽]]｜[[critical-care/cerebrovascular/cv-1-ischemic-stroke|①缺血性中風]]｜[[critical-care/cerebrovascular/cv-2-intracerebral-hemorrhage|②腦內出血]]｜[[critical-care/cerebrovascular/cv-3-subarachnoid-hemorrhage|③蜘蛛膜下腔出血]]｜[[critical-care/cerebrovascular/cv-4-icu-practice|④值班實戰]]｜[[critical-care/cerebrovascular/cv-5-drug-dosing|⑤用藥與劑量]]｜[[critical-care/cerebrovascular/cv-exam|⑥內專考點]]

## 相關筆記

- [[critical-care/bleeding-disorders/bd-3-factors-anticoagulants|抗凝劑反轉]]
- [[critical-care/bleeding-disorders/bd-4-dic-transfusion|血品與血小板輸注]]
- [[critical-care/icu-seizures|ICU 癲癇]]
- [[cardiology/atrial-fibrillation/af-esc-2024-2-anticoagulation|AF 抗凝]]

## 參考資料

- Powers WJ, Jordan JD. Chapter 86: Cerebrovascular Disease. *Hall, Schmidt and Wood's Principles of Critical Care*. 5th ed. McGraw Hill; 2024.（Figure 86-4～86-7；參考資料庫：`重症醫學/Cerebrovascular disease重症.pdf`）
- Qureshi AI, Palesch YY, Barsan WG, et al. Intensive blood-pressure lowering in patients with acute cerebral hemorrhage (ATACH-2). *N Engl J Med*. 2016;375:1033–1043.
- Rossetti AO, Schindler K, Sutter R, et al. Continuous vs routine electroencephalogram in critically ill adults with altered consciousness and no recent seizure. *JAMA Neurol*. 2020.
- 🆕 Greenberg SM, Ziai WC, Cordonnier C, et al. 2022 Guideline for the Management of Patients With Spontaneous Intracerebral Hemorrhage. *Stroke*. 2022;53:e282–e361.
- 🆕 Ma L, et al. The third Intensive Care Bundle with Blood Pressure Reduction in Acute Cerebral Haemorrhage Trial (INTERACT3). *Lancet*. 2023;402:27–40.
- 🆕 Pradilla G, Ratcliff JJ, Hall AJ, et al. Trial of Early Minimally Invasive Removal of Intracerebral Hemorrhage (ENRICH). *N Engl J Med*. 2024;390:1277–1289.
- 🆕 Blood pressure targets in acute ICH across 2023–2025 guidelines（含 2025 AHA 高血壓指引）. PMC12960239.
- 🆕 U.S. Food and Drug Administration. Update on the Safety of Andexxa: FDA Safety Communication. December 2025.
