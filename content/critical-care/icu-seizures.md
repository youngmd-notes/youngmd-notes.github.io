---
title: ICU 的 Seizure 與 Status Epilepticus Seizures in the Intensive Care Unit
aliases:
  - Seizures in the Intensive Care Unit
  - Seizure in ICU
  - ICU seizure
  - ICU 癲癇
  - NCSE
  - Nonconvulsive status epilepticus
  - Refractory status epilepticus
  - RSE
  - cEEG
tags:
  - 重症
  - 神經
  - 癲癇
  - Hall Principles of Critical Care
---

> [!abstract] 一句話重點
> - **ICU 的 seizure 常常看不出來**：三個原因 → ① 意識本來就差，發作是 **nonconvulsive**；② **sedation／NMBA 把動作蓋住**；③ 把 asterixis、myoclonus 等**誤認成 seizure**
> - **抽 ≥ 5 分鐘、或兩次之間沒醒** = **status epilepticus（SE）** → 不等，**馬上給 benzodiazepine**；原書首選 **==lorazepam 0.1 mg/kg IV 一次給足==**（不要 2 mg、2 mg 慢慢加）
> - BZD 之後**一定接第二線 ASM**（即使已經停了）：**levetiracetam 60 mg/kg**（max 4500 mg）、**valproate 40 mg/kg**（max 3000 mg）或 **(fos)phenytoin 20 mg/kg** → ESETT：**三者效果相當，約一半有效**
> - 第二線仍不停 = **refractory SE** → **插管＋propofol 或 midazolam 持續輸注**，**用 cEEG 調藥**；原書目標是 **==EEG 上 seizure 停止==**（不一定要 burst suppression）
> - **==抽完 20 分鐘還沒開始醒 → 當成 NCSE，馬上做 EEG==**；用 NMBA 或 RSE 的病人一定要 **cEEG**
> - **同時找原因**：先測 **glucose**（低就給 dextrose＋**thiamine**）、Na、osmolality、藥物（**cefepime、carbapenem、meperidine、theophylline、bupropion、tacrolimus**）、戒斷；**新發作幾乎都要做腦部影像**
> - **代謝原因要矯正原因**：hyponatremia、nonketotic hyperglycemia 用 ASM 效果差；**alcohol withdrawal seizure 不需要長期 ASM**
> - 🆕 **預防性 ASM**：ICH（AHA 2022）**不建議**；aSAH（AHA 2023）**避免 phenytoin**；**心跳停止後不做預防**，有 seizure 用 **levetiracetam 或 valproate**（ERC-ESICM 2025）

> [!info] 這篇的來源與讀法
> - **主要來源**：Mikhaeil-Demo Y, Bleck TP. Chapter 87: Seizures in the Intensive Care Unit. *Hall, Schmidt and Wood's Principles of Critical Care*, 5th ed（參考資料庫：`重症醫學/Seizure in ICU.pdf`）
> - 原書主要依據 **NCS 2012 SE 指引**、**ILAE 2015／2017** 定義與分類、**ESETT 2019／2020**、**RAMPART 2012**；之後的新版已用 🆕 標出：
>   - **AHA/ASA 2022 ICH 指引**、**AHA/ASA 2023 aSAH 指引**（預防性 ASM）
>   - **ERC-ESICM 2025 post-resuscitation care**、**TELSTAR 2022**（心跳停止後的 seizure 與 EEG 異常）
>   - **RAISE 2024**（IV ganaxolone）、**ILAE 2025 分類**
> - 和 [[neurology/seizure-management|Seizure 處置]]（JICS 2025 SE 指引＋NEJM first seizure）分工：那篇是**病房到 ICU 的 SE 時間軸與 first seizure**；這篇是**ICU 病人身上發生的 seizure**：認不出來、NCSE、cEEG、ICU 常見病因、藥物藥動學、RSE
> - **怎麼讀**：🔰 重症小白先讀（照著做）→ 🗺️ 總綱（值班一張圖）→ 📚 原書深入（為什麼）

## 🔰 重症小白先讀：ICU 病人「在抽」或「醒不來」

> [!info] 這段在做什麼
> 把原書整合成一條能照著做的路線。實際藥物與劑量依院內藥典與 protocol 調整；院內沒有 fosphenytoin 就用 phenytoin。

### 先建立兩個觀念

1. **Seizure 是症狀，不是診斷**：ICU 病人的 seizure 大多有**可以找到、可以矯正的原因**（藥物、代謝、感染、中風、缺氧）→ ==治療 seizure 和找原因要同時做==
2. **動作停了 ≠ seizure 停了**：長時間 convulsive SE 後，肢體會越抽越少，但腦內放電可能還在（**postconvulsive NCSE**），而且**死亡率在這時候反而上升** → 只有 **EEG** 能告訴你

> [!tip] 一句話版本
> **「5 分鐘就打 BZD，BZD 後一定接 ASM；動作停了不算數，醒不來就做 EEG」**

### 每次遇到 ICU seizure，只問四個問題

<div class="ov">
<div class="ov-head">🧭 ICU seizure 四問：真的是 seizure 嗎 → 還在抽嗎 → 為什麼 → 腦子真的停了嗎</div>
<div class="ov-grid">
<div class="ov-card"><div class="ov-t">① 真的是 seizure 嗎？</div><ul><li><b>Asterixis</b>：hepatic encephalopathy、hypercapnia、藥物</li><li><b>Myoclonus</b>：post-anoxic、尿毒、藥物、<b>etomidate</b></li><li>Tetanus（痙攣時<b>意識清楚、很痛</b>）</li><li>精神疾病、hypothalamic 發作</li><li>分不清 → <b>EEG</b></li></ul></div>
<div class="ov-card"><div class="ov-t">② 還在抽嗎？</div><ul><li><b>≥ 5 分鐘</b>或兩次之間沒醒 → <b>SE</b></li><li>BZD → 第二線 ASM → 麻醉藥</li><li>多數單次 seizure <b>2–3 分鐘自己停</b>，先觀察、保護、記錄</li><li>不要塞東西進嘴巴</li></ul></div>
<div class="ov-card"><div class="ov-t">③ 為什麼？</div><ul><li><b>Glucose</b> 先測</li><li>Na、Ca、Mg、osmolality、BUN/Cr、肝功能</li><li><b>藥物</b>：cefepime、carbapenem、FQ、meperidine、theophylline、tacrolimus、bupropion、TCA</li><li>戒斷：alcohol、BZD、opioid</li><li>感染、中風、出血、腫瘤 → <b>影像</b></li></ul></div>
<div class="ov-card"><div class="ov-t">④ 腦子真的停了嗎？</div><ul><li><b>20 分鐘</b>還沒開始醒 → 當 NCSE</li><li>用 <b>NMBA</b>、RSE、麻醉藥輸注 → <b>cEEG</b></li><li>HR、BP 突然上升可能是 seizure，不一定是鎮靜不夠</li><li>不明原因意識變差 → EEG</li></ul></div>
</div>
</div>

### ⏱ 從開始抽算起的時間表（ICU 版）

| 時間 | 做什麼 | 重點 |
| --- | --- | --- |
| **0 分鐘** | 看錶、側躺、防撞；**O₂**、suction；看 IV 通不通；**床邊 glucose** | 不要塞壓舌板；**不用急著降 HR、BP**（seizure 停了會自己回來） |
| **0–5 分鐘** | 把 BZD 抽好；觀察**一開始從哪裡抽、眼睛往哪轉**（focal onset → 結構性病灶） | 低血糖 → **dextrose＋thiamine** |
| **≥ 5 分鐘** | **Lorazepam 0.1 mg/kg IV**（原書：一次給足）；沒 IV → **midazolam 0.2 mg/kg IM** | 準備插管與升壓劑：低血壓、呼吸抑制可能是 BZD，也可能是 SE 本身 |
| **BZD 後立刻** | **第二線 ASM**：LEV 60 mg/kg／VPA 40 mg/kg／(fos)phenytoin 20 mg/kg | **停了也要給**：lorazepam 只能爭取時間；**diazepam 作用只有約 20 分鐘** |
| **第二線後仍抽** | **RSE** → 插管、**propofol 或 midazolam** 持續輸注 → 轉 ICU、照會神經科 | **cEEG**；目標 EEG 上 seizure 停止 |
| **停了以後** | 20 分鐘內沒開始醒 → **緊急 EEG**；查 **CK、urine myoglobin**、體溫 | CK > 10 倍上限 → 足夠水分與尿量；高熱 → 積極降溫 |

### 🧮 實戰演練：一位 sepsis 合併 AKI 的病人

> [!example] 情境
> 72 歲女性、**55 kg**，pneumonia 合併 septic shock 插管，用 **cefepime 2 g q8h**，第 4 天 **Cr 從 0.9 升到 3.2**。護理師說：「病人剛剛右手和臉在抽，現在停了，但叫不醒。」

**第 0 分鐘：先確定在發生什麼**

- 看床邊：現在沒有在抽，GCS E1VTM3，HR 128、BP 168/92
- 問護理師：**從右手和右臉開始**、抽了大約 4 分鐘 → **focal onset**（左側大腦），要找結構性病灶
- 床邊 glucose 142 mg/dL → 不是低血糖

**第 5 分鐘：停了，但沒醒**

- 雖然只抽 4 分鐘，但**叫不醒** → 先觀察；如果**20 分鐘內沒有開始醒**，就要當成 **postconvulsive NCSE**
- 抽血：Na、Ca、Mg、P、肝功能、NH₃、ABG（lactate）、CK
- 這段時間就先**準備 EEG**、排 **brain CT**

**第 20 分鐘：還是沒醒，右眼角偶爾抽一下**

- **Subtle 動作＋不醒 → 高度懷疑 NCSE**：不等 EEG，先治療
  - **Lorazepam 0.1 mg/kg = 5.5 mg IV**（已插管，不怕呼吸抑制）
  - 接著 **levetiracetam 60 mg/kg = 3300 mg IV 10 分鐘**
- 停 cefepime 的想法：**cefepime 在腎功能差時累積 → NCSE** 是經典 ICU 病因；這個病人 Cr 3.2 卻用 q8h 的正常劑量
  - 和感染科、藥師討論：改用不易引起 seizure 的抗生素，或依腎功能大幅減量
  - 重度 cefepime neurotoxicity 可考慮 **HD** 清除

**第 1 小時：EEG 與 CT**

- **Brain CT**：沒有出血、沒有 mass
- **EEG**：左側 rhythmic discharges，BZD 後改善 → 符合 **Salzburg 標準**（放電 < 2.5 Hz，但**給 IV ASM 後 EEG 與臨床都改善**）
- 安排 **cEEG**：意識不明原因下降的病人，原書建議監測至少 **48 小時**（seizure 九成以上在 48 小時內抓到）

**第 2 天：LEV 維持劑量**

- **Levetiracetam 主要經腎排除** → 依 CrCl 調整；如果開始 **HD，透析後要補一劑**（約一半在透析時被洗掉）
- 病人第 3 天醒來，EEG 沒有再出現 seizure

> [!tip] 這個病人教了我們什麼
> 1. **Focal onset 要找結構性病灶**；**觀察發作的樣子**比急著打藥更有診斷價值（單次 seizure 多數自己停）
> 2. **==醒不來就是 EEG 的適應症==**：動作停了不代表腦子停了
> 3. **ICU 的 seizure 先懷疑藥物**：腎功能變差＋β-lactam（尤其 **cefepime、imipenem**）
> 4. **LEV 要依腎功能調整、HD 後補充**

### 🩺 每天查房：ICU seizure 五問

| # | 問題 | 看什麼 | 怎麼決定 |
| --- | --- | --- | --- |
| 1 | **意識有在進步嗎？** | GCS、鎮靜深度、和鎮靜劑量對得起來嗎 | 停鎮靜後還是不醒、或時好時壞 → **EEG** |
| 2 | **EEG 說什麼？** | Seizure、periodic discharges、burst suppression；**2HELPS2B** | 1 小時 screening 沒有 epileptiform 發現 → 可停；**2HELPS2B ≥ 2 → 至少 24 小時** |
| 3 | **原因處理了嗎？** | 藥物清單（β-lactam、FQ、meperidine、theophylline、tacrolimus、bupropion）、Na、glucose、影像、LP | 能停的藥停掉；代謝問題矯正 |
| 4 | **ASM 劑量對嗎？** | 腎功能、HD；phenytoin **free level**（低 albumin、腎衰竭）；藥物交互作用 | LEV 依 CrCl；phenytoin 看 free level 再加量 |
| 5 | **ASM 副作用？** | Phenytoin：**fever、rash、eosinophilia、肝指數**（過敏）、低血壓、心律不整；lacosamide：**PR interval**；VPA：肝、血小板、NH₃；propofol：**CK、pH**（PRIS）；pentobarbital：**感染**（體溫可能不會上升） | 依副作用換藥 |

### 🚑 出狀況怎麼辦

| 狀況 | 先想到 | 怎麼處理 |
| --- | --- | --- |
| **抽完 20 分鐘還不醒** | **Postconvulsive NCSE** | **緊急 EEG**；高度懷疑可先治療 |
| **用 NMBA 的病人 HR、BP 突然上升** | Seizure 被 NMBA 蓋住；或鎮靜不夠 | **cEEG**；不要只加鎮靜 |
| **腎衰竭＋cefepime／imipenem 後意識變差** | **抗生素 neurotoxicity、NCSE** | EEG；停藥或換藥；嚴重可 HD |
| **Seizure＋Na 112** | **嚴重 hyponatremia**（ASM 效果差） | **矯正 Na** 是治療；矯正前用 **BZD** 壓住 |
| **Seizure＋glucose 680、沒有 ketone** | **Nonketotic hyperglycemia**（常見 epilepsia partialis continua） | **Insulin＋補水**；ASM 效果差 |
| **第一次透析、BUN 很高，透析中或剛結束時頭痛、seizure** | **Dialysis disequilibrium syndrome**（尿素移除太快 → 腦水腫） | 停止或減慢透析；下次用短時間、低血流的溫和透析 |
| **移植病人（tacrolimus、cyclosporine）或血壓很高的人 seizure＋視力模糊** | **PRES**（頂枕葉 vasogenic edema） | **MRI**；**控制性降壓**；評估減量或換免疫抑制劑；有 seizure 才給 ASM |
| **酒癮病人入院 6–96 小時 seizure** | **Alcohol withdrawal**（但也要找其他原因） | 短期 **BZD**；**不需要長期 ASM**；給 **thiamine** |
| **給 phenytoin 時低血壓、心律不整** | **Propylene glycol** 溶劑與 phenytoin 本身 | 減慢速度（**≤ 50 mg/min**）、監測 ECG 與血壓 |
| **Phenytoin IV 打的地方發紫、腫痛** | **Extravasation**：強鹼性 → 組織壞死（purple glove） | 停打、換部位；有 fosphenytoin 優先用（較少局部反應） |
| **用 phenytoin 幾週後發燒、皮疹、eosinophilia、肝指數上升** | **ASM hypersensitivity**（DRESS） | 停藥、換藥（避開同為 aromatic 的 carbamazepine、phenobarbital） |
| **Propofol 輸注中 pH 下降、CK 上升** | **PRIS**（> 5 mg/kg/h 風險高） | 停 propofol，改 midazolam 等 |
| **Midazolam 輸注越加越多才壓得住** | **Tachyphylaxis** | 換或加另一種藥（propofol、ketamine、pentobarbital） |
| **心跳停止後全身 myoclonus** | **Post-anoxic myoclonus／myoclonic SE** | **EEG**（背景是否 reactive、是否有 seizure）；🆕 ERC-ESICM 2025：EEG 背景良好可嘗試**停鎮靜看會不會醒**；不要單憑 myoclonus 下預後判斷 |

### 👥 特殊病人速查

| 病人 | 重點 |
| --- | --- |
| **腎衰竭** | β-lactam（**cefepime、imipenem**）、FQ、**meperidine**（normeperidine）、tranexamic acid 都較容易 seizure；**LEV 依 CrCl 減量、HD 後補**；phenytoin 看 **free level** |
| **肝衰竭** | Hepatic encephalopathy 可合併 NCSE；**VPA** 半衰期延長、避免用在嚴重肝病；phenytoin 看 free level；首選 **LEV** |
| **器官移植** | **Tacrolimus、cyclosporine** → seizure、**PRES**；查藥物濃度、血壓、MRI |
| **TBI、ICH、SAH** | 原書：常在入院就給 ASM，但沒有 RCT 證明改善預後；🆕 ICH **不建議**預防；aSAH **避免 phenytoin**；TBI 依 BTF 指引短期預防早期 seizure |
| **心跳停止後昏迷** | RSE 可達 **30%**；myoclonus 不一定有 EEG 對應；🆕 **不做預防**，seizure 用 **LEV 或 VPA**＋鎮靜；TELSTAR：積極壓住 rhythmic／periodic EEG 不改善預後 |
| **老人** | SE 發生率約一般人的 2 倍、預後差；**LEV** 交互作用少、較安全 |
| **腦瘤** | RSE 時 phenytoin＋LEV＋**pregabalin** 安全有效（小型研究） |
| **Alcohol withdrawal** | 短期 BZD；**thiamine**；不需長期 ASM |
| **懷孕**（> 20 週、產後） | Seizure 先想 **eclampsia** → **MgSO₄**（見 SE 筆記） |

### 💬 護理師常問

> [!question]- 「病人抽了，要不要先打 lorazepam？」
> - **抽 < 5 分鐘**：先保護病人、記錄怎麼抽、測 glucose，大多數會自己停
> - **抽 ≥ 5 分鐘、或反覆抽沒醒**：**馬上打**
> - 原書建議 **0.1 mg/kg 一次給足**；只給 2 mg 等 5 分鐘再給，常常拖到 SE 更難停（研究中只有約 3 成病人拿到足夠的 BZD 劑量）

> [!question]- 「抽停了，還要打 levetiracetam 嗎？」
> - **要**：BZD 之後一律接**第二線 ASM**，即使已經停了，避免再發
> - 例外：明確的 **alcohol withdrawal**、可矯正的代謝原因（hyponatremia、hypoglycemia）→ 矯正原因為主

> [!question]- 「病人有在打 rocuronium，怎麼知道有沒有在抽？」
> - 看不出來：NMBA 把所有動作都擋住
> - **只有 cEEG** 能判斷；HR、BP 突然上升、瞳孔變大都可能是 seizure

> [!question]- 「BIS 很低，代表沒在抽嗎？」
> - **不代表**：BIS 不能取代 EEG，會漏掉 focal seizure（見 [[neurology/seizure-management|Seizure 處置]]）

> [!question]- 「Phenytoin 濃度只有 8，要不要再加？」
> - 先看 **albumin**、腎功能、有沒有併用競爭蛋白結合的藥（例如 **VPA**）
> - 低 albumin 或腎衰竭時 **total level 低估**有效濃度 → 先測 **free phenytoin**（目標約 1–2 µg/mL）再決定

### 📝 醫囑範例（依院內藥典與 protocol 調整）

> [!example] 範例：60 kg、已插管、SE 持續中
> - **Lorazepam 6 mg IV push**（0.1 mg/kg，稀釋 1:1）
> - 接著 **levetiracetam 3600 mg IV over 10 min**（60 mg/kg，max 4500 mg）
>   - 替代：**valproate 2400 mg IV over 10 min**（40 mg/kg，max 3000 mg；肝病、懷孕、粒線體疾病避免）
>   - 替代：**phenytoin 1200 mg IV ≤ 50 mg/min**（20 mg/kg；不能和含 dextrose 的溶液混；ECG、BP 監測）
> - 仍持續 → **midazolam 12 mg IV bolus**（0.2 mg/kg）→ **0.05–2 mg/kg/h**；或 **propofol 1–2 mg/kg** → 輸注（原書 1–15 mg/kg/h；**> 5 mg/kg/h 注意 PRIS**）
> - **cEEG**；目標：EEG 上 seizure 停止
> - 檢驗：glucose、Na、Ca、Mg、P、肝腎功能、**CK**、ABG／lactate、藥物濃度、毒物篩檢
> - **Brain CT**（必要時 MRI）；懷疑 CNS infection → **先給抗生素**再影像、LP

## 🗺️ 總綱：ICU 病人 seizure 或不明原因醒不來

<div class="oncall">
<div class="oc-start">ICU 病人在抽、剛抽過、或不明原因意識變差 → 先 ABC、O₂、側躺防撞、看錶計時、<b>床邊 glucose</b></div>

<div class="oc-q"><span class="oc-n">1</span><div><span class="oc-qt">真的是 seizure 嗎？還在抽嗎？</span><small>原書：ICU 三個難處——意識本來就差、被鎮靜或 NMBA 蓋住、把其他動作誤認為 seizure</small></div></div>
<div class="oc-split three">
<div class="oc-box b"><span class="oc-ans">像 seizure 但不是</span><br/><b>Asterixis</b>（肝性腦病、CO₂ 滯留、藥物）<br/><b>Post-anoxic myoclonus</b>、etomidate myoclonus<br/>Tetanus（痙攣時<b>意識清楚</b>）、精神疾病<br/>分不清 → <b>EEG</b></div>
<div class="oc-box a"><span class="oc-ans">單次、&lt; 5 分鐘</span><br/>保護、<b>觀察</b>：從哪裡開始、眼睛轉向<br/>發作後神經學檢查：有 focal deficit → 結構性病灶<br/>不需要急著打藥；找原因、決定要不要 ASM（見 3）</div>
<div class="oc-box r"><span class="oc-ans">≥ 5 分鐘或兩次之間沒醒 → SE</span><br/>馬上照下方 ⏱ 治療<br/>不要為了等 EEG 延誤治療<br/>同時找原因（見 3）</div>
</div>

<div class="oc-rx">
<div class="oc-rxh">⏱ Convulsive SE 用藥（原書 Table 87-2、87-3 與內文；依原表內容重新整理）</div>
<div class="oc-rr"><div class="oc-k k-o">1</div><div class="oc-if"><b>Benzodiazepine</b><br/>SE 一成立就給</div><div class="oc-drug"><b>Lorazepam 0.1 mg/kg IV</b>（一次給足，稀釋 1:1）｜沒有 lorazepam：<b>diazepam 0.15 mg/kg IV</b>（作用只約 20 分鐘，要立刻接 ASM）｜沒 IV：<b>midazolam 0.2 mg/kg IM</b>（RAMPART：不輸 IV lorazepam）｜準備插管、升壓劑</div></div>
<div class="oc-rr"><div class="oc-k k-a">2</div><div class="oc-if"><b>第二線 ASM</b><br/>BZD 後<b>一律給</b>，停了也給</div><div class="oc-drug">ESETT 三選一（效果相當，約一半停止）：<b>Levetiracetam 60 mg/kg</b>（max 4500 mg）10 分鐘｜<b>Valproate 40 mg/kg</b>（max 3000 mg）10 分鐘｜<b>Fosphenytoin 20 mg PE/kg</b>（≤ 150 mg PE/min）或 <b>phenytoin 20 mg/kg</b>（≤ 50 mg/min）；無效可再加 5 mg/kg<br/>其他：phenobarbital 15–20 mg/kg（50–100 mg/min）</div></div>
<div class="oc-rr"><div class="oc-k k-r">3</div><div class="oc-if"><b>Refractory SE</b><br/>插管、ICU、<b>cEEG</b></div><div class="oc-drug"><b>Midazolam</b> 0.2 mg/kg → <b>0.05–2 mg/kg/h</b>（低血壓少；會 tachyphylaxis）｜<b>Propofol</b> 1–2 mg/kg → 1–15 mg/kg/h（<b>&gt; 5 mg/kg/h 注意 PRIS</b>，追 CK、pH；不可突然停）｜第三線 <b>pentobarbital</b> 5–12 mg/kg（50 mg/min）→ 1–10 mg/kg/h（低血壓、感染）｜<b>Ketamine</b> 4–5 mg/kg → 1–5 mg/kg/h（血行動力學穩定）</div></div>
<div class="oc-rr"><div class="oc-k k-g">4</div><div class="oc-if"><b>目標與減藥</b></div><div class="oc-drug">原書目標：<b>EEG 上 seizure 停止</b>（傳統：burst suppression 12–24 h 再減）｜barbiturate 有效 → <b>至少 48 h</b>、慢慢減、減藥時加 phenobarbital｜24 h 後減麻醉藥仍復發 = <b>super-refractory</b> → 想 <b>NORSE／autoimmune</b></div></div>
<div class="oc-rf"><b>SE 停止後</b>：查 <b>CK、urine myoglobin</b>（CK &gt; 10 倍上限 → 水分、尿量）；高熱 → 積極降溫；<b>20 分鐘沒開始醒 → EEG</b></div>
</div>

<div class="oc-q"><span class="oc-n">2</span><div><span class="oc-qt">腦子真的停了嗎？什麼時候要 EEG？</span><small>原書；2HELPS2B（Struck 2020）</small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">緊急 EEG</span><br/>Convulsion 停了但<b>沒開始醒</b>（約 20 分鐘）<br/>懷疑 SE 持續 → <b>1 小時內</b>開始 cEEG<br/>Convulsive SE 控制後 24 h 內：近一半仍有電氣 seizure，14% 是 electrographic SE</div>
<div class="oc-box a"><span class="oc-ans">一定要 cEEG</span><br/><b>RSE</b>、麻醉藥輸注中<br/>用 <b>NMBA</b><br/>HR、BP 不明上升、瞳孔變化<br/>昏迷病人：至少 <b>48 h</b>（九成多在 48 h 內抓到）</div>
<div class="oc-box b"><span class="oc-ans">沒有臨床 seizure、只是意識差</span><br/>先做 <b>1 小時 screening EEG</b><br/>沒有 epileptiform 發現 → 可以停<br/><b>2HELPS2B ≥ 2</b> → 至少 <b>24 h</b> cEEG<br/>（不適用於心跳停止後病人）</div>
</div>

<div class="oc-q"><span class="oc-n">3</span><div><span class="oc-qt">為什麼抽？要不要長期 ASM？</span><small>原書；🆕 AHA 2022 ICH、AHA 2023 aSAH、ERC-ESICM 2025</small></div></div>
<div class="oc-split three">
<div class="oc-box b"><span class="oc-ans">馬上查</span><br/><b>Glucose</b>（低 → dextrose＋thiamine）<br/>Na、Ca、Mg、osmolality、肝腎功能、毒物篩檢<br/><b>藥物</b>：cefepime、imipenem、FQ、meperidine、theophylline、tacrolimus／cyclosporine、bupropion、TCA、TXA、sevoflurane<br/><b>新發作 → 腦部影像</b>；懷疑 CNS infection 先給抗生素</div>
<div class="oc-box a"><span class="oc-ans">矯正原因、不一定要長期 ASM</span><br/><b>Hyponatremia</b>：矯正 Na（BZD 暫時壓）<br/><b>Nonketotic hyperglycemia</b>：insulin＋補水<br/><b>Alcohol／BZD withdrawal</b>：短期 BZD<br/>低 Ca、低 Mg 很少是真正原因，<b>找到了不要停止檢查</b></div>
<div class="oc-box g"><span class="oc-ans">要給 ASM</span><br/><b>有 CNS 疾病</b>：即使只抽一次，急性期就給（復發率高），出院前再評估<br/>首選常用 <b>levetiracetam</b>：交互作用少、腎調整<br/>🆕 預防：ICH <b>不建議</b>；aSAH <b>避免 phenytoin</b>；心跳停止後<b>不預防</b>，有 seizure 用 LEV 或 VPA</div>
</div>

<div class="oc-note">依 Hall's Principles of Critical Care 5th ed, Chapter 87 整理，自製；🆕＝AHA/ASA 2022、2023、ERC-ESICM 2025 已更新原書建議。SE 的病房時間軸見 <a href="../neurology/seizure-management" class="internal">Seizure 處置</a></div>
</div>

## 📚 原書深入

> [!info] 以下依原書 Chapter 87 的順序整理
> 上面的小白版是「怎麼做」；以下是「為什麼」：流行病學、定義、病生理、診斷、藥物藥動學、RSE。新版指引已用 🆕 標在對應段落。

## 1. 原書重點（Key points）

- ICU 的 seizure 不少見，但**常常認不出來**
- **持續 > 5 分鐘就要治療**，防止進展成 SE
- SE 預後取決於三件事：**seizure 類型、原因、持續時間**
- 打了 ASM 後**沒有很快醒來**的病人要上 **EEG 監測**調藥，即使 tonic–clonic 動作已經停了
- **Lorazepam** 是首選起始藥，之後考慮其他藥做長期控制或「打斷」SE
- **RSE**：插管、呼吸器，依 EEG 積極調整 ASM
- **找原因和治療 seizure 要同時進行**

## 2. 流行病學與預後

| 項目 | 數字 |
| --- | --- |
| 非神經科原因入 ICU 的成人 | 約 **3%** 會發生 seizure；神經學併發症中僅次於 encephalopathy（28.1%） |
| Medical ICU | 每 1000 次入院約 **35 位**（作者的前瞻研究；Mayo 回溯研究 7 位） |
| 昏迷病人的 NCSE | 住院昏迷病人約 **8%** 在 electrographic SE；神經 ICU 可達 **34%**；意識改變病人 **37%** 有 nonconvulsive seizure |
| SE 中 NCSE 比例 | 約 **80%** |
| Medical ICU 的 EEG 異常 | **22%** 有 electrographic seizure 或 periodic discharges，主要疾病是 **sepsis** |
| cEEG 的影響 | 使用 cEEG 後 NCSE 診斷率增加 **6–8%** |

**原因**（Table 87-1：社區來的 SE）：

<div class="orig-fig" data-src="重症醫學/seizure-icu-originals/table-01.png" data-label="Table 87-1"></div>

| | 已知有 seizure | 沒有 seizure 病史 |
| --- | --- | --- |
| **成人常見** | **ASM 濃度不足**、ethanol 相關、難治性 epilepsy | Ethanol 相關、**藥物毒性**、CNS infection、頭部外傷、腦瘤 |
| **成人較少見** | CNS infection、代謝異常、藥物毒性、中風、腦瘤、外傷 | 代謝異常、中風 |
| **兒童常見** | ASM 濃度不足、難治性 epilepsy | **Febrile seizure**、CNS infection、頭部外傷 |

- 依原表內容重新整理；**ICU 內發生的 seizure** 則以**血管、感染、腫瘤**（約三分之二）以及**代謝、毒物**為主
- NCSE 100 例的原因：急性神經事件 14%、急性全身原因 28%、epilepsy 31%；**昏迷的 NCSE** 以 **hypoxia（42%）**、中風（22%）最多

**預後**：

- ICU 中**發生一次 seizure，死亡率就加倍**
- SE 死亡率約 **20–30%**；住院中才發生 SE 的病人死亡率可達 **61%**；> 60 歲 38%
- **三個不良預後因子**：**持續時間長、有腦部病灶、進展成 RSE** → 三者都有只有 8% 預後好，三者都沒有 65%
- **STESS**（status epilepticus severity score）：用 seizure 病史、發作類型、意識障礙程度、年齡預測
- 較好：convulsive 或 focal、病因為 epilepsy 或毒物；較差：**anoxic SE**（只有 9–14% 恢復意識）
- **NCSE 死亡率 17–57%**：取決於病因（anoxia、ICH、腫瘤、感染、外傷較差）、意識程度、併發症；多種 SE pattern、**EEG 無反應性**預測高死亡率
- 急性缺血性中風合併 SE 死亡率約 35%；seizure **≥ 60 分鐘**比 30–59 分鐘死亡率高 **10 倍以上**

## 3. 分類與定義

**Seizure 分類（ILAE 2017）**（原書；已更新，見下方 🆕）

- **Focal**：aware（意識清楚）或 impaired awareness（意識改變、常失憶）；可進展成 **focal to bilateral tonic–clonic**
  - Motor seizure 常來自對側 frontal lobe；**一開始的頭眼轉向（versive）**有定位價值
  - Focal impaired awareness 可有 automatism（咂嘴、吞嚥）
- **Generalized**：motor（tonic、clonic、atonic、myoclonic…）或 nonmotor
- **Unknown onset**：沒看到開始

> [!info] 🆕 新版分類（ILAE 2025 updated classification of epileptic seizures）
> - 仍分 focal、generalized、unknown、unclassified 四類
> - Focal 與 unknown onset 改以發作時的**意識狀態（consciousness）preserved 或 impaired**分類（臨床上用 awareness 與 responsiveness 判斷）
> - 細節見 [[neurology/seizure-management|Seizure 處置]] 的分類段

**Generalized tonic–clonic seizure 的過程**：tonic 期（軀幹、四肢伸直；呼吸肌參與可 cyanosis）→ clonic 期 → 尿失禁 → 呼吸恢復；發作中**瞳孔固定放大**、tachycardia、高血壓都是正常現象；**應在 15–20 分鐘內開始醒**

**SE 的定義（ILAE 兩個時間點）**

| 類型 | t1：超過就不太會自己停（要開始治療） | t2：超過可能造成長期傷害 |
| --- | --- | --- |
| **Convulsive SE** | **5 分鐘** | **30 分鐘** |
| **Focal SE with impaired awareness** | 10 分鐘 | > 60 分鐘 |
| **Absence SE** | 10–15 分鐘 | 不明確 |

- 傳統定義是 ≥ 30 分鐘；現在以 **5 分鐘**的臨床或電氣 seizure、或反覆發作之間沒恢復為準
- 多數 seizure 幾分鐘內自己停；但持續 **10–29 分鐘**的只有一半會自己停
- **Refractory SE**：BZD＋第二線 ASM 都無效，需要更積極治療
- **Super-refractory SE**：麻醉藥治療 **≥ 24 小時**仍持續或復發，或減藥時復發
- **Epilepsia partialis continua**：特定肌群幾乎持續的 focal motor SE，可持續數月到數年而不擴散

**NCSE**

- **Salzburg 診斷標準**（EEG）：
  - Epileptiform discharges **≥ 2.5 Hz**；或
  - **< 2.5 Hz**（或 rhythmic delta／theta > 0.5 Hz）**加上**以下之一：**給 IV ASM 後 EEG 與臨床改善**、細微的臨床發作表現、典型的時空演變（evolution）
- 三種：**postconvulsive NCSE**、重症或昏迷病人的 NCSE、可走動病人的 NCSE（例如 absence SE）
- **Postconvulsive NCSE** 對 ICU 最重要：convulsion 不夠積極治療 → 動作停了但腦內放電持續；**==20 分鐘還沒開始醒就要假設是 NCSE==**，在 EEG 引導下緊急治療
- NCSE 常被誤認：delirium、嗜睡、怪異行為、cataplexy、mutism → **不明原因意識或認知改變就要想到**

**兩個特殊狀況**

- **Myoclonus**：短暫、像電擊、不規則的肌肉收縮；post-anoxic coma 可持續或被聲音、觸碰誘發；**不一定有 EEG 對應**
  - 醒來後的 action myoclonus = **Lance-Adams syndrome**
- **Febrile seizure**：幼兒、體溫上升時；要和 CNS infection 合併發燒的 seizure 區分

## 4. 病生理

- SE = **抑制機制失效＋興奮機制增強**
- **早期（代償期）**：腎上腺素激增＋肌肉過度活動 → **tachycardia、高血壓、高血糖**；高熱、**acidosis**、**rhabdomyolysis → AKI**；通常能代償
- **晚期**：肢體活動變少、HR 與 BP 恢復正常——**看起來好轉，其實死亡率與併發症急升**
  - 很少病人能持續 convulsion > 1 小時；**SE > 1 小時死亡率大幅上升**
  - 一項前瞻研究：**58%** 出現可能致命的心律不整
- **神經傷害**：hippocampus、temporal lobe 最明顯；動物實驗中**用肌肉鬆弛劑消除動作、維持生命徵象正常，神經傷害仍持續**
  - 機轉：**glutamate** 過度活化 **NMDA receptor** → 長時間去極化 → 細胞內 Ca 堆積 → 立即與延遲細胞死亡
- **臨床意義**：
  1. 動作控制後放電仍會傷害神經 → **用 NMBA 或沒有很快醒的病人要 EEG**
  2. 藥物以增強 **GABA**（BZD、barbiturate）為主；**ketamine** 是目前唯一可用的 NMDA antagonist
  3. SE 持續時 synaptic **GABA-A receptor 被內吞** → BZD 越晚越沒效（所以要**早、要足量**）

## 5. 臨床表現：ICU 的三個難處

| 難處 | 情況 | 對策 |
| --- | --- | --- |
| **① 意識本來就差** | Encephalopathy 病人無法表達症狀；意識波動很細微、容易被忽略 | 意識比平常差 → 可能是 seizure → **EEG** |
| **② 被藥物蓋住** | **NMBA** 讓所有動作消失；ICP 高、嚴重肺病的病人常同時麻痺＋鎮靜 | **==Tachycardia、高血壓可能是 seizure，不要只當鎮靜不夠==** → cEEG |
| **③ 誤認其他動作** | **Asterixis**（hepatic encephalopathy、hypercapnia、藥物、CNS 病灶）、**post-anoxic myoclonus**、action myoclonus、**etomidate myoclonus**、hypothalamic 發作、**tetanus**（痙攣時意識清楚、劇痛）、精神疾病 | 有疑慮就做 **EEG**；post-anoxic myoclonus **一定要 EEG** |

## 6. 診斷方法

**一開始：ABC**

- Convulsive SE 常造成 apnea、SpO₂ 下降、明顯高血壓與 tachycardia → **seizure 停了就會恢復**
- **==不要把壓舌板或任何東西塞進嘴巴==**：比較會阻塞呼吸道
- **不需要**在 seizure 停止前用藥降 HR、BP

**單次 seizure：先觀察**

- 多數 seizure 在藥物到達腦部有效濃度前就停了 → 除了保護病人，**觀察是最重要的事**
- 收集 **focal onset 的證據** → 指向結構性腦病
- **發作後檢查**：看似全身性的 seizure 後出現語言、運動、感覺、反射的不對稱 → focal 病灶

**找原因：ICU 常見病因**

| 類別 | 重點 |
| --- | --- |
| **內科疾病** | **Hepatic encephalopathy**、急性 **hypothyroidism**（尤其 NCSE） |
| **抗生素** | **Imipenem-cilastatin**、**fluoroquinolones**（腎功能差時）；**cephalosporin，尤其 cefepime** → NCSE（腎功能差的成人） |
| **其他藥物** | **Theophylline**（快速 loading 或高濃度，**濃度正常也可能**）；**cyclosporine、tacrolimus**（seizure、**PRES**，SE 少）；**meperidine** 的代謝物 **normeperidine**（腎功能正常也可能）；**sevoflurane**；**tranexamic acid**（心臟手術、腎功能差）；**bupropion**、**TCA**（過量，偶爾治療劑量） |
| **成癮物質** | **Cocaine、methamphetamine**（交感亢進後 seizure）；**alcohol withdrawal**（最後一次喝酒後 **6–96 小時**，但別漏掉其他原因）；opioid withdrawal |
| **代謝** | **Glucose**（立刻測；低 → **dextrose＋thiamine**）；**nonketotic hyperglycemia**（focal 或全身，常見 **epilepsia partialis continua**；可能是 DM 的第一個表現）；**嚴重、快速發生的 hyponatremia**；osmolality |
| **常被高估的** | **Hypocalcemia**：新生兒期之後很少造成 seizure，**中度低鈣不代表找到原因**；**hypomagnesemia** 在營養不良酗酒者也一樣被高估 |
| **免疫** | **Autoimmune、paraneoplastic**：診斷常要數週 → 懷疑時可能要**先經驗性免疫治療** |
| **毒物篩檢** | 沒有其他明確原因 → 入院時做完整毒物篩檢 |

> [!tip] Pearl：測 glucose 的同時想 thiamine
> 低血糖的 seizure 給 dextrose 時一起給 **thiamine**，避免營養不良或酗酒病人誘發 Wernicke

**身體檢查**：全身與 focal 神經學異常；心血管疾病、全身感染；**皮膚、眼底**（嬰兒的 retinal hemorrhage 可能是唯一的虐待證據）

**影像**

- **==新發作的 seizure 幾乎都要做腦部影像==**
- **CT**：快，能看急性出血、腫脹、大腫瘤或膿瘍、亞急性或陳舊梗塞
- **MRI**：急性缺血、**encephalitis**、小腫瘤、subdural empyema、腦水腫；很多裝置（IVC filter、ICP monitor、aneurysm clip）已經 MRI 相容
- **意識改變要做 LP → 先影像**排除 mass、腫脹、herniation 風險；**==懷疑 CNS infection → 影像的同時先給經驗性抗生素==**

**SE**：多數 ICU seizure 2–3 分鐘內停止；> 5 分鐘或兩次之間沒恢復 → **診斷與治療同時進行，不要等**

## 7. EEG

- **不要為了做 EEG 延誤 SE 治療**
- Convulsive SE 控制後 24 小時內：**近一半**仍有電氣 seizure，**14%** 進入 electrographic SE → **懷疑持續 seizure 時，SE 發生 1 小時內開始 cEEG**
- 即使高劑量 barbiturate 壓到 burst suppression，仍可能有 subclinical seizure
- **緊急 EEG**：visible seizure 停了但**沒有很快開始醒**
- **cEEG**：發展成 **RSE**、或用 **NMBA**
- **預後**：控制後 24 小時內出現 **burst suppression、post-SE ictal discharges、PLEDs（LPDs）** → 死亡與預後不良
  - 藥物造成的 burst suppression 要和**廣泛皮質損傷**、SE 末期的 burst suppression 區分
- cEEG 與較低的院內死亡率相關（SAH、ICH、意識改變），但 seizure 或 SE 病人沒有這個關聯（觀察性研究）
- Electrographic seizure 和較差的功能、認知預後相關

**要監測多久？**

- 意識不明原因下降的重症病人：seizure **93% 在 48 小時內**抓到，48 小時後只有 7% → 傳統建議昏迷病人 **≥ 48 小時**
- **2HELPS2B**（降低成本、分層風險；不適用於心跳停止後病人）：

| 項目 | 分數 |
| --- | --- |
| **2**：任何 periodic／rhythmic pattern 頻率 **> 2 Hz** | 1 |
| **H**：sporadic epileptiform discharges（spikes／sharp waves） | 1 |
| **L**：**LPD、LRDA 或 BIPD** | 1 |
| **P**：plus features（重疊的 rhythmic、fast 或 sharp activity） | 1 |
| **S**：之前有 seizure | 1 |
| **2B**：**BIRDs**（brief potentially ictal rhythmic discharges） | **2** |

- 依 2HELPS2B 原始研究整理（Struck 2017、2020），seizure 風險：0 分 < 5%、1 分約 12%、≥ 2 分 > 25%
- 原書：**沒有臨床 seizure** 的住院病人，**1 小時 screening EEG 沒有 epileptiform 發現**就足夠；**2HELPS2B ≥ 2 → 考慮 24 小時 cEEG**

## 8. 處置：Isolated seizures

**不是每個 seizure 都要 ASM**；決定前想三件事：**暫定病因、復發機率、ASM 的效用與限制**

| 情況 | 處理 |
| --- | --- |
| **Ethanol 或其他鎮靜安眠藥戒斷** | **不需要長期 ASM**；反覆或延長發作 → 短期 **BZD** |
| **Hyponatremia 等代謝異常** | 傳統 ASM（如 phenytoin）常無效 → **矯正原因**；矯正中需要時用 **BZD** 壓住 |
| **Nonketotic hyperglycemia** | **Insulin＋補水**效果最好 |
| **有 CNS 疾病** | **即使只抽一次，急性期就給 ASM**（復發率很高）；出院前再評估 |
| **第一次 unprovoked seizure** | 開始治療可**延後**下一次發作，但大概**不影響**之後會不會變成 epilepsy |
| **TBI、ICH、SAH 預防** | 原書：常在入院時就給，**沒有前瞻 RCT 證明改善預後**；高風險病人預防「不是不合理」（原書；已更新，見下方 🆕） |

> [!info] 🆕 新版指引：腦出血與蛛網膜下腔出血的預防性 ASM
> - **AHA/ASA 2022 spontaneous ICH 指引**：
>   - **沒有 seizure 的病人不給預防性 ASM**（列為沒有益處或有害的處置）
>   - 有**臨床 seizure** → 給 ASM；**意識障礙＋確認 electrographic seizure** → 給 ASM
>   - 不明原因或波動的意識狀態、懷疑 seizure → 合理做 **≥ 24 小時 EEG**
> - **AHA/ASA 2023 aSAH 指引**：**phenytoin 與較多併發症相關，應避免**；意識差或神經學檢查波動的病人可用 **cEEG** 抓 nonconvulsive seizure
> - **TBI**：Brain Trauma Foundation 第 4 版（2016）仍以 **phenytoin** 預防**頭 7 天的早期 seizure**（不影響晚期 seizure）

## 9. Isolated seizure 的藥物

### Phenytoin 與 fosphenytoin

<div class="orig-fig" data-src="重症醫學/seizure-icu-originals/table-02.png" data-label="Table 87-2"></div>

| | Phenytoin | Fosphenytoin |
| --- | --- | --- |
| **劑型** | 40% **propylene glycol**、強鹼性 | 水溶性 prodrug、接近中性、沒有有機溶劑 |
| **Loading** | **20 mg/kg**，**≤ 50 mg/min** | **20 mg PE/kg**，**≤ 150 mg PE/min**；也可 **IM**（分兩次各 10 mg/kg） |
| **心血管** | **低血壓、心律不整**（溶劑＋藥物本身） | 原以為較少，**實際上也會** |
| **局部** | 灼熱到**壞死**（extravasation） | 注射部位疼痛**明顯較少** |
| **其他** | **不能和含 dextrose 的溶液混** | 7 分鐘轉換半衰期 → 雖然打得快，達到目標濃度**沒有快很多** |

- 開始時用較慢速度，耐受再加快
- **濃度**：20 mg/kg 讓多數人達到 **total 20 µg/mL**（約 **free 2 µg/mL**）；20 mg/kg 可讓濃度維持 > 20 達 24 小時
  - Fosphenytoin 後要等轉換完成才測：**IV 後約 2 小時、IM 後約 4 小時**
  - 約 **90% 和蛋白結合**，有作用的是 free form → **==腎、肝功能差或併用競爭蛋白結合的藥時，total 偏低要先測 free level 再加量==**
- **維持**：**5–7 mg/kg/day**，個體差異大（**CYP450** 代謝、交互作用多）
  - IV 或液劑 **半衰期 < 24 小時 → 分兩次**；長效膠囊可一天一次
  - 口服一次超過 300–400 mg 常噁心 → 分次
- **主要不良反應：hypersensitivity**（可能只發燒，常合併 **rash、eosinophilia、肝指數上升**）

### Levetiracetam

- 機轉不完全清楚：抑制高電壓活化 Ca 通道、增強維持靜止膜電位的 K 通道；**半衰期 6–8 小時**
- **藥動學優點**：生體可用率不受食物影響、**不影響其他藥的蛋白結合**、Vd 接近全身水分、**不經肝臟代謝**（酵素水解）、**腎排除**
  - **==腎功能差要減量；HD 約清除一半 → 透析後補充==**
- **安全**：嚴重急性藥物反應低至約 1%、幾乎沒有交互作用、心臟與周邊靜脈副作用少 → **老人、多重共病**特別適合
- 神經 ICU 中單用 LEV 的併發症較其他 ASM 少；神經損傷後預防，LEV 的 3 個月預後比 phenytoin 好，預防 seizure 至少一樣有效
- 成人有效劑量 **500–3000 mg/day**（依腎功能）

### Valproic acid

- 增加腦內 **GABA**；**loading 20–40 mg/kg**
- **蛋白結合依濃度而變**：40 µg/mL 時約 10% free，130 µg/mL 時約 20% free
- 競爭性抑制 **CYP2C9**；肝功能差時半衰期延長

### Lacosamide

- 促進電壓門控 **Na 通道的 slow inactivation**
- **TRENdS trial**：cEEG 診斷的 **nonconvulsive seizure**，lacosamide **不劣於 fosphenytoin**，副作用相當
- 注意 **PR interval**，尤其和 phenytoin 併用（可能 **heart block**）
- RSE 輔助：**200–300 mg IV loading → 100–200 mg q12h**

### Phenobarbital

- 其他 ASM 不耐受、或第二線藥足量後仍 seizure 時使用
- **Loading 15–20 mg/kg IV**；目標濃度 **20–40 µg/mL**；受肝腎功能影響；**誘導 P450**
- 半衰期約 **96 小時** → 一天一次；約 **3 週**才達穩定濃度
- 主要副作用：**鎮靜**；過敏少見

### Carbamazepine

- ICU 很少開始用：**沒有 IV 劑型**、吸收慢、交互作用多（類固醇、theophylline、warfarin、cimetidine）
- Carbamazepine、**oxcarbazepine** 長期用都可能 **hyponatremia**（SIADH＋腎鹽流失）

## 10. Status epilepticus

- **醫療急症**：首要目標是**盡快讓臨床與電氣 seizure 停止**；拖越久越難停
- ASM 在 **5–10 分鐘內**給是限制 SE 發展與神經傷害的關鍵；只有約**三分之二**對第一個治療有反應

### 第一線：Benzodiazepine

| 藥 | 劑量 | 重點 |
| --- | --- | --- |
| **Lorazepam** | **0.1 mg/kg IV 單次** | 原書首選；作用時間比 diazepam 長 → **較少早期復發**；VA 研究：**勝過單用 phenytoin**，比 phenobarbital 或 phenytoin＋diazepam **容易使用** |
| **Diazepam** | **0.15 mg/kg IV** | 沒有 lorazepam 時；**作用只約 20 分鐘** → 要**立刻**開始 phenytoin 或 phenobarbital |
| **Midazolam** | **0.2 mg/kg IM** | 沒有 IV 時；吸收快而可靠；**RAMPART**：院前 IM midazolam 至少和 IV lorazepam 一樣安全有效，**給藥更快** |

- **==傳統的 lorazepam 2 mg、每 5 分鐘重複常常不夠==**，浪費時間 → 原書建議**單次 0.1 mg/kg**
- 一項研究：只有 **29.8%** 病人的起始 BZD 達到最低建議劑量
- 所有 BZD 都可能**低血壓、呼吸抑制**——但這些也是 SE 本身拖延的後果 → **準備好插管與升壓劑**，不要因為怕而少給
- **Phenobarbital** 不常規用於急性 SE：VA 研究中和 lorazepam 效果無差，但**給藥較久**

> [!info] 和現行指引對照
> AES 2016、NCS 2012 等指引的 lorazepam 寫法是 **0.1 mg/kg、每劑最多 4 mg，可重複一次**；JICS 2025 也是 0.1 mg/kg（max 4 mg）。原書強調的重點相同：**一開始就給足量**（見 [[neurology/seizure-management|Seizure 處置]]）

### 第二線：BZD 之後一律給

- **==SE 即使已經停止，BZD 之後仍要開始第二線 ASM==**
- **Phenytoin**：有效，但**輸注速度限制**是 SE 的缺點；**fosphenytoin** 可快 3 倍；初次 loading 無效可**再加 5 mg/kg**
  - IM fosphenytoin **不是** SE 的可接受治療，只在**完全沒有 IV** 的少數情況使用
- **Levetiracetam**：使用越來越多——好用、**10 分鐘**輸完、副作用與交互作用少
  - 常用 **60 mg/kg bolus（最多 4500 mg）→ 2000–3000 mg/day**
  - **以 bolus 給、在 SE 早期給**效果較好；小型研究中對 BZD 無效的 SE 也很有效
- **ESETT**（雙盲 RCT，BZD 足量後仍抽的 established SE）：

| 藥 | 劑量 | 結果 |
| --- | --- | --- |
| Levetiracetam | **60 mg/kg（max 4500 mg）**，10 分鐘 | 三者**效果相當**，**約一半**成功 |
| Fosphenytoin | **20 mg PE/kg（max 1500 mg PE）**，10 分鐘 | 安全性也相似 |
| Valproate | **40 mg/kg（max 3000 mg）**，10 分鐘 | |

## 11. Refractory SE（RSE）

### 標準治療

- **31–44%** 的 SE 對起始治療無效
- 需要**麻醉劑量**的藥 → 幾乎一定呼吸抑制、低血壓 → **插管、呼吸器、血行動力學支持**
- **==cEEG 是必須的==**：確認治療成功、監測鎮靜深度
- **治療目標**：傳統是 EEG **burst suppression 12–24 小時**再試著減藥；原書認為改善預後需要的是**壓住 seizure**（不論背景活動）→ 建議以 **EEG 上 seizure 停止**為目標

<div class="orig-fig" data-src="重症醫學/seizure-icu-originals/table-03.png" data-label="Table 87-3"></div>

| 藥 | IV loading | 維持 | 優點 | 缺點與注意 |
| --- | --- | --- | --- | --- |
| **Midazolam** | 0.2 mg/kg | **0.05–2 mg/kg/h** | 起效快；**低血壓少見**（即使高劑量） | **Tachyphylaxis**；長期輸注終末半衰期延長 3–8 倍；重症、肝腎功能差時排除變慢 |
| **Propofol** | 1–2 mg/kg | **1–15 mg/kg/h** | 好調整、起效快、不易累積 | 呼吸抑制、**低血壓很常見**（尤其 bolus 後）；高脂肪與熱量（營養要調整）；**PRIS**（**> 5 mg/kg/h** 時 metabolic acidosis、偶有 rhabdomyolysis）→ 追 **CK、pH**；**不可突然停**，要慢慢減 |
| **Pentobarbital** | 5–12 mg/kg（50 mg/min） | **1–10 mg/kg/h** | 第三線非常有效 | **低血壓**（可能很難矯正）、**免疫抑制**、肺部感染（纖毛與白血球功能受損）、**體溫失調可能掩蓋發燒**；有效時**至少 48 小時**、慢慢減、減量時加 **phenobarbital** |
| **Thiopental** | 75–125 mg bolus | 1–5 mg/kg/h | 起效快 | 重新分布到脂肪 → **停藥後清醒比 pentobarbital 慢很多**；肥胖者更久 |
| **Ketamine** | 4–5 mg/kg（2–4 分鐘） | 1–5 mg/kg/h | **不太會造成血行動力學不穩** | SE 研究不多 |

- 依原表內容重新整理；Propofol、midazolam、barbiturate 最常用
- Propofol 和其他藥比較的研究結果不一

> [!info] 和 JICS 2025 對照
> 英國 JICS 2025 指引的 propofol 上限是 **≤ 4 mg/kg/h**（PRIS 考量），比原書 Table 的 15 mg/kg/h 保守得多；實務上高劑量 propofol 要嚴密追 CK、TG、pH、lactate（見 [[critical-care/icu-sedation|ICU 鎮靜]] 的 PRIS）

### 未證實的治療

> 沒有令人信服的證據支持**早期**使用以下治療

| 治療 | 原書重點 |
| --- | --- |
| **Pregabalin** | 腦瘤病人的 RSE：phenytoin＋LEV＋pregabalin 安全且有效 |
| **Lacosamide** | Refractory NCSE（尤其 focal SE）輔助有效的報告，但其他研究沒有證實；**200–300 mg IV → 100–200 mg q12h** |
| **Ketamine** | NMDA antagonist，可能神經保護、心臟副作用少；回溯研究中有 **32%** 對永久控制 RSE 有貢獻；**==輸注 < 0.9 mg/kg/h、失敗 ≥ 7 種 ASM、或 SE 開始 ≥ 8 天才用時無效==** |
| **Ketogenic diet** | 有些效果報告 |
| **Induced hypothermia** | 只有個案 |
| **Neurosteroid** | SE 時 synaptic GABA-A receptor 被內吞、extrasynaptic 的沒有 → 刺激 extrasynaptic receptor 的想法；**allopregnanolone** RCT 對 super-refractory SE **無效**；**ganaxolone** 研究中（原書；已更新，見下方 🆕） |
| **其他** | Isoflurane、IV valproate、topiramate 有成功報告 |

> [!info] 🆕 新版研究：RAISE trial（IV ganaxolone，2024）
> - 對象：**至少兩種 ASM 無效**的 RSE，隨機分配到 IV ganaxolone 或安慰劑（加上標準治療），共 96 人
> - **第一個共同主要終點達標**：30 分鐘內 SE 停止 **80% vs 13%**
> - **第二個共同主要終點未達標**：36 小時內不需要 IV 麻醉藥 **63% vs 51%**，沒有統計差異
> - 嚴重不良事件兩組相似，ganaxolone 組**低血壓**較多 → 目前**不是**常規治療

### RSE 控制後的支持治療

- **Rhabdomyolysis**：查 **urine myoglobin、CK**；有 myoglobinuria 或 **CK > 10 倍上限** → 確保**足夠水分與尿量**
- **高熱**：長時間或嚴重 → 冰毯、冰袋等積極降溫

## 12. NORSE 與 FIRES

- **NORSE**（new-onset refractory SE）：**沒有 epilepsy 病史**、也沒有明確急性結構、毒物、代謝原因的 RSE；各年齡都可能
- **FIRES**：NORSE 的亞型，RSE 前 **2 週到 24 小時**內有**發燒感染**
- **Autoimmune epilepsy／encephalitis** 是重要病因 → 檢查：
  - 血清：**ANA、anti-TPO**、**neuronal autoantibody panel**
  - **CSF**：細胞數、蛋白、oligoclonal bands、IgG index、autoantibody panel
  - **Brain MRI、EEG**；部分病人 **PET**、**惡性腫瘤篩檢**
- **懷疑 autoimmune → ==盡早開始免疫治療==**：**高劑量類固醇、IVIG、plasma exchange**；失敗 → **rituximab** 或 **cyclophosphamide**（劑量見 [[neurology/seizure-management|Seizure 處置]] 的 super-refractory SE）

## 13. 心跳停止後的 SE 與 myoclonus

- 心跳停止後昏迷的存活者，**RSE 可達 30%**
- 一項前瞻研究：post-anoxic RSE 接受標準化積極治療，**存活 54.3%**、**預後良好（CPC 1–2）44.4%**；但其中 myoclonic SE 只有 18.7%，且**排除了 myoclonus＋< 2.5 Hz generalized periodic discharges** 的病人
- **Post-anoxic myoclonus 的治療沒有共識**；原書建議即使沒有 EEG 對應，也試試 **levetiracetam、valproic acid、clonazepam** 控制 myoclonus（原書；已更新，見下方 🆕）

> [!info] 🆕 新版指引與試驗（ERC-ESICM 2025 post-resuscitation care；TELSTAR 2022）
> - **ERC-ESICM 2025**：
>   - 有臨床抽搐的病人用 **EEG** 診斷 electrographic seizure、監測治療效果
>   - **Levetiracetam 或 sodium valproate** 為第一線 ASM，搭配鎮靜劑治療心跳停止後的 seizure
>   - **==心跳停止後不做 seizure 預防==**
>   - **Myoclonus＋EEG 背景良好** → 在心跳停止幾天後嘗試**停鎮靜看會不會醒**（wake-up trial）
> - **TELSTAR**（NEJM 2022，172 位昏迷存活者）：cEEG 上的 **rhythmic／periodic pattern**，用 ASM 積極壓制至少 48 小時，**3 個月不良預後沒有比標準照護少**；治療組 ICU 天數與呼吸器時間稍長
> - 心跳停止後的預後判斷與 TTM 見 [[critical-care/targeted-temperature-management|目標溫度管理 TTM]]

## Pearls & Pitfalls

> [!tip] Pearls
> - **ICU 病人不明原因意識變差 → 想 NCSE、做 EEG**；SE 中約 80% 是 NCSE
> - **Lorazepam 0.1 mg/kg 一次給足**；BZD 後**一律接第二線 ASM**
> - **Levetiracetam**：腎排除、交互作用少，ICU 首選常用；**依 CrCl 減量、HD 後補**
> - **Cefepime＋腎功能變差 → NCSE**；imipenem、FQ、meperidine、theophylline、tacrolimus 也要想到
> - **Hyponatremia、nonketotic hyperglycemia 的 seizure → 矯正原因**；ASM 效果差
> - **RSE 一定要 cEEG**；原書目標是 EEG 上 seizure 停止
> - **Ketamine** 要在早期、足量（≥ 0.9 mg/kg/h）用才有效

> [!warning] Pitfalls
> - **==動作停了不代表 seizure 停了==**：convulsion 減少時死亡率反而上升；**20 分鐘不醒 → EEG**
> - **用 NMBA 的病人看不到 seizure**：HR、BP 上升別只當作鎮靜不夠
> - **Lorazepam 2 mg、2 mg 慢慢加**：劑量不足、拖延時間
> - **找到中度 hypocalcemia、hypomagnesemia 就停止找原因**：它們很少真的是原因
> - **Phenytoin total level 低就直接加量**：低 albumin、腎衰竭、併用 VPA 時先測 free level
> - **Phenytoin 和含 dextrose 的點滴一起打**、**打太快**（> 50 mg/min）→ 沉澱、低血壓、心律不整
> - **Diazepam 單獨使用**：作用只有約 20 分鐘，SE 會再回來
> - **壓舌板塞進嘴巴**：阻塞呼吸道
> - **心跳停止後常規給預防性 ASM**：🆕 ERC-ESICM 2025 不建議

> [!danger] 安全上限
> - **Phenytoin ≤ 50 mg/min**、**fosphenytoin ≤ 150 mg PE/min**（老人、心臟病更慢）；給藥中監測 **ECG、BP**
> - **Levetiracetam 60 mg/kg 最多 4500 mg**；**valproate 40 mg/kg 最多 3000 mg**
> - **Propofol > 5 mg/kg/h** 有 PRIS 風險（原書）；JICS 2025 上限 4 mg/kg/h

## 🎯 內專考點

> [!example] 出題規律
> 內專很少直接考 ICU 的 SE 用藥；常考的是 **seizure 的「原因」**：**PRES**（免疫抑制劑、高血壓、SLE）、**dialysis disequilibrium**、**autoimmune encephalitis**（anti-NMDAR），以及**藥物或電解質造成的抽搐**合併酸鹼判讀。SE 時間軸與 first seizure 的考題見 [[neurology/seizure-management|Seizure 處置]]。

題號格式「年份-題號」，可到 [內專刷題網站](http://imboard.dirty-wolf.com/) 用「依年份」或「依科目 → 神經」找到該題（網站每題沒有獨立網址）。

### PRES：免疫抑制劑、高血壓與 seizure

> [!note]- 104-180｜SLE 腎炎＋cyclophosphamide、BP 200/110、seizure、兩側枕葉異常
> **情境**：25 歲女性，**SLE 合併腎炎** 3 年，用類固醇與 **cyclophosphamide**
> - 意識不清＋**seizure** 來急診；**BP 200/110**、體溫 37°C
> - CSF：**沒有白血球**、蛋白稍高；MRI：**兩側 occipital lobe 異常訊號**
>
> **問**：最可能的診斷？（meningoencephalitis／uremic encephalopathy／急性去髓鞘腦炎／急性腦梗塞／PRES）
>
> **答**：**PRES**（posterior reversible encephalopathy syndrome）
>
> **重點**：
> - 線索組合：**免疫抑制劑＋嚴重高血壓＋seizure、意識改變＋兩側枕葉病灶＋CSF 沒有發炎**
> - 處理：**控制血壓**、處理誘因（評估減少或更換免疫抑制劑）、有 seizure 給 ASM；多數可逆
> - CSF 無白血球 → 不像 meningoencephalitis；兩側對稱後側分布 → 不像單一血管梗塞

> [!note]- 106-181｜腎臟移植後用 cyclosporine，頭痛、seizure、意識不清：MRI 病灶在哪？
> **情境**：40 歲女性，2 個月前**腎臟移植**，用 **cyclosporine**；突然頭痛、**seizure**、意識不清
>
> **問**：腦部 MRI 最可能的病灶位置？（frontal／pons／temporal／occipital／midbrain）
>
> **答**：**Occipital lobe**
>
> **重點**：
> - **Calcineurin inhibitor（cyclosporine、tacrolimus）→ PRES**：移植後 seizure 與 encephalopathy 的重要原因
> - 典型影像：**頂枕葉皮質下白質的 vasogenic edema**；但範圍可以更廣（額葉、單側、後顱窩）
> - 干擾選項：pons → **osmotic demyelination**（低血鈉矯正太快）；temporal → **HSV encephalitis**

> [!note]- 109-182｜高血壓控制不好、吵架後劇烈頭痛、兩側枕葉腫脹：怎麼處理？
> **情境**：52 歲女性，高血壓控制不好；激烈爭吵後**突發劇烈頭痛**、意識稍混亂；MRI：**兩側 occipital lobe 腫脹**，沒有梗塞或出血
>
> **問**：哪個處置較正確？（優先想 cerebral vasculitis／導管血管攝影／類固醇／**IV calcium channel blocker**／ASM）
>
> **答**：**給予 IV calcium channel blocker**（控制血壓）
>
> **重點**：
> - 診斷 **PRES** → 治療核心是**矯正誘因、控制血壓**
> - **ASM 只在有 seizure 時才加**，不是預防性常規；vasculitis 檢查、導管攝影、類固醇都不是首要

> [!note]- 110-150｜PRES 四句綜合題
> **情境**：關於 PRES 的四個敘述
>
> **問**：哪些較正確？
> - (1) FLAIR 高訊號代表 **vasogenic edema** → **對**
> - (2) 考慮 IV nicardipine、labetalol、hydralazine → **錯**（官方答案不選這句）
> - (3) SBP 200 → **1 小時內降到 < 140** → **錯**：降太快太低會造成腦灌流不足
> - (4) **Eclampsia** → 優先 **IV MgSO₄** → **對**
>
> **答**：**(1)＋(4)**
>
> **重點**：PRES 的血壓要**控制性地降**，不是越快越低；子癲症的 seizure 用 **magnesium sulfate**

### Dialysis disequilibrium syndrome

> [!note]- 105-185｜透析失衡症候群，何者為非？
> **情境**：CKD 病人透析時發生 **dialysis disequilibrium syndrome（DDS）**
>
> **問**：哪個敘述**錯誤**？
> - (A) 多在透析結束時發生，而非開始前 → **對**
> - (B) 會眼壓升高（突眼） → **對**（官方視為正確）
> - (C) 頭痛、**seizure** → **對**
> - (D) 水分**從腦部脫出**太多所致 → **錯**
> - (E) **尿素移除太快**所致 → **對**
>
> **答**：**(D)**
>
> **重點**：
> - 機轉：血中尿素被快速清除、腦內尿素降得慢 → 腦內相對高滲 → **水分進入腦部 → cerebral edema**（reverse urea hypothesis）
> - 表現：頭痛、噁心、視力模糊、意識改變、**seizure**、昏迷
> - ICU 連結：**第一次透析、BUN 很高**的病人透析中或剛結束時 seizure → 想 DDS

### Autoimmune encephalitis 與 seizure

> [!note]- 108-183｜年輕女性亞急性精神症狀、記憶差、失眠後突發 seizure：非感染性腦炎先做什麼？
> **情境**：22 歲女性，3 個月來漸進**易怒、注意力差、記憶力下降、睡眠障礙、妄想**，先看精神科；之後**突發 seizure**，初步診斷**非感染性腦炎**
>
> **問**：優先安排哪些檢查？（心臟超音波／**腹部骨盆腔 CT**／凝血檢查／**免疫相關血液檢查**）
>
> **答**：**(2)＋(4)：腹部骨盆腔影像＋免疫相關檢查**
>
> **重點**：
> - 想到 **anti-NMDAR encephalitis**：年輕女性、精神症狀、認知下降、seizure、異常動作、意識下降
> - **兩大支柱**：驗 **autoantibody**（血清與 CSF）＋**找腫瘤（卵巢畸胎瘤）**；切除腫瘤是治療的一部分
> - ICU 連結：NORSE 的重要病因；**懷疑就盡早免疫治療**，不必等抗體結果

### 藥物、電解質引起的抽搐與酸鹼變化

> [!note]- 106-76｜結核病人用 INH 後抽搐，HAGMA 代償適當
> **情境**：44 歲男性，肺結核用 rifampin＋isoniazid；意識混亂、呼吸急促、四肢顫抖抽搐
> - pH 7.26、HCO₃⁻ 11、PaCO₂ 21
> - Na 133、K 6.1、Cl 94；BUN 34、Cr 1.8、glucose 160
>
> **問**：最符合的組合？（metabolic／respiratory acidosis；代償適當／不足；normal／high AG）
>
> **答**：**Metabolic acidosis＋代償適當＋high AG**
>
> **重點**：
> - AG = 133 − 94 − 11 = **28** → HAGMA；原因是 **INH 誘發抽搐後的 lactic acidosis**
> - Winter 預期 PaCO₂ 22.5–26.5，實測 21 只略低 → 官方判定**代償適當**
> - 延伸：INH 消耗 pyridoxine（B6）→ GABA 合成減少 → seizure；INH 中毒的 seizure 要給 **pyridoxine**
> - 和這篇的連結：**抽搐本身**（肌肉過度活動）就會造成 lactic acidosis

> [!note]- 107-83｜DM 病人用 thiazide 與 PPI 後手足抽搐
> **情境**：55 歲糖尿病，因蛋白尿、高血壓開始用 thiazide／valsartan，近兩個月加 **PPI**；這次容易手足抽搐（tetany）
>
> **問**：新症狀最可能與哪一個電解質異常相關？（低血鈉／低血鉀／代謝性鹼中毒／低血鎂／低血鈣）
>
> **答**：**低血鎂**
>
> **重點**：
> - **Thiazide** 讓腎臟流失鎂，**PPI** 減少腸道吸收鎂
> - 低血鎂增加神經肌肉興奮性，也抑制 PTH → **續發低血鈣**；不補鎂就矯正不了低鈣
> - 和這篇的連結：**tetany 不是 seizure**；原書提醒**低鈣、低鎂很少是真正 seizure 的原因**

### 模擬題

> [!question]- 模擬題 1｜腎衰竭＋cefepime 後叫不醒
> 75 歲女性，因 septic shock 入 ICU，使用 cefepime 2 g q8h；第 4 天 Cr 從 1.0 升到 3.5。今天右手與臉抽動約 3 分鐘後停止，但 30 分鐘後仍無法喚醒，右眼角偶有細微抽動。床邊 glucose 130 mg/dL。下列處置何者**最不適當**？
> (A) 安排緊急 EEG
> (B) 給予 lorazepam 0.1 mg/kg IV 後接 levetiracetam loading
> (C) 抽動已停止，先觀察到明天早上再評估
> (D) 依腎功能調整或更換 cefepime
> (E) 安排腦部影像
>
> > [!success]- 答案與詳解
> > **答案：(C)**
> >
> > - 抽動停止後 **20 分鐘以上還沒開始醒**，又有細微抽動 → 要當成 **postconvulsive NCSE**，不能只觀察
> > - (A) 對：**緊急 EEG** 確認 NCSE
> > - (B) 對：高度懷疑時先治療；BZD 後接第二線 ASM
> > - (D) 對：**cefepime 在腎功能差時累積** → NCSE 的經典 ICU 病因
> > - (E) 對：**focal onset**、新發作 → 腦部影像

> [!question]- 模擬題 2｜Refractory SE 的處理
> 下列有關 refractory status epilepticus 的敘述，何者**錯誤**？
> (A) 定義為 benzodiazepine 與第二線 ASM 都無效
> (B) 開始麻醉藥持續輸注時，需要插管與 cEEG
> (C) Propofol 高劑量（> 5 mg/kg/h）時要注意 metabolic acidosis 與 rhabdomyolysis
> (D) Pentobarbital 有效時應盡快停藥，以減少低血壓與感染
> (E) Midazolam 持續輸注可能出現 tachyphylaxis
>
> > [!success]- 答案與詳解
> > **答案：(D)**
> >
> > - Barbiturate 有效時**不要突然停**：建議**至少 48 小時**、慢慢減量，減量時給 **phenobarbital**
> > - (A) 對：RSE 的定義
> > - (B) 對：麻醉劑量幾乎一定呼吸抑制、低血壓；cEEG 確認 seizure 停止
> > - (C) 對：**PRIS**，要追 CK、pH
> > - (E) 對：需要越來越高劑量，可換或加其他藥

## 相關筆記

- [[critical-care/cerebrovascular/index|重症腦血管疾病]]（AIS 溶栓與取栓、ICH 血壓與反轉、SAH 的 nimodipine、低血鈉與血管痙攣）
- [[neurology/seizure-management|Seizure 處置]]（SE 時間軸 JICS 2025、first seizure、選藥、super-refractory SE 免疫治療）
- [[critical-care/icu-sedation|ICU 止痛與鎮靜]]（propofol、midazolam、PRIS、NMBA 時的清醒麻痺）
- [[critical-care/targeted-temperature-management|目標溫度管理 TTM]]（心跳停止後的 seizure、myoclonus 與預後）
- [[cardiology/resuscitation-aha-2025/cpr25-3-post-arrest-special|AHA 2025：復甦後照護]]
- [[nephrology/high-anion-gap-metabolic-acidosis|High AG metabolic acidosis]]（seizure 後的 lactic acidosis、INH）
- [[nephrology/hyponatremia|低血鈉 Hyponatremia]]（seizure 合併嚴重低血鈉的 hypertonic saline）
- [[nephrology/calcium-phosphate-disorders|鈣磷異常]]（低鈣、低鎂與 tetany）
- [[emergency-medicine/poisoning-general-management|中毒的一般處置]]（藥物過量引起的 seizure）
- [[critical-care/oncologic-emergencies|腫瘤急症]]（TLS 的低鈣與 seizure、HLH）
- [[critical-care/thrombotic-microangiopathy|血栓性微血管病變 TMA]]（TTP 的 seizure、NCSE）

## 參考資料

- Mikhaeil-Demo Y, Bleck TP. Chapter 87: Seizures in the Intensive Care Unit. In: Schmidt GA, Kress JP, Douglas IS, eds. *Hall, Schmidt and Wood's Principles of Critical Care*. 5th ed. McGraw Hill; 2024.（Table 87-1～87-3；參考資料庫：`重症醫學/Seizure in ICU.pdf`）
- Brophy GM, Bell R, Claassen J, et al. Guidelines for the evaluation and management of status epilepticus. *Neurocrit Care*. 2012;17(1):3–23.（原書引用版）
- Kapur J, Elm J, Chamberlain JM, et al. Randomized trial of three anticonvulsant medications for status epilepticus（ESETT）. *N Engl J Med*. 2019;381:2103–2113；Chamberlain JM, et al. *Lancet*. 2020;395:1217–1224.
- Silbergleit R, Durkalski V, Lowenstein D, et al. Intramuscular versus intravenous therapy for prehospital status epilepticus（RAMPART）. *N Engl J Med*. 2012;366:591–600.
- Struck AF, Tabaeizadeh M, Schmitt SE, et al. Assessment of the validity of the 2HELPS2B score for inpatient seizure risk prediction. *JAMA Neurol*. 2020;77(4):500–507；Struck AF, et al. *JAMA Neurol*. 2017;74(12):1419–1424.
- 🆕 Greenberg SM, Ziai WC, Cordonnier C, et al. 2022 Guideline for the management of patients with spontaneous intracerebral hemorrhage: a guideline from the AHA/ASA. *Stroke*. 2022;53(7):e282–e361.
- 🆕 Hoh BL, Ko NU, Amin-Hanjani S, et al. 2023 Guideline for the management of patients with aneurysmal subarachnoid hemorrhage: a guideline from the AHA/ASA. *Stroke*. 2023;54:e314–e370.
- 🆕 Nolan JP, Sandroni C, Cariou A, et al. European Resuscitation Council and European Society of Intensive Care Medicine guidelines 2025: post-resuscitation care. *Intensive Care Med*. 2025;51(12):2213–2288；*Resuscitation*. 2025;215(Suppl 1):110809.
- 🆕 Ruijter BJ, Keijzer HM, Tjepkema-Cloostermans MC, et al. Treating rhythmic and periodic EEG patterns in comatose survivors of cardiac arrest（TELSTAR）. *N Engl J Med*. 2022;386:724–734.
- 🆕 RAISE trial（IV ganaxolone for refractory status epilepticus, NCT04391569）. Phase 3 results presented at the Neurocritical Care Society Annual Meeting, 2024.
- 🆕 Beniczky S, Trinka E, Wirrell E, et al. Updated classification of epileptic seizures: position paper of the International League Against Epilepsy. *Epilepsia*. 2025;66(6):1804–1823.
- Carney N, Totten AM, O'Reilly C, et al. Guidelines for the management of severe traumatic brain injury, 4th edition. *Neurosurgery*. 2017;80(1):6–15.
- Mullhi R, et al. Guidance for: The acute management of status epilepticus in adult patients. *J Intensive Care Soc*. 2025;26(2):249–262.（對照用）
- 內專考題：[內專刷題網站](http://imboard.dirty-wolf.com/)（104-180、106-181、109-182、110-150、105-185、108-183、106-76、107-83）
