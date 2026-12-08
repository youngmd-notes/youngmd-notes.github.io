---
title: 腫瘤急症 Oncologic Emergencies
aliases:
  - Oncologic Emergencies
  - Oncologic emergency
  - 腫瘤急症
  - 癌症急症
  - Tumor lysis syndrome
  - TLS
  - Malignant spinal cord compression
  - MSCC
  - SVC syndrome
  - Malignancy-associated hypercalcemia
  - Leukostasis
  - Hyperleukocytosis
  - Malignancy-associated HLH
tags:
  - 重症
  - 血液腫瘤
  - Hall Principles of Critical Care
---

> [!abstract] 一句話重點
> - 腫瘤急症分四類：**壓迫阻塞**（MSCC、SVC syndrome、airway obstruction）、**代謝**（TLS、hypercalcemia）、**心肺**（tamponade、massive PE）、**血液**（blast crisis、leukostasis、hyperviscosity、HLH）
> - **MSCC**：癌症病人**新的背痛**就要想到 → **dexamethasone 馬上給**、**24 小時內 whole-spine MRI** → 放療或手術；**能走進來的人預後最好**
> - **SVC syndrome**：危險的不是臉腫，是 **laryngeal edema（stridor）** 與 **cerebral edema** → 嚴重者**血管內支架**是第一線；**沒有病理診斷前不要盲目給類固醇或放療**
> - **TLS**：**高 K、高 P、高尿酸、低 Ca**；預防靠 **==大量 IV hydration（尿量 ≥ 100 mL/h）＋高風險用 rasburicase==**；**不再鹼化尿液**；**rasburicase 前先排除 G6PD deficiency**
> - **Hypercalcemia**：**NS 補水**是第一步 → **calcitonin**（快但短）＋ **zoledronic acid 或 denosumab**（慢但久）；**lymphoma（calcitriol 造成）用類固醇**；loop diuretic 只用在 volume overload
> - **Malignant tamponade**：**echo-guided pericardiocentesis** 救命；肺癌容易復發 → 考慮 **pericardial window**
> - **Leukostasis**：AML 的 **WBC > 100,000** 合併呼吸、神經症狀 → **盡快化療**；**hydroxyurea／leukapheresis** 只是橋接；ABG 的 **PaO₂ 可能假性偏低**
> - **HLH**：**發燒＋cytopenia＋脾大＋ferritin 極高** → HLH-2004（8 項中 5 項）、H score；**dexamethasone＋etoposide**；ICU 死亡率 52–68%

> [!info] 這篇的來源與讀法
> - **主要來源**：Rajendram P, Pastores SM. Chapter 96: Oncologic Emergencies. *Hall, Schmidt and Wood's Principles of Critical Care*, 5th ed（參考資料庫：`重症醫學/Oncologic emergency.pdf`）
> - 原書主要依據 Cairo–Bishop 2004／Cairo 2010（TLS）、ESC 2015 心包疾病指引、HLH-2004；之後的新版已用 🆕 標出：
>   - **NICE NG234 2023**（MSCC 的 dexamethasone 劑量與 MRI 時限）
>   - **Endocrine Society 2023**（hypercalcemia of malignancy：denosumab vs bisphosphonate、calcitonin 合併使用）
>   - **ESC 2025 myocarditis and pericarditis 指引**（取代 ESC 2015）
>   - **FDA 2025 emapalumab 新適應症**
> - 原書另外放在其他章節的：febrile neutropenia、massive hemoptysis（見 [[critical-care/massive-hemoptysis|大咯血]]）、PE、status epilepticus（見 [[critical-care/icu-seizures|ICU 的 Seizure]]）、CAR-T 的 CRS／ICANS、irAE
> - **怎麼讀**：🔰 重症小白先讀（照著做）→ 🗺️ 總綱（值班一張圖）→ 📚 原書深入（為什麼）

## 🔰 重症小白先讀：癌症病人來 ICU

> [!info] 這段在做什麼
> 把原書整合成一條能照著做的路線。實際藥物與劑量依院內藥典、protocol 與血液腫瘤科意見調整。

### 先建立兩個觀念

1. **癌症病人入 ICU 有三種原因**：**腫瘤本身**（壓迫、代謝、浸潤）、**治療的副作用**（化療、免疫治療、放療）、**和癌症無關的內科問題** → 不要所有問題都歸給腫瘤
2. **治療目標要先講清楚**：MSCC、SVC syndrome、hypercalcemia、malignant effusion 常代表**晚期疾病**（中位存活常 < 6 個月） → 積極處理急症的同時，**早點和腫瘤科、安寧團隊、家屬討論目標**

> [!tip] 一句話版本
> **「先救命（呼吸道、K、Ca、tamponade）→ 搶時間保功能（脊髓、腎臟）→ 找到腫瘤的治療 → 同時談目標」**

### 四大類急症一眼看

<div class="ov">
<div class="ov-head">🧭 腫瘤急症四大類（依原書 Table 96-1 內容重新整理）</div>
<div class="ov-grid">
<div class="ov-card"><div class="ov-t">① 壓迫、阻塞</div><ul><li><b>MSCC</b>：背痛 → 無力 → 大小便</li><li><b>SVC syndrome</b>：臉、手腫、頸靜脈怒張、<b>stridor</b></li><li><b>Airway obstruction</b>：stridor、咳血、阻塞性肺炎</li><li>多半是<b>實體腫瘤</b>（肺、乳、攝護腺、lymphoma）</li></ul></div>
<div class="ov-card"><div class="ov-t">② 代謝</div><ul><li><b>TLS</b>：K↑、P↑、尿酸↑、Ca↓ → AKI、心律不整、seizure</li><li><b>Hypercalcemia</b>：最常見的代謝急症；意識差、脫水、AKI</li><li>Burkitt、AML、ALL、高惡性度 lymphoma → TLS</li><li>Myeloma、乳癌、肺 squamous、腎癌 → 高鈣</li></ul></div>
<div class="ov-card"><div class="ov-t">③ 心肺</div><ul><li><b>Malignant tamponade</b>：肺癌、乳癌、lymphoma</li><li>慢慢累積 → 量很多才 tamponade</li><li><b>Massive PE</b>（見 PE 相關筆記）</li><li>Echo 是診斷首選</li></ul></div>
<div class="ov-card"><div class="ov-t">④ 血液</div><ul><li><b>Blast crisis</b>（CML，blast &gt; 20%）</li><li><b>Hyperleukocytosis／leukostasis</b>（WBC &gt; 100,000）：肺、腦</li><li><b>Hyperviscosity</b></li><li><b>HLH</b>：發燒、cytopenia、ferritin 極高</li></ul></div>
</div>
</div>

### 🧮 實戰演練：AML 合併 hyperleukocytosis 剛開始化療

> [!example] 情境
> 58 歲男性、**70 kg**，新診斷 **AML**，**WBC 168,000/µL**（blast 85%），LDH 1850 U/L。今天開始 induction。晚上護理師說：「病人喘，SpO₂ 92%，ABG 的 PaO₂ 只有 48，尿量這 4 小時只有 60 mL，K 6.3。」

**第 0 分鐘：先看是真的缺氧，還是 ABG 騙人**

- **SpO₂ 92% 但 PaO₂ 48 對不起來** → WBC 太高，白血球在採血針裡**繼續耗氧** → **pseudohypoxemia（leukocyte larceny）**
  - 以 **SpO₂** 為準；ABG 要**放冰上、立刻送**
- 但呼吸喘＋WBC 168,000 的 AML → 也要想 **pulmonary leukostasis**：CXR 看 interstitial 或 alveolar infiltrate

**第 5 分鐘：K 6.3 也要確認**

- WBC 極高也會有 **pseudohyperkalemia**（白血球在試管內破裂釋放 K）→ 看 **ECG**，必要時送 **heparinized whole-blood K**（血液氣體機）
- ECG 有 peaked T → 照高血鉀流程：**calcium gluconate**、insulin＋glucose（見 [[nephrology/hemodialysis-emergencies|透析急症]] 的高血鉀段）

**第 15 分鐘：這是 TLS 嗎？**

- 抽：**K、P、Ca、尿酸、Cr、LDH**，和前一天比
- 依 **Cairo–Bishop**：化療前 3 天到後 7 天內，**兩項以上** lab 異常 = **laboratory TLS**；再加上 **Cr 升高、心律不整、seizure** = **clinical TLS**
- 這個病人 K 6.3、P 6.8、尿酸 11、尿量少、Cr 從 1.0 升到 2.1 → **clinical TLS** → ICU 積極處理

**第 30 分鐘：治療**

- **大量 IV hydration**：目標**尿量 ≥ 100 mL/h**（先評估肺水；leukostasis 的肺不一定耐受）
- **Rasburicase 0.2 mg/kg IV**（= 14 mg）→ 先確認 **G6PD**（台灣 G6PD deficiency 不少見）
  - 用 rasburicase 後的尿酸檢體要**放冰上**，否則試管內繼續分解 → 假性偏低
- **==不要鹼化尿液==**：會讓 **calcium phosphate、xanthine** 在腎小管沉積
- **==低 Ca 沒有症狀不要補==**：高 P 時補 Ca → calcium phosphate 沉積；只有**症狀性低鈣**（tetany、心律不整、seizure）才補
- **透析適應症**：嚴重高 P、無尿、volume overload、難治高 K、酸中毒、uremia → **HD 或 CVVH**；照會腎臟科

**第 1 小時：leukostasis**

- AML、WBC > 100,000、有呼吸症狀 → **symptomatic leukostasis**
  - **化療盡快繼續**（已開始）；**hydroxyurea** 可橋接
  - **Leukapheresis**：原書寫 AML WBC > 50,000 時可啟動，但**沒有證據改善早期死亡** → 和血液科討論
  - **避免輸 RBC**（會讓血液更黏稠），除非必要
  - 腦部症狀 → CT 排除 **ICH**、看眼底出血

> [!tip] 這個病人教了我們什麼
> 1. **==WBC 極高時 lab 會騙人==**：PaO₂ 假性偏低、K 假性偏高 → 看 **SpO₂、ECG、whole-blood K**
> 2. **TLS 用 Cairo–Bishop 分 laboratory 與 clinical**；clinical TLS 進 ICU
> 3. **Rasburicase 前查 G6PD**；**不鹼化尿液**；**無症狀低鈣不補**
> 4. **Leukostasis 的根本治療是化療**；leukapheresis、hydroxyurea 都是橋接

### 🩺 每天查房：腫瘤急症五問

| # | 問題 | 看什麼 | 怎麼決定 |
| --- | --- | --- | --- |
| 1 | **目標講好了嗎？** | 腫瘤分期、治療選擇、病人意願、DNR | 和腫瘤科、家屬、安寧共同決定；MSCC、高鈣、malignant effusion 常是晚期 |
| 2 | **TLS 在變好嗎？** | **K、P、Ca、尿酸、Cr、LDH**（高風險每 6–8 小時）、**尿量** | 尿量 < 100 mL/h → 評估水分；透析適應症出現 → 照會 |
| 3 | **Ca 在下降嗎？** | 校正 Ca 或 **ionized Ca**、意識、腎功能 | 補水後仍高 → 加 bisphosphonate 或 denosumab；calcitonin 約 48 小時後會失效 |
| 4 | **神經功能有退步嗎？** | MSCC：**肌力、感覺平面、大小便**；SVC：意識、stridor | 惡化 → 再照會放腫、骨科神經外科 |
| 5 | **類固醇副作用？** | 血糖、感染、GI bleeding、譫妄 | Dexamethasone 依症狀**盡量減量**；高劑量加 PPI |

### 🚑 出狀況怎麼辦

| 狀況 | 先想到 | 怎麼處理 |
| --- | --- | --- |
| **癌症病人新的背痛、躺著更痛、叩診痛** | **MSCC**（胸椎最多） | **Dexamethasone** 馬上給、**whole-spine MRI**（24 小時內）、照會放腫與脊椎外科、止痛、限制活動 |
| **下肢無力、尿滯留、感覺平面** | MSCC 已有神經缺損 | 同上，**更緊急**；不能走路的人恢復機會低 |
| **臉、頸、手腫、頸靜脈怒張** | **SVC syndrome**（肺癌、lymphoma） | **抬高床頭**、避免上肢打點滴；**contrast CT**；有 stridor 或意識改變 → **血管內支架** |
| **SVC syndrome＋stridor、聲音沙啞** | **Laryngeal edema** | **呼吸道優先**：準備困難插管（麻醉科、ENT）；高劑量短期類固醇可用 |
| **化療後 K、P、尿酸上升、尿量減少** | **TLS** | 大量補水、**rasburicase**（查 G6PD）、電解質 q6–8h、透析評估 |
| **意識變差＋脫水＋Ca 15** | **Hypercalcemia** | **NS 100–200 mL/h**（尿量 75–100 mL/h）＋ **calcitonin**＋ **zoledronic acid 或 denosumab** |
| **癌症病人低血壓、頸靜脈怒張、脈壓變小** | **Malignant tamponade** | **床邊 echo** → **echo-guided pericardiocentesis**；不要大量給利尿劑 |
| **AML WBC > 100,000＋喘、意識改變** | **Leukostasis** | 盡快化療；hydroxyurea、leukapheresis 橋接；避免輸 RBC |
| **ABG PaO₂ 很低但 SpO₂ 正常、病人不喘** | **Pseudohypoxemia**（WBC 耗氧） | 以 SpO₂ 為準；ABG 放冰上立刻送 |
| **K 很高但 ECG 正常、WBC 或血小板極高** | **Pseudohyperkalemia** | Heparinized whole-blood K（血氣機）再確認 |
| **Rasburicase 後喘、發紺、溶血** | **G6PD deficiency → hemolysis、methemoglobinemia** | 停藥；methemoglobinemia 在 G6PD 不可用 methylene blue；輸血、支持 |
| **Lymphoma 病人持續發燒、cytopenia、脾大、ferritin > 10,000** | **HLH** | HLH-2004、H score；照會血液科；**dexamethasone ± etoposide** |
| **Zoledronic acid 後 Cr 上升** | **Bisphosphonate 腎毒性**（ATN、FSGS） | 腎功能差改 **denosumab**（不經腎排除，但小心低鈣） |

### 👥 特殊病人速查

| 病人 | 重點 |
| --- | --- |
| **G6PD deficiency** | **Rasburicase 禁忌** → 改 allopurinol（但不能降已存在的尿酸）＋補水；必要時透析 |
| **CKD、透析** | TLS、高鈣都容易惡化；**denosumab 不需腎調整**但低鈣風險高；bisphosphonate 減量或避免 |
| **Lymphoma 的高鈣** | 常是 **1,25(OH)₂D（calcitriol）** 造成 → **類固醇**為首選 |
| **Myeloma** | 高鈣、AKI（cast nephropathy）、hyperviscosity 一起出現；查 SPEP、free light chain |
| **肺癌** | MSCC、SVC syndrome、airway obstruction、malignant effusion 都常見；**pericardial effusion 易復發** |
| **免疫治療、標靶藥** | **Ibrutinib、PD-1 inhibitor** 也有 TLS 報告；HLH 可發生在 **CAR-T、blinatumomab、ICI** 後 |
| **APL** | 合併 **DIC** 風險高 → leukapheresis 要特別小心；出血與凝血異常先處理 |

### 💬 護理師常問

> [!question]- 「高血鈣病人要不要打 Lasix？」
> - **==一開始不要==**：病人幾乎都脫水，利尿會更脫水，降鈣效果也不穩定、還會造成其他電解質異常
> - 只有**補水後出現 volume overload、心衰竭**時才用

> [!question]- 「TLS 病人 Ca 6.8，要不要補鈣？」
> - **沒有症狀不補**：P 很高時補 Ca → **calcium phosphate 沉積**在腎臟、心臟
> - 有 **tetany、心律不整、seizure** 才補（症狀性低鈣本身就算 clinical TLS）

> [!question]- 「為什麼用了 rasburicase 尿酸要放冰上送？」
> - Rasburicase 在**試管裡還會繼續分解尿酸** → 室溫放著尿酸會**假性偏低**
> - 抽好後**放冰上、盡快送**

> [!question]- 「SVC syndrome 的病人可以從手打點滴嗎？」
> - **盡量避免上肢**：靜脈回流受阻，藥物到達慢、手更腫、血栓風險高 → 可用下肢靜脈；床頭抬高

> [!question]- 「ABG 的 PaO₂ 只有 45，要不要插管？」
> - 先看病人與 **SpO₂**：WBC 很高時是 **pseudohypoxemia** 的可能
> - SpO₂ 正常、病人不喘 → 不是真的缺氧；但要排除 **pulmonary leukostasis**

### 📝 醫囑範例（依院內藥典與 protocol 調整）

> [!example] 範例 A：TLS 高風險（70 kg，Burkitt lymphoma 化療前）
> - **IV hydration**：目標**尿量 ≥ 100 mL/h**（成人常用約 2–3 L/m²/day；注意心肺功能）
> - **Rasburicase 0.2 mg/kg IV over 30 min daily**（原書 0.1–0.2 mg/kg，最多 5 天）；**用前確認 G6PD**
> - 低風險或 G6PD deficiency：**allopurinol**，化療前 **48 小時**開始
> - **K、P、Ca、尿酸、Cr、LDH q6–8h**；I/O q1h；ECG monitor
> - 不鹼化尿液

> [!example] 範例 B：嚴重 hypercalcemia（Ca 15.2，意識混亂）
> - **0.9% saline 100–200 mL/h**，目標尿量 75–100 mL/h
> - **Calcitonin 4 IU/kg SC/IM q12h**（無效可 8 IU/kg q6h）
> - **Zoledronic acid 4 mg IV**（≥ 15 分鐘）；或 **denosumab**（腎功能差、bisphosphonate 無效時）
> - Lymphoma（calcitriol 造成）：**hydrocortisone 200–400 mg/day × 5 天**→ prednisone 10–20 mg/day 7 天減量
> - 查：**intact PTH、PTHrP、1,25(OH)₂D**、SPEP、free light chain、albumin（校正 Ca）

> [!example] 範例 C：MSCC
> - **Dexamethasone 10 mg IV ×1 → 16 mg/day 分次**（原書）；🆕 NICE 2023：**16 mg 一次給，之後 16 mg/day**
> - **PPI**、血糖監測
> - **Whole-spine MRI**（24 小時內）；不能做 MRI → CT myelography
> - 止痛；不能活動 → **藥物性 VTE 預防**（無禁忌時）
> - 照會放腫、脊椎外科

## 🗺️ 總綱：癌症病人突然變差

<div class="oncall">
<div class="oc-start">癌症病人突然變差 → 先 ABC（stridor？）、生命徵象、ECG、<b>K、Ca、P、尿酸、Cr、LDH、CBC</b>、床邊 echo；同時確認<b>治療目標與 DNR</b></div>

<div class="oc-q"><span class="oc-n">1</span><div><span class="oc-qt">有沒有壓迫或阻塞？</span><small>原書 Table 96-2；🆕 NICE NG234 2023</small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">MSCC：背痛、無力、大小便</span><br/><b>Dexamethasone</b> 馬上給（原書 10 mg IV → 16 mg/day；🆕 NICE：16 mg → 16 mg/day）<br/><b>Whole-spine MRI 24 h 內</b>（不能做 → CT myelography）<br/>放療 ± 手術減壓；止痛；VTE 預防</div>
<div class="oc-box a"><span class="oc-ans">SVC syndrome：臉手腫、stridor、意識改變</span><br/><b>呼吸道優先</b>（laryngeal edema）<br/>Contrast CT；抬高床頭；避免上肢 IV<br/>嚴重 → <b>血管內支架</b>（24–72 h 改善）<br/>不嚴重、已有病理 → 化放療；有血栓 → 抗凝</div>
<div class="oc-box b"><span class="oc-ans">Airway obstruction：stridor、咳血</span><br/>先<b>確保呼吸道</b><br/>CT、<b>bronchoscopy</b>：腫瘤切除、擴張、<b>支架</b><br/>EBRT；照會介入胸腔、放腫、安寧</div>
</div>

<div class="oc-q"><span class="oc-n">2</span><div><span class="oc-qt">有沒有代謝急症？</span><small>原書 Table 96-3（Cairo–Bishop）；🆕 Endocrine Society 2023</small></div></div>
<div class="oc-rx">
<div class="oc-rxh">💊 TLS 與 hypercalcemia 處置（依原書內容重新整理）</div>
<div class="oc-rr"><div class="oc-k k-r">TLS</div><div class="oc-if"><b>兩項以上</b>：尿酸 ≥ 8、K ≥ 6、P ≥ 4.5、Ca ≤ 7（或變化 25%）<br/>＋Cr、心律不整、seizure = clinical</div><div class="oc-drug"><b>IV hydration，尿量 ≥ 100 mL/h</b>｜高風險 <b>rasburicase 0.1–0.2 mg/kg IV</b>（≤ 5 天；<b>先查 G6PD</b>）｜低風險 <b>allopurinol</b>（化療前 48 h）｜<b>不鹼化尿液</b>｜<b>無症狀低鈣不補</b>｜嚴重高 P、無尿、高 K、酸中毒、uremia → <b>HD／CVVH</b></div></div>
<div class="oc-rr"><div class="oc-k k-o">Ca</div><div class="oc-if"><b>Hypercalcemia</b><br/>輕 10.5–11.9｜中 12–13.9｜重 ≥ 14 mg/dL</div><div class="oc-drug"><b>NS 100–200 mL/h</b>（尿量 75–100 mL/h）｜<b>Calcitonin 4 IU/kg SC q12h</b>（快、約降 2 mg/dL、會失效）｜<b>Zoledronic acid 4 mg IV</b>（優於 pamidronate）或 <b>denosumab</b>（🆕 Endocrine Society 2023 建議優先；不需腎調整、小心低鈣）｜<b>Calcitriol 造成（lymphoma）→ 類固醇</b>｜Loop diuretic 只在 volume overload</div></div>
</div>

<div class="oc-q"><span class="oc-n">3</span><div><span class="oc-qt">有沒有心肺急症？</span><small>原書；ESC 2015 → 🆕 ESC 2025 myocarditis and pericarditis</small></div></div>
<div class="oc-split">
<div class="oc-box r"><span class="oc-ans">Malignant tamponade</span><br/>低血壓、頸靜脈怒張、pulsus paradoxus、ECG <b>low voltage、electrical alternans</b><br/><b>TTE</b>：<b>RA collapse &gt; 1/3 心動週期</b>、<b>RV early diastolic collapse</b>、IVC 脹不塌<br/>→ <b>Echo-guided pericardiocentesis</b>；留管到每天 &lt; 20–30 mL<br/>易復發（肺癌）→ <b>pericardial window</b></div>
<div class="oc-box b"><span class="oc-ans">Massive PE</span><br/>癌症是 VTE 高風險<br/>處置見 PE 相關筆記<br/>原書另章討論</div>
</div>

<div class="oc-q"><span class="oc-n">4</span><div><span class="oc-qt">有沒有血液腫瘤相關急症？</span><small>原書；HLH-2004（原書 Table 96-4）</small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">Leukostasis</span><br/>WBC &gt; 100,000（AML 較常有症狀）＋<b>肺、CNS</b> 症狀<br/><b>盡快化療</b>｜hydroxyurea（約 48 h 起效）、leukapheresis（降 20–50%）只是橋接<br/>PaO₂ 假性偏低、K 假性偏高<br/>CNS 症狀 → CT 排除 ICH</div>
<div class="oc-box a"><span class="oc-ans">HLH</span><br/>HLH-2004：8 項中 5 項（發燒、脾大、cytopenia、TG↑／fibrinogen↓、hemophagocytosis、NK↓、<b>ferritin ≥ 500</b>、sIL-2R ≥ 2400）<br/><b>Dexamethasone 5–10 mg/m²＋etoposide 50–100 mg/m²</b><br/>出血 → 血小板、FFP</div>
<div class="oc-box b"><span class="oc-ans">Blast crisis、hyperviscosity</span><br/>Blast &gt; 20%（CML 約 10% 進展）<br/>死因多是 <b>sepsis</b>（功能性 neutropenia）<br/>依 myeloid／lymphoid 決定治療<br/>Hyperviscosity → 照會血液科、plasmapheresis</div>
</div>

<div class="oc-note">依 Hall's Principles of Critical Care 5th ed, Chapter 96 整理，自製；🆕＝NICE NG234 2023、Endocrine Society 2023、ESC 2025 已更新原書建議</div>
</div>

## 📚 原書深入

> [!info] 以下依原書 Chapter 96 的順序整理
> 上面的小白版是「怎麼做」；以下是「為什麼」：流行病學、診斷、治療證據與預後。新版指引已用 🆕 標在對應段落。

## 1. 原書重點（Key points）

- 腫瘤急症分成**壓迫阻塞、代謝、心肺、血液惡性疾病相關**四類
- **MSCC**：止痛、保留神經功能 → **glucocorticoid、手術減壓、EBRT**
- **嚴重 SVC syndrome**：先穩定 **laryngeal／vocal cord edema** 的呼吸道 → **血管內再通（機械或藥物溶栓、balloon angioplasty）與 SVC 支架**
- **TLS**：多在 cytotoxic 化療後，**高尿酸、高 K、高 P、低 Ca**
- **TLS 治療**：積極 IV hydration、密切監測電解質、**rasburicase**；嚴重高 P 與腎衰竭（uremia、volume overload、高 K、酸中毒）→ **HD 或 CVVH**
- **MAH** 可達癌症病人的 **30%**：**0.9% saline** 積極補水＋**bisphosphonate（zoledronic acid 優於 pamidronate）、denosumab、類固醇**
- 不穩定的 tamponade：**echo-guided pericardiocentesis** 是首選
- 血液惡性疾病急症：**blast crisis、hyperleukocytosis、leukostasis、HLH**
- **HLH-2004**：8 項中 5 項；第一線 **類固醇＋etoposide**

<div class="orig-fig" data-src="重症醫學/oncologic-emergency-originals/table-01.png" data-label="Table 96-1"></div>

- 原書 Table 96-1 把急症依類型分組（內容已整理在上方「四大類急症一眼看」）
- 免疫治療相關的 **CRS、ICANS、irAE** 在原書另一章（Chapter 98）

## 2. 壓迫阻塞相關急症

<div class="orig-fig" data-src="重症醫學/oncologic-emergency-originals/table-02.png" data-label="Table 96-2"></div>

| 急症 | 常見腫瘤 | 症狀（頻率） | 診斷 | 治療 |
| --- | --- | --- | --- | --- |
| **MSCC** | 攝護腺、乳、肺（各 15–20%）；NHL、RCC、myeloma（5–10%）；其餘 colorectal、sarcoma、原發不明 | **疼痛 83–95%**、運動無力 60–85%、**不能走 60–85%**（原表）、感覺異常 40–80%、自主神經異常 | **MRI（gold standard）**；不能做 MRI → **CT myelography**；富血管腫瘤要栓塞 → angiography | **類固醇**、放療、手術；可考慮 stereotactic radiosurgery、kyphoplasty、vertebroplasty |
| **SVC syndrome** | **肺癌 90%**（NSCLC 50%、SCLC 25%）、**NHL 10%** | 臉部充血、**laryngeal edema**（聲音沙啞、咳嗽、stridor、喘）、**cerebral edema**（混亂、昏睡，可能 herniation）、心臟受壓造成血行動力學不穩 | **CXR** → **contrast CT venography、MRI**（阻塞位置與 collateral）；上肢 duplex 看血栓 | **血管內支架（第一線）**；類固醇（證據不足，可用在放療造成的水腫與呼吸道危險，高劑量短期）；**有病理診斷才放療**；化療敏感腫瘤化療（2–3 週見效，**嚴重者不是第一線**） |
| **Airway obstruction** | **肺癌 30%**；甲狀腺、腎、大腸、食道、melanoma | 咳嗽、stridor、咳血、喘 | **CT chest、bronchoscopy** | **Bronchoscopy 放支架**、切除腫瘤、EBRT |

- 依原表內容重新整理；原表註：類固醇用 **dexamethasone 10 mg ×1 → 4–6 mg IV 或口服 q6–8h**

### Malignant spinal cord compression（MSCC）

- 有骨轉移的癌症病人 **5–10%** 會發生
- 大多來自**椎體轉移往硬脊膜外延伸**：血行轉移（最多 85%）、腫瘤直接侵入硬脊膜外腔（15%）
- 位置：**胸椎 60%**、腰薦椎 25%、頸椎 15%；**約 30% 多處壓迫**
- **==背痛是最常見的第一個症狀==**，大多數有**叩診壓痛**；之後才有無力、感覺異常、自主神經異常
- **MRI 是首選影像**
- **治療目標：止痛、保留神經功能**（很多病人已是轉移性疾病）
  - 決策可用 **NOMS framework**（neurologic、oncologic、mechanical、systemic）決定最佳治療
- **類固醇**：降低壓迫缺血造成的 **vasogenic edema**；對類固醇敏感的腫瘤（lymphoma）還有溶瘤效果
  - 劑量與療程個別化，在最大症狀效益與副作用間取捨
  - 有神經缺損或疼痛：一開始**高劑量**，例如 **dexamethasone 10 mg IV → 每天口服 16 mg 分次**（原書；已更新，見下方 🆕）
- 不能活動 → 無禁忌時給**短期藥物性 VTE 預防**
- **預後差**：中位存活 **< 6 個月**；但單一病灶手術＋放化療的北美前瞻研究，中位存活 **7.7 個月**，疼痛、神經、功能、生活品質都立即且持續改善

> [!info] 🆕 新版指引（NICE NG234 Spinal metastases and metastatic spinal cord compression，2023）
> - 有脊髓壓迫症狀或徵象的癌症病人：**當作腫瘤急症**，立即聯絡 MSCC coordinator
> - **Dexamethasone 16 mg 口服（或等量靜脈）盡快給**，之後**每天 16 mg** 直到手術或放療
> - 懷疑 MSCC → **盡快做 MRI，一定在 24 小時內**；MRI 禁忌 → CT
> - 症狀提示脊椎不穩定 → 立即**固定（immobilisation）**；活動時中重度疼痛 → 考慮固定

### SVC syndrome

- **惡性腫瘤佔 70% 以上**，以**肺癌、lymphoma** 為主
- 機轉：腫瘤或縱膈淋巴結**外壓**、腫瘤**直接侵入** SVC、**裝置相關血栓**（CVC、pacemaker）
- 阻塞處近端的血管擴張 → 呼吸道、腦、臉、上肢水腫
- **慢慢阻塞** → 有時間長出 collateral 回到 **azygos vein**；**急性阻塞**症狀嚴重且危及生命
- 嚴重度可用 **Kishi score** 等系統決定檢查與治療
- **血行動力學不穩**通常是**腫瘤壓迫心臟**，不是 SVC 阻塞本身
- **CXR** 通常異常：**縱膈變寬**、**肋膜積液**最常見；**contrast CT 或 MRI** 是適合的第一線檢查

<div class="orig-fig" data-src="重症醫學/oncologic-emergency-originals/figure-01.png" data-label="Figure 96-1"></div>

- 原書 Figure 96-1：SVC syndrome 病人前胸壁的表淺靜脈曲張（臨床照片，僅存私人原圖）

**治療**

- **嚴重 SVC syndrome 的優先順序**：
  1. **==快速穩定呼吸道==**（laryngeal／vocal cord edema）
  2. **血管內再通**：機械或藥物溶栓、balloon angioplasty → **SVC 支架**
- **支架 24–72 小時**改善症狀；**腦水腫、呼吸道水腫**時已是第一線
  - 併發症 **3–7%**：**tamponade、支架移位、PE**
- **非危及生命**、**已有病理診斷**、對化放療敏感 → **放療、化療**
- 支持治療：**抬高頭部**（降低靜水壓與頭頸水腫）、**有血栓且無禁忌 → 全身抗凝**、**小心使用利尿劑**、**避免輸液過多**
- 中位存活約 **6 個月**

> [!warning] Pitfall
> 沒有病理診斷前先給類固醇或放療 → 可能讓 lymphoma 的切片看不出診斷；**不危及生命時先拿到組織**

### Malignant airway obstruction（MAO）

- 肺癌病人**最多三分之一**會發生；定義：trachea、主支氣管、bronchus intermedius 或 lobar bronchus **> 50% 阻塞**
- 甲狀腺、腎、大腸、食道、melanoma 轉移也會
- 表現：咳嗽、喘、咳血、聲音沙啞、**阻塞後肺炎**
- **急性阻塞**：先確保呼吸道、建立氣體交換的通道
- 之後多模式、以緩和為主：**bronchoscopy 切除腫瘤**、**擴張＋支架**、**EBRT**
- 局部晚期肺癌合併 MAO 存活約 **8 個月**（和沒有 MAO 相似）；介入支氣管鏡要**及時**（體能狀態中等時）才有存活好處；**EBRT＋支架**合併可改善存活
- 照會介入胸腔、放腫、腫瘤科、**安寧**

## 3. 代謝急症

### Tumor lysis syndrome（TLS）

- 快速增生的腫瘤細胞大量崩解 → **高尿酸、高 K、高 P、低 Ca**
- 發生時機：
  - **自發**：高惡性度血液腫瘤（**Burkitt lymphoma、AML**、anaplastic large T-cell、DLBCL）
  - **更常見**：**cytotoxic 化療開始後**
  - 也有報告：實體腫瘤（胃、肺、乳）、**腫瘤負荷大且用 BTK inhibitor（ibrutinib）、PD-1 inhibitor（nivolumab、pembrolizumab）**、放療、**高劑量類固醇**
- **危險因子**：原本就**高尿酸**、**生長快、高惡性度**腫瘤、原本**腎功能差**、**volume depletion**
- 過去發生率約 **10%**；嚴格預防後已大幅下降

<div class="orig-fig" data-src="重症醫學/oncologic-emergency-originals/table-03.png" data-label="Table 96-3"></div>

**Cairo–Bishop 定義**（依原表內容重新整理）

| | 項目 | 標準 |
| --- | --- | --- |
| **Laboratory TLS**（化療前 3 天到後 7 天內，24 小時內**兩項以上**） | Uric acid | **≥ 8 mg/dL** 或比基準上升 25% |
| | Potassium | **≥ 6 mEq/L** 或上升 25% |
| | Phosphorus | **≥ 4.5 mg/dL** 或上升 25% |
| | Calcium | **≤ 7 mg/dL** 或下降 25% |
| **Clinical TLS**（laboratory TLS ＋以下任一） | Creatinine | **≥ 1.5 倍正常上限** |
| | | **心律不整或猝死** |
| | | **Seizure** |

- **任何症狀性低鈣**也算 clinical TLS
- **Grade 3、4 TLS 要在 ICU 立即積極處理**

**預防與治療**

| 措施 | 原書重點 |
| --- | --- |
| **IV hydration** | 增加尿量、促進尿酸與 calcium phosphate 排出；目標**尿量 ≥ 100 mL/h**；化療前與化療中密切監測電解質、LDH、尿酸 |
| **Loop diuretic** | 可考慮用來增加尿量，但**沒有證據改善預後** |
| **鹼化尿液** | **==已不建議==**：會增加 **phosphate、xanthine** 在腎小管沉積 |
| **Allopurinol** | **Xanthine oxidase inhibitor**，阻止新的尿酸生成；**化療前 48 小時**開始，IV、口服都有效；但**已存在的尿酸**仍要排出（需 2 天以上）→ 期間可能 urate nephropathy → **不建議當高風險病人的第一線預防** |
| **Rasburicase** | **Recombinant urate oxidase**：把現有尿酸分解成溶解度高的 **allantoin**；清除尿酸、預防腎衰竭**優於 allopurinol**；高風險：**0.1–0.2 mg/kg IV，5 天** |
| **透析** | **嚴重高 P、腎衰竭（uremia、volume overload、高 K、酸中毒）→ HD 或 CVVH** |

> [!danger] Rasburicase 的安全重點
> - **禁忌**：**==G6PD deficiency==**、曾經 anaphylaxis 或過敏
> - 嚴重不良反應：**anaphylaxis、hemolysis、methemoglobinemia**、neutropenia、呼吸窘迫、sepsis、mucositis
> - 台灣 G6PD deficiency 不少見 → **用前先查**

### Hypercalcemia（malignancy-associated hypercalcemia，MAH）

- **最常見的腫瘤代謝急症**，最多 **30%** 癌症病人
- 好發：**multiple myeloma**、Hodgkin／non-Hodgkin lymphoma、**adult T-cell leukemia/lymphoma**、乳癌、腎癌、肺癌

**三種機轉**

| 機轉 | 比例 | 重點 |
| --- | --- | --- |
| **Humoral（PTHrP）** | **80%** | 實體腫瘤分泌 **PTHrP** → 腎小管 Ca 再吸收增加、骨吸收增加 |
| **Local osteolytic** | **20%** | **骨轉移**造成 osteoclast 活性增加（myeloma、乳癌） |
| **Calcitriol（1,25(OH)₂D）／ectopic PTH** | < 1%（ectopic PTH） | **血液腫瘤（lymphoma）**；腸道吸收 Ca 增加 |

- 可同時有多種機轉
- **MAH 代表晚期癌症、預後差**：30 天存活約 **50%**；發生後中位存活 **2–6 個月**

**分級與表現**

| 分級 | 總鈣（mg/dL） | 表現 |
| --- | --- | --- |
| 輕度 | 10.5–11.9 | 多半無症狀或倦怠、肌肉骨骼痛 |
| 中度 | 12–13.9 | 噁心、嘔吐、厭食、腹痛、**便秘**、**多渴多尿**、低血壓、骨痛 |
| **重度** | **≥ 14** | **意識改變到昏迷**、**腎衰竭**、心衰竭、死亡 |

- 症狀和**絕對值與上升速度**有關，和病因無關
- **檢查**：**intact PTH、PTHrP、1,25(OH)₂D**、**SPEP、UPEP、serum free light chain**，必要時影像
- **幾乎所有病人都脫水**：高鈣的**利鈉作用**→ 多尿＋吃不下、嘔吐；再加上**腎血管收縮 → GFR 下降** → 腎衰竭快速惡化

**治療**（原書）

| 藥物 | 劑量 | 重點 |
| --- | --- | --- |
| **0.9% saline** | **100–200 mL/h** | 目標尿量 **75–100 mL/h**，約降 Ca **2 mg/dL** |
| **Loop diuretic** | — | **==不常規使用==**：降鈣不可預期、造成其他電解質異常；只用在 **volume overload、心衰竭** |
| **Calcitonin** | **4 IU/kg SC 或 IM q12h**；無效可 **8 IU/kg q6h** | 降約 2 mg/dL、維持約 72 小時；**等 bisphosphonate 起效的橋接** |
| **Zoledronic acid** | **4 mg IV** | Pyrophosphate 類似物、抑制 osteoclast；**優於 pamidronate（60–90 mg IV）**；腎功能正常或輕度受損時首選；注意 **ATN、FSGS** |
| **Denosumab** | — | 抑制 osteoclast 成熟與活化；核准用於實體腫瘤與 myeloma 的 MAH；**難治 MAH 有效**；**不經腎排除、不需調整**；但可能**症狀性低鈣** |
| **類固醇** | **Hydrocortisone 200–400 mg/day × 5 天**→ **prednisone 10–20 mg/day × 7 天**減量 | **==Calcitriol 造成的 MAH 首選==**（lymphoma） |

- 這些治療控制鈣與症狀，但**不改變腫瘤病程** → 加護、腎臟、腫瘤科要**適時討論緩和醫療**

> [!info] 🆕 新版指引（Endocrine Society Treatment of Hypercalcemia of Malignancy in Adults，2023）
> - 所有 HCM 成人：**建議用 IV bisphosphonate 或 denosumab**（強建議）
> - **建議 denosumab 優先於 IV bisphosphonate**（條件式、證據低）
> - **嚴重 HCM（Ca > 14 mg/dL）**：建議 **calcitonin 合併 IV bisphosphonate 或 denosumab** 當初始治療
> - **Bisphosphonate 治療後仍難治或復發**：建議改用 **denosumab**
> - **Calcitriol 造成的 HCM**：先用**類固醇**
> - 詳見 [[nephrology/calcium-phosphate-disorders|鈣磷異常]] 的高血鈣段

## 4. 心肺急症：Malignant pericardial effusion 與 tamponade

- Pericardial effusion（> 50 mL）**可能是癌症的第一個表現**
- **近三分之二**的惡性心包膜積液 **cytology 陰性**
- 最常見：**肺癌、乳癌、lymphoma** 轉移；罕見原發：mesothelioma、sarcoma；也會發生在 **HSCT 後**、縱膈放療後
- 機轉：心包順應性低 → **快速累積**時壓力急升；惡性積液**慢慢累積**，心包有時間撐開 → 量很多才 tamponade
- **預後差**：6 個月存活 45%、1 年 10–25%；**lymphoma 較好（約 3 年）**，**肺癌 < 3 個月**

**診斷**

| 項目 | 重點 |
| --- | --- |
| 症狀 | 胸痛、喘；壓迫鄰近構造 → 聲音沙啞、打嗝、噁心 |
| 理學檢查 | **Beck triad**：**pulsus paradoxus**（原書寫法）、**JVP 升高**、**心音遙遠** |
| ECG | **Low voltage、PR depression、electrical alternans**：特異度 86–99%，但**敏感度不高** |
| CXR | 約 **70%** 心影變大 |
| **TTE** | **幾乎 100% 準確、首選**；懷疑 tamponade → **緊急做** |
| TTE 的 tamponade 徵象 | **==RA collapse > 1/3 心動週期==**（敏感度與特異度 100%）；**RV early diastolic collapse**（特異度 90%、敏感度 60%）；**IVC 擴張且吸氣不塌**、心室中膈異常 |

<div class="orig-fig" data-src="重症醫學/oncologic-emergency-originals/figure-02.png" data-label="Figure 96-2"></div>

- 原書 Figure 96-2：parasternal long axis，大量心包積液；舒張早期 **RV free wall 向內塌陷**（超音波影像，僅存私人原圖）

**治療**

- 不穩定病人：**==echo-guided pericardiocentesis==** 恢復血行動力學
  - 有經驗者成功率可達 **97%**；併發症 **1.2–10%**：心律不整、心腔與冠狀動脈刺破、pneumopericardium、氣胸、肝損傷、菌血症
  - 可**留置導管**持續引流，**每天 < 20–30 mL** 再拔
- **復發很常見（尤其肺癌）** → 高復發風險建議 **surgical pericardial window**（回溯研究：血行動力學較好、復發較少）
- 輔助：心包內灌注化療藥、心包放療；主要目標是治療腫瘤，但**沒有存活好處**
- 原書依據 ESC 2015 心包疾病指引（原書；已更新，見下方 🆕）

> [!info] 🆕 新版指引（ESC 2025 Guidelines for the management of myocarditis and pericarditis）
> - **ESC 2025** 首次把心肌炎與心包炎整合成同一份指引（inflammatory myopericardial syndrome），**取代 ESC 2015 心包疾病指引**
> - Tamponade 的處置原則（echo 引導引流、看累積速度）沒有改變；心包疾病的詳細處置見 [[critical-care/ccu-orientation/ccu-7-other|CCU：其他急症]]

## 5. 血液惡性疾病相關急症

### Blast crisis

- 定義：**周邊血或骨髓 blast > 20%**；可為 myeloid 或 lymphoid lineage
- **CML 約 10%** 會進入 accelerated phase，最後到 blast crisis；由 **BCR-ABL** 與 tyrosine kinase 活性驅動
- 表現來自**骨髓浸潤**與 **hyperleukocytosis**：夜間盜汗、發燒、體重減輕、骨痛、貧血、感染、出血
- 診斷：CBC＋分類（血小板低、貧血）、**骨髓（cytogenetics、molecular）**
- **Imatinib** 讓 chronic phase 進展到 blast crisis 的比例從 1.5–3.7% 降到 0.3–2.2%
- 治療依 myeloid 或 lymphoid 決定；**CML blast crisis 最常見死因是功能性 neutropenia 造成的 sepsis**

<div class="orig-fig" data-src="重症醫學/oncologic-emergency-originals/figure-03.png" data-label="Figure 96-3"></div>

- 原書 Figure 96-3：周邊血抹片上的 blast cells（ASH Image Bank 顯微照片，僅存私人原圖）

### Hyperleukocytosis 與 leukostasis

- **Hyperleukocytosis**：**WBC > 100 × 10⁹/L** → 可造成 **leukostasis、TLS、DIC**
- **Leukostasis**：**有症狀**的 hyperleukocytosis；blast 卡在微血管 → 組織缺氧、血栓或出血 → 器官衰竭
- 發生率：成人 AML 6–20%、ALL 10–30%；**AML 診斷時 12–22%** 有 hyperleukocytosis；**AML 比 ALL 更容易 leukostasis**
- 高風險：**monocytic differentiation**、ALL 的 **t(4;11)、t(9;22)**
- 合併 hyperleukocytosis：復發率高、**死亡率可達 50%**
- 機轉：
  - 傳統：不易變形的 blast 阻塞血管（解釋 AML 較多）
  - 新觀念：**blast 與內皮細胞黏附**（adhesion molecule）、內皮釋放 **TNF-α、IL-1β**

**表現**

| 器官 | 表現 |
| --- | --- |
| **CNS** | 混亂、頭暈、頭痛、耳鳴、**視力模糊**、譫妄、昏迷；檢查 **brain CT／MRI 排除 ICH**、**眼底檢查**（retinal hemorrhage） |
| **肺** | 喘、呼吸急促、低血氧；CXR **interstitial 或 alveolar infiltrate** |
| **其他** | 腎、GI、心臟的血管阻塞（少見） |

- **Pseudohypoxemia（leukocyte larceny）**：WBC > 50,000 時白血球在 ABG 針筒內耗氧 → **==PaO₂ 假性偏低==**
- **WBC 高低和症狀不相關**

**治療**

| 措施 | 原書重點 |
| --- | --- |
| **目標** | **快速減少 blast 數量**＋支持器官功能 |
| **Leukapheresis** | 原書：**AML WBC > 50,000**、**ALL WBC > 250,000** 時啟動；單次降 WBC **20–50%**；**沒有 RCT**，系統性回顧與統合分析**沒有降低早期死亡** → 質疑常規使用 |
| **Hydroxyurea** | 起效最多需 **48 小時** → 尚未確診或不能化療時的**橋接**；效果與 leukapheresis 相當 |
| **化療** | **==確定性治療，要盡快開始==** |
| **Dexamethasone** | 單中心 20 位 AML＋leukostasis 造成 acute lung injury：**10 mg IV q6h**＋化療＋廣效抗生素有效 |

> [!warning] Pitfall
> - **只做 leukapheresis 而延遲化療**：leukapheresis 只是橋接
> - **輸大量 RBC**：增加血液黏稠度（常見建議：非必要不輸）
> - **APL**：DIC 風險高，leukapheresis 可能加重出血，需和血液科討論

### Hemophagocytic lymphohistiocytosis（HLH）

- 免疫細胞失調 → 細胞激素過度產生 → 極度發炎、組織傷害；進展到多重器官衰竭時**死亡率 40%**
- **Malignancy-related HLH（M-HLH）**：活動性血液惡性疾病（B／T-cell lymphoma、急性白血病、MDS）約 **1%**；也發生在 **HSCT、CAR-T、blinatumomab、immune checkpoint inhibitor** 後
- 兩種形式：**腫瘤誘發的 HLH**、**化療期間發生的 HLH**

**機轉**（原書 Figure 96-4，依原圖內容重新繪製）

<div class="orig-fig" data-src="重症醫學/oncologic-emergency-originals/figure-04.png" data-label="Figure 96-4"></div>

<div class="ov">
<div class="ov-head">🔥 Secondary HLH 的形成（依原圖內容重新繪製）</div>
<div class="ov-grid">
<div class="ov-card"><div class="ov-t">① 個體易感性</div><ul><li>可能的基因變異</li><li>背景發炎</li></ul></div>
<div class="ov-card"><div class="ov-t">② 誘發</div><ul><li>感染、腫瘤、自體免疫細胞</li><li><b>NK cell、CTL</b> 無法清除抗原</li></ul></div>
<div class="ov-card"><div class="ov-t">③ 免疫失控</div><ul><li>CTL 持續活化、分泌 <b>IFN-γ</b></li><li><b>Macrophage</b> 活化 → 正回饋循環</li><li><b>Cytokine storm</b>（IL-1β、IL-6、IL-18、TNF-α、IFN-γ…）</li></ul></div>
<div class="ov-card"><div class="ov-t">④ 高度發炎與器官傷害</div><ul><li>發燒、cytopenia、<b>ferritin↑</b>、<b>fibrinogen↓</b></li><li>Hemophagocytosis</li><li>腦、肝、AKI、休克、ARDS、DIC</li></ul></div>
</div>
</div>

**預後**

- M-HLH 進展快：**6 個月死亡率 72%**、中位存活 1–2 個月、5 年存活 ≤ 15%
- **入 ICU 的 HLH 院內死亡率 52–68%**；**早期辨識與治療可改善預後**
- **Ferritin 高、休克、嚴重血小板低** → 死亡率高；**ferritin 快速下降** → 預後好

**診斷**

<div class="orig-fig" data-src="重症醫學/oncologic-emergency-originals/table-04.png" data-label="Table 96-4"></div>

| HLH-2004（**分子診斷符合**，或以下 **8 項中 5 項**） |
| --- |
| **發燒** |
| **脾腫大** |
| **Cytopenia（≥ 2 系）**：Hb < 9 g/dL、血小板 < 100 × 10⁹/L、neutrophil < 1.0 × 10⁹/L |
| **高三酸甘油脂及／或低纖維蛋白原**：空腹 TG ≥ 265 mg/dL、fibrinogen < 1.5 g/L |
| **Hemophagocytosis**（骨髓、脾臟或淋巴結） |
| **NK cell 活性低或消失** |
| **Ferritin ≥ 500 µg/L** |
| **Soluble IL-2 receptor ≥ 2400 U/mL** |

- 依原表內容重新整理；HLH-2004 是為**兒童**設計，成人與 M-HLH 的依據多為回溯研究
- **H score** 可協助早期辨識，但用在成人與癌症病人有限制
- 成人 HLH 常見：**ferritin 升高 90%**（**25% > 10,000 µg/L**）、血小板低 80%、肝功能異常 80%、貧血 69%、TG 高 69%；**一半**有 fibrinogen 低、D-dimer 高
- **評估**：CBC、BMP、**ferritin、TG**、CRP、LFT、**PT、aPTT、fibrinogen、D-dimer**；**腹部超音波或胸腹骨盆 CT**；CXR、echo、ECG；**brain MRI、CSF**；**骨髓**、**PET**、組織切片（淋巴結、脾）；照會血液科

**治療**（沒有 RCT，依家族性 HLH 的強力免疫抑制推論；照會血液腫瘤科與感染科）

| 情境 | 原書 Table 96-4 的治療 |
| --- | --- |
| **腫瘤誘發的 HLH** | **Dexamethasone 5–10 mg/m²＋etoposide 50–100 mg/m²** |
| **化療期間的 HLH** | **Methylprednisolone 1–2 mg/kg** 或 **dexamethasone 5–10 mg/m²**＋**IVIG 1.6 g/kg（分 2–3 天）**；etoposide 少用（骨髓還在恢復） |
| **新型免疫治療（CAR-T）相關的 HLH 樣 cytokine storm** | **Tocilizumab 8 mg/kg IV**＋**methylprednisolone 1 mg/kg/day** 或 **dexamethasone 0.5 mg/kg**；難治考慮 etoposide |

- 依原表內容重新整理
- **出血風險高**（發炎＋嚴重血小板低＋凝血異常）→ 危及生命出血時輸**血小板、FFP**
- **CNS 侵犯**（侵襲性 lymphoma）→ 可加 **intrathecal methotrexate**
- **Cyclosporine、intrathecal 類固醇**沒有改善預後
- 成人 HLH：完全緩解約 **27%**、部分緩解 49% → 復發與死亡仍高
- 救援：合併化療強化、**allogeneic HSCT** 鞏固；**alemtuzumab** 可橋接移植
- **Etoposide** 會增加治療相關白血病風險
- **Emapalumab**（anti-IFN-γ）：FDA 核准用於**難治、復發、進展或無法耐受傳統治療的 HLH**；嚴重感染是併發症；成人非腫瘤 HLH 與 M-HLH 的試驗進行中（原書）

> [!info] 🆕 FDA 新適應症（emapalumab，2025）
> - 2025 年 6 月 FDA 核准 **emapalumab** 用於**已知或疑似 Still's disease** 的 **HLH／macrophage activation syndrome（MAS）**，適用對類固醇反應不佳、不耐受或復發的成人與兒童
> - 原本 2018 年的適應症是 **primary HLH** 的難治、復發或進展；**M-HLH 仍不是核准適應症**

## Pearls & Pitfalls

> [!tip] Pearls
> - **癌症病人新的背痛 → 想 MSCC**；**能走路時就處理**，神經功能預後最好
> - **SVC syndrome 的危險在 stridor 與意識改變**；嚴重者**支架**是第一線
> - **TLS 的預防比治療重要**：補水、rasburicase（高風險）、allopurinol（低風險，化療前 48 小時）
> - **Rasburicase 前查 G6PD**；尿酸檢體**放冰上**
> - **高血鈣先補水**；calcitonin 是橋接；**lymphoma 的高鈣用類固醇**
> - **Malignant tamponade 看 RA collapse**；肺癌容易復發 → pericardial window
> - **WBC 極高時：PaO₂ 假性偏低、K 假性偏高**
> - **==HLH：ferritin 很高＋cytopenia＋發燒＋脾大==**；ferritin 快速下降是好兆頭

> [!warning] Pitfalls
> - **TLS 鹼化尿液**：會讓 calcium phosphate、xanthine 沉積
> - **TLS 無症狀低鈣去補鈣**：calcium phosphate 沉積
> - **高血鈣一開始就給 furosemide**：更脫水
> - **只用 allopurinol 處理高風險 TLS**：不能降已存在的尿酸
> - **SVC syndrome 沒病理就先放療或給類固醇**：影響 lymphoma 診斷
> - **只做 leukapheresis、延遲化療**
> - **忘記談目標**：MSCC、高鈣、malignant effusion 常是晚期疾病

> [!danger] 安全重點
> - **Rasburicase：G6PD deficiency 禁忌**（hemolysis、methemoglobinemia）
> - **Zoledronic acid**：注意腎毒性（ATN、FSGS），依腎功能調整
> - **Denosumab**：嚴重低鈣（尤其 CKD）
> - **Pericardiocentesis**：一定 **echo 引導**

## 🎯 內專考點

> [!example] 出題規律
> 內專的腫瘤急症集中在兩題型：**TLS 的檢驗變化**（記「三高一低＋AKI」：K、P、尿酸↑、**Ca↓**，選項常放 hypercalcemia 當陷阱）、**惡性高血鈣的處置**（**PTHrP 型實體腫瘤用類固醇無效**、長期控制靠 bisphosphonate）。偶爾考 SVC syndrome 為首發表現的 SCLC 分期、化療後 febrile neutropenia。

題號格式「年份-題號」，可到 [內專刷題網站](http://imboard.dirty-wolf.com/) 用「依科目 → 血液腫瘤 → Onc-Emergency／Onc-Paraneoplastic」找到該題（網站每題沒有獨立網址）。

### TLS 的檢驗變化

> [!note]- 104-168、105-169、110-136、112-137｜TLS 常見的檢驗異常（四題同一考點）
> **情境**：生長快、對化療敏感的腫瘤（ALL、Burkitt lymphoma）治療後發生 tumor lysis syndrome
>
> **問**：哪些是 TLS 常見的變化？
> - Hyperkalemia → **對**
> - Hyperphosphatemia → **對**
> - Hyperuricemia → **對**
> - Renal failure、creatinine 上升 → **對**
> - **Hypercalcemia → 錯**（TLS 是**低鈣**）
>
> **答**：104-168 選 **K＋P＋尿酸**；105-169、110-136 選 **尿酸＋K＋腎功能異常**；112-137「何者為非」選 **hypercalcemia**
>
> **重點**：
> - TLS = **K↑、P↑、尿酸↑、Ca↓**，加上 **AKI**
> - 低鈣的原因：高 P 與 Ca 結合成 **calcium phosphate** 沉積 → 所以**無症狀低鈣不補**
> - 對照原書 **Cairo–Bishop**：兩項以上 lab 異常 = laboratory TLS；加上 Cr 升高、心律不整、seizure = clinical TLS

### 惡性腫瘤的高血鈣

> [!note]- 109-172、113-138｜肺多發結節、Ca 14.2、PTHrP 升高：哪個處置最不需要？
> **情境**：70 多歲男性，**突然意識混亂**，生命徵象穩定、沒有局部神經學徵象
> - **Ca 14.2 mg/dL**（3.55 mmol/L）、BUN 與 Cr 輕微上升
> - CXR：**兩側肺多發結節**（疑轉移）；**PTHrP 明顯上升**
>
> **問**：以下高血鈣處置，哪個最不需要或最不適宜？（normal saline／pamidronate／furosemide／**prednisolone**／calcitonin）
>
> **答**：**Prednisolone**
>
> **重點**：
> - **PTHrP 型（humoral hypercalcemia）**是實體腫瘤最常見的機轉 → **類固醇無效**
> - 類固醇只對 **calcitriol 造成的高鈣（lymphoma）**、**myeloma** 有用
> - 補水、calcitonin、bisphosphonate 都是標準處置；furosemide 在考年被視為可接受（原書：只在 volume overload 時用）

> [!note]- 105-177｜轉移性攝護腺癌、脫水、Ca 13、Cr 4.2：哪個處置不對？
> **情境**：80 歲男性，**轉移性攝護腺癌**，定期打 goserelin；**意識改變**來急診
> - BP 106/52、HR 112；嗜睡、**眼窩凹陷、黏膜乾**（脫水）
> - 神經學對稱、rectal tone 正常（不像 cord compression）
> - **Cr 4.2**、**Ca 13.0 mg/dL**、albumin 2.6（校正後更高）
>
> **問**：哪個處置**不合適**？
> - Dexamethasone → **錯（本題答案）**
> - Normal saline → 對
> - 恢復 euvolemia 後給 furosemide → 對（考年觀念）
> - Calcitonin → 對
> - Pamidronate → 對
>
> **答**：**Dexamethasone**
>
> **重點**：
> - 攝護腺癌的高鈣是**骨轉移溶骨或 PTHrP** → 類固醇沒用
> - **Albumin 低要校正 Ca**：2.6 時校正後約 14.1 → 已是重度
> - 先**大量 NS**，再 calcitonin＋bisphosphonate；Cr 4.2 時 bisphosphonate 要注意腎功能，🆕 Endocrine Society 2023 可考慮 **denosumab**

> [!note]- 108-95｜肺癌病人昏迷、Ca 13、iPTH 測不到：補水清醒後，長期控制用什麼？
> **情境**：65 歲男性，6 個月前診斷**肺癌**；倦怠、食慾差、**多尿** 2 個月，今早昏迷
> - BP 88/60、HR 108；BUN 66、Cr 2.9、**Ca 13 mg/dL**
> - **NS 輸液後清醒**；**iPTH 測不到**
>
> **問**：要長期維持血鈣正常，哪個藥最好？（calcitonin／**bisphosphonate**／diuretic／prednisolone／EDTA）
>
> **答**：**Bisphosphonate**
>
> **重點**：
> - **PTH 被抑制＋癌症** → malignancy-associated hypercalcemia
> - **Calcitonin** 快但 48 小時左右就失效（tachyphylaxis），只能**橋接**
> - **長期控制靠 IV bisphosphonate（zoledronic acid）或 denosumab**；🆕 Endocrine Society 2023 建議 denosumab 優先
> - 多尿是高鈣造成的 **nephrogenic DI** → 所以病人一定脫水

### SVC syndrome 與 febrile neutropenia

> [!note]- 104-171｜以 SVC syndrome 為首發表現的 SCLC：分期還要做什麼？
> **情境**：58 歲男性，以 **SVC syndrome** 來急診，診斷 **small cell lung cancer**
>
> **問**：完整分期需要哪些檢查？（胸腹部 CT／腦部 CT 或 MRI／骨髓切片）
>
> **答**：**胸腹部 CT＋腦部 CT 或 MRI**（不需常規骨髓切片）
>
> **重點**：
> - SCLC 容易**腦轉移** → 一定要腦部影像；胸腹部 CT 看肝、腎上腺轉移（± PET-CT）
> - 和這篇的連結：SVC syndrome 的病因**肺癌佔 90%**（SCLC 25%）；**SCLC 對化療敏感**，但嚴重 SVC syndrome（stridor、意識改變）仍以**支架**優先

> [!note]- 105-179｜乳癌 CAF 化療後第 8 天高燒、WBC 490：下一步？
> **情境**：52 歲女性，第三期乳癌，**doxorubicin 為主的 CAF** 輔助化療後第 8 天
> - 發燒 **39.2°C**、寒顫、頭痛
> - **WBC 490/µL**（neutrophil 10%）→ **ANC 約 49**
> - CXR、尿液、CVC 都沒有明顯感染源；已抽周邊與中心靜脈血液培養
>
> **問**：最適當的處置？
> - (A) ceftazidime＋vancomycin＋voriconazole → 錯（一開始不需要抗黴菌）
> - (B) ceftazidime＋vancomycin → 對（考年答案）
> - (C) 下次同處方化療**預防性 G-CSF** → 對
>
> **答**：**(B)＋(C)**
>
> **重點**：
> - **Febrile neutropenia 是內科急症** → **1 小時內給廣效抗生素**
> - 已經發生 FN → 之後同處方要 **secondary G-CSF prophylaxis**
> - 現行觀念：**vancomycin 不常規加入初始治療**（只在特定適應症）；抗黴菌是持續發燒 4–7 天才考慮

### 模擬題

> [!question]- 模擬題 1｜TLS 的處置
> 45 歲男性，Burkitt lymphoma 化療後第 2 天，K 6.4 mEq/L、P 7.8 mg/dL、尿酸 12 mg/dL、Ca 6.6 mg/dL、Cr 從 0.9 升到 2.3 mg/dL，沒有抽搐或心律不整。下列處置何者**錯誤**？
> (A) 大量 IV hydration，目標尿量 ≥ 100 mL/h
> (B) 確認 G6PD 後給 rasburicase
> (C) 給予 sodium bicarbonate 鹼化尿液，促進尿酸排出
> (D) 低血鈣沒有症狀，暫不補充鈣
> (E) 若出現無尿、難治高 K，安排透析
>
> > [!success]- 答案與詳解
> > **答案：(C)**
> >
> > - **鹼化尿液已不建議**：會讓 **calcium phosphate、xanthine** 在腎小管沉積，加重 AKI
> > - (A) 對：補水是 TLS 預防與治療的基礎
> > - (B) 對：rasburicase 分解現有尿酸；**G6PD deficiency 禁用**（溶血、methemoglobinemia）
> > - (D) 對：高 P 時補鈣會造成 calcium phosphate 沉積；只有**症狀性低鈣**才補
> > - (E) 對：嚴重高 P、無尿、高 K、酸中毒、uremia → HD 或 CVVH
> >
> > 這位病人有 Cr 升高 → **clinical TLS**

> [!question]- 模擬題 2｜癌症病人的背痛
> 68 歲男性，攝護腺癌骨轉移，近 1 週胸背痛加劇、躺下更痛，今天發現雙腳無力、排尿困難。下列處置何者**最不適當**？
> (A) 立即給予 dexamethasone
> (B) 24 小時內安排 whole-spine MRI
> (C) 先給止痛藥，門診安排一週後的骨骼掃描
> (D) 照會放射腫瘤科與脊椎外科
> (E) 臥床期間無禁忌時給予藥物性 VTE 預防
>
> > [!success]- 答案與詳解
> > **答案：(C)**
> >
> > - 新的背痛＋下肢無力＋排尿困難 → **MSCC**，是腫瘤急症；神經功能拖越久越難恢復
> > - (A) 對：dexamethasone 降低 vasogenic edema（🆕 NICE 2023：16 mg 後每天 16 mg）
> > - (B) 對：**MRI 是首選**，NICE 建議 24 小時內
> > - (D) 對：放療、手術減壓是確定性治療
> > - (E) 對：原書建議不能活動時給短期 VTE 預防

## 相關筆記

- [[critical-care/bleeding-disorders/index|ICU 出血疾病與凝血檢查]]（HIT、DIC、抗凝劑反轉、massive transfusion、TEG）
- [[nephrology/calcium-phosphate-disorders|鈣磷異常]]（高血鈣的鑑別與治療）
- [[nephrology/hemodialysis-emergencies|透析急症]]（高血鉀處理、緊急透析）
- [[critical-care/ccu-orientation/ccu-1-workflow|CCU：流程與電解質]]（K、Ca、P 的補充與監測）
- [[critical-care/ccu-orientation/ccu-7-other|CCU：其他急症]]（心包炎與 tamponade）
- [[critical-care/massive-hemoptysis|大咯血]]（癌症病人的咯血）
- [[critical-care/icu-seizures|ICU 的 Seizure 與 SE]]（TLS 低鈣、腦轉移的 seizure）
- [[critical-care/ards|ARDS]]（leukostasis、HLH 的呼吸衰竭）
- [[critical-care/thrombotic-microangiopathy|血栓性微血管病變 TMA]]（癌症、HSCT、mitomycin 相關的續發性 TMA）

## 參考資料

- Rajendram P, Pastores SM. Chapter 96: Oncologic Emergencies. In: Schmidt GA, Kress JP, Douglas IS, eds. *Hall, Schmidt and Wood's Principles of Critical Care*. 5th ed. McGraw Hill; 2024.（Table 96-1～96-4、Figure 96-1～96-4；參考資料庫：`重症醫學/Oncologic emergency.pdf`）
- Cairo MS, Bishop M. Tumour lysis syndrome: new therapeutic strategies and classification. *Br J Haematol*. 2004;127(1):3–11.
- Cairo MS, Coiffier B, Reiter A, Younes A. Recommendations for the evaluation of risk and prophylaxis of tumour lysis syndrome (TLS) in adults and children with malignant diseases: an expert TLS panel consensus. *Br J Haematol*. 2010;149:578–586.
- Coiffier B, Altman A, Pui CH, Younes A, Cairo MS. Guidelines for the management of pediatric and adult tumor lysis syndrome: an evidence-based review. *J Clin Oncol*. 2008;26(16):2767–2778.
- Cole JS, Patchell RA. Metastatic epidural spinal cord compression. *Lancet Neurol*. 2008;7:459–466.
- Ganzel C, Becker J, Mintz PD, Lazarus HM, Rowe JM. Hyperleukocytosis, leukostasis and leukapheresis: practice management. *Blood Rev*. 2012;26:117–122.
- Daver N, McClain K, Allen CE, et al. A consensus review on malignancy-associated hemophagocytic lymphohistiocytosis in adults. *Cancer*. 2017;123:3229–3240.
- Henter JI, Horne A, Aricó M, et al. HLH-2004: diagnostic and therapeutic guidelines for hemophagocytic lymphohistiocytosis. *Pediatr Blood Cancer*. 2007;48:124–131.
- Zagzag J, Hu MI, Fisher SB, Perrier ND. Hypercalcemia and cancer: differential diagnosis and treatment. *CA Cancer J Clin*. 2018;68:377–386.
- Adler Y, Charron P, Imazio M, et al. 2015 ESC Guidelines for the diagnosis and management of pericardial diseases. *Eur Heart J*. 2015;36:2921–2964.（原書引用版）
- 🆕 National Institute for Health and Care Excellence. *Spinal metastases and metastatic spinal cord compression*（NICE guideline NG234）. 2023.
- 🆕 El-Hajj Fuleihan G, Clines GA, Hu MI, et al. Treatment of hypercalcemia of malignancy in adults: an Endocrine Society clinical practice guideline. *J Clin Endocrinol Metab*. 2023;108(3):507–528.
- 🆕 Schulz-Menger J, Collini V, Gröschel J, et al. 2025 ESC Guidelines for the management of myocarditis and pericarditis. *Eur Heart J*. 2025;46:3952–4041.
- 🆕 U.S. Food and Drug Administration. Gamifant (emapalumab-lzsg) prescribing information, revised June 2025（HLH/MAS in Still's disease）.
