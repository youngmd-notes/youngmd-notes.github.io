---
title: 目標溫度管理 Targeted Temperature Management
aliases:
  - Targeted Temperature Management
  - TTM
  - Temperature control after cardiac arrest
  - Therapeutic hypothermia
  - Induced hypothermia
  - 低溫治療
  - 目標溫度管理
tags:
  - 重症
  - 急救
  - 神經重症
  - Hall Principles of Critical Care
---

> [!abstract] 一句話重點
> - **TTM＝刻意控制體溫**，不一定是低溫；現在指引改叫 **temperature control**
> - **誰要做**：==ROSC 後不能 obey command（不論院內／院外、不論初始節律）都要做==（AHA 2025，1, B-R）
>   - 看 **GCS M**，不看 E：**睜眼也不算醒**
> - **溫度**：原書 33 °C 或 36 °C，或 TTM2 的 < 37.8 °C；🆕 **AHA 2025：32–37.5 °C 選一個固定目標**；🆕 **ERC-ESICM 2025：主動預防發燒，≤ 37.5 °C**
>   - **怎麼選**：有低溫禁忌（出血、外傷、凝血異常、ICH、難治性 shock）→ **常溫 ≤ 37.5 °C**；沒有 → **預設 36 °C**；腦傷很重又很穩 → 才考慮 33 °C（證據弱）
>   - TTM（33 vs 36）、TTM2（33 vs 常溫＋預防發燒）死亡率都一樣 → ==好處主要來自避免發燒，不是把溫度壓低==
> - **多久**（三個數字別搞混）：
>   - **24 h**：在目標溫度停留，從**到溫**起算（原書）
>   - **36 h**：🆕 AHA 2025 控溫**總時長的下限**
>   - **72 h**：完整版全程（TTM、TTM2）；🆕 ERC-ESICM 2025 預防發燒 36–72 h；最早神經預後
>   - 🆕 ICECAP 2026：33 °C 冷越久沒有越好
> - **不要**：院前**大量冷食鹽水** bolus（再度心跳停止、肺水腫）；**低於 32 °C**
> - **回溫慢**：==0.25–0.5 °C/h==；回溫後 **48–72 h** 常反彈發燒 → 繼續控制在常溫
> - **寒顫**會抵銷好處 → 先處理；需要鎮靜，少數要 NMBA；**做 EEG 找 seizure**（20–25%）
> - **低溫副作用**：寒顫、**diuresis → 低 K、Mg、P**、感染（**pneumonia**）、凝血異常、心律不整（> 32 °C 少見）
> - **其他適應症證據不足**：MI、stroke、TBI、sepsis 都**沒有**常規建議；但 **stroke、腦傷要積極避免發燒**

> [!info] 這篇的來源與讀法
> - **主要來源**：Abella BS. Chapter 24: Targeted Temperature Management. *Hall, Schmidt and Wood's Principles of Critical Care*, 5th ed（參考資料庫：`重症醫學/TTM.pdf`）
> - 原書依據 **2020 AHA** 與 TTM2（2021）；之後的新版已用 🆕 標出：
>   - **2025 AHA Guidelines Part 11: Post–Cardiac Arrest Care**
>   - **ERC-ESICM 2025 Post-Resuscitation Care Guidelines**
>   - **ICECAP trial**（JAMA 2026；33 °C 冷多久）
>   - 其他適應症的後續證據：BTF 2016 TBI 指引、POLAR、Eurotherm3235、EASL 2017 ALF 指引
> - **怎麼讀**：
>   1. **🔰 重症小白先讀**：觀念、四個問題、時間軸、實戰演練、查房五問、出狀況處理、特殊病人、常見問題（**照著做就好**）
>   2. **🗺️ 總綱**：值班時一張圖做決定
>   3. **📚 原書深入**：依原書順序整理的機轉、試驗與細節；原書圖表改用自己的版面，原圖在私人參考資料庫，只有你看得到
> - 和 [[cardiology/resuscitation-aha-2025/cpr25-3-post-arrest-special|AHA 2025 ③ROSC 後照護]]、[[critical-care/ccu-orientation/ccu-3-resuscitation|CCU：急救與 ROSC 後]] 互補：那兩篇講整個 ROSC 後照護，這篇專講**體溫**

## 🔰 重症小白先讀：一頁搞懂 TTM

> [!info] 這段在做什麼
> 把原書、AHA 2025、ERC-ESICM 2025、ICECAP **整合成一條能照著做的路線**：先建立觀念 → 每次問四個問題 → 看時間軸 → 跟著一位病人走一遍 → 查房怎麼問 → 出狀況怎麼處理。細節與證據在下方「📚 原書深入」。實際設備與藥物依各單位 protocol。

### 先建立一個觀念：重點是「不讓腦再受傷」，不是「越冷越好」

- 心跳停止後，腦部受傷分兩段：**停止時的缺血**＋**恢復血流後的 reperfusion injury**（ROS、發炎、粒線體失能、apoptosis）
- 低溫可以減輕第二段：**腦部耗氧每降 1 °C 約少 7%**、減少腦水腫、保護 BBB
- 2002 年兩個試驗（HACA、Bernard）用 **32–34 °C** 改善神經預後 → 低溫成為標準
- 但之後 **TTM（33 vs 36 °C）**、**TTM2（33 °C vs 常溫＋預防發燒）**都沒有差 → 現在的共識：**==發燒是傷害，避免發燒是關鍵==**；33 °C 對誰比較好仍不確定
- 所以名稱從「低溫治療」變成 **TTM**，再變成 **temperature control**

> [!tip] 一句話版本
> **「ROSC 後叫不醒 → 立刻開始控溫；選一個 32–37.5 °C 的目標穩穩守住；至少 36 小時、別讓他發燒到 72 小時；慢慢回溫」**

### 每次想 TTM，只問四個問題

<div class="ov">
<div class="ov-head">🧭 TTM 四問：要不要做 → 幾度 → 怎麼守住 → 怎麼結束</div>
<div class="ov-grid">
<div class="ov-card"><div class="ov-t">① 要不要做？</div><ul><li>ROSC 後<b>聽不懂指令</b>（停鎮靜後）→ <b>做</b></li><li>不分院內／院外、不分初始節律</li><li>先排除：<b>DNR</b>、本來就臥床不能言語、<b>其他原因昏迷</b></li><li>出血、外傷 → 選<b>常溫</b>目標較安全</li></ul></div>
<div class="ov-card"><div class="ov-t">② 幾度？</div><ul><li>🆕 AHA 2025：<b>32–37.5 °C</b> 選一個固定值</li><li>🆕 ERC-ESICM 2025：<b>≤ 37.5 °C</b>（主動預防發燒）</li><li>原書：腦傷風險高（非電擊節律、低流量時間長）可考慮 <b>33 °C</b></li><li><b>不要 &lt; 32 °C</b></li></ul></div>
<div class="ov-card"><div class="ov-t">③ 怎麼守住？</div><ul><li><b>回饋式</b>表面貼片或血管內導管</li><li><b>核心溫度</b>：膀胱、食道、PA catheter（沒有才用直腸）</li><li>誘導期 <b>q15–30 min</b> 量</li><li>先處理<b>寒顫</b>；鎮靜、必要時 NMBA</li><li>做 <b>EEG</b></li></ul></div>
<div class="ov-card"><div class="ov-t">④ 怎麼結束？</div><ul><li>🆕 總共<b>至少 36 h</b>（AHA）</li><li>回溫 <b>0.25–0.5 °C/h</b></li><li>回溫後繼續<b>預防發燒到 72 h</b>（ERC-ESICM）</li><li>神經預後：<b>常溫、停鎮靜後 ≥ 72 h</b> 再判斷</li></ul></div>
</div>
</div>

### ⏱️ 時間軸：從 ROSC 到 72 小時

<div class="tl"><div class="tl-grid">
<div></div>
<div class="tl-axis">ROSC–6 h</div>
<div class="tl-axis">6–24 h</div>
<div class="tl-axis">24–36 h</div>
<div class="tl-axis">36–72 h</div>
<div class="tl-axis">≥ 72 h</div>
<div class="tl-label">33 °C 策略</div>
<div class="tl-bar tl-triple" style="grid-row:2;grid-column:2 / span 1">誘導：儘快降到 33 °C</div>
<div class="tl-bar tl-triple" style="grid-row:2;grid-column:3 / span 1">維持 33 °C（≥ 24 h，從到溫起算）</div>
<div class="tl-bar tl-dual" style="grid-row:2;grid-column:4 / span 1">回溫 0.25–0.5 °C/h</div>
<div class="tl-bar tl-oac" style="grid-row:2;grid-column:5 / span 1">常溫、預防發燒</div>
<div class="tl-bar tl-oac" style="grid-row:2;grid-column:6 / span 1">神經預後評估</div>
<div class="tl-label">常溫策略</div>
<div class="tl-bar tl-dual" style="grid-row:3;grid-column:2 / span 3">裝置控制 ≤ 37.5 °C（AHA：總共 ≥ 36 h）</div>
<div class="tl-bar tl-oac" style="grid-row:3;grid-column:5 / span 1">持續預防發燒</div>
<div class="tl-bar tl-oac" style="grid-row:3;grid-column:6 / span 1">神經預後評估</div>
</div><div class="tl-legend"><span class="l-triple">低溫期</span><span class="l-dual">回溫或常溫控制期</span><span class="l-oac">預防發燒、評估</span></div></div>

（自製；依原書、AHA 2025、ERC-ESICM 2025 整理）

### 🧮 實戰演練：一位 OHCA 病人

> [!example] 情境
> 58 歲男性、**75 kg**，在路上倒下，旁人 CPR，AED 電擊 2 次，**15 分鐘 ROSC**。到急診已插管，停鎮靜後 **GCS E1VTM3**、對指令沒反應。ECG 沒有 STEMI。BP 104/62（norepinephrine 0.08 µg/kg/min）、膀胱溫 36.1 °C。

**ROSC 後 1 小時：要不要做？**

- 聽不懂指令 → **要做溫度控制**；沒有 DNR、出血、外傷
- 先找原因：12-lead ECG、echo（必要時 CT）；沒有 STEMI → 不一定要立刻送導管室
- 同時設定其他目標：**MAP ≥ 65**、**SpO₂ 90–98%**（ERC 94–98%）、**PaCO₂ 35–45**
- ==不要灌 2 L 冷食鹽水==：院前試驗沒有好處，反而再度心跳停止、肺水腫較多

**選幾度？**

- 初始節律可電擊、旁人 CPR、低流量時間不長 → 常溫目標（≤ 37.5 °C）合理
- 單位 protocol 若用 36 °C 也在 AHA 2025 的範圍內
- 重點是**守住、不要發燒**

**ROSC 後 4 小時：一直發抖，溫度降不下來**

- 寒顫會**增加耗氧**、讓裝置一直失敗 → 先處理
- 依序：acetaminophen、皮膚保暖（手腳蓋起來）、Mg、加深 opioid 與鎮靜（propofol 或 dex），不行才 **NMBA**
- 用 NMBA 一定要**先給足鎮靜**，並接 **EEG**（神經學檢查看不到 seizure）

**第 1 天：K 從 4.2 掉到 3.0、尿很多**

- 低溫會造成 **diuresis＋K 往細胞內移** → 補 K、Mg、P
- ==回溫時 K 會從細胞跑出來== → 低溫期**不要補過頭**，回溫前看一次 K

**第 2 天（36 小時後）：開始回溫**

- **0.25–0.5 °C/h**，不要關掉裝置讓他自己跳回來
- 回溫後 **反彈發燒**很常見 → 裝置繼續設 ≤ 37.5 °C，直到 72 小時

**第 4 天：還沒醒，家屬問會不會好**

- 先確定**常溫、鎮靜停夠久**（低溫會讓 midazolam、fentanyl 代謝變慢）
- **≥ 72 h** 後才用**多模式**評估（瞳孔與角膜反射、EEG、SSEP、NSE、CT 或 MRI）；不要靠單一發現

> [!tip] 這個病人教了我們什麼
> 1. **叫不醒就控溫**，先排除 DNR 與其他昏迷原因
> 2. **幾度不是重點，守住與不發燒才是**
> 3. **寒顫要積極處理**；NMBA 前先鎮靜、接 EEG
> 4. **低溫時低 K、回溫時高 K**
> 5. **慢慢回溫、預防反彈發燒、72 h 後才談預後**

### 🩺 每天查房：TTM 五問

| # | 問題 | 看什麼 | 怎麼決定 |
| --- | --- | --- | --- |
| 1 | **目前在哪個階段？** | 誘導、維持、回溫、預防發燒；到溫時間 | 維持從**到達目標溫度**起算；總共至少 36 h |
| 2 | **溫度守得住嗎？** | 核心溫度曲線、裝置出水溫度、有沒有 > 37.5 °C | 守不住先找寒顫、感染；裝置出水溫度很低常代表寒顫 |
| 3 | **寒顫與鎮靜？** | 寒顫量表、RASS、是否用 NMBA | 逐步處理寒顫；NMBA 時確認鎮靜足夠 |
| 4 | **電解質、血糖、凝血？** | K、Mg、P、glucose、platelet、PT | 低溫期補 K 不要過頭；回溫前再測 |
| 5 | **神經：seizure？什麼時候評估預後？** | EEG、myoclonus、瞳孔 | 有 seizure 就治療（不做預防性）；預後 ≥ 72 h、多模式 |

### 🚑 出狀況怎麼辦

| 狀況 | 先想到 | 怎麼處理 |
| --- | --- | --- |
| **一直發抖、溫度降不下來** | 寒顫 | Acetaminophen、皮膚保暖、Mg、opioid、鎮靜 → 不行才 NMBA |
| **HR 45、BP 尚可** | 33 °C 下的**生理性 sinus bradycardia** | 灌流好就**不用處理**；不要給 atropine 硬拉 |
| **QTc 拉長** | 低溫本身、低 K、低 Mg | 補電解質、停其他延長 QT 的藥；> 32 °C 很少有致命心律不整 |
| **低溫期 K 一路掉** | Diuresis＋細胞內移 | 補，但**回溫前要追 K**（回溫時會跑出來） |
| **回溫時 K 升高、低血壓** | K 回到細胞外；周邊血管擴張 | 放慢回溫、補液、處理高 K |
| **回溫後 38.5 °C** | **反彈發燒**（48–72 h 內很常見）；也要想感染 | 裝置繼續控制 ≤ 37.5 °C；找感染源 |
| **痰變多、新的浸潤** | 低溫增加 **pneumonia**（aspiration、免疫抑制） | 採檢體、依臨床給抗生素；**不常規預防性抗生素** |
| **出血、platelet 掉** | 低溫造成凝血異常、血小板功能差 | 活動性出血 → 改常溫目標 |
| **抽動、myoclonus** | **Seizure**（20–25%）或 myoclonus | **EEG**；有 seizure 就治療（levetiracetam 或 valproate）；不做預防性 |
| **回溫後還是不醒** | 鎮靜藥代謝變慢、腦傷 | 停鎮靜夠久、常溫後 **≥ 72 h** 再多模式評估 |

### 👥 特殊病人速查

| 病人 | 重點 |
| --- | --- |
| **非電擊節律**（PEA、asystole） | 腦傷風險較高；HYPERION 33 °C 神經結果較好；原書：腦傷較重者可考慮 33 °C |
| **院內心跳停止（IHCA）** | 原書：證據少，可考慮；🆕 AHA 2025：**不論地點**都要刻意控溫 |
| **活動性出血、嚴重外傷**（脾、肝撕裂傷） | 原書列為排除條件；若要做選**常溫**目標，避免低溫的凝血問題 |
| **Sepsis 造成的心跳停止** | 原書列為相對排除；sepsis 本身做低溫**沒有好處**（CASS 試驗） |
| **ROSC 已超過 12 h** | 原書列為相對排除（越早開始越好） |
| **本來就臥床、不能言語** | 原書列為排除；與家屬討論照護目標 |
| **嚴重 cardiogenic shock、ECMO** | 常溫目標較好控制；ECMO 可直接用 circuit 控溫 |
| **自發性低溫到院**（ROSC 時 33–36 °C） | 🆕 **不要主動加溫到常溫**（ERC-ESICM）；回溫 ≤ 0.5 °C/h（AHA） |
| **懷孕** | 一樣要控溫，監測胎兒（依產科會診） |

### 💬 護理師或家屬常問

> [!question]- 「已經 37 °C 了，為什麼還要接降溫機？」
> - 現在的目標是**守住、不要發燒**：回饋式裝置可以把溫度穩定控制在 ≤ 37.5 °C
> - 心跳停止後發燒很常見，會加重腦傷

> [!question]- 「33 度和 36 度哪個比較好？」
> - 大型試驗（TTM、TTM2）死亡率一樣
> - 腦傷較重（非電擊節律、低流量時間長）的人，部分研究傾向 33 °C 較好，但還沒有定論
> - 選一個、守住，比選哪個更重要

> [!question]- 「HR 剩 45，要不要處理？」
> - 33 °C 時 sinus bradycardia 是**正常反應**，灌流好就不用處理
> - 有低血壓、灌流不足才處理

> [!question]- 「為什麼不能讓他自己回溫就好？」
> - 回溫太快 → K 從細胞跑出來、血管擴張低血壓、腦部代謝突然增加
> - 原書：**0.25–0.5 °C/h**

> [!question]- 「病人什麼時候會醒？會不會好？」
> - 鎮靜藥在低溫下代謝較慢，**醒得慢不一定是腦傷**
> - 至少等到**常溫、停鎮靜後 72 小時**，用多種檢查一起判斷

> [!question]- 「要不要先給抗生素預防肺炎？」
> - 低溫確實會增加 pneumonia，但**預防性抗生素沒有建議**；懷疑感染再採檢體、給藥

### 📝 TTM 醫囑範例（依單位 protocol 調整）

> [!example] 範例：75 kg、ROSC 後昏迷的插管病人
> - **目標**：膀胱溫 **36.0 °C**（或單位選擇的 33 °C），回饋式表面貼片或血管內導管
> - **監測**：核心溫度連續監測；誘導期 **q15–30 min** 紀錄；到達目標後時間要寫清楚
> - **維持**：到溫後至少 **24 h**；總溫度控制至少 **36 h**
> - **回溫**：**0.25 °C/h** 到 37.0 °C；之後裝置設 **≤ 37.5 °C** 到 ROSC 後 **72 h**
> - **鎮靜止痛**：fentanyl 25–100 µg/h、propofol 5–50 µg/kg/min（依 RASS）；寒顫量表 q1h，依 protocol 處理
> - **NMBA**：只有寒顫無法控制時；先確認鎮靜足夠，cisatracurium 依 TOF
> - **檢驗**：K、Mg、P、glucose **q6h**（回溫前加做 K）；CBC、PT 每天
> - **EEG**：儘早，持續或間歇
> - **血行動力學**：MAP ≥ 65；SpO₂ 90–98%；PaCO₂ 35–45
> - **不給**：院前或急診大量冷食鹽水；預防性抗癲癇藥；預防性抗生素

## 🗺️ 總綱：ROSC 後昏迷，體溫怎麼處理

<div class="oncall">
<div class="oc-start">ROSC 後 → 停鎮靜（確認沒有 NMBA 殘留）評估：能 obey command 嗎？不能或無法評估 → 進入溫度控制（同時：12-lead ECG、MAP ≥ 65、SpO₂ 90–98%、PaCO₂ 35–45、找原因）</div>

<div class="oc-q"><span class="oc-n">1</span><div><span class="oc-qt">Indication：誰要做？</span><small>🆕 AHA 2025（1, B-R）；看 GCS M，不看 E</small></div></div>
<div class="oc-split">
<div class="oc-box g"><span class="oc-ans">✅ 要做（全部符合）</span><br/>成人、cardiac arrest 後 <b>ROSC</b><br/><b>OHCA 或 IHCA</b>，任何初始節律（VF／pVT、PEA、asystole）<br/>停鎮靜後<b>不能 obey command</b>（GCS <b>M ≤ 5</b>），或<b>無法評估</b><br/>越早開始越好（原書：ROSC &gt; 12 h 才開始，效益存疑）</div>
<div class="oc-box b"><span class="oc-ans">🧠 怎麼判斷「不能 obey」</span><br/><b>睜眼、追視、localize（M5）都不算醒</b>：缺氧腦傷也能自發睜眼<br/>要能執行指令：<b>伸舌頭、比兩根手指、眨兩下眼</b>（單純握手可能是 grasp reflex）<br/>先排除 sedation、NMBA 殘留；aphasia、聽障、語言不通 → 判斷不了就當作<b>不能</b></div>
</div>

<div class="oc-q"><span class="oc-n">2</span><div><span class="oc-qt">Contraindication：不做？或做但不要冷到 33 °C？</span><small>原書 Table 24-1（都不是絕對）；常見院內 protocol</small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">⛔ 通常不做</span><br/><b>已能 obey command</b>（M6）<br/><b>DNR</b>、照護目標以舒適為主<br/>病前就<b>臥床、不能言語</b>、認知極差<br/><b>昏迷另有原因</b>（先找出並處理）<br/>ROSC 已 <b>&gt; 12 h</b>（相對）</div>
<div class="oc-box a"><span class="oc-ans">⚠️ 做，但選常溫 ≤ 37.5 °C</span><br/>原書列為排除：<b>無法控制的出血</b>、<b>嚴重外傷</b>（尤其脾、肝撕裂）、<b>sepsis 造成的 arrest</b><br/>常見院內 protocol 的低溫相對禁忌（非指引）：凝血異常或 PLT 很低、<b>ICH</b>、難治性 shock、反覆 malignant arrhythmia<br/>常溫目標避開低溫的凝血與心律問題，仍能<b>避免發燒</b></div>
<div class="oc-box b"><span class="oc-ans">🔵 可考慮 33 °C</span><br/>腦傷風險高：<b>非電擊節律</b>（HYPERION）、<b>no-flow／low-flow 時間長</b><br/>原書：腦傷較重者 33 °C 可能較好（Callaway）<br/>AHA 2025：次族群用低溫或常溫哪個較好<b>仍不確定</b>（2b）<br/>不論選哪個：<b>不要 &lt; 32 °C</b></div>
</div>

<div class="oc-note">⬇️ 決定要做之後，照下方全流程圖執行</div>
</div>

### ⏱️ 全流程圖：時間 × 溫度 × 該做的事

<div class="ttm-fig" style="overflow-x:auto;margin:1rem 0">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 1095" width="100%" style="min-width:720px;font-family:'Noto Sans TC','PingFang TC','Microsoft JhengHei',sans-serif;max-width:1400px;background:#fff" role="img" aria-label="TTM 時間與溫度全流程圖"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#374151"/></marker></defs><rect x="0.0" y="0.0" width="1400.0" height="1095.0" fill="#ffffff" stroke="none" stroke-width="1" rx="0" opacity="1"/><text x="700.0" y="38.0" font-size="26" fill="#111827" text-anchor="middle" font-weight="bold"  style="fill:#111827">ROSC 後 Temperature Control 全流程：時間 × 溫度 × 該做的事</text><text x="700.0" y="66.0" font-size="14" fill="#6b7280" text-anchor="middle" font-weight="normal"  style="fill:#6b7280">依 Hall's Principles of Critical Care 5th ed Ch24、TTM／TTM2 試驗流程、AHA 2025、ERC-ESICM 2025 自製；時間＝ROSC 後小時</text><rect x="110.0" y="88.0" width="53.1" height="34.0" fill="#dbeafe" stroke="#2563eb" stroke-width="1" rx="6" opacity="1"/><text x="137.6" y="111.0" font-size="15" fill="#2563eb" text-anchor="middle" font-weight="bold"  style="fill:#2563eb">①</text><rect x="165.1" y="88.0" width="328.7" height="34.0" fill="#e0e7ff" stroke="#7c3aed" stroke-width="1" rx="6" opacity="1"/><text x="330.4" y="111.0" font-size="15" fill="#7c3aed" text-anchor="middle" font-weight="bold"  style="fill:#7c3aed">② 維持：到溫後 24 h</text><rect x="495.8" y="88.0" width="163.3" height="34.0" fill="#fef3c7" stroke="#b45309" stroke-width="1" rx="6" opacity="1"/><text x="578.4" y="111.0" font-size="15" fill="#b45309" text-anchor="middle" font-weight="bold"  style="fill:#b45309">③ 回溫</text><rect x="661.1" y="88.0" width="438.9" height="34.0" fill="#dcfce7" stroke="#16a34a" stroke-width="1" rx="6" opacity="1"/><text x="881.6" y="111.0" font-size="15" fill="#16a34a" text-anchor="middle" font-weight="bold"  style="fill:#16a34a">④ 常溫＋預防發燒（到 72 h）</text><rect x="1102.0" y="88.0" width="246.0" height="34.0" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1" rx="6" opacity="1"/><text x="1226.0" y="111.0" font-size="15" fill="#7c3aed" text-anchor="middle" font-weight="bold"  style="fill:#7c3aed">⑤ 神經預後</text><text x="110.0" y="142.0" font-size="12" fill="#2563eb" text-anchor="start" font-weight="normal"  style="fill:#2563eb">↑ 誘導越快越好（≤ 4–6 h）</text><text x="1350.0" y="142.0" font-size="12" fill="#6b7280" text-anchor="end" font-weight="normal"  style="fill:#6b7280">上方分期以 33 °C 策略為例</text><rect x="110.0" y="215.0" width="1240.0" height="66.7" fill="#fee2e2" stroke="none" stroke-width="1" rx="0" opacity="0.85"/><rect x="110.0" y="292.0" width="1240.0" height="282.3" fill="#f0fdf4" stroke="none" stroke-width="1" rx="0" opacity="0.9"/><rect x="110.0" y="574.3" width="1240.0" height="25.7" fill="#e5e7eb" stroke="none" stroke-width="1" rx="0" opacity="0.9"/><text x="118.0" y="232.8" font-size="14" fill="#dc2626" text-anchor="start" font-weight="bold"  style="fill:#dc2626">🔥 發燒區：> 37.7 °C（ERC）；TTM2 裝置啟動 ≥ 37.8 °C → 傷害腦，立刻處理</text><text x="1092.0" y="592.2" font-size="14" fill="#374151" text-anchor="end" font-weight="bold"  style="fill:#374151">⛔ 禁區：< 32 °C（心律不整、凝血異常）</text><text x="1092.0" y="563.9" font-size="13" fill="#16a34a" text-anchor="end" font-weight="bold"  style="fill:#16a34a">✅ AHA 2025 目標範圍 32–37.5 °C（選一個固定值守住）</text><line x1="110.0" y1="574.3" x2="1350.0" y2="574.3" stroke="#e5e7eb" stroke-width="1" /><text x="100.0" y="579.3" font-size="14" fill="#374151" text-anchor="end" font-weight="normal"  style="fill:#374151">32</text><line x1="110.0" y1="523.0" x2="1350.0" y2="523.0" stroke="#e5e7eb" stroke-width="1" /><text x="100.0" y="528.0" font-size="14" fill="#374151" text-anchor="end" font-weight="normal"  style="fill:#374151">33</text><line x1="110.0" y1="471.7" x2="1350.0" y2="471.7" stroke="#e5e7eb" stroke-width="1" /><text x="100.0" y="476.7" font-size="14" fill="#374151" text-anchor="end" font-weight="normal"  style="fill:#374151">34</text><line x1="110.0" y1="420.3" x2="1350.0" y2="420.3" stroke="#e5e7eb" stroke-width="1" /><text x="100.0" y="425.3" font-size="14" fill="#374151" text-anchor="end" font-weight="normal"  style="fill:#374151">35</text><line x1="110.0" y1="369.0" x2="1350.0" y2="369.0" stroke="#e5e7eb" stroke-width="1" /><text x="100.0" y="374.0" font-size="14" fill="#374151" text-anchor="end" font-weight="normal"  style="fill:#374151">36</text><line x1="110.0" y1="317.7" x2="1350.0" y2="317.7" stroke="#e5e7eb" stroke-width="1" /><text x="100.0" y="322.7" font-size="14" fill="#374151" text-anchor="end" font-weight="normal"  style="fill:#374151">37</text><line x1="110.0" y1="266.3" x2="1350.0" y2="266.3" stroke="#e5e7eb" stroke-width="1" /><text x="100.0" y="271.3" font-size="14" fill="#374151" text-anchor="end" font-weight="normal"  style="fill:#374151">38</text><line x1="110.0" y1="215.0" x2="1350.0" y2="215.0" stroke="#e5e7eb" stroke-width="1" /><text x="100.0" y="220.0" font-size="14" fill="#374151" text-anchor="end" font-weight="normal"  style="fill:#374151">39</text><line x1="110.0" y1="292.0" x2="1350.0" y2="292.0" stroke="#16a34a" stroke-width="1.3" stroke-dasharray="6 4" /><line x1="110.0" y1="281.7" x2="1350.0" y2="281.7" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="6 4" /><text x="100.0" y="291.4" font-size="11" fill="#16a34a" text-anchor="end" font-weight="normal"  style="fill:#16a34a">37.5</text><line x1="110.0" y1="205.0" x2="110.0" y2="600.0" stroke="#111827" stroke-width="1.5" /><line x1="110.0" y1="600.0" x2="1350.0" y2="600.0" stroke="#111827" stroke-width="1.5" /><text x="36.0" y="407.5" font-size="15" fill="#111827" text-anchor="middle" font-weight="bold" transform="rotate(-90 36 407.5)" style="fill:#111827">核心溫度（°C）</text><line x1="110.0" y1="600.0" x2="110.0" y2="606.0" stroke="#111827" stroke-width="1.5" /><text x="110.0" y="624.0" font-size="14" fill="#111827" text-anchor="middle" font-weight="normal"  style="fill:#111827">0</text><line x1="165.1" y1="600.0" x2="165.1" y2="606.0" stroke="#111827" stroke-width="1.5" /><text x="165.1" y="624.0" font-size="14" fill="#111827" text-anchor="middle" font-weight="normal"  style="fill:#111827">4</text><line x1="275.3" y1="600.0" x2="275.3" y2="606.0" stroke="#111827" stroke-width="1.5" /><text x="275.3" y="624.0" font-size="14" fill="#111827" text-anchor="middle" font-weight="normal"  style="fill:#111827">12</text><line x1="440.7" y1="600.0" x2="440.7" y2="606.0" stroke="#111827" stroke-width="1.5" /><text x="440.7" y="624.0" font-size="14" fill="#111827" text-anchor="middle" font-weight="normal"  style="fill:#111827">24</text><line x1="495.8" y1="600.0" x2="495.8" y2="606.0" stroke="#111827" stroke-width="1.5" /><text x="495.8" y="624.0" font-size="14" fill="#111827" text-anchor="middle" font-weight="normal"  style="fill:#111827">28</text><line x1="606.0" y1="600.0" x2="606.0" y2="606.0" stroke="#111827" stroke-width="1.5" /><text x="606.0" y="624.0" font-size="14" fill="#111827" text-anchor="middle" font-weight="normal"  style="fill:#111827">36</text><line x1="661.1" y1="600.0" x2="661.1" y2="606.0" stroke="#111827" stroke-width="1.5" /><text x="661.1" y="624.0" font-size="14" fill="#111827" text-anchor="middle" font-weight="normal"  style="fill:#111827">40</text><line x1="771.3" y1="600.0" x2="771.3" y2="606.0" stroke="#111827" stroke-width="1.5" /><text x="771.3" y="624.0" font-size="14" fill="#111827" text-anchor="middle" font-weight="normal"  style="fill:#111827">48</text><line x1="936.7" y1="600.0" x2="936.7" y2="606.0" stroke="#111827" stroke-width="1.5" /><text x="936.7" y="624.0" font-size="14" fill="#111827" text-anchor="middle" font-weight="normal"  style="fill:#111827">60</text><line x1="1102.0" y1="600.0" x2="1102.0" y2="606.0" stroke="#111827" stroke-width="1.5" /><text x="1102.0" y="624.0" font-size="14" fill="#111827" text-anchor="middle" font-weight="normal"  style="fill:#111827">72</text><line x1="1267.3" y1="600.0" x2="1267.3" y2="606.0" stroke="#111827" stroke-width="1.5" /><text x="1267.3" y="624.0" font-size="14" fill="#111827" text-anchor="middle" font-weight="normal"  style="fill:#111827">84</text><text x="730.0" y="648.0" font-size="15" fill="#111827" text-anchor="middle" font-weight="bold"  style="fill:#111827">ROSC 後時間（小時）</text><line x1="606.0" y1="158.0" x2="606.0" y2="600.0" stroke="#ea580c" stroke-width="2" stroke-dasharray="8 5" /><line x1="1102.0" y1="158.0" x2="1102.0" y2="600.0" stroke="#7c3aed" stroke-width="2" stroke-dasharray="8 5" /><polyline points="110.0,379.3 165.1,523.0 495.8,523.0 661.1,317.7 1102.0,317.7" fill="none" stroke="#2563eb" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><polyline points="110.0,379.3 144.4,369.0 475.1,369.0 530.2,317.7 1102.0,317.7" fill="none" stroke="#0d9488" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><polyline points="110.0,379.3 192.7,333.1 302.9,307.4 440.7,299.7 661.1,302.3 881.6,299.7 1102.0,302.3" fill="none" stroke="#ea580c" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="10 6"/><polyline points="1102.0,302.3 1350.0,302.3" fill="none" stroke="#6b7280" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="3 6"/><polyline points="661.1,317.7 743.8,261.2 840.2,248.4" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 4"/><text x="846.2" y="250.9" font-size="13" fill="#dc2626" text-anchor="start" font-weight="bold"  style="fill:#dc2626">沒控溫：反彈發燒</text><line x1="165.1" y1="549.0" x2="495.8" y2="549.0" stroke="#2563eb" stroke-width="2" marker-start="url(#ar)" marker-end="url(#ar)"/><text x="330.4" y="569.0" font-size="13" fill="#2563eb" text-anchor="middle" font-weight="bold"  style="fill:#2563eb">33 °C 維持 24 h（從「到溫」起算，不是從開始降溫）</text><text x="171.1" y="513.0" font-size="12" fill="#2563eb" text-anchor="start" font-weight="normal"  style="fill:#2563eb">到溫（約 4 h）</text><text x="623.8" y="456.3" font-size="13" fill="#b45309" text-anchor="start" font-weight="bold"  style="fill:#b45309"><tspan x="623.8" dy="0.0">回溫 0.25–0.5 °C/h</tspan><tspan x="623.8" dy="16.9">（TTM2：⅓ °C/h，33→37 約 12 h）</tspan></text><text x="178.9" y="359.0" font-size="13" fill="#0d9488" text-anchor="start" font-weight="bold"  style="fill:#0d9488">36 °C 策略：到溫後 24 h 再慢慢回 37 °C</text><text x="716.2" y="333.1" font-size="13" fill="#ea580c" text-anchor="start" font-weight="bold"  style="fill:#ea580c">常溫策略（橘虛線）：守住 ≤ 37.5 °C</text><text x="171.1" y="383.3" font-size="12" fill="#374151" text-anchor="start" font-weight="normal"  style="fill:#374151">← 到院常已 35–36 °C：不要主動加溫</text><text x="1110.0" y="333.1" font-size="12" fill="#6b7280" text-anchor="start" font-weight="normal"  style="fill:#6b7280"><tspan x="1110.0" dy="0.0">72 h 後可停裝置，</tspan><tspan x="1110.0" dy="15.6">仍每天監測發燒</tspan></text><text x="151.3" y="253.5" font-size="12" fill="#ea580c" text-anchor="start" font-weight="bold"  style="fill:#ea580c">常溫前段：讓它自己回升、不主動加溫；回升 > 0.5 °C/h 要放慢</text><text x="151.3" y="269.5" font-size="12" fill="#ea580c" text-anchor="start" font-weight="bold"  style="fill:#ea580c">要不要上裝置：TTM2 先不上，≥ 37.8 °C 才上（設 37.5 °C）；或一開始就上</text><text x="600.0" y="168.0" font-size="12" fill="#ea580c" text-anchor="end" font-weight="bold"  style="fill:#ea580c"><tspan x="600.0" dy="0.0">AHA 2025：控溫「總時長」</tspan><tspan x="600.0" dy="15.6">最少 36 h（2a）</tspan></text><text x="1096.0" y="168.0" font-size="12" fill="#7c3aed" text-anchor="end" font-weight="bold"  style="fill:#7c3aed"><tspan x="1096.0" dy="0.0">TTM、TTM2 全程 72 h；</tspan><tspan x="1096.0" dy="15.6">ERC：預防發燒 36–72 h</tspan></text><text x="1110.0" y="168.0" font-size="12" fill="#7c3aed" text-anchor="start" font-weight="bold"  style="fill:#7c3aed"><tspan x="1110.0" dy="0.0">常溫＋停鎮靜後 ≥ 72 h</tspan><tspan x="1110.0" dy="15.6">才做多模式神經預後</tspan></text><line x1="124.0" y1="670.0" x2="166.0" y2="670.0" stroke="#2563eb" stroke-width="5" /><text x="176.0" y="675.0" font-size="14" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">33 °C 策略（腦傷重、非電擊節律可考慮）</text><line x1="544.0" y1="670.0" x2="586.0" y2="670.0" stroke="#0d9488" stroke-width="5" /><text x="596.0" y="675.0" font-size="14" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">36 °C 策略</text><line x1="964.0" y1="670.0" x2="1006.0" y2="670.0" stroke="#ea580c" stroke-width="5" stroke-dasharray="10 6" /><text x="1016.0" y="675.0" font-size="14" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">常溫策略：≤ 37.5 °C（TTM2、ERC 2025）</text><rect x="22.0" y="695.0" width="263.0" height="350.0" fill="#eff6ff" stroke="#2563eb" stroke-width="2" rx="10" opacity="1"/><rect x="22.0" y="695.0" width="263.0" height="38.0" fill="#2563eb" stroke="#2563eb" stroke-width="1" rx="10" opacity="1"/><rect x="22.0" y="723.0" width="263.0" height="10.0" fill="#2563eb" stroke="#2563eb" stroke-width="1" rx="0" opacity="1"/><text x="153.5" y="720.0" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="bold"  style="fill:#ffffff">① 誘導（0–4–6 h）</text><text x="34.0" y="759.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">回饋式表面貼片／血管內導管</text><text x="34.0" y="791.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">冰袋只當起步；❌ 大量 4 °C saline</text><text x="34.0" y="823.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">核心溫度（膀胱、食道）q15–30 min</text><text x="34.0" y="855.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">寒顫最多 → 先處理再加深</text><text x="34.0" y="887.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">🧪 Cold diuresis＋K 進細胞：</text><text x="34.0" y="919.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">   K、Mg、P ↓ → 補</text><text x="34.0" y="951.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">🍬 Insulin resistance：glucose ↑</text><text x="34.0" y="983.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">🧠 儘早接 EEG</text><rect x="295.0" y="695.0" width="263.0" height="350.0" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2" rx="10" opacity="1"/><rect x="295.0" y="695.0" width="263.0" height="38.0" fill="#7c3aed" stroke="#7c3aed" stroke-width="1" rx="10" opacity="1"/><rect x="295.0" y="723.0" width="263.0" height="10.0" fill="#7c3aed" stroke="#7c3aed" stroke-width="1" rx="0" opacity="1"/><text x="426.5" y="720.0" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="bold"  style="fill:#ffffff">② 維持（到溫後 24 h）</text><text x="307.0" y="759.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">❤️ 33 °C：sinus brady 生理性，</text><text x="307.0" y="791.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">   灌流好不用 atropine；QTc ↑</text><text x="307.0" y="823.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">💊 Fentanyl、midazolam 代謝 ↓（累積）</text><text x="307.0" y="855.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">🦠 Pneumonia ↑、凝血與 PLT 功能 ↓</text><text x="307.0" y="887.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">🧪 K、Mg、P、glucose q4–6h</text><text x="307.0" y="919.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">MAP ≥ 65、SpO₂ 90–98%、</text><text x="307.0" y="951.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">   PaCO₂ 35–45</text><text x="307.0" y="983.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">寒顫量表 q1h；NMBA 前先鎮靜</text><text x="307.0" y="1015.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">Seizure 20–25% → 有才治療</text><rect x="568.0" y="695.0" width="263.0" height="350.0" fill="#fffbeb" stroke="#b45309" stroke-width="2" rx="10" opacity="1"/><rect x="568.0" y="695.0" width="263.0" height="38.0" fill="#b45309" stroke="#b45309" stroke-width="1" rx="10" opacity="1"/><rect x="568.0" y="723.0" width="263.0" height="10.0" fill="#b45309" stroke="#b45309" stroke-width="1" rx="0" opacity="1"/><text x="699.5" y="720.0" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="bold"  style="fill:#ffffff">③ 回溫（0.25–0.5 °C/h）</text><text x="580.0" y="759.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">主動、受控制；不要直接關機</text><text x="580.0" y="791.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">🧪 K 從細胞跑出來 → K ↑</text><text x="580.0" y="823.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">   → 回溫前停補 K、先測一次</text><text x="580.0" y="855.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">❤️ 周邊血管擴張 → BP ↓、補液</text><text x="580.0" y="887.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">🍬 Insulin 敏感度回來 → glucose ↓</text><text x="580.0" y="919.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">寒顫會再出現（35–37 °C）</text><text x="580.0" y="951.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">藥物代謝慢慢恢復</text><rect x="841.0" y="695.0" width="263.0" height="350.0" fill="#f0fdf4" stroke="#16a34a" stroke-width="2" rx="10" opacity="1"/><rect x="841.0" y="695.0" width="263.0" height="38.0" fill="#16a34a" stroke="#16a34a" stroke-width="1" rx="10" opacity="1"/><rect x="841.0" y="723.0" width="263.0" height="10.0" fill="#16a34a" stroke="#16a34a" stroke-width="1" rx="0" opacity="1"/><text x="972.5" y="720.0" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="bold"  style="fill:#ffffff">④ 常溫＋預防發燒（到 72 h）</text><text x="853.0" y="759.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">裝置設 ≤ 37.5 °C</text><text x="853.0" y="791.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">反彈發燒很常見：> 37.7 → 立刻壓</text><text x="853.0" y="823.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">   ＋找感染（痰、血、尿培養）</text><text x="853.0" y="855.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">不常規預防性抗生素</text><text x="853.0" y="887.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">逐步減鎮靜，每天停鎮靜評估</text><text x="853.0" y="919.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">不做預防性抗癲癇藥</text><rect x="1114.0" y="695.0" width="263.0" height="350.0" fill="#faf5ff" stroke="#7c3aed" stroke-width="2" rx="10" opacity="1"/><rect x="1114.0" y="695.0" width="263.0" height="38.0" fill="#7c3aed" stroke="#7c3aed" stroke-width="1" rx="10" opacity="1"/><rect x="1114.0" y="723.0" width="263.0" height="10.0" fill="#7c3aed" stroke="#7c3aed" stroke-width="1" rx="0" opacity="1"/><text x="1245.5" y="720.0" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="bold"  style="fill:#ffffff">⑤ 神經預後（≥ 72 h）</text><text x="1126.0" y="759.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">前提：常溫＋鎮靜停夠久</text><text x="1126.0" y="791.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">（低溫讓藥物清除變慢）</text><text x="1126.0" y="823.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">Multimodal：≥ 2 項一致</text><text x="1126.0" y="855.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">瞳孔／角膜反射、EEG、SSEP、</text><text x="1126.0" y="887.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">NSE、CT 或 MRI</text><text x="1126.0" y="919.0" font-size="13.5" fill="#111827" text-anchor="start" font-weight="normal"  style="fill:#111827">❌ 不靠單一檢查、不提早下結論</text><text x="700.0" y="1083.0" font-size="14" fill="#111827" text-anchor="middle" font-weight="bold"  style="fill:#111827">🧭 三個時間數字別搞混：24 h＝在目標溫度停留多久｜36 h＝AHA 控溫總時長下限｜72 h＝TTM 試驗全程與 ERC 預防發燒上限、最早預後時間</text></svg>
</div>

（自製；三條曲線依 TTM、TTM2、BOX 試驗流程與 AHA 2025、ERC-ESICM 2025 建議繪製，時間點為示意。手機可左右滑動）　[[critical-care/ttm-timeline.png|📥 下載高解析 PNG（教學用）]]

### 🧭 24／36／72 小時：三個數字講的是不同的東西

| 數字 | 指的是什麼 | 出處 |
| --- | --- | --- |
| **24 h** | 在**目標溫度**停留的時間，**從到溫起算** | 原書；HACA（32–34 °C 24 h）；TTM、TTM2 低溫組維持到隨機分派後 28 h（約到溫後 24 h） |
| **36 h** | **控溫總時長的下限**：目標溫度期＋回溫＋之後的常溫控制，全部加起來 | 🆕 AHA 2025（2a）；依據 **BOX**：36 °C 24 h 後再控制在 37 °C 12 h（共 36 h）和共 72 h 結果相同 |
| **72 h** | **完整版**的全程：低溫 24 h → 慢慢回溫 → 常溫、預防發燒到 ROSC 後 72 h；也是最早做神經預後的時間點 | TTM、TTM2 都是全程 72 h；🆕 ERC-ESICM 2025 預防發燒 36–72 h；AHA 預後 ≥ 72 h |

> [!tip] 所以「到溫後 24 h → 回溫 → 總共 72 h」完全正確
> - 這就是 TTM、TTM2 的做法，也在 AHA（≥ 36 h）和 ERC（36–72 h）的範圍內
> - AHA 寫 36 h 是**最少要做到多久**，不是建議做 36 h 就停
> - 院內照 72 h 做最穩：回溫後 48–72 h 是**反彈發燒**最常出現的時候

### 🌡️ 常溫策略到底守幾度？

常溫策略守的是**上限 ≤ 37.5 °C**，不是把病人定在某個溫度；36.5–37.5 °C 都算達標（TTM2 把常溫定義為 36.5–37.7 °C）。

| 溫度 | 意義 | 該做什麼 |
| --- | --- | --- |
| ROSC 後 34–36 °C | 自發性輕度低溫 | **不要主動加溫**：裝置目標設**當下溫度或 36 °C（取較低者）**，維持 24 h 後再控制回溫；==回升 > 0.5 °C/h 要放慢==（AHA 2b） |
| 36.5–37.5 °C | 達標 | 持續監測核心溫度 |
| 37.6–37.7 °C | 快要發燒 | Acetaminophen、掀被、降低室溫 |
| **≥ 37.8 °C** | 發燒（TTM2 啟動門檻） | ==上回饋式裝置，設 37.5 °C==；同時找感染 |

| 裝置什麼時候上？ | 做法 | 依據 |
| --- | --- | --- |
| **A. 先不上** | 密切監測，用藥物與物理方式維持 ≤ 37.5 °C，到 37.8 °C 才上裝置（設 37.5 °C） | TTM2 常溫組 |
| **B. 一開始就上** | 病人已在 37 °C 上下 → 裝置設 ≤ 37.5 °C（很多單位設 37.0 °C 留緩衝）；**到院偏低（34–36 °C）→ 不要直接設 37 °C**（那就是主動加溫），改設當下溫度，或用回溫速率 ≤ 0.25 °C/h 慢慢升 | 院內常見做法（非試驗規定）；ILCOR：不要為了常溫而主動加溫 |

- 哪種較好目前沒有定論；STEPCARE 的 TEMP-CARE 正在比較「有裝置 vs 沒裝置」預防發燒
- 不論 A 或 B，**都要連續監測核心溫度到 72 h**

<div class="oncall">
<div class="oc-q"><span class="oc-n">3</span><div><span class="oc-qt">選策略：33 °C、36 °C 還是常溫？</span><small>🆕 AHA 2025、ERC-ESICM 2025</small></div></div>
<div class="oc-rx">
<div class="oc-rxh">🌡️ 選哪個策略（先看低溫禁忌 → 預設 36 °C → 少數才 33 °C）</div>
<div class="oc-rr"><div class="oc-k k-g">預設</div><div class="oc-if">沒有低溫禁忌的大部分病人</div><div class="oc-drug"><b>36 °C 固定目標</b>（回饋式裝置）：同時符合 AHA（32–37.5 °C）與 ERC（≤ 37.5 °C）；TTM 試驗與 33 °C 結果相同；寒顫、bradycardia、低血壓、凝血問題比 33 °C 少；離 37.7 °C 有緩衝，不容易發燒</div></div>
<div class="oc-rr"><div class="oc-k k-b">改選</div><div class="oc-if">有低溫相對禁忌：出血、外傷、凝血異常、ICH、難治性 shock、反覆 arrhythmia、sepsis 造成的 arrest</div><div class="oc-drug"><b>常溫 ≤ 37.5 °C</b>（TTM2 常溫組做法，死亡率與 33 °C 相同）；裝置隨時待命，<b>&gt; 37.7 °C 立刻壓</b></div></div>
<div class="oc-rr"><div class="oc-k k-a">少數考慮</div><div class="oc-if">腦傷風險很高（非電擊節律、no-flow／low-flow 很長）＋血行動力學穩定＋沒有出血或凝血問題</div><div class="oc-drug"><b>33 °C</b>：證據弱。HYPERION 正向，但 TTM2＋HYPERION 非電擊節律病人層級合併分析沒有差別；AHA 2025 只是 2b（不確定）</div></div>
<div class="oc-rr"><div class="oc-k k-g">方法</div><div class="oc-if">所有人</div><div class="oc-drug"><b>回饋式</b>表面或血管內裝置；冰袋只當起步；量<b>膀胱、食道或 PA 溫度</b>，誘導期 q15–30 min；到院已 34–35 °C 不要主動加溫，讓它慢慢回到目標</div></div>
<div class="oc-rr"><div class="oc-k k-r">不要</div><div class="oc-if">院前、急診、全程</div><div class="oc-drug">大量 <b>4 °C 食鹽水</b>快速灌注（AHA 3: No Benefit）；目標 <b>&lt; 32 °C</b>；選定後中途改來改去（AHA：選一個溫度<b>固定維持</b>）</div></div>
<div class="oc-rf"><b>一句話</b>：有低溫禁忌 → 常溫 ≤ 37.5 °C；沒有 → <b>預設 36 °C</b>；腦傷很重又很穩 → 才討論 33 °C。三者死亡率在大型試驗中相同，<b>守住、不要發燒</b>才是重點</div>
</div>

<div class="oc-q"><span class="oc-n">4</span><div><span class="oc-qt">維持期照護</span><small>原書；ERC-ESICM 2025</small></div></div>
<div class="oc-split three">
<div class="oc-box b"><span class="oc-ans">寒顫與鎮靜</span><br/>先 acetaminophen、皮膚保暖、Mg、opioid<br/>短效鎮靜（propofol、dex）<br/>不行才 <b>NMBA</b>（先鎮靜；通常 &lt; 48 h）</div>
<div class="oc-box a"><span class="oc-ans">檢驗與副作用</span><br/>Diuresis → <b>低 K、Mg、P</b>；回溫時 K 回升<br/>Pneumonia ↑（不常規預防性抗生素）<br/>Bradycardia、QTc ↑；凝血變差</div>
<div class="oc-box g"><span class="oc-ans">神經</span><br/><b>EEG</b>：seizure 20–25%<br/>有 seizure 才治療，<b>不做預防性</b><br/>藥物代謝變慢 → 預後評估延後</div>
</div>

<div class="oc-q"><span class="oc-n">5</span><div><span class="oc-qt">多久？怎麼結束？</span><small>原書；🆕 AHA 2025、ERC-ESICM 2025、ICECAP 2026</small></div></div>
<div class="oc-split three">
<div class="oc-box b"><span class="oc-ans">時間（見上方 24／36／72 h 表）</span><br/>目標溫度：到溫後 <b>24 h</b><br/>🆕 AHA：控溫<b>總時長 ≥ 36 h</b>（下限）<br/>完整版：<b>全程 72 h</b>（TTM、TTM2、ERC 上限）<br/>🆕 ICECAP：33 °C 延長到 6–48 h 沒有更好</div>
<div class="oc-box a"><span class="oc-ans">回溫</span><br/><b>0.25–0.5 °C/h</b><br/>主動、受控制（溫液體、加溫毯或裝置）<br/>注意高 K、低血壓</div>
<div class="oc-box g"><span class="oc-ans">之後</span><br/>反彈發燒常見（48–72 h）<br/>🆕 ERC-ESICM：<b>預防發燒 36–72 h</b><br/>神經預後：常溫、停鎮靜後 <b>≥ 72 h</b>、多模式</div>
</div>

<div class="oc-note">依 Hall's Principles of Critical Care 5th ed, Chapter 24 整理，自製；🆕＝AHA 2025、ERC-ESICM 2025、ICECAP 2026 已更新原書建議</div>
</div>

## 📚 原書深入

> [!info] 以下依原書 Chapter 24 的順序整理
> 上面的小白版是「怎麼做」；以下是「為什麼」：歷史、機轉、每個建議背後的試驗、其他疾病的證據。新版指引已用 🆕 標在對應段落。

## 1. 名詞與原書重點

- **Induced hypothermia**：刻意把體溫降低
- 最佳深度一直有爭議 → 改用 **TTM**：不管目標幾度，只要是**為了治療而控制體溫**都算
- 原書 Key points：
  - TTM 能**降低 cardiac arrest 後的死亡率**
  - 指引建議**大多數** ROSC 後病人做 TTM（OHCA 與 IHCA）
  - 兩個歐洲 RCT 顯示**積極避免發燒**可能就足夠
  - MI、stroke 可能有好處，但證據不足
  - 機轉是多面向的，仍在研究
- 原書共識：**越早開始越好**，至少維持 **12–24 h**

> [!info] 🆕 新版用詞（ERC-ESICM 2022 起、ILCOR）
> - 國際指引改用 **temperature control**，只有提到 TTM 試驗時才用 TTM
> - 反映「重點是控制、避免發燒」，不是一定要低溫

## 2. 低溫治療的歷史

- **Hippocrates**：用雪包住出血的病人
- **Baron Larrey**（拿破崙軍醫，1814）：留在雪地的傷兵比蓋毯子、喝熱飲的存活較好
- **1939 年 Fay**：第一個報告用在**轉移性癌症**（止痛、抑制腫瘤）
- **Bigelow**：用在**心臟手術**保護大腦
- 早期 cardiac arrest 病例（30–34 °C）：12 位冷卻者存活 50% vs 7 位常溫者 14%；但副作用的報告讓熱度下降
- **Peter Safar**（Pittsburgh）：VF 狗模型證明輕中度低溫改善結果；提出 **suspended animation**：在暫時救不回的心跳停止時保存身體，爭取時間轉送、修復，再延遲復甦
- 研究過的疾病：TBI、status epilepticus、arrhythmia、sepsis、MI、stroke、cardiac arrest

## 3. 低溫保護的機轉

### Reperfusion injury 與低溫的作用點（Figure 24-1）

<div class="orig-fig" data-src="重症醫學/ttm-originals/figure-01.png" data-label="Figure 24-1"></div>

```mermaid
flowchart LR
  A["Ischemia"] --> B["Hypoxia"] --> C["Reperfusion"]
  C --> D["ROS 產生"]
  C --> E["發炎連鎖反應"]
  C --> F["粒線體失能"]
  H["❄️ 低溫"] -. 減輕 .-> D
  H -. 減輕 .-> E
  H -. 減輕 .-> F
  D --> G["低血壓<br/>Apoptosis<br/>器官衰竭"]
  E --> G
  F --> G
  style H fill:#dbeafe,stroke:#2563eb
  style G fill:#fee2e2,stroke:#dc2626
```

（依原圖內容重新繪製）

- 機轉了解不多，大多來自 **stroke、MI 的 ischemia-reperfusion（IR）模型**；可能多種機轉同時作用、互相重疊

### 生理變化

- **腦部耗氧**：冰水浸泡的狗，每降 **1 °C** 少約 **7%**
- 改善缺血後腦血流異常、**減少腦水腫**、**保護 blood-brain barrier**（減少有毒代謝物進入腦）

### 訊號與生化

- 低溫影響 **immediate early genes**、c-Jun N-terminal kinase、**BDNF**（33 °C 時增加）
- 減少 arachidonic acid 代謝、**NO** 產生
- 較可能直接相關的：**減慢 ATP 耗竭**、**減少 ROS**

### Apoptosis

- Reperfusion 會啟動 apoptosis：心跳停止後死亡的病人，腦部 **caspase 3** 上升
- 32 °C 抑制 fodrin（細胞骨架蛋白）被切割
- Apoptosis 需要合成蛋白、酵素作用 → 低溫可能抑制；仍需更多研究

## 4. Cardiac arrest 的 TTM

### 心跳停止後死在哪裡（Figure 24-2）

<div class="orig-fig" data-src="重症醫學/ttm-originals/figure-02.png" data-label="Figure 24-2"></div>

```mermaid
flowchart LR
  A["心跳停止"] -->|"CPR、電擊<br/>大量死亡"| B["ROSC"]
  B -->|"ROSC 後仍持續死亡<br/>（reperfusion injury）"| C["出院"]
  B -.->|"低溫治療<br/>減少這段的死亡"| D["較多人存活出院"]
  style B fill:#fef3c7,stroke:#d97706
  style D fill:#dcfce7,stroke:#16a34a
```

（依原圖內容重新繪製：存活曲線在急救時大幅下降，ROSC 後仍持續下降；低溫治療組 ROSC 後下降較少）

- 美國每年 **> 350,000** 人 cardiac arrest、**≥ 300,000** 人死亡
- **OHCA 存活出院 < 20%**
- **IHCA**：初始存活 25% 到 > 50%，但存活出院只有 **5–22%** → 很多人死在 **ROSC 之後**
- ROSC 後可高達 **75%** 的人仍死亡；arrest 只要 **5 分鐘**就會有明顯 IR injury
- TTM 是 ROSC 後**少數有證據**的治療

### TTM 可以用在三個時期（Figure 24-3）

<div class="orig-fig" data-src="重症醫學/ttm-originals/figure-03.png" data-label="Figure 24-3"></div>

| 時期 | 血流狀態 | 實際可行性 |
| --- | --- | --- |
| ① **Prearrest**（停止前） | 正常 | 只有**心臟手術**能做（心跳是被刻意停止的） |
| ② **Intra-arrest**（CPR 中） | No-flow → CPR 的 low-flow | 理論上可撐到 bypass、**eCPR**；但低流量時很難降溫，證據少 |
| ③ **Postarrest**（ROSC 後） | 恢復血流 | **最可行、證據最多**；用溫控裝置在仍無反應的病人 |

（依原圖內容重新整理）

- 32–34 °C 的設計：保護神經，又不至於冷到出現**心律不整、凝血異常、感染**
- 試驗中 ROSC 後要 **4–8 h** 才到目標溫度，仍有保護作用

### HACA 試驗的溫度曲線（Figure 24-4）

<div class="orig-fig" data-src="重症醫學/ttm-originals/figure-04.png" data-label="Figure 24-4"></div>

```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#dc2626, #2563eb"}}}}%%
xychart-beta
  title "HACA：膀胱溫度（°C）vs 復甦後時間（h）"
  x-axis "復甦後時間（h）" [1, 2, 3, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48]
  y-axis "膀胱溫度（°C）" 32 --> 39
  line [35.7, 35.8, 36.1, 36.2, 37.0, 37.5, 37.6, 37.5, 37.6, 37.7, 37.8, 37.8, 37.8, 37.8, 37.9]
  line [35.7, 35.5, 35.3, 35.1, 33.6, 33.1, 33.2, 33.0, 33.1, 33.4, 34.6, 36.0, 37.1, 37.6, 37.8]
```

（依原圖讀值重新繪製，數值為近似；🔴 紅線＝常溫組 n = 124，🔵 藍線＝低溫組 n = 123）

- 用**循環冷空氣毯**降溫；約 **8 h** 後才到 33 °C 附近，維持到 **24 h** 後回溫
- 常溫組體溫**一路升到約 37.8 °C**（＝很多人發燒）
- 結果：存活 **59% vs 45%**（原圖）

> [!tip] 這張圖藏著 TTM2 的伏筆
> 常溫組其實有**不少發燒**；後來的 TTM2 把對照組改成「**常溫＋積極預防發燒**」，33 °C 就沒有優勢了

### 關鍵試驗

| 試驗 | 族群 | 比較 | 結果 |
| --- | --- | --- | --- |
| **HACA**（NEJM 2002） | 目擊 VF／pulseless VT OHCA | 32–34 °C 24 h vs 常溫 | 6 個月好神經結果 **55% vs 39%**；死亡 **41% vs 55%** |
| **Bernard**（NEJM 2002） | VF OHCA | 33 °C 12 h vs 常溫 | 好結果出院 **49% vs 26%** |
| **TTM**（NEJM 2013） | OHCA，任何節律 | **33 vs 36 °C** | 死亡 **50% vs 48%**，無差 |
| **HYPERION**（NEJM 2019） | **非電擊節律**（OHCA、IHCA） | 33 vs 37 °C | 90 天好神經結果 **10.2% vs 5.7%**；死亡無差 |
| **TTM2**（NEJM 2021） | OHCA | **33 °C vs 常溫＋預防發燒**（≥ 37.8 °C 用裝置） | 6 個月死亡 **50% vs 48%**，無差 |

- 原書對 TTM2 外推性的保留：
  1. 整體存活率很高
  2. **目擊 > 90%**、**旁人 CPR > 80%**
  3. **STEMI** 比例高
  - → 腦傷風險較高的病人可能仍適合 33 °C；有研究顯示**情況較差者 33 °C 較好、較輕者較高溫度較好**
  - 還沒有依**疾病嚴重度**分組的 RCT

### 📑 TTM（2013）vs TTM2（2021）原文精讀比較

> [!info] 為什麼這兩篇最重要
> - 2002 年 HACA、Bernard 讓 32–34 °C 成為常規，但對照組**沒有控溫、很多人發燒**
> - **TTM** 問：好處是來自低溫，還是來自**不發燒**？→ 33 vs 36 °C
> - **TTM2** 再往前一步：33 °C vs **只預防發燒的常溫** → 結果直接改寫了 2021 年之後的指引
> - 兩篇是同一個研究團隊（Nielsen、Friberg，瑞典 Lund），設計一脈相承

| | **TTM**（NEJM 2013） | **TTM2**（NEJM 2021） |
| --- | --- | --- |
| **問題** | 33 °C 有沒有比 36 °C 好？（兩組都預防發燒） | 33 °C 有沒有比**常溫＋早期治療發燒**好？ |
| **規模** | 36 個 ICU（歐洲、澳洲），n = 950（分析 939） | 國際多中心（歐洲、澳洲、紐西蘭、美國），n = 1,900（ITT 1,861） |
| **族群** | OHCA、推定心因性、**任何節律**；GCS < 8 | OHCA、推定**心因性或原因不明**、任何節律；**不能 obey command**（FOUR motor < 4）且對痛無語言反應 |
| **主要排除** | ROSC 到篩選 > 240 min；**沒目擊＋asystole**；ICH 或 stroke；體溫 < 30 °C | ROSC 到篩選 > 180 min；**沒目擊＋asystole**；有照護限制（DNR 等） |
| **低溫組** | 33 °C；隨機分派後 **28 h** 開始回溫，**0.5 °C/h** 回到 37 °C | 33 °C（中位數 **3 h** 到 34 °C）；**28 h** 開始回溫，**⅓ °C/h** 回到 37 °C |
| **對照組** | **36 °C**，同樣 28 h 後 0.5 °C/h 回到 37 °C | **常溫：≤ 37.5 °C**；先用藥物與保守方法，**≥ 37.8 °C 才上裝置（設 37.5 °C）**；**< 37.8 °C 不主動加溫也不降溫** |
| **介入期** | **36 h**（從隨機分派起算）；之後昏迷者 **< 37.5 °C 到 arrest 後 72 h** | **40 h**；之後昏迷者 **36.5–37.7 °C 到隨機分派後 72 h** |
| **裝置使用** | 兩組都用：表面 76%、血管內 24% | 低溫組 **95%** vs 常溫組 **46%** |
| **鎮靜** | 兩組強制鎮靜到 36 h | 兩組強制鎮靜到 40 h |
| **神經預後** | 介入結束後 **72 h**，由不知分組的醫師評估 | 隨機分派後 **≥ 96 h**，由不知分組的醫師評估 |
| **基線特徵** | 目擊 89–90%、旁人 CPR 73%、**可電擊節律約 80%**、ROSC 中位數 25 min、到院 35.2–35.3 °C、STEMI 約 40%、shock 14–15% | 目擊 91–92%、旁人 CPR 78–82%、**可電擊節律 72–75%**、ROSC 中位數 25 min、到院 35.3–35.4 °C、STEMI 約 40%、shock 28–30% |
| **主要結果** | 試驗結束時死亡 **50% vs 48%**，HR 1.06（0.89–1.28），P = 0.51 | 6 個月死亡 **50% vs 48%**，RR 1.04（0.94–1.14），P = 0.37 |
| **神經功能** | 180 天 CPC 3–5：54% vs 52%；mRS 4–6：52% vs 52% | 6 個月 mRS 4–6：**55% vs 55%**；生活品質（EQ-5D）相同 |
| **次族群** | 6 個預設次族群一致，都沒差 | 性別、年齡、ROSC 時間、**初始節律（含非電擊）**、shock 都沒差 |
| **副作用** | 嚴重不良事件 93% vs 90%（P = 0.09）；**低血鉀 19% vs 13%** | **造成血行動力學不穩的心律不整 24% vs 16%**（RR 1.45）；pneumonia（36% vs 35%）、sepsis、bleeding 沒差 |
| **作者自述限制** | ICU 團隊知道分組；沒有鎮靜、NMBA 的詳細資料；有國家要求事前同意，排除不少人 | **沒有「完全不控溫」組**；鎮靜、預後流程不一定代表日常照護；只收 OHCA 心因性或原因不明；降溫速度比真實世界快 |
| **一句話結論** | 33 °C **沒有比 36 °C 好**，也沒有比較差 | 33 °C **沒有比常溫＋預防發燒好**，心律不整還比較多 |

> [!info] 🆕 2025 國際指引怎麼吸收這兩篇
> - **AHA 2025（Part 11）**
>   - 所有 ROSC 後**不能 obey command** 的成人，不論 OHCA 或 IHCA、不論節律，都要刻意控溫（1, B-R）→ 沿用兩篇「任何節律」的納入方式，再擴大到 IHCA
>   - 溫度 **32–37.5 °C** 選一個固定值（1, B-R）→ 下限來自 33 °C 組，上限來自 TTM2 常溫組
>   - 控溫**總時長 ≥ 36 h**（2a）；AHA 提到兩個大型 TTM 試驗都是**全程 72 h**
>   - 次族群用低溫或常溫哪個較好**仍不確定**（2b）；TTM2＋HYPERION 的非電擊節律病人層級合併分析也沒有差別
> - **ERC-ESICM 2025**
>   - 不再建議常規低溫，改成**主動預防發燒 ≤ 37.5 °C、持續 36–72 h** → 幾乎就是 TTM2 常溫組的做法
>   - ROSC 後已輕度低溫**不要主動加溫** → 對應 TTM2「< 37.8 °C 不主動加溫或降溫」
>   - 用回饋式裝置預防發燒

> [!tip] 💬 Comment：住院醫師該帶走什麼
> 1. **兩篇加起來的訊息**：TTM2 作者自己說，36 °C 可以視為常溫的下限，所以兩篇合起來代表**低溫比常溫有意義好處的可能性很低**
> 2. **真正有效的可能是「不發燒」**：TTM2 常溫組的溫度跟 HACA 的沒控溫組差不多，但有一半的人在發燒時被裝置壓下來；所以 TTM2 回答的是「低溫 vs 預防發燒」，**不是**「控溫 vs 不控溫」
> 3. **低溫的代價**：TTM 多了低血鉀，TTM2 多了血行動力學不穩的心律不整 → 這是「沒有好處時就選常溫或 36 °C」的實際理由
> 4. **外推要小心**：兩篇都是 **OHCA、心因性為主、目擊 > 90%、旁人 CPR 73–82%、可電擊節律 7–8 成**；IHCA、非心因性（例如窒息、溺水、中毒）、no-flow 很長的病人，試驗沒有好好回答
> 5. **兩篇的流程本身就是答案**：
>    - 「到溫後約 24 h → 回溫 → 預防發燒到 72 h」就是兩篇共同的骨架
>    - TTM2 常溫組「≥ 37.8 °C 才上裝置、設 37.5 °C、< 37.8 °C 不主動加溫」就是現在常溫策略的實際操作
> 6. **還沒有答案的問題**：
>    - 腦傷較重的人 33 °C 會不會有好處（依嚴重度分組的 RCT 還沒有）
>    - 裝置一開始就上 vs 發燒才上（STEPCARE 的 TEMP-CARE 正在比較）
>    - 33 °C 要冷多久（ICECAP：延長沒有更好）

### 原書的建議與做法

- 2020 ACLS：**OHCA 不論初始節律都建議 TTM**；IHCA **可考慮**（資料較少）
- 每個 ICU 要訂 **protocol**（誰負責、怎麼做、怎麼量體溫）
- Joint Commission 新標準（PC.02.01.20）：醫院要依國際指引建立復甦後照護流程

> [!info] 🆕 新版指引（2025 AHA Post–Cardiac Arrest Care）
> - **所有** ROSC 後**聽不懂口語指令**的成人，不論 arrest 地點與初始節律，都要**刻意、依 protocol 控溫**（1, B-R）
> - 溫度維持在 **32–37.5 °C**（1, B-R）
> - ==溫度控制至少 36 h==（2a, B-R）
> - 重症次族群用低溫或常溫哪個較好**仍不確定**（2b, B-NR）
> - ==院前常規快速灌注冷輸液：3: No Benefit==；其他院前降溫方法好處不明（2b）
> - 自發性低溫或低溫控制後回溫，避免 **> 0.5 °C/h** 的快速回溫（2b）

> [!info] 🆕 新版指引（ERC-ESICM 2025 Post-Resuscitation Care）
> - ROSC 後仍昏迷 → **主動預防發燒，目標 ≤ 37.5 °C**
> - ==昏迷者預防發燒 36–72 h==
> - ROSC 後已是輕度低溫（32–36 °C）→ **不要主動加溫**到常溫
> - 用**回饋式**、連續監測溫度的裝置
> - 院前**不要常規**大量冷 IV 輸液

### Table 24-1：考慮不做 TTM 的情況

<div class="orig-fig" data-src="重症醫學/ttm-originals/table-01.png" data-label="Table 24-1"></div>

| 類別 | 情況 |
| --- | --- |
| 時間 | ROSC 已超過 **12 h**（原表印作「12 hours since ROSC」） |
| 神經 | **GCS motor > 5**（已能聽指令）；**有其他原因**造成昏迷 |
| 病前狀態 | 病前認知極差（例如臥床、不能言語） |
| 病因 | **Sepsis** 造成的 arrest |
| 照護目標 | **DNR** |
| 出血 | **無法控制的出血**；**嚴重外傷**，尤其腹內（脾、肝撕裂傷） |

（依原表內容重新整理）**都不是絕對禁忌**，要逐案判斷

### 怎麼做

| 步驟 | 原書做法 |
| --- | --- |
| **誘導** | **越快越好**：血管內導管、體外降溫毯，起步甚至可用冰袋 |
| **量體溫** | **膀胱、食道、PA catheter**；沒有才用直腸；**q15–30 min** 直到穩定 |
| **維持** | 目標溫度 **24 h**，==從到達目標溫度開始算，不是開始降溫== |
| **目標** | 依 TTM2 前的文獻選 **33 或 36 °C**，或依 TTM2 **嚴格常溫 < 37.8 °C**；腦傷風險高 → **33 °C**（Callaway）；==避免 < 32 °C== |
| **鎮靜／NMBA** | 試驗中幾乎都用鎮靜和／或 NMBA；缺點：**神經學檢查看不到**、NMBA 長期 neuromyopathy（通常只需 < 48 h） |
| **Seizure** | 很常見（**20–25%**）→ 注意 **EEG** |
| **回溫** | **0.25–0.5 °C/h**，常需主動（溫的 IV 輸液、加溫毯） |
| **回溫後** | **反彈發燒**可持續 **48–72 h** → 控制在常溫、積極處理發燒 |

> [!info] 🆕 鎮靜與 seizure（ERC-ESICM 2025、AHA 2025）
> - 用**短效鎮靜劑**、每日中斷鎮靜；**不常規**用 NMBA（嚴重 ARDS 低血氧可考慮）
> - 聽不懂指令的人要儘快做 **EEG**（AHA 1）；**不做預防性抗癲癇藥**（AHA 3: No Benefit）
> - 第一線：**levetiracetam 或 valproate**＋鎮靜（ERC-ESICM）
> - 神經預後：常溫、停鎮靜後 **≥ 72 h** 綜合多模式（AHA 2a）

## 5. MI 的低溫治療

- 動物模型：**32–34 °C** 可縮小梗塞範圍（不論有沒有再灌流）
  - 豬 60 分鐘冠狀動脈阻塞，血管內導管降到 34 °C → 梗塞較小、CO 較好、微血管血流較好
- 人體：PCI 時冷到 34–35 °C、維持 3 h → 安全、**梗塞有變小的趨勢**；兩個 RCT 合併分析：前壁與下壁梗塞的相對縮小
- **沒有大型 RCT 證實好處 → 目前不建議**
- **COOL AMI EU** 提早停止：降溫**延誤了 PCI**
- EURO-ICE：冠狀動脈內選擇性低溫，進行中（原書寫作時）

> [!warning] 不要為了降溫延誤再灌流
> STEMI 的關鍵是**儘快 PCI**；任何延誤都抵銷可能的好處

## 6. Stroke 的低溫治療

- 道理和 cardiac arrest、MI 一樣：減少 reperfusion injury、延長腦組織能忍受缺血的時間
- 動物：**32–34 °C、> 24 h** 好處較一致；較短則不一致；可降低 **ICP**
- 人體：嚴重 **MCA stroke** 冷到 33–34 °C 可降 ICP；溶栓後冷到 32 °C ≥ 12 h → 功能結果**有變好趨勢但不顯著**
- **EuroHYP-1**（清醒病人系統性降溫）因收案太慢、經費、降溫困難**提早停止**
- **結論**：低溫還不能常規使用，但**==積極避免發燒是明確的==**：體溫稍高就和較嚴重 stroke、較高死亡率有關
  - Antipyretic＋強制空氣或降溫毯 → 足以把核心溫度維持在 **< 37 °C**

## 7. 其他適應症

| 疾病 | 原書內容 | 結論 |
| --- | --- | --- |
| **TBI** | 87 人研究：33–35 °C ≥ 72 h，1 年功能較好；較大 RCT（33 °C 48 h）6 個月無差，但受傷到達目標溫度 > 4 h（動物有效的延遲只有約 1 h）；**沒有 ICP 上升的人沒有好處**；電解質異常、pneumonia 增加 | 原書：沒有明確建議 |
| **Acute liver failure** | 高達 **50%** 死於 ICP 上升；32–33 °C 可讓等肝臟移植的人 **ICP 降 20–30 mmHg**；降低動脈 ammonia 與送到腦的 ammonia | 可能有用；cirrhosis 的 HE 仍未知 |
| **新生兒 HIE** | 豬模型：33–35 °C 早期降溫有效，**延遲 30 分鐘就沒效**；選擇性頭部降溫可行 | 見相關回顧 |
| **手術**（主動脈弓、心臟 bypass） | 預防而非治療；統合分析：stroke 有減少趨勢，但手術併發症與心肌損傷增加 | 好處有限 |

> [!info] 🆕 TBI 的後續證據與指引
> - **Eurotherm3235**（NEJM 2015）：ICP > 20 mmHg 時加做 32–35 °C 低溫 → **功能結果較差**
> - **POLAR**（JAMA 2018）：早期預防性低溫（33–35 °C）6 個月神經結果**沒有改善**
> - **Brain Trauma Foundation 第 4 版（2016）**：**不建議**早期、短期的預防性低溫（diffuse injury）
> - → TBI **不常規**低溫；但一樣**避免發燒**

> [!info] 🆕 Acute liver failure 的後續證據與指引
> - **RCT（Bernal 2016）**：預防性 34 °C **沒有減少 ICP 上升、沒有改善存活**
> - **EASL 2017**：輕度低溫只**考慮用於無法控制的 ICP 上升**，不是預防

> [!info] 🆕 Sepsis
> - **CASS**（2018）：septic shock＋呼吸衰竭冷到 32–34 °C → 死亡率沒有降低，提早停止 → **不應使用**
> - 和原書把「sepsis 造成的 arrest」列為排除條件一致

## 8. 低溫的風險

### 寒顫（Shivering）

- 誘導時**很常見**；**增加代謝與心肌耗氧** → 抵銷低溫的好處
- 藥物：**opioid**、**neuroleptic**；**meperidine＋buspirone** 有協同作用（已用在 MI 的血管內降溫）
- 非藥物：**中心降溫時把手腳蓋起來**（周邊與中心溫差可能是觸發點）

| 寒顫處理（依序加上去） | 例子 |
| --- | --- |
| 基本 | Acetaminophen、皮膚保暖（手腳、臉）、維持 Mg 正常 |
| 藥物 | Opioid（fentanyl；原書提到 meperidine＋buspirone）、dexmedetomidine |
| 加深鎮靜 | Propofol |
| 最後 | **NMBA**（先確認鎮靜足夠） |

（依原書與臨床常用 protocol 整理；實際依單位寒顫 protocol）

### 電解質

- 低溫造成機轉不明的 **diuresis** → **低 K、低 Mg、低 P**
- 降溫與回溫期間都要注意，必要時積極補充
- 臨床補充：低溫時 K 往細胞內走、回溫時跑出來 → 低溫期補 K 不要過頭

### 感染

- Stroke 病人低溫 → **pneumonia** 增加，和 cardiac arrest 試驗一致
- 不清楚是全身免疫抑制還是肺部特有（例如吸入）
- **Bacteremia、UTI 沒有明顯增加**
- 是否要**預防性抗生素**：未確定

### 心律不整

- 理論風險；**目標 > 32 °C** 的人體研究**沒有明顯心律不整**
- 誘導時 **QTc 可能延長**，但沒有和致命心律不整相關的報告
- 更深（< 32 °C）可能引起電氣異常 → 要更小心

## 9. 尚未解決的問題

### 深度

- 大多研究 **mild（34–36 °C）** 或 **moderate（30–34 °C）**；deep 只用在手術
- 不同疾病可能需要不同深度

### 時機

| 時機 | 現況 |
| --- | --- |
| **Preinsult** | 只有手術（缺血是可預期的） |
| **Intra-ischemia**（再灌流前） | 可行但研究少；**CPR 中降溫**很吸引人，兩個初步試驗結果不一，太晚可能沒效 |
| **Postreperfusion** | **最常用、最可行**；大型試驗證實低溫或至少避免發燒有好處 |

- 臨床上到目標溫度常要數小時；**動物資料：越早越好**；大型世代研究：**door-to-TTM 時間越短越好**

### 時長

- 臨床研究都至少 **12 h**，大多 **24 h**；動物 2–6 h 就有效
- 較短：好執行、副作用少；較長（48–72 h）：可能減少後續神經損傷
- 歐洲 RCT **24 vs 48 h**：無定論，48 h 組有變好趨勢（TTH48）
- 原書：NIH 的 **ICECAP** 進行中

> [!info] 🆕 新證據：ICECAP（JAMA 2026）
> - **1,158** 位昏迷 OHCA 病人，4 h 內到 **< 34 °C**、維持 **33 °C**，隨機分配冷卻時間（**6 到 72 h**；60、72 h 組在提早停止前沒有人被分到）
> - 90 天加權 mRS：**電擊與非電擊節律都沒有「越久越好」**；6 h 是最佳時長的機率約一半
> - 90 天死亡 **74.4%**（非電擊 81.3%、電擊 52.0%），各時長無差
> - 作者結論：**不應常規延長低溫時間**
> - 搭配 **BOX**（預防發燒 36 vs 72 h，HR 0.99）→ 延長低溫或延長預防發燒都**沒有額外好處**

### 其他問題

- 回溫要多快？
- 有沒有藥物可當輔助（加強效果或減少副作用）？已試過 barbiturate、benzodiazepine、吸入麻醉劑

## 10. 未來

- 不同疾病的最佳組合（深度、時機、時長、回溫速度）可能不同
  - 例如 cardiac arrest 病人可能因電解質問題不能太冷、需要更慢回溫
- **最一致的原則：越早降溫越好**
- 體外降溫毯要數小時；**血管內導管**較快，也可做局部降溫（stroke、MI）；院前**蒸發式降溫**試驗中
- Cardiac arrest 的**代謝期**（三期模型，見 Chapter 23）：電擊與藥物失敗時，快速降溫保護器官，橋接到 **cardiopulmonary bypass** 與控制性再灌流（suspended animation）

## Pearls & Pitfalls

> [!tip] Pearls
> - 到院已 34–36 °C：裝置目標設**當下溫度或 36 °C（取較低者）**，不要直接設 37 °C 把病人往上拉
> - 判斷要不要做：看 **M** 不看 **E**；睜眼、追視、localize 都不等於能 obey command
> - **24 h**（目標溫度）、**36 h**（AHA 總時長下限）、**72 h**（完整全程）講的是不同的東西
> - TTM 的核心是**避免發燒**：TTM、TTM2 中 33 °C 沒有比 36 °C 或常溫好
> - 維持期從**到達目標溫度**開始算
> - 33 °C 時 **sinus bradycardia 是正常的**，灌流好不用處理
> - 寒顫時裝置出水溫度會一直很低 → 先處理寒顫，不是調低設定
> - 低溫讓 midazolam、fentanyl 等**代謝變慢** → 醒得慢不等於腦傷；預後評估 **≥ 72 h、多模式**
> - 用 NMBA 時一定要有鎮靜，並接 **EEG**
> - Stroke、TBI 不常規低溫，但**一定要避免發燒**

> [!warning] Pitfalls
> - 院前或急診灌**大量冷食鹽水** → 再度心跳停止、肺水腫，沒有好處
> - 目標 **< 32 °C** → 心律不整、凝血異常風險
> - 回溫太快 → 高 K、低血壓；不要直接關機讓病人自己回溫
> - 低溫期 K 補太多 → 回溫時高 K
> - 回溫後放著不管 → **反彈發燒**抵銷前面的努力
> - 把 TTM 當成延誤 PCI 的理由（COOL AMI EU）
> - 太早（< 72 h）或靠單一檢查判斷預後

## 🎯 內專考點

> [!example] 出題規律
> 內專很少直接考 TTM 的操作細節，而是放在 **sudden cardiac death 的綜合題**裡考「IHCA 做目標性低溫**確定**能改善神經損傷」這類過度肯定的敘述；或給一位 **OHCA＋ECMO 復甦後體溫偏低**的病人，要你從 ROSC 後的檢查找出 arrest 的原因。TTM 的完整操作（適應症、溫度、時間）在**急診專科**考題較常見。

題號格式「年份-題號」，例如 113-006 ＝ 113 年第 6 題；可到 [內專刷題網站](http://imboard.dirty-wolf.com/) 依年份與題號查詢（網站每題沒有獨立網址）。

### Sudden cardiac death 的綜合敘述（含 TTM）

> [!note]- 113-006｜急性猝死的新知，哪一組正確（IHCA 低溫治療）
> **情境**：六個關於 sudden death 的敘述
>
> **問**：哪一組全部正確？
> - (1) < 35 歲猝死以從事劇烈競爭運動的男性較多 → 對
> - (2) 院內外猝死現在以 PEA、asystole 為多，VF 較少 → 對
> - (3) 心臟病人的 VPC、NSVT 最具猝死風險，但治療 VPC 沒有預防猝死的實證 → 對
> - (4) 急救存活以 asystole 最好、VF 最差 → 錯（**VF 預後最好**）
> - (5) 院外猝死多因 PE、主動脈病變、腦出血 → 錯（**仍以心臟病為主**）
> - (6) IHCA 急救後目標性低溫**確實**可改善神經損傷 → 錯
>
> **答**：**(A) (1)+(2)+(3)**
>
> **重點**：
> - 原書：IHCA 的 TTM 只是「**可考慮**」，資料遠少於 OHCA；TTM、TTM2 之後連 OHCA 的 33 °C 優勢都受到質疑 → 「確實可改善」太過肯定
> - 🆕 AHA 2025 雖然建議 IHCA 也要**刻意控溫（32–37.5 °C）**，但重點是**控溫、避免發燒**，不是證實低溫有效
> - VF 是可電擊節律，存活最好；asystole 最差

### ROSC 後找原因

> [!note]- 108-004｜OHCA 反覆 VT/VF、ECMO 復甦後，冠狀動脈正常 → 最可能原因
> **情境**：67 歲男性熬夜後突然倒地
> - 到院前與急診反覆 **VT/VF**，電擊多次、CPCR 約 56 分鐘，使用 amiodarone、lidocaine、MgSO₄，**50 分鐘內上 VA-ECMO**
> - 復甦後 **BT 35.4 °C**、HR 55、BP 125/68；心尖與 LLSB **Gr 3/6 systolic murmur**
> - 長期吸菸；過去有心臟病與心律不整用 propranolol
> - **冠狀動脈攝影：主幹與三分枝暢通**；echo：**IVS 約 3.3 cm**、LV 腔小、**mid-LV 壓力差**；ECG 高電位＋深倒 T
>
> **問**：OHCA 最可能的原因？（AMI／septic shock／DCM／HCM／Brugada）
>
> **答**：**Hypertrophic cardiomyopathy**
>
> **重點**：
> - 冠狀動脈正常 → 排除 AMI；troponin 上升可用長時間 CPR、電擊解釋
> - **BT 35.4 °C 是心跳停止後的低體溫，不是 sepsis 線索**；連結本篇：ROSC 後已經輕度低溫的人**不要主動加溫**
> - LV 腔小 → 不是 DCM；沒有 type 1 Brugada ECG
> - ROSC 後的固定動作：**12-lead ECG**、echo、必要時冠狀動脈攝影或 CT，同時開始控溫

### OHCA 存活之後

> [!note]- 107-018｜Anterior STEMI 後 LVEF 25%、OHCA 復甦清醒，何者不正確
> **情境**：前一題的 anterior STEMI 病人
> - 出院 3 個月 **LVEF 25%**、爬一層樓就胸悶喘
> - 2 週後 **OHCA**，到急診恢復生命徵象與**意識**
> - CMR **late gadolinium enhancement：subendocardial scar**
>
> **問**：何者**不正確**？
> - (A) Subendocardial scar 造成 VT／VF → 對
> - (B) 每天 amiodarone 200 mg 就可以回家 → **錯**
> - (C) 持續胸悶應做冠狀動脈攝影 → 對
> - (D) 應植入 ICD → 對
> - (E) 再發猝死機率高 → 對
>
> **答**：**(B)**
>
> **重點**：
> - 非可逆原因的 cardiac arrest 存活者 → **ICD secondary prevention**（AVID：ICD 優於抗心律不整藥）
> - 連結本篇：這位病人 ROSC 後**已恢復意識**（能聽指令）→ 不需要 TTM；昏迷者才需要溫度控制

### 模擬題

> [!question]- 模擬題 1（點開作答）
> 一位 62 歲男性 OHCA，初始節律 VF，旁人 CPR，18 分鐘後 ROSC。到急診插管，停鎮靜後 GCS E1VTM2，ECG 無 STEMI，MAP 72 mmHg，膀胱溫 35.4 °C。下列處置何者**最適當**？
>
> (A) 快速灌注 4 °C 生理食鹽水 2 L，儘快降到 33 °C
> (B) 用加溫毯先把體溫升到 37 °C，再決定要不要做 TTM
> (C) 使用回饋式控溫裝置，選定 32–37.5 °C 間的固定目標並維持至少 36 h，之後預防發燒到 72 h
> (D) 病人已低溫，不需要任何溫度控制
> (E) 給預防性 levetiracetam，並在 24 h 內決定是否撤除維生治療
>
> > [!success]- 答案與詳解
> > **答案：(C)**
> >
> > - ROSC 後聽不懂指令 → **刻意控溫**（AHA 2025：32–37.5 °C、至少 36 h；ERC-ESICM 2025：預防發燒 36–72 h）
> > - (A) 錯：大量冷輸液沒有好處，再度心跳停止與肺水腫較多（AHA 3: No Benefit）
> > - (B) 錯：已經輕度低溫的昏迷病人**不要主動加溫**到常溫
> > - (D) 錯：自發性低溫之後常會**反彈發燒**，仍要控溫
> > - (E) 錯：**不做預防性抗癲癇藥**；神經預後要在常溫、停鎮靜後 **≥ 72 h** 多模式判斷

> [!question]- 模擬題 2（點開作答）
> 下列關於目標溫度管理（TTM）的敘述，何者**錯誤**？
>
> (A) TTM2 試驗中，33 °C 與常溫加預防發燒的 6 個月死亡率相近
> (B) 維持期的時間從到達目標溫度開始計算
> (C) 低溫期間常因 diuresis 出現低血鉀、低血鎂、低血磷
> (D) 33 °C 時出現 HR 48 的 sinus bradycardia，即使血壓與灌流正常也應給 atropine
> (E) 回溫速度建議 0.25–0.5 °C/h，回溫後常見反彈發燒
>
> > [!success]- 答案與詳解
> > **答案：(D)**
> >
> > - 低溫下 **sinus bradycardia 是生理反應**，灌流好不用處理
> > - (A) 對：50% vs 48% → 好處主要來自避免發燒
> > - (B) 對：原書強調是「到溫後」24 h
> > - (C) 對：回溫時 K 又會跑出細胞，補 K 不要過頭
> > - (E) 對：反彈發燒可達 48–72 h，要持續控制在常溫

## 相關筆記

- [[critical-care/cerebrovascular/index|重症腦血管疾病]]（AIS 溶栓與取栓、ICH 血壓與反轉、SAH 的 nimodipine、低血鈉與血管痙攣）
- [[cardiology/resuscitation-aha-2025/cpr25-3-post-arrest-special|AHA 2025 ③ROSC 後照護與特殊情況]]（整個 ROSC 後照護、神經預後）
- [[cardiology/resuscitation-aha-2025/cpr25-2-adult-als|AHA 2025 ②成人 ALS]]
- [[critical-care/ccu-orientation/ccu-3-resuscitation|CCU：急救、ROSC 後照護與 ECPR]]
- [[critical-care/icu-sedation|ICU 止痛、鎮靜與肌肉鬆弛劑]]（寒顫時的鎮靜與 NMBA）
- [[neurology/seizure-management|Seizure 處置]]（ROSC 後 EEG、不做預防性抗癲癇藥）
- [[cardiology/acs-esc-2023/acs23-2-reperfusion-invasive|ACS：再灌流]]（ROSC 後何時做冠狀動脈攝影）
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-2-acute-longterm|心室心律不整：急性與長期處置]]（存活後的 ICD）
- [[critical-care/ards|ARDS]]（NMBA 的使用）
- [[critical-care/icu-seizures|ICU 的 Seizure 與 SE]]（心跳停止後的 SE、myoclonus、TELSTAR、ERC-ESICM 2025）

## 參考資料

- Abella BS. Chapter 24: Targeted Temperature Management. In: Schmidt GA, Kress JP, Douglas IS, eds. *Hall, Schmidt and Wood's Principles of Critical Care*. 5th ed. McGraw Hill; 2024.（參考資料庫：`重症醫學/TTM.pdf`）
- Hirsch KG, et al. Part 11: Post–Cardiac Arrest Care: 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. *Circulation*. 2025;152(16 Suppl 2):S673–S718.
- European Resuscitation Council, European Society of Intensive Care Medicine. ERC-ESICM guidelines 2025: post-resuscitation care. *Intensive Care Med*. 2025;51(12):2213–2288. doi:10.1007/s00134-025-08117-3
- Sandroni C, Nolan JP, Andersen LW, et al. ERC-ESICM guidelines on temperature control after cardiac arrest in adults. *Intensive Care Med*. 2022;48:261–269.
- Meurer WJ, Yeatts SD, Geocadin RG, et al. Duration of therapeutic hypothermia after out-of-hospital cardiac arrest: the ICECAP randomized clinical trial. *JAMA*. Published online August 5, 2026. doi:10.1001/jama.2026.10247
- Hypothermia after Cardiac Arrest Study Group. Mild therapeutic hypothermia to improve the neurologic outcome after cardiac arrest. *N Engl J Med*. 2002;346:549–556.
- Bernard SA, Gray TW, Buist MD, et al. Treatment of comatose survivors of out-of-hospital cardiac arrest with induced hypothermia. *N Engl J Med*. 2002;346:557–563.
- Nielsen N, Wetterslev J, Cronberg T, et al. Targeted temperature management at 33°C versus 36°C after cardiac arrest. *N Engl J Med*. 2013;369:2197–2206. doi:10.1056/NEJMoa1310519（全文由 Young 提供）
- Lascarrou JB, Merdji H, Le Gouge A, et al. Targeted temperature management for cardiac arrest with nonshockable rhythm (HYPERION). *N Engl J Med*. 2019;381:2327–2337.
- Dankiewicz J, Cronberg T, Lilja G, et al. Hypothermia versus normothermia after out-of-hospital cardiac arrest (TTM2). *N Engl J Med*. 2021;384:2283–2294. doi:10.1056/NEJMoa2100591（全文由 Young 提供）
- Kirkegaard H, Søreide E, de Haas I, et al. Targeted temperature management for 48 vs 24 hours and neurologic outcome after out-of-hospital cardiac arrest (TTH48). *JAMA*. 2017;318:341–350.
- Hassager C, Schmidt H, Møller JE, et al. Duration of device-based fever prevention after cardiac arrest (BOX). *N Engl J Med*. 2023;388:888–897.
- TEMP-CARE（STEPCARE 試驗的溫度部分）study protocol: Fever management with or without a temperature control device after out-of-hospital cardiac arrest and resuscitation. *Acta Anaesthesiol Scand*. 2025;69(5):e70034.
- ILCOR. Temperature control after cardiac arrest: Evidence-to-Decision（含 TTM2 常溫組裝置設定）. 2022.
- Kim F, Nichol G, Maynard C, et al. Effect of prehospital induction of mild hypothermia on survival and neurological status among adults with cardiac arrest. *JAMA*. 2014;311:45–52.
- Andrews PJD, Sinclair HL, Rodriguez A, et al. Hypothermia for intracranial hypertension after traumatic brain injury (Eurotherm3235). *N Engl J Med*. 2015;373:2403–2412.
- Cooper DJ, Nichol AD, Bailey M, et al. Effect of early sustained prophylactic hypothermia on neurologic outcomes among patients with severe traumatic brain injury (POLAR). *JAMA*. 2018;320:2211–2220.
- Carney N, Totten AM, O'Reilly C, et al. Guidelines for the management of severe traumatic brain injury, fourth edition. *Neurosurgery*. 2017;80:6–15.
- Bernal W, Murphy N, Brown S, et al. A multicentre randomized controlled trial of moderate hypothermia to prevent intracranial hypertension in acute liver failure. *J Hepatol*. 2016;65:273–279.
- European Association for the Study of the Liver. EASL Clinical Practical Guidelines on the management of acute (fulminant) liver failure. *J Hepatol*. 2017;66:1047–1081.
- Itenov TS, Johansen ME, Bestle M, et al. Induced hypothermia in patients with septic shock and respiratory failure (CASS). *Lancet Respir Med*. 2018;6:183–192.
- 內專考題：[內專刷題網站](http://imboard.dirty-wolf.com/)（113-006、108-004、107-018）
