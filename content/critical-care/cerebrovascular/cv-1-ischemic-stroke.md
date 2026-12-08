---
title: ①急性缺血性中風 Acute Ischemic Stroke
aliases:
  - Acute ischemic stroke
  - AIS
  - 缺血性中風
  - 血栓溶解
  - Thrombectomy
  - 取栓
tags:
  - 重症
  - 神經科
  - Hall Principles of Critical Care
---

> [!abstract] 一句話重點
> - **時間就是腦**：用 **Last Known Normal（LKN）**算時間，不是「被發現」的時間；**LKN < 24 小時**都可能有再灌流治療
> - **IV 溶栓（≤ 4.5 h、失能性缺損）**：alteplase **0.9 mg/kg（max 90 mg），10% 一分鐘推、其餘 60 分鐘滴**；🆕 或 **tenecteplase 0.25 mg/kg（max 25 mg）單次推**；血壓先 **< 185/110**，之後 24 h **< 180/105**
> - **取栓（≤ 24 h、ICA／M1 阻塞）**：0–6 h 只要 CT＋CTA；6–24 h 要加灌流影像；🆕 大梗塞（ASPECTS 3–5）與 basilar 阻塞也可取栓
> - 沒有再灌流治療：**aspirin 48 h 內**；輕中風 **DAPT 21 天**；**48 h 內全劑量抗凝沒有比較好**（連 AF 也是）
> - **大 MCA 梗塞**：水腫 **2–6 天最嚴重** → **≤ 60 歲**意識變差 48 h 內**去顱減壓**，死亡率減半
> - 沒溶栓時 **BP < 220/120 不用急著降**；🆕 取栓後 **SBP < 140 反而可能有害**

> [!info] 這篇在回答什麼
> 1. 這個病人**能不能打通血管**？打血栓溶解劑、取栓，還是兩個都做？
> 2. 沒辦法打通時，**抗血小板、抗凝**怎麼給？
> 3. 住進 ICU 後，**哪些併發症**會要命（水腫、出血轉化），支持性照護要注意什麼？

> [!tip] 💊 劑量一次查
> 這篇提到的所有藥物（溶栓劑、降壓藥、反轉劑、mannitol、高張食鹽水、nimodipine…）的**劑量、途徑、頻率、上限**整理在 [[critical-care/cerebrovascular/cv-5-drug-dosing|⑤急性期用藥與劑量]]
>
> 三種中風的整體邏輯見 [[critical-care/cerebrovascular/index|重症腦血管疾病總覽]]

> [!tip] 💡 先抓主線：為什麼越快越好、為什麼血壓不急著降
> 血管塞住後，中心的腦組織（**core**）幾分鐘內就死了，但周圍一圈（**penumbra**）靠側支循環「半死不活」地撐著。再灌流治療救的是 penumbra，而 penumbra 每分鐘都在變成 core——所以**每延遲一分鐘，好結果的機會就少一點**。
>
> 同樣的道理，penumbra 靠**血壓**推動側支循環活著，所以沒有要打通血管時，**高血壓是身體在自救**，降太多反而讓 penumbra 死掉。血壓要降，只有一個理由：**要打溶栓劑或取栓，為了減少出血**。

## 原因

- 急性缺血是**腦血流嚴重下降**：
  - **全腦**低灌流（低血壓、ICP 高）→ 大血管交界處的 **watershed（border zone）梗塞**；更久 → 瀰漫性腦傷，最嚴重是腦死
  - **局部**阻塞 → 局部梗塞
- **局部動脈病變**約占局部梗塞 **65–70%**：多是動脈上的斑塊形成血栓，再往下游栓塞；大動脈最常見是**動脈硬化**；小穿通枝病變 → **lacunar 梗塞**
- **心因性栓塞**在一般族群約 **30%**，在 **ICU 更重要**：
  - **AF 最常見**
  - 心臟或主動脈手術後、**感染性心內膜炎**（**溶栓禁忌**）、nonbacterial thrombotic endocarditis、MI 或心肌病變的心室壁血栓
- ICU 要記得的罕見原因：
  - **頸動脈或椎動脈剝離**（頸部外傷、揮鞭傷、**插管時過度後仰**）
  - 腦膜或腦膜旁感染造成的**動脈或靜脈血栓**
  - 經 **PFO** 的矛盾性栓塞

## 初始評估與支持

- **ABC**：多數病人吞嚥反射還在，但**腦幹梗塞或意識差**的可能要插管保護呼吸道；常合併心肺疾病
- **SpO₂ > 94% 不需要給氧**
- **矯正低血糖**（會假裝中風）
- **影像**：臨床高度懷疑 → **快速做非顯影 CT 排除出血**；CT 比 MRI 快、ICU 病人帶著設備也比較好做；典型病人**不需要等 CT 或 DWI 看到梗塞**才決定治療
- **兩個最重要的資訊**：
  - **發病時間＝LKN**：病人最後一次被確認正常的時間，**不是被發現的時間**；醒來才發現 → LKN 是睡前
  - **嚴重度＝NIHSS**（0–42，越高越重）＋**是否失能**：會不會影響洗澡、走路、如廁、吃飯或回去工作

## 急性再灌流治療的決策流程

<div class="orig-fig" data-src="重症醫學/cerebrovascular-originals/figure-01.png" data-label="Figure 86-1"></div>

```mermaid
flowchart TB
    A["確認是 AIS 症狀<br/>排除低血糖<br/>非顯影 CT 排除出血"] --> B["確認 LKN<br/>NIHSS、是否失能"]
    B --> T1["0–6 h"]
    B --> T2["6–24 h"]
    B --> T3["> 24 h"]
    T1 --> Q1{"失能性中風<br/>4.5 h 內可溶栓？"}
    Q1 -- 是 --> R1["IV 溶栓"]
    R1 --> Q2
    Q1 -- 否 --> Q2{"失能性中風<br/>6 h 內可取栓？"}
    Q2 -- 是 --> C1["CTA／MRA"]
    C1 -- "ICA／M1 阻塞" --> R2["取栓"]
    C1 -- 沒有 --> Q4
    Q2 -- 否 --> Q4
    T2 --> Q3{"符合 DEFUSE 3（NIHSS ≥ 6、6–16 h）<br/>或 DAWN（NIHSS ≥ 10、6–24 h）？"}
    Q3 -- 是 --> C2["灌流影像"]
    C2 -- 符合 --> R3["取栓"]
    C2 -- 不符合 --> Q4
    Q3 -- 否 --> Q4{"延長窗溶栓<br/>4.5–9 h 或醒來才發現？"}
    Q4 -- 是 --> C3["MRI DWI-FLAIR<br/>或灌流 mismatch"]
    C3 -- 符合 --> R4["IV 溶栓"]
    C3 -- 不符合 --> Q5
    Q4 -- 否 --> Q5{"輕中風 NIHSS ≤ 3<br/>24 h 內？"}
    Q5 -- 是 --> R5["DAPT 21 天"]
    Q5 -- 否 --> Q6
    T3 --> Q6{"48 h 內可給 aspirin？"}
    Q6 -- 是 --> R6["Aspirin"]
    style R1 fill:#e8f7ee,stroke:#3a9a5b
    style R2 fill:#e8f7ee,stroke:#3a9a5b
    style R3 fill:#e8f7ee,stroke:#3a9a5b
    style R4 fill:#e8f7ee,stroke:#3a9a5b
    style R5 fill:#eef6ff,stroke:#5b8def
    style R6 fill:#eef6ff,stroke:#5b8def
```

*依原圖內容重新繪製（原書依 2019 指引；新版的改變見下方各段 🆕）*

> [!tip] 💡 白話：兩條路同時跑
> 溶栓是「打一針讓血栓自己溶」，**任何醫院都能做、越早越好**；取栓是「從血管裡把血栓拉出來」，**對大血管阻塞（LVO）效果好得多**，但要有導管室。所以流程是：**能溶栓就先溶，同時做 CTA 找 LVO**，有 LVO 就接著取栓——兩個不是二選一。

### IV 血栓溶解（≤ 4.5 小時）

- 條件：**4.5 h 內**、**失能性缺損（任何 NIHSS）**，並排除禁忌（詳見 AHA/ASA 指引的禁忌清單）
- **打之前唯一必要的檢驗是血糖**；沒有血小板低、凝血異常、近期用抗凝劑或 heparin 的病史 → **可以不等血小板與凝血結果先打**，結果出來若**血小板 < 100,000、INR > 1.7**、PT 或 aPTT 異常延長就停
- **==血壓：打之前 < 185/110 mmHg==**（labetalol、nicardipine、clevidipine IV）
- **==Alteplase 0.9 mg/kg（最多 90 mg），10% 一分鐘內推，其餘 60 分鐘滴完==**
  - 滴注中**出血或神經學惡化 → 停藥、緊急 CT**
  - Alteplase 相關出血 → **cryoprecipitate 或 TXA**
- **打完後至少 24 h 血壓 < 180/105**
- 效果有時間依賴性（8 個 RCT 的 meta-analysis，mRS 0–1 的調整 OR）：0–90 分 **2.55**、91–180 分 **1.64**、181–270 分 **1.34**
  - 死亡率沒差；大量顱內出血 **4.5% vs 1.0%**（已包含在 mRS 結果裡）

> [!info] 🆕 新版指引（2026 AHA/ASA AIS Guideline）：tenecteplase
> - 4.5 h 內 **alteplase 或 tenecteplase 都可以**（多個國際試驗顯示 tenecteplase 不劣於 alteplase）
> - **Tenecteplase 0.25 mg/kg（最多 25 mg），單次 IV 推 5 秒**；**FDA 2025-03 核准**用於 AIS
> - 原書：5 個 tenecteplase vs alteplase 的 RCT 劑量、影像條件、終點都不同，**三分之二是輕中風**，所以「無法下結論」（原書；已更新，見此框）
> - **非失能性缺損**（例如單純感覺症狀）：溶栓**沒有好處** → 改用 **DAPT**
> - 溶栓時**合併 argatroban 或 eptifibatide 沒有好處**，不建議

### 取栓（Mechanical thrombectomy, MT／EVT）

- 2015 年起改變了中風治療：部分病人時間窗延長到 **24 h**；需要專門中心（灌流影像、血管攝影、神經介入醫師）→ 中風照護以**區域轉送系統**組織

**0–6 小時**

- 只需要 **非顯影 CT（或 MRI）＋CTA（或 MRA）** 找到阻塞；加做其他影像可能把會受益的人排除掉
- **ASPECTS**：0–10 分評估 MCA 區域早期缺血範圍，**0 最差**；DWI 也可以算
- RCT 主要收：**NIHSS ≥ 6、發病前 mRS 0–1、ASPECTS ≥ 6、ICA 或 M1 阻塞**
  - 7 個 RCT 合併（多用 stent retriever）：90 天 mRS 0–2 的調整 common OR **2.00**；越早做效果越好
  - **直接抽吸**不劣於 stent retriever
  - **M2 阻塞**（130 人的次族群分析）：OR **2.39**
  - 不符合上面條件的人（mRS > 1、ASPECTS < 6、NIHSS < 6、其他血管）證據較少，但 6 h 內**可能合理**
- **Basilar 阻塞**（8 h 內）：原書引用的 RCT 因收案困難與交叉提早結束，ITT 沒差（原書；已更新，見下方 🆕）

**取栓前要不要先溶栓？**

- 3 個不劣性 RCT（在有取栓的中心、已確認 LVO）：不溶栓直接取栓，**仍無法排除好結果少約 4%**
- 原書建議：**會轉院、或先溶栓再做 CTA 的流程 → 照樣先溶栓**；先做 CTA 的中心由醫師判斷

**6–24 小時**

- 除了 CTA，還要 **CT 灌流或 MRI DWI＋灌流**
- 照 **DEFUSE 3（6–16 h、NIHSS ≥ 6）** 或 **DAWN（6–24 h、NIHSS ≥ 10）** 的條件；兩者都只收 **ICA 或 M1**；不符合者效益未證實

> [!info] 🆕 新版指引（2026 AHA/ASA AIS Guideline）：取栓的對象變多了
> - **0–6 h**：ICA／M1、NIHSS ≥ 6、發病前 mRS 0–1、**ASPECTS 3–10** → 建議取栓（Class 1）
> - **6–24 h**：ASPECTS ≥ 6 → 建議；**ASPECTS 3–5（大梗塞）** 的選擇性病人（**< 80 歲**、NIHSS ≥ 6、mRS 0–1、**沒有明顯 mass effect**）→ 也建議取栓（Class 1）；依據 SELECT2、ANGEL-ASPECT、RESCUE-Japan LIMIT、TENSION、TESLA、LASTE 等試驗
> - **Basilar 阻塞**：**24 h 內、NIHSS ≥ 10** → 強烈建議取栓
> - 原書「6–24 h 只限 DEFUSE 3／DAWN 條件」、「ASPECTS < 6 證據不足」已更新

**取栓病人的血壓**

- 原書：沒有 RCT；0–6 h 的試驗大多照溶栓標準（**≤ 180/105** 維持到術後 24 h）；觀察研究發現術後 SBP 越高預後越差，但找不到最佳值（原書；已更新，見下方 🆕）

> [!info] 🆕 新版證據（ENCHANTED2/MT, Lancet 2022；OPTIMAL-BP, JAMA 2023；2026 AHA/ASA）
> - **ENCHANTED2/MT**：成功取栓後 SBP 目標 **< 120 vs 140–180**，積極組功能預後較差，**提早停止**
> - **OPTIMAL-BP**：術後 24 h SBP **< 140 vs 140–180**，積極組功能獨立 **39.4% vs 54.4%**
> - **2026 指引**：**即使完全再通（TICI 3），也不建議把 SBP 降到 < 140**；溶栓後積極降壓也沒有改善功能

### 延長時間窗溶栓（最多 9 小時）

- 溶栓與取栓都不符合時考慮
- **WAKE-UP**：醒來才發現或時間不明、4.5 h 內「發現症狀」，MRI **DWI 有異常但 FLAIR 還沒變化** → mRS 0–1 **53% vs 42%**
- **4.5–9 h**（3 個 RCT 合併）：CT 灌流或 MRI 灌流顯示可救組織／梗塞體積 **> 1.2** 且梗塞 **< 70 mL** → mRS 0–1 OR **1.86**
- 原書：**有取栓時先取栓**；沒有取栓的醫療環境才考慮 4.5–9 h 溶栓
- 🆕 2026 指引已把**時間不明或 4.5–9 h、用 DWI-FLAIR 或灌流 mismatch 選病人**的溶栓列入建議

**溶栓或取栓後**：至少住 **ICU 24 h**，監測血壓、神經學、出血

## 抗血小板

- 溶栓後 **24 h 內通常不給** aspirin、其他抗血小板、抗凝（照原始 alteplase 試驗）
  - 回溯研究（285 人）：12–24 h 內開始抗栓藥，出血轉化反而較少、3 個月預後沒差 → **不給會有很大風險、給了有很大好處時**可考慮 24 h 內給
- **輕中風（NIHSS ≤ 3）、沒有長期抗凝適應症**：**24 h 內開始 DAPT**
  - **Clopidogrel 300 mg → 75 mg/day＋aspirin 75–300 mg → 75 mg/day，21 天**，之後 clopidogrel 單用
  - 90 天再中風 **8.2% vs 11.7%**（HR 0.69），中重度出血沒有增加；1 年仍維持
- 其他病人：**aspirin 160–300 mg、48 h 內** → 住院中再中風或死亡 **8.2% vs 9.1%**

> [!info] 🆕 新版證據（INSPIRES, NEJM 2023）
> - **NIHSS ≤ 5 的輕中風或高風險 TIA、推測動脈硬化原因、72 h 內**開始 DAPT（clopidogrel 300 mg → 75 mg × 90 天＋aspirin 100–300 mg → 100 mg × 21 天）→ 90 天新中風減少
> - 代價：中重度出血 **0.9% vs 0.4%**
> - 2026 指引：**非失能性缺損**優先 DAPT，不打溶栓劑

## 抗凝

- **48 h 內全劑量抗凝**和 aspirin 或 placebo 比，**死亡或失能沒差**（59.4% vs 59.9%）——**連心因性、AF 也一樣**：少一點再中風，但多一點顱內出血，互相抵銷
- 缺乏 RCT 但有時會主張早期抗凝：**左心房或左心室血栓**、NBTE、風濕性 MS、頸動脈或椎動脈壁內血栓
- 病人**因為別的原因需要抗凝**（DVT、PE、NSTEMI）：大梗塞也沒有差別效果；DOAC 的出血風險與時機、梗塞大小無關；**出血轉化**時開始或繼續抗凝在觀察研究中安全 → **該抗凝就抗凝，不必因為時間、梗塞大小、出血轉化而延後**
- **腦靜脈竇血栓（CVT）**：**全劑量抗凝**，即使有出血性梗塞也安全

> [!info] 🆕 新版證據（ELAN, NEJM 2023）：AF 中風後何時開 DOAC
> - 早開（**輕中度中風 48 h 內；重度第 6–7 天**）vs 晚開（輕度第 3–4 天、中度第 6–7 天、重度第 12–14 天）
> - 30 天複合事件 **2.9% vs 4.1%**，再中風 **1.4% vs 2.5%**，症狀性顱內出血沒有增加 → **早開 DOAC 是安全的**
> - 原書的「48 h 內抗凝沒好處」講的是**把抗凝當作急性治療**；ELAN 講的是**二級預防何時開始**，兩者不衝突
> - 細節見 [[cardiology/atrial-fibrillation/af-esc-2024-2-anticoagulation|AF 抗凝]]

## 腦水腫與去顱減壓

> [!tip] 💡 白話
> 梗塞的腦組織會**慢慢腫起來**，在顱骨這個固定的盒子裡擠壓其他腦組織。**大範圍半腦梗塞**（malignant MCA infarction）腫到一個程度會**腦疝脫**致死。高峰在**第 2–6 天**，所以剛住院時意識清楚的病人，幾天後可能突然變差——ICU 要做的就是**提早認出、提早叫神經外科**。

<div class="orig-fig" data-src="重症醫學/cerebrovascular-originals/figure-03.png" data-label="Figure 86-3"></div>

| 時間（距 LKN） | CT 上看到什麼（依原圖內容整理） |
| --- | --- |
| 9 小時 | 右側 Sylvian fissure 稍微變窄（輕微腫脹） |
| 19 小時 | 右 MCA 區低密度；右側腦室前角受壓 |
| 4 天 | 持續腫脹，側腦室前角與**基底池**受壓 |
| 5 天 | 已做 decompressive hemicraniectomy |

- 腫脹**前幾天逐漸增加**，**2–6 天最高**，持續數週；臨床 mass effect 取決於梗塞體積
- **==≤ 60 歲、大範圍單側半腦梗塞、48 h 內意識變差 → 去顱減壓（含硬腦膜擴大）：死亡率減半，約 20% 存活者日常生活能自理==**
  - 術後低溫（33 ± 1°C）沒有額外好處
- **> 60 歲**：死亡率同樣約減半，但能自理的 **< 10%** → 要和家屬討論
- ICP 高的處置：
  - 床頭抬高 30° 常用但證據不足
  - **短暫中度過度換氣（PaCO₂ 30–34 mmHg、pH 偏鹼）** 當作手術前的橋接
  - **Mannitol、高張食鹽水**可降 ICP 但**沒有改善預後**；RCT 中不如去顱減壓；**不是手術候選人**時可用
    - 劑量：**mannitol 20% 0.25–1 g/kg IV**（急救常用 1 g/kg）；**3% NaCl 250 mL 15 分鐘**；**23.4% NaCl 30 mL 走中心靜脈**；追 Na、osmolality／osmolar gap（詳見 [[critical-care/cerebrovascular/cv-5-drug-dosing#D. 腦水腫與 ICP 升高（三種中風共用）|⑤用藥 D]]）
  - **低溫、類固醇、barbiturates 不建議**
- **小腦梗塞＋阻塞性水腦**：先 **ventriculostomy**；EVD＋高滲治療仍惡化 → **枕下去顱減壓**

## 有症狀的頸動脈狹窄

- 高度 ICA 狹窄、有症狀：**7 天內再中風高達 20%**；血管重建的好處隨時間遞減
- **非失能性中風（mRS 0–2）**、可做 CEA 或 stent → **盡快做頸動脈影像**，有狹窄就在**發病 48 h 後盡早**血管重建（0–7 天與 0–15 天風險相近）

## 支持性照護

| 項目 | 原書重點 |
| --- | --- |
| **中風病房** | 住專門中風病房預後優於一般病房 |
| **心電監測** | 至少 **24–48 h**，抓 AF 與危險心律不整 |
| **血壓** | 多數幾天內自己降回來；**沒有再灌流治療且 < 220/120 → 48–72 h 內降壓沒有好處**；≥ 220/120 效益未知；**合併 ACS、急性心衰竭、主動脈剝離**時才需要降；用 IV CCB 降 **MAP 10–20%** 通常可耐受但有例外，要密切監測 |
| **血糖** | **積極控制到 80–130 mg/dL 沒有比 175–182 好**（🆕 2026 指引：不建議，且增加嚴重低血糖） |
| **體溫** | 發燒找感染；**誘導低溫沒好處**；**預防性抗生素沒好處** |
| **癲癇** | 約 **5%**；cEEG 常規只抓到 **< 1%** 非痙攣性癲癇，可疑臨床徵象時約 10%；**不建議預防性抗癲癇藥** |
| **尿管** | **不要常規放**（CAUTI） |
| **吞嚥** | 篩檢可找出吸入風險高的人，但沒有介入被證明改善預後；**前 7 天可用 NG 灌食**，預期長期吞嚥困難 → **PEG** |
| **DVT 預防** | 不能動的病人：**大腿長度 IPC** 減少 DVT、**改善存活**；低劑量 SC heparin 減少 DVT／PE 但增加顱內外出血，死亡與功能沒差；注意壓瘡 |
| **目標設定** | 提供預後資訊、預後評分；**病人的偏好最重要** |

## 🧮 用一個病人走一次

> [!info] 虛構病例，自行設計；原書沒有這個病例

> [!example] 情境
> 72 歲男性，**70 kg**，高血壓、AF，**沒有吃抗凝劑**。早上 7:00 家人看到他正常吃早餐，**7:40** 被發現右側無力、講不出話。**8:30** 到院：BP **196/104**、血糖 142、NIHSS **18**、**CT 沒有出血**、ASPECTS 9。

**第 0–10 分鐘**

- **LKN = 7:00**（不是 7:40）→ 到院時 **1.5 h**，在 4.5 h 內
- 失能性缺損、NIHSS 18 → **IV 溶栓**的候選人；**NIHSS 高 → 很可能 LVO**（左 MCA）
- 血壓 196/104 **> 185/110** → 先降：labetalol IV 或 nicardipine drip，降到 < 185/110 才打
- 只要血糖結果；沒有出血傾向、沒用抗凝劑 → **不必等血小板與凝血**

**第 10–30 分鐘**

- 溶栓：**alteplase 63 mg**（0.9 × 70；6.3 mg 一分鐘推、56.7 mg 60 分鐘滴），或 🆕 **tenecteplase 17.5 mg**（0.25 × 70）單次推
- **同時做 CTA** → 左 M1 阻塞 → **直接送取栓**，不等溶栓效果

**住進 ICU 之後**

- 溶栓後 24 h：**BP < 180/105**；取栓成功後 🆕 **不要降到 SBP < 140**
- 神經學評估頻繁；**滴注中或之後惡化 → 停藥、緊急 CT**（出血轉化）
- 24 h 內不給抗栓藥；24 h CT 沒出血 → 開始 aspirin
- **第 2–6 天**注意大 MCA 梗塞水腫：意識變差、瞳孔變化 → CT → 72 歲 > 60 歲，去顱減壓可降死亡但能自理 < 10%，**和家屬討論**
- AF → 🆕 依梗塞大小決定 DOAC 開始時間（ELAN）
- 心電監測、吞嚥篩檢、IPC、不常規放尿管

> [!tip] 這個病人教了我們什麼
> 1. **LKN 是最後一次正常的時間**，不是被發現的時間
> 2. **溶栓和 CTA 同時跑**，有 LVO 就取栓——兩個不是二選一
> 3. **血壓只有在要打通血管時才為了減少出血而降**；打通後也不要壓太低
> 4. 大梗塞的危險在**幾天後**

> [!tip] 這一章的分篇
> [[critical-care/cerebrovascular/index|總覽]]｜[[critical-care/cerebrovascular/cv-1-ischemic-stroke|①缺血性中風]]｜[[critical-care/cerebrovascular/cv-2-intracerebral-hemorrhage|②腦內出血]]｜[[critical-care/cerebrovascular/cv-3-subarachnoid-hemorrhage|③蜘蛛膜下腔出血]]｜[[critical-care/cerebrovascular/cv-4-icu-practice|④值班實戰]]｜[[critical-care/cerebrovascular/cv-5-drug-dosing|⑤用藥與劑量]]｜[[critical-care/cerebrovascular/cv-exam|⑥內專考點]]

## 相關筆記

- [[cardiology/atrial-fibrillation/af-esc-2024-2-anticoagulation|AF 抗凝]]
- [[critical-care/icu-seizures|ICU 癲癇]]
- [[pulmonology/emergent-airway-management|緊急呼吸道處置]]
- [[critical-care/bleeding-disorders/index|ICU 出血疾病]]（溶栓後出血的 cryo、TXA）

## 參考資料

- Powers WJ, Jordan JD. Chapter 86: Cerebrovascular Disease. *Hall, Schmidt and Wood's Principles of Critical Care*. 5th ed. McGraw Hill; 2024.（Figure 86-1～86-3；參考資料庫：`重症醫學/Cerebrovascular disease重症.pdf`）
- Powers WJ. Acute ischemic stroke. *N Engl J Med*. 2020;383:252–260.
- 🆕 Prabhakaran S, Gonzalez NR, Zachrison KS, et al. 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke. *Stroke*. 2026. doi:10.1161/STR.0000000000000513
- 🆕 TNKase (tenecteplase) FDA approval for acute ischemic stroke, March 3, 2025（0.25 mg/kg，最多 25 mg，單次推注）
- 🆕 Yang P, et al. ENCHANTED2/MT. *Lancet*. 2022;400:1585–1596.
- 🆕 Nam HS, Kim YD, Heo J, et al. Intensive vs conventional blood pressure lowering after endovascular thrombectomy (OPTIMAL-BP). *JAMA*. 2023;330:832–842.
- 🆕 Gao Y, et al. Dual antiplatelet treatment up to 72 hours after ischemic stroke (INSPIRES). *N Engl J Med*. 2023;389:2413–2424.
- 🆕 Fischer U, et al. Early versus later anticoagulation for stroke with atrial fibrillation (ELAN). *N Engl J Med*. 2023;388:2411–2421.
