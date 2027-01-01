---
title: ICU 止痛、鎮靜與肌肉鬆弛劑 Pain Control, Sedation, and Neuromuscular Blockade
aliases:
  - Pain Control, Sedation, and Use of Muscle Relaxants
  - ICU sedation
  - ICU 鎮靜
  - Analgosedation
  - RASS
  - Neuromuscular blocking agents
  - NMBA
  - PADIS
tags:
  - 重症
  - 鎮靜
  - 藥物
  - Hall Principles of Critical Care
---

> [!abstract] 一句話重點
> - **先止痛再鎮靜（analgosedation）**：躁動常常是痛 → ==先給 opioid，痛控制好仍躁動才加 sedative==
> - **痛要用量表評估**：能溝通用 **NRS**；不能溝通用 **BPS** 或 **CPOT**；HR、BP 不是有效的疼痛指標
> - **淺鎮靜**：==RASS 0 到 −2（原書內文：0 到 −1）==，**至少每 2 h 評估**；用 protocolized light sedation 或 **每日中斷鎮靜（SAT）＋SBT**
> - **選藥**：原書與 PADIS 2018 → **propofol 或 dexmedetomidine 優於 benzodiazepine**；🆕 **PADIS 2025：以淺鎮靜或減少 delirium 為優先時，建議 dexmedetomidine 優於 propofol**（條件式）；🆕 A2B 2025：dex 並沒有比 propofol 更快拔管，且躁動、嚴重心搏過緩較多
> - **Benzodiazepine 只留給**：其他藥用到最大仍躁動、**alcohol withdrawal**、**seizure**
> - **Propofol**：==> 80 µg/kg/min、長時間、類固醇、升壓劑增加 → PRIS==；TG 基礎值與每 72 h 追蹤；**TG > 350–500 mg/dL 避免**；1.1 kcal/mL 要算入熱量
> - **Dexmedetomidine**：**不抑制呼吸**、可用在沒插管的人；bradycardia、hypotension 可達 40%；**不要 IV bolus**；HR 掉 30% 改藥；突然停可 withdrawal
> - **Antipsychotics 不常規用來鎮靜或治療 delirium**（MIND-USA 無效）；注意 **QTc**、EPS、NMS
> - **NMBA 很少用**：最常見適應症是 **severe ARDS**；==一定要先給足鎮靜（防止清醒麻痺）==；ICU 持續輸注幾乎都用 **cisatracurium**（Hofmann elimination，不受肝腎影響）
> - **ABCDEF bundle** 每多 10% 遵從率 → 存活與 delirium／coma-free 天數改善約 15%

> [!info] 這篇的來源與讀法
> - **主要來源**：Costello PG, Sokol SS, Patel BK, Kress JP. Chapter 20: Pain Control, Sedation, and Use of Muscle Relaxants. *Hall, Schmidt and Wood's Principles of Critical Care*, 5th ed（參考資料庫：`重症醫學/ICU鎮靜.pdf`）
> - 原書依據 **PADIS 2018**、**SCCM 2016 NMBA 指引**；之後的新版已用 🆕 標出：
>   - **PADIS 2025 focused update**（SCCM；anxiety、agitation/sedation、delirium、immobility、sleep 五題）
>   - **A2B trial**（JAMA 2025；dexmedetomidine、clonidine vs propofol）
>   - **ATS 2024 ARDS 指引**、**ESICM 2023 ARDS 指引**（NMBA）
> - **怎麼讀**：
>   1. **🔰 重症小白先讀**：觀念、一天的節奏、實戰演練、查房五問、出狀況處理、特殊病人、常見問題（**照著做就好**）
>   2. **🗺️ 總綱**：值班時一張圖做決定
>   3. **📚 原書深入**：依原書順序整理的證據與細節；原書圖表改用自己的版面，原圖在私人參考資料庫，只有你看得到

## 🔰 重症小白先讀：一頁搞懂 ICU 止痛與鎮靜

> [!info] 這段在做什麼
> 把原書、PADIS 2018／2025、A2B、ATS／ESICM 的 ARDS 指引**整合成一條能照著做的路線**：先建立觀念 → 每次問四個問題 → 看一天的節奏 → 跟著一位病人走一遍 → 查房怎麼問 → 出狀況怎麼處理。細節與證據在下方「📚 原書深入」。實際藥物與劑量依各單位 protocol 調整。

### 先建立一個觀念：躁動是「症狀」，不是「鎮靜不夠」

- 插管病人在動、咬管、和呼吸器打架，最常見的原因是**痛**，其次是**缺氧、CO₂ 上升、管路問題、膀胱脹、戒斷、delirium**
- 只加鎮靜劑會把這些原因**蓋住**：propofol、benzodiazepine **都沒有止痛效果**
- 過去習慣「睡深一點比較安全」，但試驗一再顯示**深鎮靜 → 呼吸器天數、ICU 天數變長，delirium 變多**；每天把病人叫醒（SAT＋SBT）的 ABC trial 連 **1 年存活**都較好
- 所以現在的方向是：**==先止痛、淺鎮靜、每天叫醒、早點拔管==**

> [!tip] 一句話版本
> **「先問痛不痛，再問要不要睡；能醒著就醒著，每天都試著叫醒」**

### 每次想 ICU 鎮靜，只問四個問題

<div class="ov">
<div class="ov-head">🧭 ICU 鎮靜四問：為什麼躁動 → 痛嗎 → 要多深 → 今天能不能減</div>
<div class="ov-grid">
<div class="ov-card"><div class="ov-t">① 為什麼躁動？</div><ul><li>先看 <b>SpO₂、ABG</b>、呼吸器波形</li><li>管路：ETT 位置（頂到 carina？）、被咬、分泌物</li><li>膀胱脹、便秘、姿勢</li><li>戒斷（opioid、benzodiazepine、alcohol、dex）</li><li><b>Delirium</b></li></ul></div>
<div class="ov-card"><div class="ov-t">② 痛嗎？</div><ul><li>能溝通：<b>NRS</b></li><li>不能溝通：<b>CPOT</b> 或 <b>BPS</b></li><li>HR、BP 高<b>不能</b>直接當作痛</li><li>痛 → <b>opioid 先</b>（fentanyl 最常用），加 acetaminophen 等 multimodal</li></ul></div>
<div class="ov-card"><div class="ov-t">③ 要多深？</div><ul><li>大多數：<b>RASS 0 到 −2</b></li><li>需要深鎮靜的少數：<b>NMBA</b>、<b>status epilepticus</b>、極嚴重人機不同步</li><li>藥：<b>dex 或 propofol</b>，不常規用 benzodiazepine</li></ul></div>
<div class="ov-card"><div class="ov-t">④ 今天能不能減？</div><ul><li>每天 <b>SAT</b>：停藥等病人醒</li><li>醒了 → 接著做 <b>SBT</b></li><li>失敗 → <b>原速率一半</b>重開</li><li>至少每 2 h 評估 RASS 與疼痛</li></ul></div>
</div>
</div>

### 📅 一天的節奏：插管病人的止痛鎮靜怎麼跑

| 時間點 | 要做的事 | 重點 |
| --- | --- | --- |
| **剛插管** | 插管藥效（例如 rocuronium）退掉前，**先接上止痛＋鎮靜**；設定 **RASS 目標** | 用了 NMBA 的人看起來很安靜，**不代表有鎮靜**（清醒麻痺） |
| **前幾小時** | 先 **opioid**（fentanyl），痛控制好仍躁動才加 **propofol 或 dex** | 開始或調高輸注前先給 **bolus**；dex **不要 bolus** |
| **每 2 h** | 護理師評估 **RASS ＋ CPOT／BPS**，依 protocol 調整 | 比目標深 → 往下減；痛 → 先加 opioid |
| **每天早上** | **SAT**：停 sedative 與 analgesic，等病人醒、能聽簡單指令 | 醒了接 **SBT**；SAT 或 SBT 失敗 → 原速率一半重開 |
| **每天查房** | Delirium 評估、早期活動、家屬參與（ABCDEF） | 檢查副作用：propofol 的 TG、dex 的 HR、antipsychotic 的 QTc |
| **拔管前後** | 躁動影響拔管 → **dex** 較適合（不抑制呼吸、可在拔管後繼續） | 用超過 3 天的 dex 不要突然停 |

### 🧮 實戰演練：一位 pneumonia 插管病人

> [!example] 情境
> 66 歲男性、**70 kg**，pneumonia 引起 hypoxemic respiratory failure，在急診用 **rocuronium** 插管後轉入 ICU。HR 96、BP 112/68、沒有升壓劑。

**入 ICU 第 0 小時：病人一動也不動**

- 先想：**rocuronium 作用 30–45 min** → 現在不動可能是**還在麻痺**，不是鎮靜夠了
- 立刻接上 **fentanyl 輸注**（範圍 25–200 µg/h，從低端開始）＋ **propofol**（範圍 5–50 µg/kg/min）→ ==避免清醒麻痺==
- 設定目標 **RASS 0 到 −2**

**第 6 小時：RASS +2，咬管、和呼吸器打架**

- 先不要直接加鎮靜 → ① 看 SpO₂、ABG、呼吸器（有沒有 auto-PEEP、分泌物）；② 用 **CPOT** 評估：翻身抽痰時皺眉、肌肉緊繃 → **痛**
- 處置：**fentanyl bolus 後調高輸注**；痛控制後 RASS 回到 −1，propofol 不用加

**第 2 天早上：RASS −4，護理師說「睡得很好」**

- 比目標深 → **做 SAT**：停 propofol 與 fentanyl
- 病人醒來、能握手、沒有躁動 → 接著做 **SBT**
- SBT 失敗（RR 38、SpO₂ 掉）→ 鎮靜以**原速率一半**重開，明天再試

**第 4 天：TG 520 mg/dL**

- Propofol 是 lipid emulsion → **TG > 350–500 mg/dL 就避免**
- 換成 **dexmedetomidine 0.2–1.5 µg/kg/h**（🆕 PADIS 2025 以淺鎮靜為目標時本來就優先）
- 營養熱量也要重算：停 propofol 後少了脂肪熱量（見 [[critical-care/icu-nutrition|重症營養]]）

**第 5 天：HR 從 90 掉到 58**

- Dex 的 **bradycardia** → HR **下降 30%** 就該換藥
- 先減量，不行就換回其他鎮靜劑；**檢查有沒有其他減慢心跳的藥**

**第 6 天：SAT 時躁動、拔管子、說看到蟲**

- 想到 **delirium**：找誘發因子（感染、缺氧、電解質、藥物、睡眠剝奪、約束、導尿管）
- 非藥物處置為主：定向、白天活動、晚上睡眠（🆕 PADIS 2025 建議 **melatonin**）
- **不常規**給 antipsychotic；危及安全時才短期、低劑量，追 **QTc**
- 呼吸條件已經可以 → 在 dex 下做 SBT、**拔管**

> [!tip] 這個病人教了我們什麼
> 1. **NMBA 還在作用時一定要先給鎮靜**
> 2. **躁動先找原因、先止痛**
> 3. **睡太深就叫醒**：SAT → SBT，失敗用一半速率重開
> 4. **Propofol 追 TG、dex 看 HR**
> 5. **Delirium 不是加藥的理由**，而是找原因的理由

### 🩺 每天查房：鎮靜五問

| # | 問題 | 看什麼 | 怎麼決定 |
| --- | --- | --- | --- |
| 1 | **痛嗎？** | NRS 或 CPOT／BPS（尤其翻身、抽痰時） | 痛 → 先加 opioid 或 multimodal，不是加 sedative |
| 2 | **鎮靜深度對嗎？** | 實際 RASS vs 目標 | 比目標深 → 減量；目標本身還需要這麼深嗎？ |
| 3 | **今天做 SAT／SBT 了嗎？** | 結果、失敗原因 | 沒做 → 問為什麼；失敗 → 原速率一半重開 |
| 4 | **有 delirium 嗎？** | 用單位的 delirium 評估工具、睡眠、約束、導尿管 | 找誘發因子、早期活動、家屬參與 |
| 5 | **藥物副作用？** | Propofol：**TG**（每 72 h）、血壓、不明 acidosis；Dex：**HR**、血壓；Lorazepam：**AG、osmolal gap**；Antipsychotic：**QTc**；NMBA：TOF、眼睛、DVT 預防 | 依副作用換藥或減量 |

### 🚑 出狀況怎麼辦

| 狀況 | 先想到 | 怎麼處理 |
| --- | --- | --- |
| **突然躁動、和呼吸器打架** | Hypoxia、管路移位或阻塞、pneumothorax、auto-PEEP、痛、膀胱脹、戒斷、delirium | **先處理原因**；痛 → opioid；確定不是上述原因才加深鎮靜 |
| **Propofol 開始或加量後低血壓** | 血管擴張＋心肌抑制，**volume responsive／hypovolemic** 者更明顯 | 減量、評估容積；必要時換 dex（但 dex 也會低血壓）或減少 propofol 靠 opioid |
| **用 dex 後 HR 掉 30%** | Dex 的 bradycardia | **換藥**；不要 bolus dex |
| **不明 metabolic acidosis＋CK 高、bradycardia、升壓劑越加越多** | **PRIS**（propofol > 80 µg/kg/min、久用、類固醇、升壓劑） | **立刻停 propofol**，支持療法 |
| **TG > 350–500 mg/dL** | Propofol lipid | 避免 propofol；換鎮靜劑 |
| **長期 lorazepam 輸注出現 high AG acidosis** | **Propylene glycol** 中毒 | 算 **osmolal gap**（> 10）；停 lorazepam |
| **長期用 dex、opioid 或 benzodiazepine 停藥後躁動、tachycardia、高血壓、流汗** | **戒斷** | Dex → 加 **clonidine** 慢慢減；opioid → 改長效（transdermal fentanyl、methadone）慢慢減 |
| **Fentanyl 快速推注後無法通氣** | **Chest wall rigidity** | NMBA（通常 succinylcholine） |
| **給 flumazenil 後 seizure** | 長期 benzodiazepine 使用者 | 用**非 benzodiazepine** 抗痙攣藥 |
| **腎衰竭病人鎮靜醒不來** | **Midazolam** 活性代謝物、**morphine** 的 M6G 累積 | 停藥觀察；換不靠腎排除的藥 |
| **SAT 時躁動、RR 很快、SpO₂ 掉** | SAT 失敗 | 以**原速率一半**重開，找原因，隔天再試 |

### 👥 特殊病人速查

| 病人 | 重點 |
| --- | --- |
| **腎衰竭** | **避免 morphine**（M6G）、**midazolam**（活性代謝物）、**meperidine**（normeperidine seizure）；**remifentanil**、**cisatracurium** 不受影響；vecuronium 會累積 |
| **肝衰竭** | Benzodiazepine 原藥累積、propofol 作用延長；**remifentanil**、**cisatracurium** 不受影響；lorazepam 作用延長 |
| **肥胖** | 鎮靜劑多為脂溶性 → **累積、作用延長**；remifentanil 用**理想體重** |
| **沒插管**（NIV、拔管前後） | **Dex**（不抑制呼吸）；**propofol 只用在有人工氣道的人** |
| **Opioid 呼吸抑制高風險**（OSA） | 考慮低劑量 **ketamine**（很少抑制呼吸） |
| **Alcohol withdrawal、seizure** | **Benzodiazepine** 的少數適應症 |
| **Status epilepticus** | 需要較深鎮靜：propofol、benzodiazepine（兩者都有抗痙攣作用） |
| **心臟手術後** | **Propofol 或 dex** |
| **Severe ARDS 要用 NMBA** | 先深鎮靜 → **cisatracurium**；TOF 2–3／4；眼藥水、DVT 預防；約 48 h |
| **燒傷、嚴重外傷、長期臥床、嚴重感染要插管** | **不用 succinylcholine**（hyperkalemia）→ 用 **rocuronium** |
| **長期用 opioid**（慢性疼痛、癌症） | Transdermal 可繼續；需要的 opioid 量較大；便秘可考慮 methylnaltrexone 等周邊拮抗劑 |
| **肋骨骨折、pancreatitis、胸腹術後** | 考慮 **epidural**（platelet ≥ 50,000、INR ≤ 2；注意 LMWH、UFH 的間隔） |

### 💬 護理師或家屬常問

> [!question]- 「病人一直動，可以加 midazolam 嗎？」
> - 先找原因：**痛、缺氧、管路、膀胱、戒斷、delirium**
> - 痛 → opioid；確定需要鎮靜 → **propofol 或 dex**，benzodiazepine 不是常規首選（呼吸器與 ICU 天數較長、delirium 較多）

> [!question]- 「他睡很好，為什麼還要每天叫醒？」
> - 每天 SAT＋SBT 讓病人**早點拔管**，ABC trial 連 **1 年存活**都改善
> - 藥會累積在脂肪，不停一下很容易越睡越深

> [!question]- 「用了肌肉鬆弛劑，病人會不會痛、會不會醒著？」
> - NMBA **沒有止痛、也沒有鎮靜作用** → 一定要同時給足**失憶藥物**（propofol 或 benzodiazepine）和止痛
> - 床邊量表在麻痺時無法用 → 可用 **BIS** 輔助

> [!question]- 「病人心跳一直快、血壓高，是不是在痛？」
> - 有可能，但 **HR、BP 不是有效的疼痛指標** → 用 **CPOT／BPS** 評估；也要想發燒、容積、戒斷

> [!question]- 「病人在胡言亂語，要不要打 haloperidol？」
> - 先評估是不是 **delirium**、找誘發因子
> - Antipsychotics **不會縮短 delirium**（MIND-USA）；只在危及自己或工作人員時短期低劑量使用，追 **QTc**

> [!question]- 「Dex 開到最大了還是不夠，怎麼辦？」
> - 常見：A2B 與 SPICE III 中都常需要**加 propofol** 才達標
> - 重新確認目標：真的需要比 RASS −2 更深嗎？痛有沒有處理？

### 📝 止痛鎮靜醫囑範例（依單位 protocol 調整）

> [!example] 範例：70 kg、血行動力學穩定的插管病人
> - **目標**：**CPOT ≤ 2**（或 BPS ≤ 5）、**RASS 0 到 −2**
> - **Analgesia**：**fentanyl** 輸注，範圍 **25–200 µg/h**，依 CPOT 調整；加量前先 bolus
> - **Sedation**：**dexmedetomidine 0.2–1.5 µg/kg/h**（不 bolus）或 **propofol 5–50 µg/kg/min**，依 RASS 調整；用最低有效劑量
> - **評估**：RASS 與 CPOT **至少每 2 h**
> - **每日 SAT**：每天早上停 sedative 與 analgesic → 醒了做 **SBT**；失敗以**原速率一半**重開
> - **監測**：propofol → **TG 基礎值、每 72 h**；dex → HR 下降 30% 通知醫師
> - **Delirium**：每班評估；非藥物預防（定向、活動、睡眠）

## 🗺️ 總綱：插管病人躁動、要鎮靜時怎麼做

<div class="oncall">
<div class="oc-start">ICU 病人躁動、和呼吸器打架、或需要鎮靜 → 先排除可逆原因：hypoxia、hypercapnia、管路位置不良（ETT 頂到 carina）、膀胱脹、withdrawal、delirium</div>

<div class="oc-q"><span class="oc-n">1</span><div><span class="oc-qt">會痛嗎？先止痛</span><small>Analgosedation；原書、PADIS 2018（pain 部分 2025 未更新）</small></div></div>
<div class="oc-split three">
<div class="oc-box b"><span class="oc-ans">評估</span><br/>能溝通：<b>NRS</b>（0–10）<br/>不能溝通：<b>BPS</b> 或 <b>CPOT</b><br/>HR、BP、RR 只是提示，<b>不能當疼痛指標</b><br/>護理動作（翻身、抽痰）也會痛 → 事先給藥</div>
<div class="oc-box g"><span class="oc-ans">Opioid IV</span><br/><b>Fentanyl</b>：起效 1–2 min，血壓影響小，<b>首選常用</b><br/>Morphine：腎衰竭時 M6G 累積<br/>Hydromorphone：無活性代謝物<br/>開始或調高輸注前先給 <b>bolus</b></div>
<div class="oc-box a"><span class="oc-ans">Multimodal</span><br/>Acetaminophen、低劑量 <b>ketamine</b>、gabapentin<br/>可減少 opioid 與鎮靜劑<br/>術後、肋骨骨折、pancreatitis → 考慮 <b>epidural</b>（先矯正凝血）</div>
</div>

<div class="oc-q"><span class="oc-n">2</span><div><span class="oc-qt">痛控制好了還躁動？設定目標、選鎮靜劑</span><small>目標 RASS 0 到 −2；🆕 PADIS 2025</small></div></div>
<div class="oc-rx">
<div class="oc-rxh">💉 鎮靜劑選擇（劑量依原書 Table 20-3）</div>
<div class="oc-rr"><div class="oc-k k-g">首選</div><div class="oc-if">要淺鎮靜、怕 delirium</div><div class="oc-drug">🆕 <b>Dexmedetomidine 0.2–1.5 µg/kg/h</b>（PADIS 2025 條件式建議優於 propofol）；<b>不 bolus</b>；不抑制呼吸</div></div>
<div class="oc-rr"><div class="oc-k k-b">首選</div><div class="oc-if">要較深、或 HR 慢</div><div class="oc-drug"><b>Propofol 5–50 µg/kg/min</b>；起效 1–2 min；<b>只用在有人工氣道的人</b>；注意低血壓、TG、PRIS</div></div>
<div class="oc-rr"><div class="oc-k k-a">特殊</div><div class="oc-if">Alcohol withdrawal、seizure、其他藥最大量仍躁動</div><div class="oc-drug"><b>Midazolam</b>（腎衰竭時活性代謝物累積）或 <b>lorazepam</b>（長期輸注 propylene glycol 中毒：AG ↑、osmolal gap &gt; 10）</div></div>
<div class="oc-rr"><div class="oc-k k-r">避免</div><div class="oc-if">一般 ICU 鎮靜</div><div class="oc-drug">Benzodiazepine 常規輸注（呼吸器天數、ICU 天數較長）；meperidine（normeperidine → seizure）</div></div>
<div class="oc-rf"><b>Dex 不夠力時</b>：A2B 中 dex 組常需加 propofol；SPICE III 中 64% 需要額外鎮靜劑。<b>HR 掉 30%</b> → 換藥</div>
</div>

<div class="oc-q"><span class="oc-n">3</span><div><span class="oc-qt">每天：減量與喚醒</span><small>原書 Fig 20-1～20-3</small></div></div>
<div class="oc-split">
<div class="oc-box g"><span class="oc-ans">每日 SAT ＋ SBT（ABC trial）</span><br/>每天停 sedative＋analgesic，等病人醒、能聽指令<br/>醒了 → 做 <b>SBT</b><br/>SBT 失敗 → 以<b>原速率一半</b>重新開始<br/>→ 呼吸器天數、ICU 天數 ↓，<b>1 年存活 ↑</b></div>
<div class="oc-box b"><span class="oc-ans">或 protocolized light sedation</span><br/>護理師依量表調藥（至少每 2 h 評估）<br/>兩種策略效果相近（Mehta 2012）<br/>深鎮靜只在：<b>NMBA</b>、<b>status epilepticus</b>、極嚴重人機不同步</div>
</div>

<div class="oc-q"><span class="oc-n">4</span><div><span class="oc-qt">要不要用 NMBA？</span><small>原書；🆕 ATS 2024、ESICM 2023</small></div></div>
<div class="oc-split three">
<div class="oc-box a"><span class="oc-ans">可考慮</span><br/><b>Early severe ARDS</b>（P/F &lt; 150）：嚴重不同步、頑固低血氧<br/>Status asthmaticus、ICP ↑、TTM 寒顫、tetanus<br/>🆕 ATS 2024 條件式建議；ESICM 2023 不建議常規持續輸注</div>
<div class="oc-box r"><span class="oc-ans">開始前一定要</span><br/><b>先深鎮靜</b>（propofol 或 benzodiazepine）→ 防清醒麻痺與 PTSD<br/>眼藥水、DVT 預防<br/>藥：<b>cisatracurium</b> 0.1–0.2 mg/kg → 2.5–5 µg/kg/min</div>
<div class="oc-box b"><span class="oc-ans">監測與停藥</span><br/>TOF 目標 <b>2–3／4</b>，配合臨床評估<br/>劑量最低、時間最短（約 48 h）<br/>避開高血糖、併用類固醇與 aminoglycoside 時特別小心 weakness</div>
</div>

<div class="oc-q"><span class="oc-n">5</span><div><span class="oc-qt">Delirium 與整體照護</span><small>ABCDEF bundle；🆕 PADIS 2025</small></div></div>
<div class="oc-split">
<div class="oc-box b"><span class="oc-ans">ABCDEF</span><br/><b>A</b>：評估、預防、處理疼痛<br/><b>B</b>：SAT ＋ SBT<br/><b>C</b>：選擇止痛與鎮靜藥<br/><b>D</b>：Delirium 評估、預防、處理<br/><b>E</b>：早期活動<br/><b>F</b>：家屬參與與賦權</div>
<div class="oc-box a"><span class="oc-ans">藥物</span><br/>Antipsychotics <b>不常規</b>用於鎮靜或 delirium（MIND-USA 無效；🆕 PADIS 2025 無法建議）<br/>只用在精神病症狀或危及安全的激躁，<b>追 QTc</b><br/>🆕 PADIS 2025：<b>melatonin</b>（睡眠）、<b>加強活動復健</b>（條件式建議）</div>
</div>

<div class="oc-note">依 Hall's Principles of Critical Care 5th ed, Chapter 20 整理，自製；🆕＝PADIS 2025、A2B 2025、ATS 2024、ESICM 2023 已更新原書建議</div>
</div>

## 📚 原書深入

> [!info] 以下依原書 Chapter 20 的順序整理
> 上面的小白版是「怎麼做」；以下是「為什麼」：藥理、量表、每個建議背後的試驗。新版指引已用 🆕 標在對應段落。

## 1. 為什麼要止痛與鎮靜

- **Analgesia**：最重要的理由（見下一段）
- **Dyspnea、咳嗽**：ICU 常見的不適；咳嗽太多會造成**人機不同步** → **opioid** 能緩解 dyspnea 與咳嗽，插管病人尤其有效
- **降低 VO₂ 與 VCO₂**：呼吸衰竭或 shock 時，躁動造成的耗氧與 CO₂ 產生是有害的；插管躁動病人給 sedative＋opioid 後 **VO₂ 可降約 15%**
- **Amnesia**：除了使用 NMBA 時一定要有，**其他情況的失憶反而可能有害**

## 2. Analgesia

### 痛很常見，卻常被低估

- 約 **80%** ICU 存活者記得中重度疼痛，但醫療人員只在約 **40%** 的評估中辨認出來
- 沒辨認出疼痛 → 躁動 → 錯用**沒有止痛效果的鎮靜劑**
- 疼痛來源：手術傷口、外傷，以及**較不明顯的**：抽痰、invasive catheter、ETT、護理動作（擦澡、換床單、翻身）、既有疾病（例如 multiple myeloma 的壓迫性骨折）、長期臥床
- 疼痛分類：somatic、visceral、neuropathic → 依原因治療

> [!warning] 痛沒處理好的後果
> - 短期：catecholamine surge、**myocardial ischemia**、**hypercoagulability**、高代謝、hyperglycemia、睡眠剝奪、焦慮、**delirium**
> - 傷口癒合差、感染風險 ↑（組織灌流 ↓、NK cell 受抑制）、延長呼吸器與 ICU 天數
> - 長期：**chronic pain**、**PTSD**、生活品質下降

- 止痛不足的原因：插管無法溝通、過度使用鎮靜劑、encephalopathy、delirium、**擔心 opioid 心肺副作用**、任意設定的劑量上限

### 疼痛評估工具

| 病人狀況 | 工具 | 重點 |
| --- | --- | --- |
| **能溝通**（清醒） | **NRS**（Numeric Rating Scale，0–10） | 可用寫、說、手勢回答；敏感度、NPV、準確度優於 VAS 與 Verbal Descriptor Scale |
| **不能溝通** | **BPS**（Behavioral Pain Scale）或 **CPOT**（Critical-Care Pain Observation Tool） | 看**表情、肢體動作、肌肉張力、與呼吸器的配合度**；內外科、外傷 ICU 都驗證過 |
| — | HR、BP、RR | **==不是有效的疼痛指標==**，只能提醒你用上面的工具評估 |

### 給藥途徑

- **非藥物**（按摩、冷敷、音樂）值得試，但 ICU 病人常不夠
- **先檢查可快速解決的原因**：例如 ETT 頂到 carina、管路位置不良；調整姿勢可改善下背痛、胸管痛
- **口服**：胃排空差、腸水腫、first-pass → 吸收不可靠
- **IM、SC**：會痛、吸收不穩 → 不理想
- **Transdermal**：長期使用者可繼續；**急性疼痛避免**（重症時吸收不可靠）
- **急性疼痛首選 IV**：持續輸注和／或間歇給藥（定時或 PRN）；==開始輸注或調高速率時先給 bolus==，起效較快

### Multimodal analgesia

- 非 opioid 藥物（NSAID、**acetaminophen**、**gabapentin**、**ketamine**、nefopam）＋ opioid → 不同機轉協同、各自用較低劑量
- 好處：opioid 與鎮靜劑用量 ↓、疼痛控制較好、有利復健、減少 opioid 毒性

### Opioid／sedative 的依賴與戒斷

- 大腦很快適應，**尤其持續輸注**；突然停藥就可能戒斷
- 一項外傷／外科 ICU 研究：使用 opioid 和／或 sedative **> 1 週**，戒斷發生率 **32%**
- 危險因子：**opioid 與 benzodiazepine 劑量較高**、使用時間較長、**年輕**、體重較重、**減量速度快**
- 症狀（多不具特異性）：瞳孔放大、流汗、流淚、流鼻水、起雞皮疙瘩、tachycardia、嘔吐、腹瀉、高血壓、打哈欠、發燒、tachypnea、躁動、易怒、對痛更敏感、噁心、抽筋、肌肉痠痛、dysphoria、失眠、渴求、焦慮
- 沒有吸毒史的人，長期用 opioid 後突然停一樣會戒斷
- **預防**：還不知道慢慢減量或定期中斷是否有效 → 最好的做法是**審慎使用 opioid＋multimodal**
- **疑似戒斷**：脫離急性期後可改**長效 opioid**（**transdermal fentanyl** 或 **methadone**），再慢慢減

## 3. Opioids

### 受體

| 受體 | 作用 |
| --- | --- |
| **mu-1** | 止痛 |
| **mu-2** | **呼吸抑制**、噁心、嘔吐、便秘、欣快感 |
| **kappa** | 鎮靜、縮瞳、脊髓止痛 |

### 常用 IV opioid 比較（Table 20-1）

<div class="orig-fig" data-src="重症醫學/sedation-originals/table-01.png" data-label="Table 20-1"></div>

| | **Fentanyl** | **Morphine** | **Hydromorphone** | **Remifentanil** |
| --- | --- | --- | --- | --- |
| 起效 | **1–2 min** | 5–10 min | 5–10 min | 1–3 min |
| 排除半衰期 | 2–4 h | 3–4 h | 2–3 h | **3–10 min** |
| 代謝 | CYP3A4/5（N-dealkylation） | 肝 glucuronidation | 肝 glucuronidation | **血漿 esterase 水解** |
| 活性代謝物 | 無 | **有**（3- 與 6-glucuronide） | 無 | 無 |
| 間歇給藥 | 0.35–0.5 µg/kg IV q0.5–1 h | 2–4 mg IV q1–2 h | 0.2–0.6 mg IV q1–2 h | 不用 |
| 持續輸注 | 25–200 µg/h | 2–30 mg/h | 0.5–3 mg/h | Loading 1.5 µg/kg → 0.5–15 µg/kg/h |
| 重點 | **低血壓較少**；肝功能差會累積 | 肝腎功能差會累積；**histamine release** | 肝腎功能差會累積 | **器官衰竭不累積**；用理想體重算 |

（依原表內容重新整理）

### 各藥藥動學

- **Morphine**：脂溶性低 → 起效慢（5–10 min）；單次作用約 4 h，重複給藥會累積在組織；活性代謝物 **morphine-6-glucuronide** 由**腎臟**排除 → ==腎衰竭時作用延長==
- **Fentanyl**：脂溶性很高 → 快速通過 BBB、起效快；單次作用短（0.5–1 h）是因為**重新分布到周邊組織**，長時間給一樣會累積；代謝物無活性，經腎排出
- **Hydromorphone**：起效類似 morphine；沒有活性代謝物 → 長期使用時作用通常比 morphine 短；肝腎功能差仍會累積
- **Remifentanil**：被血液與組織中的**非特異性 esterase** 快速水解 → **不受肝腎功能影響**；半衰期極短，只能**持續輸注**；停藥後幾分鐘就恢復 → 也可能**突然完全沒有止痛效果**；麻醉時用可讓病人在手術室拔管
- **Meperidine**：起效 3–5 min、作用 1–4 h；代謝物 **normeperidine** 是 CNS 興奮劑 → **==seizure（腎衰竭或長期使用時）==**；結構類似 atropine → tachycardia；**ICU 幾乎沒角色**，只用來治療**麻醉後寒顫**

### 藥效學（各 opioid 大致相同）

| 系統 | 作用 |
| --- | --- |
| **CNS** | 主要是止痛（mu、kappa）；輕中度抗焦慮（比 benzodiazepine 弱）；**沒有可靠的失憶效果** |
| **呼吸** | **劑量相關的中樞呼吸抑制**（mu-2，medulla）：**RR ↓ 但 Vt 保留 → 慢而深的呼吸**；CO₂ 反應曲線變平、**對低血氧的通氣反應消失**；好處是緩解呼吸衰竭病人的**呼吸困難感** |
| **心血管** | Euvolemic 病人影響小；多數 opioid 降低交感 → HR ↓；**morphine、meperidine 會 histamine release**（常用劑量少有臨床意義），**fentanyl 不會**；**remifentanil 可致 bradycardia、低血壓**（尤其併用 propofol 等血管擴張藥） |
| **其他** | 噁心、嘔吐、**腸蠕動 ↓**、尿滯留、搔癢 |

- **Opioid-induced constipation**：methylnaltrexone、alvimopan、naloxegol 是周邊 mu 拮抗劑 → ICU 證據不足，只建議用在**長期使用 opioid** 的人
- **Chest wall rigidity**：**fentanyl、remifentanil** 高劑量快速推注時少見，可能**無法通氣** → 用 NMBA（通常 **succinylcholine**）解除

> [!danger] Opioid 呼吸抑制
> - 呼吸型態是**慢而深**（RR ↓、Vt 保留）；對低血氧的通氣反應被消除
> - 沒插管的病人用 opioid 要監測呼吸
> - 過量處置見下方內專考點（naloxone）

## 4. 非 opioid 止痛藥

### Ketamine

- 結構類似 phencyclidine；肝代謝為 **norketamine**（保留約 20% 活性）
- 機轉：**NMDA receptor antagonist**，加上 mu opioid、muscarinic 受體作用
- 麻醉以下的低劑量 → 有止痛效果但鎮靜不強
- **適合**：opioid-naïve 的嚴重術後痛、慢性或急性加慢性疼痛（例如 sickle cell disease）、**opioid 呼吸抑制高風險者（OSA）** → 因為 ==ketamine 很少抑制呼吸==
- 間接交感作用 → BP、HR、CO ↑
- 最麻煩的副作用：**emergence delirium**（幻覺、鮮明夢境、妄想）；也是常被濫用的藥

### Lidocaine

- 阻斷 voltage-gated Na channel → 阻斷受損神經纖維的動作電位
- 肝代謝為 **MEGX** 與 **GX**（都有活性），經腎排除
- 腹部手術後可減少 opioid 用量與 postoperative ileus
- 限制：**心血管毒性**（arrhythmia、低血壓、heart block）與 **CNS 毒性**（嗜睡、顫抖、**seizure**） → 可用血中濃度監測降低風險
- 指引**不建議常規**用來止痛；可考慮在**沒有肝腎功能異常、沒有心臟或 CNS 毒性風險**的術後病人

## 5. 區域止痛（Regional analgesia）

### Epidural analgesia

- 減少全身性 opioid 與其毒性（CNS、呼吸抑制、delirium、ileus）
- 術後：縮短拔管時間、ICU 天數、腎衰竭、morphine 用量
- 非手術 ICU：**acute pancreatitis**、**胸部外傷**（肋骨骨折）的急性疼痛可能有幫助
- 神經敏感度：**autonomic > sensory > motor** → epidural 常造成**交感張力喪失**
- 導管放在疼痛來源的節段（例如胸腔手術用 thoracic epidural → 利於咳嗽與 incentive spirometry）
- **Bupivacaine 0.125–0.25%**：作用長、偏向阻斷感覺神經 → 最常用；持續輸注可維持數天

### Neuraxial opioid

| | Morphine（水溶性） | Fentanyl（脂溶性） |
| --- | --- | --- |
| 起效 | 慢 | **快** |
| 單次作用 | **16–24 h** | 2–4 h → 通常持續輸注 |
| 擴散 | **往頭側擴散**，與注射節段無關 | 集中在注射節段的 dermatome |

- 受體在脊髓背角（**substantia gelatinosa**）
- Intrathecal 劑量約 epidural 的 **10%**
- 意識影響比全身 opioid 小；胸腔手術病人用 epidural fentanyl 較能保留呼吸功能
- Epidural vs IV fentanyl 的效果比較，研究結果不一

### 併發症

> [!warning] Epidural 的限制
> - **低血壓**：交感阻斷 → 靜脈擴張、相對 hypovolemia，常需先給 crystalloid；**shock 病人通常無法耐受**
> - **T1–T4 高位阻斷** → 阻斷心臟加速纖維 → **bradycardia**，血行動力學更差
> - **S2–S4 副交感阻斷** → 尿滯留（沒放尿管時）
> - **Epidural catheter infection**：少見；**不可穿過發炎或感染的皮膚**；有些人不在 bacteremia 或 sepsis 時放

> [!danger] Epidural hematoma
> - 少見但**後果嚴重**；凝血異常與抗栓藥大幅增加風險
> - 一般視為禁忌（沒有正式定義的閾值）：**==platelet < 50,000/µL 或 INR > 2==**
> - **放置與拔除**都要凝血正常
> - 抗凝藥與 neuraxial 操作的間隔（原書舉例）：
>   - **預防劑量 LMWH**：最後一劑後 **10–12 h**
>   - **預防劑量 UFH 5,000 U BID／TID**：最後一劑後 **4–6 h**
> - 早期徵象：**新的運動障礙**與**背痛** → 緊急 **MRI** 與血腫清除
> - 重症病人不易發現 → 最好是**清醒能配合**的病人，才能連續神經學檢查

## 6. 鎮靜評估

- 焦慮來源：疼痛、呼吸器、處置、疾病本身 → 依個人化計畫調整鎮靜
- 非藥物方法：重新定向、改善環境與人際互動
- 量表要**經過驗證、容易記、評分者間一致性好**；**同一單位用同一個量表**
- HR、BP、RR 可以當線索，但**不能當唯一的評估**

| 量表 | 範圍 | 評價 |
| --- | --- | --- |
| **Ramsay** | 6 分（1–2 淺、3–6 深） | 舊、容易用，但描述不具體、**從未被客觀驗證 → 不建議 ICU 使用** |
| **SAS**（Sedation-Agitation Scale） | 1（叫不醒）到 7（危險躁動） | 已驗證、一致性好；目標 **4（平靜配合）**，3–4 都算平靜配合 |
| **RASS** | +4 到 −5 | **內外科 ICU 驗證最多**；與鎮靜劑量相關；一致性好、好記、邏輯清楚 |

### RASS（Table 20-2）

<div class="orig-fig" data-src="重症醫學/sedation-originals/table-02.png" data-label="Table 20-2"></div>

| 分數 | 狀態 | 怎麼判斷 |
| --- | --- | --- |
| **+4** | Combative | 明顯攻擊、暴力，立即危及工作人員 |
| **+3** | Very agitated | 拉扯或拔除管路、有攻擊性 |
| **+2** | Agitated | 頻繁無目的動作、**人機不同步** |
| **+1** | Restless | 焦慮不安，但動作不激烈 |
| **0** | Alert and calm | — |
| **−1** | Drowsy | 叫名字能睜眼、眼神接觸 **> 10 秒** |
| **−2** | Light sedation | 叫名字能睜眼、眼神接觸 **< 10 秒** |
| **−3** | Moderate sedation | 對聲音有動作，但**沒有眼神接觸** |
| **−4** | Deep sedation | 對聲音沒反應，**對身體刺激**有動作 |
| **−5** | Unarousable | 對聲音與身體刺激都沒反應 |

**評估步驟**

1. **觀察**：清醒平靜（0）？有躁動（+1 到 +4）？
2. **不清醒 → 大聲叫名字**，請他睜眼看你（可重複一次）：眼神接觸 > 10 秒（−1）、< 10 秒（−2）、有動作沒眼神（−3）
3. **對聲音沒反應 → 身體刺激**（先搖肩膀，沒反應再壓胸骨）：有動作（−4）、沒反應（−5）

（依原表內容重新整理）

> [!tip] 目標
> - 原書 key points：**RASS 0 到 −2**；內文：淺鎮靜目標 **0 到 −1**；平靜配合＝**SAS 3–4** 或 **RASS 0 到 −1**
> - 目標是**不論有沒有用藥，病人都平靜配合**
> - 需要較深鎮靜的情況：**使用 NMBA**、**status epilepticus**、**極嚴重人機不同步**
> - **==至少每 2 h 評估一次==**，避免過度鎮靜

### BIS（Bispectral index）

- 用 EEG 波形表示意識程度，主要用在手術室：**0（無皮質活動）到 100（完全清醒）**，目標 **40–60**
- 與 RASS 有一定相關，但鎮靜量表到「無反應」後 BIS 還會繼續下降 → 有落差
- ICU 用途：**使用 NMBA、無法用床邊量表評估時**（例如麻痺中換鎮靜藥），判斷鎮靜是否足夠
- ICU 驗證不足，需更多證據

## 7. 鎮靜劑的藥動學與藥效學

- 選藥與劑量要個人化：疼痛控制、之前是否用 opioid／benzodiazepine、器官功能、物質濫用、血行動力學、共病、**躁動原因**（疼痛、hypoxia、dyspnea、戒斷）
- 多數藥動學研究做在器官功能正常的健康人；重症病人的 albumin ↓、fluid shift、pH ↓、肝腎功能異常都會改變藥效

| 面向 | 重症時的變化 |
| --- | --- |
| **分布容積** | 多數鎮靜劑是**脂溶性**（才進得了腦）→ 累積在脂肪 → **肥胖者**作用延長；shock 時藥物送達可能變慢 |
| **代謝** | 器官衰竭 → 藥物累積 → 很快過度鎮靜；要頻繁評估與調整 |
| **排除** | 肝腎功能影響作用時間；例如 **midazolam 的活性代謝物經腎排除** → 腎功能差作用延長 |

## 8. ICU 鎮靜策略

### Analgosedation：先 opioid

- 先用 opioid 治療疼痛，**痛控制好了仍躁動**才加 sedative-hypnotic
- 減少鎮靜劑用量，減少短期與長期的神經認知、神經肌肉併發症

| 試驗 | 設計 | 結果 |
| --- | --- | --- |
| **Strøm 2010**（140 人） | **No sedation**（只用 morphine）vs 較深鎮靜＋每日中斷 | No sedation 組呼吸器天數較少、ICU 與住院天數較短 |
| **NONSEDA**（Olsen 2020） | No sedation vs **淺鎮靜**＋每日中斷 | 死亡率、呼吸器天數**沒差**；no sedation 組血栓栓塞事件較少、delirium／coma-free 天數多 1 天 |

（依原文內容整理）

### 避免過度鎮靜：兩種方法

#### 1. Protocolized sedation（Figure 20-1）

- 護理師依病人當下需求調整鎮靜劑
- 證據：鎮靜劑用量、**呼吸器天數**、住院天數、**氣切需求**都減少

<div class="orig-fig" data-src="重症醫學/sedation-originals/figure-01.png" data-label="Figure 20-1"></div>

```mermaid
flowchart TB
  S["需要鎮靜（目標 Ramsay 3）<br/>先排除可逆的躁動原因"]
  P{"可能是痛嗎？"}
  F1["Fentanyl 25–50 µg<br/>每 5 分鐘給到不痛／不躁動"]
  FB{"Fentanyl bolus<br/>需要比每 2 h 更頻繁？"}
  M["Morphine 1–5 PRN<br/>最多每 2 h 一次<br/>（原圖單位印為 µg）"]
  FI["Fentanyl 輸注 25–100 µg/h"]
  A{"躁動造成急性惡化？<br/>（hypoxia、peak pressure 很高）"}
  BZ["Diazepam 或 midazolam 2–5 mg<br/>每 5 分鐘給到目標"]
  BB{"Benzodiazepine bolus<br/>需要比每 2 h 更頻繁？"}
  LI["Lorazepam 輸注 0.5–1 mg/h"]
  LP["Lorazepam 1–4 mg PRN<br/>最多每 2 h 一次"]
  T{"達到目標鎮靜？<br/>每 4 h 重評"}
  DN["每 4 h 減量<br/>Fentanyl −25 µg/h<br/>或 lorazepam −0.25 mg/h<br/>直到停掉"]
  UP["再 bolus 並加量<br/>Fentanyl +25 µg/h<br/>和／或 lorazepam +0.25 mg/h"]
  S --> P
  P -- 是 --> F1 --> FB
  FB -- 否 --> M --> A
  FB -- 是 --> FI --> T
  P -- 否 --> A
  A -- 是 --> BZ --> BB
  A -- 否 --> LP
  BB -- 是 --> LI --> T
  BB -- 否 --> LP
  T -- 是 --> DN
  T -- 否 --> UP --> T
```

（依原圖內容重新繪製；Brook 1999 的護理師主導 protocol）

> [!info] 🆕 現在的版本會怎麼改（PADIS 2018／2025）
> - 這張 1999 年的 protocol 用 **Ramsay** 量表與 **lorazepam 輸注**，都已不是現行建議（原書；已更新，見此框）
> - 現行：用 **RASS 或 SAS**、**propofol 或 dexmedetomidine** 取代 benzodiazepine 輸注（PADIS 2018），以淺鎮靜為目標時 **dexmedetomidine 優先**（PADIS 2025）
> - 保留的精神：**先止痛**、**依量表定時重評**、**達標就每 4 h 往下減**

#### 2. 每日中斷鎮靜（Daily awakening／SAT）

- 每天停 analgesic 與 sedative 輸注，直到病人**醒來、能遵從簡單指令**
- 好處：讓脂肪組織中的藥物重新分布回血中排掉、評估意識狀態、提高 **SBT** 成功率
- **==SBT 失敗 → 以原速率的一半重新開始==**
- 結果：藥量較少、呼吸器天數較少、住院較短、**長期存活改善**

| 試驗 | 結果 |
| --- | --- |
| **Kress 2000 NEJM**（Figure 20-2） | 每日中斷 vs 對照：較早脫離呼吸器（中位約 4.9 vs 7.3 天；校正後拔管 RR 1.9） |
| **ABC trial**（Girard 2008 Lancet，Figure 20-3） | **SAT＋SBT** vs 常規鎮靜＋SBT：**1 年存活較好**（死亡 74/167 vs 97/168） |
| **Mehta 2012 JAMA** | Protocolized 淺鎮靜 vs protocol＋每日喚醒：**拔管時間、鎮靜程度沒差** |
| 另一研究 | 每日喚醒縮短鎮靜與呼吸器時間 |

<div class="orig-fig" data-src="重症醫學/sedation-originals/figure-02a.png,重症醫學/sedation-originals/figure-02b.png" data-label="Figure 20-2"></div>

<div class="orig-fig" data-src="重症醫學/sedation-originals/figure-03.png" data-label="Figure 20-3"></div>

（依原圖內容整理成表；Kress 2000 中位天數取自原試驗）

- **共識**：淺鎮靜，用**每日中斷**或**protocolized light sedation**都可以
- 很少需要的深鎮靜：較高劑量 propofol、benzodiazepine、ketamine 或 barbiturate
- 輔助藥：antipsychotics（quetiapine、haloperidol、risperidone、olanzapine）有時因鎮靜作用被加上

### 選哪個鎮靜劑

- **心臟手術後**（呼吸器時間通常短）：**propofol 或 dexmedetomidine**
- 原書與 PADIS 2018：幾乎所有 ICU 病人都建議 **propofol 或 dexmedetomidine 優於 benzodiazepine**（呼吸器天數、ICU 天數較少）
- **Dex vs propofol**：

| 試驗 | 結果 |
| --- | --- |
| **PRODEX** | 達標鎮靜、呼吸器天數**沒差**；dex 的 delirium 較少，但 delirium 評估不完整 |
| **MENDS2**（Hughes 2021 NEJM，sepsis，Figure 20-4） | **淺鎮靜**下 days alive without delirium or coma **沒差**；90 天死亡 HR 1.06（0.74–1.52） |
| 🆕 **A2B**（Walsh 2025 JAMA，1,404 人、英國 41 間 ICU） | **Dex 與 clonidine 都沒有比 propofol 更快成功拔管**；躁動較多（RR 約 1.5）、**嚴重 bradycardia（HR < 50）較多**（RR 約 1.6）；180 天死亡相近 |

<div class="orig-fig" data-src="重症醫學/sedation-originals/figure-04.png" data-label="Figure 20-4"></div>

（依原圖內容整理成表）

> [!info] 🆕 新版指引（PADIS 2025 focused update）
> - **插管成人，以淺鎮靜和／或減少 delirium 為最優先時：建議 dexmedetomidine 優於 propofol**（條件式建議，中等確定性）
> - 主要副作用是 **bradycardia** → **高 bradycardia 風險**或**目標是深鎮靜**時，考慮其他藥
> - 2018 年的「propofol 或 dex 優於 benzodiazepine」原本就是兩者並列（原書；已更新，見此框）
> - ⚠️ 指引發表後的 **A2B** 沒有看到 dex 縮短拔管時間 → 實務上選藥不是最關鍵，**淺鎮靜、SAT＋SBT 的執行**更重要

### ABCDEF bundle

- PADIS 2018 建議以 bundle 方式整合上述策略，**適用所有 ICU 病人**、跨專業執行

| 字母 | 內容 |
| --- | --- |
| **A** | Assess, prevent, and manage pain |
| **B** | Both SAT and SBT |
| **C** | Choice of analgesia and sedation |
| **D** | Delirium：assess, prevent, and manage |
| **E** | Early mobility and exercise |
| **F** | Family engagement and empowerment |

- Barnes（7 間社區醫院）：**遵從率每增加 10% → 存活、delirium／coma-free 天數改善約 15%**
- Pun（68 間 ICU、15,226 人）：遵從率越高 → 存活、呼吸器天數、coma 與 delirium、**免約束照護**、ICU 再入住、出院去向都改善

> [!info] 🆕 PADIS 2025 其他四題
> - **Anxiety**（新主題）：**證據不足**，無法建議用 benzodiazepine 治療 ICU 焦慮
> - **Delirium**：**無法建議**用或不用 antipsychotics 治療 delirium（低確定性）
> - **Immobility**：建議**加強版活動／復健**優於常規（條件式，中等確定性）→ 加強 ABCDEF 的 **E**
> - **Sleep**：建議給 **melatonin**（條件式）
> - **Pain** 沒有更新，沿用 2018

## 9. 鎮靜藥物（Table 20-3）

<div class="orig-fig" data-src="重症醫學/sedation-originals/table-03.png" data-label="Table 20-3"></div>

| | **Propofol** | **Dexmedetomidine** | **Midazolam** | **Lorazepam** |
| --- | --- | --- | --- | --- |
| 起效 | **1–2 min** | 5–10 min | 2–5 min | 5–10 min |
| 半衰期 | 26–32 h（但作用短，見下） | 最長約 3 h，作用 60–120 min | 2–6 h，作用 < 2 h（劑量相關） | 8–15 h |
| 代謝 | 肝，CYP2B6 等 | 肝，N-glucuronidation、N-methylation、CYP2A6 | 肝，**CYP3A4** | 肝，glucuronidation |
| 活性代謝物 | 無 | 無 | **有**（1-hydroxymidazolam） | 無 |
| 副作用 | 低血壓、呼吸抑制、**高 TG**、注射痛、**pancreatitis**、**PRIS** | **Bradycardia**、低血壓 | 呼吸抑制 | 呼吸抑制、**propylene glycol acidosis**、腎衰竭 |
| 劑量 | 5–50 µg/kg/min；**> 80 µg/kg/min 增加 HTG 與 PRIS 風險** | 0.2–1.5 µg/kg/h | 0.5–2 mg | 0.5–2 mg |

（依原表內容重新整理）

### Benzodiazepines

- 機轉：結合 **GABA-A receptor** → Cl⁻ 通道更常打開 → 細胞 hyperpolarization
- 作用：抗焦慮、**失憶**、催眠、鎮靜、**抗痙攣**；**==沒有止痛效果==**
- 近 20 年不受歡迎：器官衰竭時藥動學不可預測、**呼吸器天數較少的反而是其他藥**（benzodiazepine 組 ventilator-free days 較少、ICU 天數較長）
- **只在少數情況使用**：
  - 其他鎮靜劑用到最大仍持續躁動
  - **Alcohol withdrawal**
  - **Seizure**
- 會產生 **tachyphylaxis** → 需越用越多
- 呼吸抑制：劑量相關、中樞性，與其他抑制呼吸藥併用更明顯；型態是 **Vt ↓**，之後才 RR ↓（與 opioid 不同）

> [!warning] Flumazenil
> - GABA receptor 的競爭性拮抗劑，可完全逆轉 benzodiazepine 的呼吸抑制
> - 快要需要插管時可考慮
> - **==可能誘發 seizure → 長期使用 benzodiazepine 的人避免==**
> - 若誘發 seizure，要用**非 benzodiazepine** 的抗痙攣藥

| | Midazolam | Lorazepam |
| --- | --- | --- |
| 起效 | 2–5 min | 5–10 min（脂溶性較低） |
| 作用時間（單次） | 2–6 h | 較長 |
| 代謝 | CYP3A4 → **alpha-1-hydroxymidazolam（活性，腎排除）** | 肝 conjugation → **無活性**產物，腎排除 |
| 累積 | **腎衰竭**（活性代謝物）＋**肝衰竭**（原藥）；脂溶性高、分布容積大 → **脂肪 depot 效應**，持續輸注時最明顯 | **肝衰竭**會延長，**腎衰竭不會**；仍有 depot 效應 |
| 特殊毒性 | — | IV 製劑含 **propylene glycol** → 長期輸注中毒：**AG ↑、osmolal gap > 10 mOsm/kg** |

> [!tip] Propylene glycol 中毒怎麼抓
> 長期高劑量 lorazepam 輸注的人出現不明原因 **high AG metabolic acidosis** → 算 **osmolal gap**（> 10 mOsm/kg 支持）→ 見 [[nephrology/high-anion-gap-metabolic-acidosis|High AG metabolic acidosis]]

### Propofol

- 機轉：**GABA-A** → hyperpolarization；高劑量也抑制 **NMDA**
- 作用：失憶、抗焦慮、鎮靜、催眠、**抗痙攣**；**==沒有止痛效果==**
- 與間歇 IV lorazepam 比：**呼吸器天數較少** → 藥動學好、毒性低，是 ICU 常用鎮靜劑
- 製劑：**大豆油＋蛋黃卵磷脂**的 lipid emulsion；脂溶性極高 → 起效 1–2 min
- 代謝：肝 conjugation，多種 CYP（2B6、2C9、2C19、3A4）；長時間輸注、**肝衰竭或肥胖**時作用延長，但仍比 benzodiazepine 短得多

| 系統 | 作用 |
| --- | --- |
| **呼吸** | 劑量相關呼吸抑制（Vt ↓、RR 變化不定）；**上呼吸道阻塞造成 apnea 很常見** → **==ICU 鎮靜只用在有人工氣道的病人==**；有支氣管擴張作用 |
| **心血管** | 直接血管擴張 → preload ↓＋輕度心肌收縮力 ↓ → **低血壓**（**hypovolemic／volume responsive** 者更容易）；可致 bradycardia，但比 dex 輕 |

> [!danger] PRIS（Propofol-related infusion syndrome）
> - 少見；機轉可能是**粒線體脂肪酸 beta-oxidation**、電子傳遞鏈受損、心臟 beta 與 Ca channel 阻斷
> - 表現：**metabolic acidosis**、**腎衰竭**、**rhabdomyolysis**（最特異）、**bradyarrhythmia**、**升壓劑無效的低血壓**
> - 危險因子：**==高劑量 > 80 µg/kg/min、長時間、glucocorticoids、升壓劑需求增加==**
> - 懷疑就**停 propofol**；治療是支持性

> [!warning] 高 TG 與 pancreatitis
> - Lipid emulsion → **hypertriglyceridemia**、acute pancreatitis
> - **基礎 TG，之後每 72 h 追蹤**；**==TG > 350–500 mg/dL 避免 propofol==**
> - 高劑量是 HTG 的獨立危險因子；但 pancreatitis 只發生在約 5.3%
> - **1.1 kcal/mL** → 要算進每日熱量（見 [[critical-care/icu-nutrition|重症營養]]）
> - Lipid emulsion 利於細菌與黴菌生長 → **無菌技術、頻繁更換管路**

### Dexmedetomidine

- **中樞選擇性 α2 agonist**：在腦幹阻斷交感輸出（抑制 norepinephrine 釋放）→ 鎮靜
- Opioid-sparing：阻斷 substance P 傳遞與釋放、脊髓背角突觸後 α 受體 hyperpolarization
- 作用：鎮靜、催眠、**止痛**；**==不影響呼吸驅動、沒有失憶作用==**
- 代謝：肝 glucuronidation 與 CYP2D6（原書內文）；無活性代謝物
- 也適合**拔管前後的躁動**

| 試驗 | 結果 |
| --- | --- |
| Reade（74 位 agitated delirium） | 加上 dex → ventilator-free hours **增加**（144.8 vs 127.5 h） |
| 心臟手術後 dex vs propofol（Djaiani） | dex 組 **delirium 較少**、haloperidol 與 opioid 用量較少 |
| **SEDCOM**（366 人） | dex vs midazolam：較常達標、**delirium 較少**、呼吸器天數較少 |
| **SPICE III**（Shehabi 2019，4,000 人，open-label） | dex vs usual care（propofol 或 midazolam）：**90 天死亡沒差**；**64%** dex 組需要其他鎮靜劑才能達淺鎮靜 |

（依原文內容整理）

- **CNS／戒斷**：原本研究多在 ≤ 7 天；用 **≥ 3 天**者 **64%** 出現戒斷，劑量 **> 0.8 µg/kg/h** 更多 → 類似 clonidine 停藥的反彈：**高血壓、tachycardia、躁動** → 加 **clonidine 再慢慢減**
- **呼吸**：不造成呼吸抑制 → ==可用在沒插管的病人==
- **心血管**：**低血壓與 bradycardia 可達 40%**；SPICE III 中甚至有 **asystole（0.7%）**；機轉可能是交感輸出 ↓

> [!danger] Dexmedetomidine 安全規則
> - **==ICU 不建議 IV bolus==**（低血壓）
> - **HR 下降 30%** → 改用其他鎮靜劑，避免嚴重 bradycardia 與 cardiac arrest
> - 長時間用後**不要突然停**

## 10. Antipsychotics（Table 20-4）

<div class="orig-fig" data-src="重症醫學/sedation-originals/table-04.png" data-label="Table 20-4"></div>

| | **Haloperidol** | **Quetiapine** | **Olanzapine** | **Risperidone** | **Ziprasidone** |
| --- | --- | --- | --- | --- | --- |
| 起效 | **2–5 min（IV）** | 1.5 h | 15–45 min | 60 min | < 60 min |
| 半衰期 | 18 h | 6–12 h | 21–54 h | 最長約 30 h | 2–7 h |
| 代謝 | CYP3A4 | CYP3A4 | First-pass、肝 glucuronidation | **CYP2D6** | 肝，CYP3A4、CYP1A2 |
| 活性代謝物 | 無 | N-desalkyl quetiapine | 無 | 9-hydroxy-risperidone | 無 |
| 間歇劑量 | 2–10 mg q6h | 50 mg BID | 10 mg QD | 0.5–3 mg BID | 10–20 mg q4h |
| 鎮靜 | 中 | 中 | 低（劑量相關） | 低 | 低 |
| **QTc 延長風險** | **高** | 中 | 低 | 低 | 中 |

（依原表內容重新整理）

- 可考慮在**精神病症狀或 delirium 引起的躁動**；長效 → 為鎮靜劑起伏的病人提供「基礎鎮靜」
- 效果：平靜、安定；**有鎮靜作用，但沒有止痛效果、不抑制呼吸**
- Typical（haloperidol）vs atypical（risperidone、quetiapine、olanzapine，兼作用於 serotonin 與 dopamine 受體）
- **==目前很少資料支持常規用 antipsychotics 做 ICU 鎮靜==**

| 試驗 | 結果 |
| --- | --- |
| 插管病人 haloperidol vs placebo（雙盲） | **delirium 時間沒改善**；haloperidol 組過度鎮靜多 50%、QTc 延長較多 |
| **MIND-USA**（Girard 2018 NEJM，> 1,100 人，Figure 20-5） | haloperidol、ziprasidone、placebo：**90 天存活沒差**，沒有可測的好處 |

<div class="orig-fig" data-src="重症醫學/sedation-originals/figure-05a.png,重症醫學/sedation-originals/figure-05b.png" data-label="Figure 20-5"></div>

（依原圖內容整理成表）

### 副作用

| 副作用 | 重點 |
| --- | --- |
| **Seizure threshold ↓** | Typical 與 atypical 都會；**olanzapine 最高、risperidone 最低**；高劑量或快速加量時較多 → epilepsy 病人盡量避免 |
| **EPS**（dystonia、tremor、dyskinesia） | Basal ganglia 等路徑 dopamine 阻斷；**first-generation（haloperidol）較多**；atypical 中 **risperidone 最多、clozapine 最少**；處理：**停藥換類別**，給 **benztropine** 或 **diphenhydramine** |
| **NMS**（約 0.02%） | **嚴重肌肉僵直＋高燒**；dopamine 活性 ↓：用 dopamine antagonist **或突然停 dopamine agonist**（例如 pramipexole）；前者停藥、後者**恢復原藥**；支持療法（水分、矯正代謝異常），考慮 **dantrolene** 和／或 **bromocriptine** |
| **QTc 延長 → TdP** | 全類都會（抑制 rapid K rectifier current）；**quetiapine、haloperidol 最高**；olanzapine、risperidone 較低 |

> [!info] 🆕 新版指引（PADIS 2025）
> - **無法建議**用或不用 antipsychotics（相對常規照護）治療 ICU delirium（低確定性）
> - 與原書結論一致：不常規使用；若因嚴重躁動或精神病症狀使用，**最低劑量、最短時間、每天評估停藥、追 QTc**

## 11. Neuromuscular blocking agents（NMBA）

### 機轉

- 正常：運動神經末端釋放 **acetylcholine** → 跨過 30 nm 突觸 → 結合終板受體 → 肌肉收縮
- **Depolarizing**：活化 ACh 受體並持續維持 → 阻斷之後的衝動
- **Nondepolarizing**：競爭性抑制受體，不活化

### Succinylcholine（唯一的 depolarizing NMBA）

- 正常人：細胞內 K 釋出，血 K 上升約 **0.5 mEq/L**
- **==大面積燒傷、嚴重外傷、廢用性肌萎縮、嚴重感染==** → K 大幅上升 → arrhythmia
- 用於插管，**不用於 ICU 持續肌肉鬆弛**

### 適應症（nondepolarizing）

- **RSI 插管**
- **Status asthmaticus**：避免 ICP 上升
- 減少 **cardiac arrest 後 therapeutic hypothermia** 的寒顫
- 少見：最佳鎮靜下仍嚴重人機不同步、**tetanus** 胸壁僵直、**合併 shock 的急性低血氧呼吸衰竭**（讓血流從呼吸肌移走）
- **最常見：severe ARDS**

> [!danger] 用 NMBA 一定要先鎮靜
> ==不論什麼適應症，麻痺期間一定要給足失憶藥物（propofol 或 benzodiazepine）==；opioid 沒有可靠的失憶效果

### ARDS 的證據

| 試驗 | 設計 | 結果 |
| --- | --- | --- |
| **ACURASYS**（Papazian 2010） | Severe ARDS，持續 NMBA vs placebo | **校正後 90 天死亡 ↓**、barotrauma ↓、呼吸器時間 ↓；**ICU-acquired paresis 沒有增加** |
| **ROSE**（Moss 2019） | 收案約 ACURASYS 的 3 倍；對照組淺鎮靜 | **沒有死亡率好處** |

（依原文內容整理；兩者在鎮靜、俯臥、統計檢定力上都不同）

- 原書結論：**常規 NMBA 可能沒有存活好處**，但可能減少 barotrauma、改善氧合 → **個別化**，衡量已知風險
- 詳見 [[critical-care/ards|ARDS]] 的 NMBA 段落

> [!info] 🆕 新版指引（ATS 2024、ESICM 2023）
> - **ATS 2024**：**early severe ARDS 建議使用 NMBA**（條件式，低確定性）
> - **ESICM 2023**：中重度 ARDS **不建議常規持續輸注** NMBA
> - 兩者都不支持「人人都用」；實務上保留給嚴重人機不同步、頑固低血氧、高 barotrauma 風險，約 **48 h**

### 監測：Peripheral nerve stimulator（TOF）

- 以 **2 Hz** 給 4 次連續刺激（通常刺激 **ulnar nerve**，看 **adductor pollicis** 抽動）
- 沒有阻斷時：第 4 下和第 1 下一樣強；阻斷越深，第 4 下越弱 → **fade**
- **85–90% 受體被佔據** → 只剩第 1 下
- **70–85%** → 可見 2–4 下
- ==目標通常 TOF 2–3／4==
- 準確度受操作者經驗、儀器、病人狀況（**周邊水腫、出汗、低體溫**）影響
- ICU 證據不一：早期研究可減少 NMBA 用量、加速神經肌肉功能恢復；另一小型 RCT 沒好處 → **要配合完整臨床評估**
- **ACURASYS 與 ROSE 都沒有用 PNS 監測**

### 併發症

> [!warning] Prolonged weakness（最令人擔心）
> 兩種機轉：
> 1. **藥物或代謝物累積**：某些藥（例如 **vecuronium**）在**腎或肝功能不全**時
> 2. **Acute quadriplegic myopathy syndrome**：急性癱瘓、**肌壞死伴 CK 上升**、EMG 異常
> - ==併用 corticosteroids 或 aminoglycosides 時特別常見==
> - 預防：**限制 NMBA 劑量與時間**、**避免高血糖**、**常規且積極的物理治療**

- 其他：**角膜擦傷**、**下肢 DVT**、鎮靜不足時清醒麻痺造成 **PTSD**
- 預防措施：**==DVT prophylaxis、眼藥水（eye drops）==**
- 這些併發症讓 ICU 的 NMBA 使用大幅減少

### 常用 nondepolarizing NMBA

| 藥物 | 結構 | 劑量與作用時間 | 排除 | 重點 |
| --- | --- | --- | --- | --- |
| **Vecuronium** | Aminosteroid | Bolus 0.1 mg/kg，約 30 min | **50% 膽汁**、1/3 腎；活性代謝物 **3-desacetylvecuronium** | 肝或腎功能差會延長；**ICU 很少用** |
| **Rocuronium** | Aminosteroid | **0.6–1.2 mg/kg**，30–45 min | 代謝物 17-desacetylrocuronium 活性很低 | 高劑量**起效快** → **succinylcholine 禁忌時**的插管替代（燒傷、肌肉組織損傷、上運動神經元病變） |
| **Atracurium** | Benzylisoquinolinium | Load 0.4–0.5 mg/kg，20–45 min；輸注 10–20 µg/kg/min | **血漿 ester hydrolysis＋Hofmann elimination** | 不受肝腎影響；**histamine release**；代謝物 **laudanosine** 動物實驗可致 CNS 興奮、seizure → 有 cisatracurium 後幾乎不用 |
| **Cisatracurium** | Atracurium 的異構物 | ==Load 0.1–0.2 mg/kg，約 25 min；輸注 2.5–5 µg/kg/min== | **Ester hydrolysis＋Hofmann elimination** | **不 histamine release**；半衰期短需持續輸注；**==ICU 持續肌肉鬆弛幾乎都用它==** |

（依原文內容整理）

## 12. 原書結論

- 止痛與鎮靜是插管 ICU 病人治療的重要部分；要依**具體、個人化的目標**
- **所有鎮靜劑都有限制** → 與其找「理想藥物」，不如用**重症藥理學原則**設計給藥策略
- NMBA 可考慮用於 severe ARDS

## Pearls & Pitfalls

> [!tip] Pearls
> - 躁動的插管病人，先問「**會不會痛？**」再問「要不要鎮靜？」
> - **Fentanyl** 是血行動力學不穩時好用的 opioid（不釋放 histamine、低血壓少）；**morphine 在腎衰竭會累積**
> - **Ketamine** 很少抑制呼吸，適合 OSA、opioid 呼吸抑制風險高的人
> - **Dexmedetomidine** 是唯一**不抑制呼吸**的常用鎮靜劑 → 可用在 NIV、拔管前後
> - **SBT 失敗 → 鎮靜以原速率一半重開**，不是直接回到原劑量
> - **Cisatracurium** 走 Hofmann elimination → 肝腎衰竭都不用調整

> [!warning] Pitfalls
> - Propofol 與 benzodiazepine **都沒有止痛效果** → 只加鎮靜劑會掩蓋疼痛
> - 用 HR、BP 判斷疼痛不可靠
> - **NMBA 期間鎮靜不足** → 清醒麻痺、PTSD；BIS 可幫忙評估
> - Lorazepam 長期輸注 → 不明原因 high AG acidosis＋osmolal gap → propylene glycol 中毒
> - 長期 benzodiazepine 使用者給 **flumazenil** → seizure
> - Propofol 用久用高 → 不明 acidosis、rhabdomyolysis、bradycardia、升壓劑越加越多 → **想到 PRIS**
> - Dex **IV bolus** → 低血壓；用超過 3 天突然停 → 反彈高血壓、tachycardia
> - **Meperidine** 腎衰竭 → normeperidine seizure
> - 燒傷、外傷、長期臥床、嚴重感染的人插管用 **succinylcholine** → hyperkalemia

## 🎯 內專考點

> [!example] 出題規律
> 內專很少直接考鎮靜藥理，而是從**呼吸器病人的照護**切入：「每日中斷鎮靜」在 VAP bundle 與縮短呼吸器天數的角色、**ICU delirium** 的預後與藥物、ARDS 的 **early NMBA** 證據、NMBA／重症後的 **ICU-acquired weakness**，以及 opioid 過量與抗精神病藥副作用。

題號格式「年份-題號」，例如 106-096 ＝ 106 年第 96 題；可到 [內專刷題網站](http://imboard.dirty-wolf.com/) 依年份與題號查詢（網站每題沒有獨立網址）。

### 鎮靜策略、每日中斷與 VAP

> [!note]- 106-096｜ICU 處置何者不正確（albumin、sedation、steroid）
> **情境**：關於 ICU 重症病人處置的五個敘述
>
> **問**：何者**不正確**？
> - (A) 呼吸衰竭輸 albumin 可降死亡率 20% → **錯**
> - (B) 呼吸器病人用 H2 blocker 常併發肺炎 → 對（考年觀點）
> - (C) 無禁忌可用 LMWH 預防 DVT → 對
> - (D) 靜脈鎮靜劑可縮短呼吸器使用時間 → 對（官方答案）
> - (E) Corticosteroids 可能導致 polyneuropathy → 對
>
> **答**：**(A)**
>
> **重點**：
> - **SAFE trial**：albumin 與 saline 復甦的 28 天死亡率相同
> - (D) 依本篇要正確理解：縮短呼吸器時間的是**淺鎮靜、每日中斷（SAT）＋SBT、protocolized sedation**；持續深鎮靜反而延長
> - (E) Steroid 是 ICU-acquired weakness 的危險因子；本篇也提醒 **NMBA＋steroid** 特別容易 prolonged weakness

> [!note]- 104-026｜VAP 機轉與預防配對，何者錯誤（「加強鎮靜」）
> **情境**：五組「VAP 機轉 — 預防策略」配對
>
> **問**：何者配對**錯誤**？
> - (A) 正常菌叢減少 — 避免抗生素用太久 → 對
> - (B) 下呼吸道防禦改變 — 降低輸血 Hb 閾值 → 對
> - (C) ETT 周圍 microaspiration — **加強鎮靜** → **錯**
> - (D) 呼吸器用太久 — weaning protocol → 對
> - (E) 胃食道逆流 — prokinetic → 對（考年觀點）
>
> **答**：**(C)**
>
> **重點**：
> - 深鎮靜**延長插管、抑制咳嗽與清痰** → VAP 增加
> - 正確做法是**減少鎮靜、每日喚醒**；減少 microaspiration 靠床頭抬高、cuff pressure、subglottic drainage

> [!note]- 106-113｜疾管署 VAP 組合式照護包含哪些（每日中止鎮靜）
> **情境**：疾管署推動的 VAP 預防 bundle，五個項目：每日拔管評估、床頭抬高 30–45°、每日口腔照護、每日中止鎮靜劑、補充呼吸器管路水分
>
> **問**：哪些屬於 bundle？
>
> **答**：**每日拔管評估＋床頭抬高＋口腔照護＋每日中止鎮靜**（(1)+(2)+(3)+(4)）
>
> **重點**：
> - Bundle 核心：**縮短插管時間**（SAT＋SBT）、**減少 aspiration**、口腔去菌
> - 呼吸器管路的冷凝水要**排掉、不可回流**，不是「補充」；管路不常規更換

> [!note]- 110-095｜VAP 預防措施何者為非（常規制酸劑）
> **情境**：五個 VAP 預防措施：床頭抬高、常規制酸劑提高胃 pH、長期插管者每日中斷鎮靜、手部衛生與無菌、控制血糖
>
> **問**：何者**為非**？
>
> **答**：**常規使用制酸劑提高胃 pH**
>
> **重點**：
> - 胃 pH 升高 → 胃內 GNB 增生 → 逆流吸入，理論上**增加** VAP；stress ulcer prophylaxis 只給出血高風險者
> - **每日中斷鎮靜**是正確的預防措施（縮短呼吸器時間）

### ICU delirium

> [!note]- 104-095｜呼吸器病人有 delirium 的預後
> **情境**：ICU 插管病人有 vs 沒有 delirium，比較五個結果：住院天數、6 個月死亡率、出院時認知缺損、鎮靜藥用量、呼吸器天數
>
> **問**：delirium 組較容易出現哪些？
>
> **答**：**住院日數增加＋6 個月死亡率上升＋出院時認知缺損較重**（(1)+(2)+(3)）
>
> **重點**：
> - Ely 2004 JAMA：delirium 是**獨立**預後因子，6 個月死亡 34% vs 15%
> - Delirium 組通常用**較多**鎮靜藥（benzodiazepine 本身是危險因子）、呼吸器天數**較長** → (4)(5) 錯
> - 連結本篇：選 **propofol 或 dex 而非 benzodiazepine**、ABCDEF 的 **D**

> [!note]- 111-155｜Delirium 敘述何者正確（危險因子、chemical restraint）
> **情境**：五個關於 delirium 的敘述
>
> **問**：何者正確？
> - (1) 導尿管、身體約束、睡眠與感覺剝奪、新增 ≥ 3 種藥物是危險因子 → **對**
> - (2) 住院死亡率只有 2–4%、遠低於 sepsis → 錯（遠高於此）
> - (3) 抗膽鹼或鎮靜藥是保護因子 → 錯（是誘發因子）
> - (4) 盲目用藥處理症狀會延長混亂、掩蓋病因 → **對**
> - (5) 避免 chemical restraint，極低劑量 antipsychotic 只留給嚴重躁動、可能傷人者 → **對**
>
> **答**：**(1)+(4)+(5)**
>
> **重點**：
> - 與本篇一致：**antipsychotics 不常規用**（MIND-USA 無效；🆕 PADIS 2025 無法建議）
> - 只在危及安全的激躁使用，最低劑量、追 QTc

> [!note]- 107-188｜老年 delirium 藥物治療何者錯誤（haloperidol 上限 30 mg）
> **情境**：五種藥物的起始劑量、每日上限與特性：haloperidol、ziprasidone、olanzapine、lorazepam、quetiapine
>
> **問**：何者**錯誤**？
> - Haloperidol 0.25–0.5 mg 起始、**每日上限 30 mg** → **錯**
> - Ziprasidone 主要在 ICU 使用 → 對
> - Olanzapine 口服效果低於 IM → 對
> - Lorazepam 是第二線 → 對
> - Quetiapine 注意低血壓 → 對
>
> **答**：**Haloperidol 每日上限 30 mg 的敘述**
>
> **重點**：
> - 老年人 haloperidol 每日建議量遠低於 30 mg；高劑量 → **EPS、QTc 延長、TdP**（本篇 Table 20-4：haloperidol QTc 風險**高**）
> - Benzodiazepine 只用在 **alcohol／BZD withdrawal** 或 antipsychotic 禁忌（Parkinson disease、Lewy body）

### ARDS 的 early NMBA

> [!note]- 105-029｜ARDS 敘述何者錯誤（low PEEP；early cisatracurium）
> **情境**：五個 ARDS 敘述：AECC 定義、Berlin 分級、常見病因、「強烈建議 low Vt 和 low PEEP」、「早期 cisatracurium 可增加 severe ARDS 存活」
>
> **問**：何者**錯誤**？
>
> **答**：**強烈建議 low tidal volume 和 low PEEP**
>
> **重點**：
> - Low Vt 對，但沒有證據強烈支持 low PEEP（中重度 ARDS 傾向 higher PEEP）
> - 「Early cisatracurium 增加存活」在考年依 **ACURASYS** 視為正確；本篇提醒之後 **ROSE** 沒有存活好處，🆕 ATS 2024 只是條件式建議

> [!note]- 105-040｜對 ARDS 存活沒有幫助的處置（inhaled NO）
> **情境**：五個 ARDS 處置：inhaled NO、prone、low Vt、high PEEP、early NMBA
>
> **問**：哪一個對存活**沒有幫助**？
>
> **答**：**Inhaled nitric oxide**
>
> **重點**：
> - iNO 只暫時改善氧合，不降死亡
> - Early NMBA 在考年依 ACURASYS 視為有益（ROSE 之後已不確定）

> [!note]- 112-025｜可降低 ARDS 死亡率的處置（prone，不是 early NMBA）
> **情境**：五個選項：類固醇、早期 NMBA、Vt 10 mL/kg、severe ARDS 俯臥、iNO
>
> **問**：何者可降低死亡率？
>
> **答**：**Severe ARDS 俯臥（PROSEVA）**
>
> **重點**：
> - 這題反映 **ROSE** 之後的觀點：**early NMBA 沒有降死亡**
> - 與本篇一致：NMBA 可能減少 barotrauma、改善氧合，但**常規使用沒有存活好處**
> - 同一主題不同年份答案方向不同 → 注意題目年份與證據演變（105 年依 ACURASYS、112 年依 ROSE）

### ICU-acquired weakness

> [!note]- 110-148｜Septic shock 兩週後四肢無力、萎縮，何者較不正確（CIP 的 NCS）
> **情境**：75 歲女性 septic shock 入 ICU
> - 意識恢復但仍**呼吸器依賴**
> - 兩週後**四肢肌力明顯下降＋肌肉萎縮**
>
> **問**：檢查與治療的敘述，何者**較不正確**？
> - 肌腱反射下降 → 對
> - NCS **傳導速度明顯降低** → **錯**
> - NCS **動作電位振幅明顯下降** → 對
> - 類固醇幫助不大 → 對
> - 肌力恢復至少 3–6 個月 → 對
>
> **答**：**神經傳導速度明顯降低**
>
> **重點**：
> - **Critical illness polyneuropathy（CIP）是 axonal** → **振幅下降、速度相對保留**；速度明顯變慢是 demyelinating（例如 AIDP）
> - 沒有特效藥；預防：控制 sepsis、避免高血糖、早期復健
> - 連結本篇：**NMBA＋corticosteroids＋aminoglycosides** 特別容易 prolonged weakness（acute quadriplegic myopathy）

### Opioid 過量

> [!note]- 105-189｜Opioid overdose 處置何者為非（naloxone 起效時間）
> **情境**：五個 opioid 過量處置敘述：先維持氣道、naloxone 0.4–2 mg 多種途徑、「IV 後 10–20 分鐘見效」、無效需重複、呼吸恢復後每小時給起始劑量 1/2–2/3 維持
>
> **問**：何者**為非**？
>
> **答**：**Naloxone IV 後 10–20 分鐘見效**
>
> **重點**：
> - IV naloxone **1–2 分鐘**起效；半衰期比多數 opioid 短 → 要觀察 re-narcotization，長效 opioid 需持續輸注
> - 目標是**恢復足夠呼吸**，不是完全清醒；opioid 依賴者小劑量起始避免 precipitated withdrawal
> - 連結本篇：opioid 呼吸抑制是 **RR ↓、Vt 保留**、對低血氧的通氣反應消失

### 抗精神病藥副作用鑑別

> [!note]- 105-182｜憂鬱症用藥後發燒、僵直、反射亢進 → serotonin syndrome
> **情境**：40 歲女性，憂鬱症在精神科門診用藥
> - 大量流汗、發燒、意識不清
> - HR 120、肢體**僵直**、**hyperreflexia**
>
> **問**：最可能診斷？（Wernicke／viral encephalitis／NMS／鎮靜劑過量／serotonin syndrome）
>
> **答**：**Serotonin syndrome**
>
> **重點**：
> - 線索：**憂鬱症用藥**（serotonergic）＋**反射亢進**
> - **NMS**（本篇 antipsychotics 段）：dopamine antagonist 或突然停 dopamine agonist；**嚴重鉛管樣僵直＋高燒**、反射通常不亢進、CK 高；治療停藥、支持療法，考慮 dantrolene、bromocriptine
> - 鎮靜劑過量是意識與呼吸抑制、肌張力**降低**

### 模擬題

> [!question]- 模擬題 1（點開作答）
> 一位 58 歲、70 kg 男性因 pneumonia 插管，入 ICU 第 2 天。目前用 midazolam 5 mg/h 持續輸注，RASS −4，HR 62、BP 118/70。護理師說翻身、抽痰時他會皺眉、咬管。下列處置何者**最適當**？
>
> (A) 維持現狀，深鎮靜可減少人機不同步
> (B) 加 haloperidol 5 mg IV q6h 以減少 midazolam 用量
> (C) 用 CPOT 評估疼痛、給 fentanyl，將 midazolam 改為 propofol 或 dexmedetomidine，目標 RASS 0 到 −2，並每日 SAT＋SBT
> (D) 加 rocuronium 持續輸注以避免咬管
> (E) 改 lorazepam 持續輸注，因為沒有活性代謝物
>
> > [!success]- 答案與詳解
> > **答案：(C)**
> >
> > - 不能溝通的病人用 **CPOT／BPS** 評估；翻身抽痰時的表情與咬管代表**疼痛** → **analgosedation：先 opioid**
> > - Benzodiazepine 輸注 → 呼吸器天數與 ICU 天數較長、delirium 較多；改 **propofol 或 dex**（🆕 PADIS 2025 以淺鎮靜為目標時 dex 優先；本例 HR 62，dex 要注意 bradycardia）
> > - (A) 錯：RASS −4 是深鎮靜，應改淺鎮靜、每日喚醒
> > - (B) 錯：antipsychotics 不常規用於鎮靜（MIND-USA 無效），且 haloperidol QTc 風險高
> > - (D) 錯：NMBA 不是用來處理疼痛造成的咬管；沒有 severe ARDS 等適應症
> > - (E) 錯：lorazepam 仍是 benzodiazepine，長期輸注有 **propylene glycol** 中毒風險

> [!question]- 模擬題 2（點開作答）
> 下列關於 ICU 鎮靜與肌肉鬆弛劑的敘述，何者**錯誤**？
>
> (A) Propofol 劑量 > 80 µg/kg/min、併用 glucocorticoids、升壓劑需求增加，是 PRIS 的危險因子
> (B) Dexmedetomidine 不抑制呼吸驅動，可用於沒有插管的病人
> (C) Cisatracurium 經 Hofmann elimination 與 ester hydrolysis 代謝，肝腎衰竭不需調整
> (D) 使用 NMBA 時，opioid 輸注足以提供失憶效果，不需另外給 sedative
> (E) 大面積燒傷病人插管時，succinylcholine 可能造成嚴重 hyperkalemia
>
> > [!success]- 答案與詳解
> > **答案：(D)**
> >
> > - **Opioid 沒有可靠的失憶效果**；麻痺期間一定要給足 **propofol 或 benzodiazepine**，否則可能清醒麻痺、PTSD
> > - (A) 對：PRIS 表現 metabolic acidosis、rhabdomyolysis、腎衰竭、bradyarrhythmia、升壓劑無效的低血壓
> > - (B) 對：但 bradycardia、低血壓可達 40%，不要 bolus
> > - (C) 對：ICU 持續肌肉鬆弛幾乎都用它
> > - (E) 對：燒傷、嚴重外傷、廢用性萎縮、嚴重感染 → K 大幅上升；可用 rocuronium 替代

## 相關筆記

- [[pulmonology/liberation-from-mechanical-ventilation|呼吸器脫離（ATS/CHEST 2017）]]（早期復健、liberation protocol、cuff leak test 與拔管前 steroid）
- [[critical-care/ards|ARDS]]（NMBA 的 ACURASYS／ROSE、鎮靜與呼吸驅動）
- [[critical-care/patient-ventilator-synchrony|病人與呼吸器同步]]（PC mode 看波形：double trigger、ineffective trigger、先調呼吸器再談鎮靜）
- [[critical-care/ventilator-troubleshooting|呼吸器 Troubleshooting 實戰（PC mode）]]（16 個病例練習：alarm、auto-PEEP、overdrive、疊氣）
- [[critical-care/icu-nutrition|重症營養]]（propofol 的熱量：1.1 kcal/mL）
- [[critical-care/icu-book/index|The ICU Book 總覽]]
- [[critical-care/ccu-orientation/ccu-1-workflow|CCU：每日流程]]
- [[pulmonology/emergent-airway-management|緊急氣道處理]]（插管用藥、succinylcholine vs rocuronium）
- [[infectious-disease/pneumonia/pna-5-hap-vap|HAP 與 VAP]]（每日中斷鎮靜與 VAP bundle）
- [[emergency-medicine/poisoning-general-management|中毒的一般處置]]（opioid 過量、naloxone）
- [[neurology/seizure-management|Seizure 處置]]（status epilepticus 的深鎮靜）
- [[nephrology/high-anion-gap-metabolic-acidosis|High AG metabolic acidosis]]（propylene glycol 的 osmolal gap）
- [[critical-care/targeted-temperature-management|目標溫度管理 TTM]]（TTM 寒顫時的鎮靜與 NMBA）
- [[critical-care/icu-seizures|ICU 的 Seizure 與 SE]]（RSE 的 propofol、midazolam、ketamine；NMBA 會蓋住 seizure）

## 參考資料

- Costello PG, Sokol SS, Patel BK, Kress JP. Chapter 20: Pain Control, Sedation, and Use of Muscle Relaxants. In: Schmidt GA, Kress JP, Douglas IS, eds. *Hall, Schmidt and Wood's Principles of Critical Care*. 5th ed. McGraw Hill; 2024.（參考資料庫：`重症醫學/ICU鎮靜.pdf`）
- Lewis K, Balas MC, Stollings JL, et al. A focused update to the clinical practice guidelines for the prevention and management of pain, anxiety, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. *Crit Care Med*. 2025;53(3):e711–e727.
- Lewis K, et al. Executive summary of a focused update to the PADIS guidelines. *Crit Care Med*. 2025;53:e701–e710.
- Walsh TS, Parker RA, Aitken LM, et al. Dexmedetomidine- or clonidine-based sedation compared with propofol in critically ill patients: the A2B randomized clinical trial. *JAMA*. 2025;334(1):32–45. doi:10.1001/jama.2025.7200
- Qadir N, Sahetya S, Munshi L, et al. An update on management of adult patients with acute respiratory distress syndrome: an official American Thoracic Society clinical practice guideline. *Am J Respir Crit Care Med*. 2024;209(1):24–36.
- Grasselli G, Calfee CS, Camporota L, et al. ESICM guidelines on acute respiratory distress syndrome: definition, phenotyping and respiratory support strategies. *Intensive Care Med*. 2023;49:727–759.
- Devlin JW, Skrobik Y, Gélinas C, et al. Clinical practice guidelines for the prevention and management of pain, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. *Crit Care Med*. 2018;46(9):e825–e873.（原書引用版）
- Kress JP, Pohlman AS, O'Connor MF, Hall JB. Daily interruption of sedative infusions in critically ill patients undergoing mechanical ventilation. *N Engl J Med*. 2000;342:1471–1477.
- Girard TD, Kress JP, Fuchs BD, et al. Efficacy and safety of a paired sedation and ventilator weaning protocol (ABC trial). *Lancet*. 2008;371:126–134.
- Hughes CG, Mailloux PT, Devlin JW, et al. Dexmedetomidine or propofol for sedation in mechanically ventilated adults with sepsis (MENDS2). *N Engl J Med*. 2021;384:1424–1436.
- Shehabi Y, Howe BD, Bellomo R, et al. Early sedation with dexmedetomidine in critically ill patients (SPICE III). *N Engl J Med*. 2019;380:2506–2517.
- Girard TD, Exline MC, Carson SS, et al. Haloperidol and ziprasidone for treatment of delirium in critical illness (MIND-USA). *N Engl J Med*. 2018;379:2506–2516.
- Papazian L, Forel JM, Gacouin A, et al. Neuromuscular blockers in early acute respiratory distress syndrome (ACURASYS). *N Engl J Med*. 2010;363:1107–1116.
- National Heart, Lung, and Blood Institute PETAL Clinical Trials Network. Early neuromuscular blockade in the acute respiratory distress syndrome (ROSE). *N Engl J Med*. 2019;380:1997–2008.
- Murray MJ, DeBlock H, Erstad B, et al. Clinical practice guidelines for sustained neuromuscular blockade in the adult critically ill patient. *Crit Care Med*. 2016;44:2079–2103.
- 內專考題：[內專刷題網站](http://imboard.dirty-wolf.com/)（106-096、104-026、106-113、110-095、104-095、111-155、107-188、105-029、105-040、112-025、110-148、105-189、105-182）
