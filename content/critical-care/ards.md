---
title: 急性呼吸窘迫症候群 Acute Respiratory Distress Syndrome (ARDS)
aliases:
  - ARDS
  - Acute Respiratory Distress Syndrome
  - 急性呼吸窘迫症候群
  - 肺保護通氣
  - Lung-protective ventilation
  - Prone positioning
  - 俯臥通氣
  - PC mode 肺保護通氣
  - Pressure control ARDS
tags:
  - 重症
  - 胸腔
  - 呼吸器
  - ARDS
---

> [!abstract] 一句話重點
> - ARDS＝**急性**（誘發事件後 1 週內）＋**雙側陰影**＋**非心因性肺水腫**造成的低血氧；本質是 **alveolar–capillary barrier 通透性增加**
> - 2024 **Global Definition** 把門打開：**HFNO ≥ 30 L/min 未插管**、**SpO2/FiO2 ≤ 315**、**肺超音波 B-lines** 都能診斷
> - 治療兩大支柱沒變：**找出並治療誘發原因**＋**避免 VILI 與 fluid overload**
> - **所有嚴重度都做**：**==Vt 6 mL/kg PBW＋Pplat ≤ 30 cmH2O==**、**==休克解除後維持中性到負的體液平衡==**
> - **P/F < 150**：**==早期俯臥，每次 ≥ 16 小時==**（PROSEVA，死亡率減半）；嚴重者**轉介 ECMO 中心**
> - **可考慮**：較高 PEEP、短期 NMBA（約 48 h，人機不同步／頑固低血氧）
> - **避免**：**持續高壓 recruitment maneuver**、**HFOV**；**iNO** 只在致命低血氧時短暫用
> - **研究中**（NEJM 2026）：個人化 PEEP、類固醇（非 COVID）、新通氣模式；未插管病人的最佳支持方式也沒有答案
> - 床邊個人化：**ΔP < 15**、ΔP 高先排除 **airway closure** 與**過度膨脹**再降 Vt；**不要只看氧合調 PEEP**
> - **🫁 本院 ICU 用 PC mode**：你設的是**壓力**，Vt 是結果 → **==調 Pinsp（PEEP 以上的吸氣壓）讓 exhaled Vt ≈ 6 mL/kg PBW==**；每次看病人都看 **exhaled Vt**，並設好 **Vt 上限警報**；被動病人吸氣末流速歸零時 **ΔP ≈ Pinsp**
> - 未來：依 **biologic／physiologic／radiologic subphenotype** 分流治療

> [!info] 這篇的來源與讀法
> - **主要依據**：Calfee & McAuley, *NEJM* 2026 review（參考資料庫 `重症醫學/ARDS NEJM 2026.pdf`）
> - **老師補充的 7 篇 2026 回顧**融入各段，段落標題旁標出出處：床邊生理個人化（Wongtirawit, ICM）、俯臥（Ehrmann/Guérin, ICM）、輔助治療時間軸（Munshi/Rubenfeld/Wunsch, ICM）、類固醇（Daoud/Villar/Annane, ICM）、創傷 ARDS（Lassola/Bellani, ICM）、肺水腫（Schippers, *Crit Care*）
> - 說法不同時以 NEJM 為準，另列其他回顧的觀點（例如類固醇）
> - **呼吸器新手先讀「🔰 呼吸器小白先讀這段」**，再看總綱與「🧪 實戰演練」；細節在後面各節
> - **🫁 PC mode 版**（2026-12 更新）：原文的教學多用 VC 描述（ARDSNet 也是在 VC 下做的）。本院 ICU 只用 **PC mode**，所以小白段、總綱、實戰演練都改成 **PC 的操作方式**；需要 VC 才能做的測量（低流速找 AOP、stress index）另外標出 **PC 的替代做法**

## 🔰 呼吸器小白先讀這段

> [!info] 這段在做什麼
> 下面的總綱是「值班決策卡」，假設你已經看得懂呼吸器螢幕。這段先把**最基本的觀念與數字**講清楚：看完你應該能回答三個問題：
> 1. ARDS 的肺為什麼要「小口、低壓、留一點底壓」？
> 2. 螢幕上哪些數字是**我設的**、哪些是**機器量到的**？
> 3. 血氣出來後，**哪個問題該調哪個旋鈕**？

### 一個比喻：ARDS 的肺是一塊「只剩小孩大小的濕海綿」

- 正常肺像兩個大氣球，很好吹
- ARDS 時，肺泡被發炎的**蛋白質水腫液**灌滿（不是心臟衰竭的那種水，是血管「漏」出來的）：
  - **下面（背側）的肺泡被水和重量壓扁**，完全不能用
  - **上面（腹側）剩下一小塊還能通氣**，大小可能只像小孩的肺 → 叫 **baby lung**
- 所以：
  - 你以為在吹一個大人的肺，其實是在吹一個**小孩的肺** → 一口氣太大，就把這塊僅存的好肺**撐破**（volutrauma、barotrauma）
  - 被壓扁的肺泡如果每一口都「打開 → 塌掉 → 打開」，像反覆撕開黏住的塑膠袋 → 也會受傷（atelectrauma）
  - 這些傷會放出發炎物質跑到全身 → 多重器官衰竭（biotrauma）；**多數 ARDS 病人是死於多重器官衰竭，不是單純缺氧**
- **這就是肺保護通氣的三個原則**：

| 原則 | 對應的設定 | 白話 |
| --- | --- | --- |
| **小口** | **Vt 6 mL/kg PBW** | 用小孩肺的量去吹，不要撐破 |
| **低壓** | **Pplat ≤ 30、ΔP < 15** | 肺泡裡的壓力不要太高 |
| **留底壓** | **PEEP** | 吐完氣後不要放到 0，留一點壓力撐住肺泡，不讓它每口都塌掉 |

- 代價：小口氣會讓 **CO2 排得比較少** → 我們**接受 CO2 偏高**（permissive hypercapnia），只要 **pH 不要低於 7.20–7.25**

### 先搞懂 PC mode：我設壓力，Vt 是「結果」

> [!important] 一句話分清楚 VC 和 PC
> - **VC**：我決定**每口多少量**（Vt），壓力是結果 → 肺變硬時**壓力警報會叫**
> - **PC（本院）**：我決定**每口推多大的壓力、推多久**（Pinsp、Ti），**Vt 是結果** → 肺變硬時**壓力不會變，Vt 會悄悄變小**；肺變好或病人自己用力吸時，**Vt 會悄悄變大**
> - 兩種模式**沒有誰死亡率比較低**（Cochrane 2015、Rittayamai *Chest* 2015）；肺保護靠的是 **Vt 和 ΔP 的數字**，不是模式名稱
> - → 在 PC 下做肺保護，等於**用 Pinsp 去「瞄準」6 mL/kg PBW 的 Vt**，並且**每次都回頭看 exhaled Vt**

### 螢幕上的數字：哪些是我設的、哪些是量到的（PC mode）

| | 名稱 | 白話 | ARDS 的目標 |
| --- | --- | --- | --- |
| **我設的** | **Pinsp（吸氣壓力）** | 每口在 PEEP 之上**再多推多少壓力**；這個數字**就是你設的 ΔP**（被動病人時） | 調到 **exhaled Vt ≈ 6 mL/kg PBW**；通常 **≤ 15**，且 **Pinsp ＋ PEEP ≤ 30** |
| | **Ti（吸氣時間）**或 I:E | 每口推壓力推**多久** | 約 **0.8–1.2 秒**；看流速波形：**吸氣末流速剛好回到 0**（見下方波形） |
| | **RR（呼吸速率）** | 每分鐘打幾口 | 調到 pH 可接受；上限約 **35**（RR 加太多會縮短吐氣時間 → auto-PEEP） |
| | **PEEP** | 吐完氣後留在肺裡的底壓 | 依 FiO2 對照表或 P/F 起步 |
| | **FiO2** | 吸入氧氣濃度 | 夠用就好（SpO2 92–96%） |
| | **Rise time**（壓力上升時間） | 壓力多快爬到設定值 | 一般用預設；病人「搶氣」時可縮短 |
| **機器量的** | **Exhaled Vt（Vte）** | 每口**實際吐出來**多少 mL＝**PC 最重要的監測值** | **≈ 6 mL/kg PBW**（4–8 之間） |
| | **MV（分鐘通氣量）** | Vt × RR | 突然下降 → 找原因（見下方表） |
| | **Ppeak** | PC 下**≈ 設定的 Pinsp ＋ PEEP**（壓力被機器鎖住） | 在 PC 下**幾乎不會變**，所以**不能靠壓力警報抓問題** |
| | **Pplat（高原壓）** | 按 **inspiratory hold** 的壓力＝**肺泡真正承受的壓力** | **≤ 30**；被動、吸氣末流速歸零時 **≈ Ppeak** |
| | **Total PEEP** | 按 **expiratory hold** 量到的底壓＝設定 PEEP＋auto-PEEP | 算 ΔP 用這個 |
| | **ΔP（driving pressure）** | **Pplat − total PEEP** | **< 15** |
| | **Compliance（順應性）** | **Vt ÷ ΔP**；PC 下最直覺：**同樣的 Pinsp，吹進去的 Vt 越少＝肺越硬** | ARDS 常很低 |

> [!warning] 不同廠牌的「Pinsp」定義不一樣
> - 有的呼吸器設定值是「**PEEP 以上**再加多少」（例如 PC above PEEP 15 → 總壓力＝15＋PEEP）
> - 有的是「**總壓力**」（例如 Pinsp 25、PEEP 10 → 只多推 15）
> - → **第一次用某台機器，先確認它是哪一種**（看螢幕上的 Ppeak，或問 RT）；本篇的 **Pinsp 一律指 PEEP 以上的壓力**

> [!tip] 兩個暫停按鈕在 PC 一樣能按，而且一樣重要
> - **Inspiratory hold**（吸氣末暫停）：讀**停住後 0.2–0.3 秒**的 Pplat
>   - 被動病人、吸氣末流速已歸零 → **Pplat ≈ Ppeak ≈ Pinsp＋PEEP** → 這時 **ΔP 直接 ≈ Pinsp**（前提：沒有 auto-PEEP）
>   - 吸氣末**流速還沒歸零**（Ti 太短、阻力高）→ 肺泡還沒充到設定壓力 → **真正的 ΔP 比 Pinsp 小**
>   - **病人自己用力吸** → hold 量到的 Pplat 可能**比 Ppeak 還高**（病人肌肉在幫忙撐）→ 真正的肺應力**比你設的大**
> - **Expiratory hold**（吐氣末暫停）：量 **total PEEP**；**PC 下 auto-PEEP 不會讓壓力升高，而是讓 ΔP 變小 → Vt 變少**，所以更容易被忽略

### 一張圖看懂 PC 的波形

<div style="max-width:640px;margin:1em auto;">
<svg viewBox="0 0 720 420" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:sans-serif;font-size:13px">
<rect x="0" y="0" width="720" height="420" fill="#f7f9fc" rx="10"/>
<text x="20" y="30" fill="#333" font-weight="bold">壓力（PC：機器鎖住壓力 → 方波）</text>
<line x1="60" y1="180" x2="700" y2="180" stroke="#555" stroke-width="1.5"/>
<line x1="60" y1="180" x2="60" y2="40" stroke="#555" stroke-width="1.5"/>
<line x1="60" y1="150" x2="700" y2="150" stroke="#999" stroke-dasharray="4 4"/>
<text x="560" y="143" fill="#2e6da4">PEEP（底壓）</text>
<polyline points="80,150 95,70 270,70 285,150 420,150 435,70 610,70 625,150 700,150" fill="none" stroke="#c0392b" stroke-width="3"/>
<text x="120" y="62" fill="#c0392b" font-weight="bold">Ppeak ≈ Pinsp ＋ PEEP（固定）</text>
<line x1="350" y1="70" x2="350" y2="150" stroke="#27ae60" stroke-width="2"/>
<line x1="340" y1="70" x2="360" y2="70" stroke="#27ae60"/>
<line x1="340" y1="150" x2="360" y2="150" stroke="#27ae60"/>
<text x="300" y="105" fill="#27ae60" font-weight="bold">Pinsp</text>
<text x="290" y="122" fill="#27ae60">≈ ΔP（被動時）</text>
<text x="100" y="172" fill="#555">← Ti（吸氣時間）→</text>
<text x="20" y="225" fill="#333" font-weight="bold">流速（PC：一開始很大，越吹越慢 → 遞減波）</text>
<line x1="60" y1="320" x2="700" y2="320" stroke="#555" stroke-width="1.5"/>
<line x1="60" y1="400" x2="60" y2="240" stroke="#555" stroke-width="1.5"/>
<text x="20" y="324" fill="#555">0</text>
<path d="M80,320 L85,250 Q170,300 270,320" fill="none" stroke="#2e86c1" stroke-width="3"/>
<path d="M285,320 L290,395 Q340,330 420,320" fill="none" stroke="#2e86c1" stroke-width="3"/>
<circle cx="270" cy="320" r="6" fill="none" stroke="#27ae60" stroke-width="2"/>
<text x="150" y="272" fill="#27ae60">吸氣末回到 0 ✅</text>
<text x="150" y="289" fill="#27ae60">→ Pplat ≈ Ppeak</text>
<circle cx="420" cy="320" r="6" fill="none" stroke="#27ae60" stroke-width="2"/>
<text x="300" y="412" fill="#27ae60">吐氣末回到 0 ✅ → 沒有 auto-PEEP</text>
<path d="M435,320 L440,250 Q520,285 610,300" fill="none" stroke="#e67e22" stroke-width="3" stroke-dasharray="6 4"/>
<line x1="610" y1="300" x2="625" y2="320" stroke="#e67e22" stroke-width="3" stroke-dasharray="6 4"/>
<circle cx="610" cy="300" r="6" fill="none" stroke="#e67e22" stroke-width="2"/>
<text x="470" y="355" fill="#e67e22">吸氣末還沒回到 0 ⚠️</text>
<text x="470" y="372" fill="#e67e22">→ Ti 太短或阻力高</text>
<text x="470" y="389" fill="#e67e22">→ 真正 ΔP ＜ Pinsp</text>
</svg>
</div>

（自製示意圖）

- **吸氣流速**：PC 一開始流速很大，肺越充越滿、壓力差越小 → 流速**越來越慢**；**吸氣末剛好回到 0** 代表 Ti 設得剛好
- **吐氣流速**：吐氣末**一定要回到 0**；沒回到 0 就送下一口 → **auto-PEEP**（PC 下表現為 Vt 下降，而不是壓力上升）

### PC 下的警訊：看 Vt，不是看壓力

| 看到什麼 | 代表什麼 | 怎麼分、常見原因 |
| --- | --- | --- |
| **Vt 突然變小**、MV 下降、CO2 上升 | 同樣壓力吹不進去 → **阻力變大**或**順應性變差** | **阻力**（痰、咬管、管子折到、bronchospasm）：吸氣流速**慢慢降、吸氣末還沒到 0**、吐氣流速拖很長<br/>**順應性**（ARDS 惡化、**pneumothorax**、插太深、肚子脹、去復張）：吸氣流速**很快就掉到 0**、整個 Vt 變小 |
| **Vt 突然變大** | 同樣壓力吹進更多氣 | **病人自己用力吸**（看 P0.1、ΔPocc、呼吸型態）、**肺變軟**（復張、抽完痰、翻身後）→ **降 Pinsp**，不然就是 volutrauma |
| **Inspired Vt ≫ exhaled Vt** | **漏氣** | cuff 漏、管子位置、bronchopleural fistula |
| **ΔP 高**（hold 量到的 Pplat − total PEEP ≥ 15） | 每口把肺撐開太多 | Pinsp 對這個 baby lung 太大、過度膨脹、airway closure（見總綱 4） |

> [!danger] PC 的兩個警報一定要設
> - **Vt 上限**：約 **8 mL/kg PBW**（病人自己用力吸或肺變軟時，Vt 會在你沒注意時衝高）
> - **Vt／MV 下限**：抓痰塞、管子問題、pneumothorax（PC 下**壓力警報不會叫**）

### Vt 一定要用「身高」算

- **PBW（predicted body weight）**：
  - 男：**50 ＋ 0.91 ×（身高 cm − 152.4）**
  - 女：**45.5 ＋ 0.91 ×（身高 cm − 152.4）**
- 為什麼不用實際體重？**肺的大小跟身高有關，跟胖瘦無關**。胖的人肺沒有比較大

| 病人 | PBW | Vt 6 mL/kg | 如果誤用實際體重 |
| --- | --- | --- | --- |
| 男，170 cm、80 kg | 50 ＋ 0.91 × 17.6 ≈ **66 kg** | **≈ 400 mL** | 80 × 6 = 480 mL（多了 20%） |
| 女，155 cm、80 kg | 45.5 ＋ 0.91 × 2.6 ≈ **48 kg** | **≈ 290 mL** | 80 × 6 = 480 mL（**多了快 70%**，等於 10 mL/kg） |

→ **==矮小、肥胖的女性最容易被打太大口==**（內專 107-037 的病人就是 150 cm、80 kg）

#### PC mode：怎麼「瞄準」目標 Vt

1. 先算 **目標 Vt ＝ 6 × PBW**（例：66 kg → 約 400 mL），寫在床頭或交班單
2. **Pinsp 從約 10–15 開始**（Pinsp ＋ PEEP ≤ 30），Ti 約 1 秒
3. 看幾口 **exhaled Vt**：
   - 太大 → **Pinsp 每次降 2**
   - 太小 → **Pinsp 每次加 2**，但 **Pinsp ＋ PEEP 不超過 30**、Pinsp 最好不超過 15
4. 調到 Vt ≈ 目標後，按 **inspiratory／expiratory hold** 確認 **Pplat、ΔP**
5. 💡 **為什麼 PC 下 Pinsp 就是「劑量」**：Vt ≈ Pinsp × compliance。肺越硬（compliance 越低），同樣的 Pinsp 吹進去越少 → **Pinsp 15 還吹不到 6 mL/kg，代表肺很硬，這時寧可接受較小的 Vt，也不要把 Pinsp 往上推**

### 血氣出來了：該調哪個旋鈕？（PC mode）

記住一個分工：

> [!important] 氧合 vs 通氣，是兩組不同的旋鈕
> - **氧合（PaO2、SpO2）**：調 **FiO2 和 PEEP**（兩個一起往上或往下）
> - **通氣（PaCO2、pH）**：調 **RR**（Vt 在 ARDS 幾乎鎖在 6，PC 下也就是**不要靠加 Pinsp 來排 CO2**）
> - ⚠️ **PC 特有**：**改 PEEP 時，如果 Pinsp 是「總壓力」型的機器，ΔP 會跟著變** → 加 PEEP 後 Vt 可能變小；改完 PEEP **一定回頭看 Vt**

| 問題 | 先做什麼（PC） | 注意 |
| --- | --- | --- |
| **SpO2 太低**（< 88–92%） | **FiO2 和 PEEP 一起往上加**（照下方對照表） | 先看 **Vt 有沒有突然變小**（痰、管子、pneumothorax）；P/F < 150 要想到**俯臥** |
| **SpO2 太高**（> 96%） | **先降 FiO2**（氧氣太多也有害），再慢慢降 PEEP | 目標 SpO2 92–96%（ARDSNet 原始目標 88–95%） |
| **pH < 7.30、PaCO2 高** | **加 RR**（上限約 35） | **pH ≥ 7.20–7.25 可以接受**；**不要為了排 CO2 把 Pinsp 加大**；RR 加了要看**吐氣流速還有沒有回到 0**（PC 下 auto-PEEP 會讓 Vt 偷偷變小，反而更排不掉 CO2） |
| **pH < 7.15** 且 RR 已 35 | 才可以加 Pinsp，讓 Vt 每次多約 1 mL/kg | 考慮 bicarbonate、找原因；**先確認 Vt 不是因為痰塞或 auto-PEEP 而變小** |
| **pH > 7.45、PaCO2 低** | **降 RR**；Vt 若 > 6 mL/kg PBW → **降 Pinsp** | 內專 113-034 就是這題（考題是 VC，PC 下對應的動作是降 Pinsp） |
| **Pplat > 30 或 ΔP ≥ 15** | **Pinsp 每次降約 2**（讓 Vt 每次少約 1 mL/kg，最低 4），**同時加 RR** | 先看總綱 4 的三步驟 |
| **Vt < 6 且 Pplat < 25** | Pinsp 每次加約 2，到 Vt = 6 或 Pplat 到 25–30 | — |
| **Vt 一直超標，但 Pinsp 已經很低** | **病人自己在用力吸** → 不是調 Pinsp 能解決 | 照總綱 9：先找原因（痛、發燒、酸中毒、低血氧），再加深鎮靜，最後 NMBA |

#### ARDSNet 低 PEEP／FiO2 對照表（初學者起步用）

| FiO2 | 0.3 | 0.4 | 0.4 | 0.5 | 0.5 | 0.6 | 0.7 | 0.7 | 0.7 | 0.8 | 0.9 | 0.9 | 0.9 | 1.0 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **PEEP** | 5 | 5 | 8 | 8 | 10 | 10 | 10 | 12 | 14 | 14 | 14 | 16 | 18 | 18–24 |

- 用法：氧合不夠 → **往右一格**（FiO2 或 PEEP 上調）；氧合太好 → **往左一格**
- 例：FiO2 0.85、PEEP 6 → 表上 FiO2 0.8–0.9 應配 **PEEP 14**，PEEP 明顯不夠（內專 112-033 就是這題）
- 這是「安全起點」，之後再依 ΔP、recruitability 個人化（總綱 6）

### 名詞小字典

| 名詞 | 白話 |
| --- | --- |
| **Pinsp**（PC above PEEP、ΔPinsp） | PC 下每口在 PEEP 之上多推的壓力；被動病人時 ≈ ΔP |
| **Ti** | 吸氣時間；PC 下決定壓力推多久 |
| **Exhaled Vt（Vte）** | 每口實際吐出的量；PC 下 Vt 是結果，要一直看它 |
| **P/F ratio** | PaO2 ÷ FiO2；**越低越嚴重**（≤ 300 輕、≤ 200 中、≤ 100 重） |
| **S/F ratio** | SpO2 ÷ FiO2；沒有動脈血時用（SpO2 要 ≤ 97% 才準） |
| **Recruitment／recruitability** | 把塌掉的肺泡重新打開／這個肺「能不能」被打開 |
| **Overdistension（過度膨脹）** | 已經打開的肺被吹得太大 |
| **Airway closure** | 小氣道在低壓時整個關起來，PEEP 太低時氣根本進不去那區 |
| **AOP** | 讓關起來的氣道重新打開所需的壓力 |
| **Auto-PEEP（intrinsic PEEP）** | 氣還沒吐完下一口就來了，留在肺裡的額外壓力 |
| **Dyssynchrony（人機不同步）** | 病人自己的呼吸和機器打架 |
| **P0.1** | 吸氣開始 0.1 秒的壓力降幅＝病人**呼吸驅動**有多強 |
| **ΔPocc** | 吐氣末關住時，病人用力吸造成的壓力降幅＝病人**吸氣努力**有多大 |
| **PSILI** | 病人自己太用力吸氣造成的肺損傷（還沒插管時最常見） |
| **Prone** | 讓病人趴著（俯臥） |
| **NMBA** | 肌肉鬆弛劑（cisatracurium），讓病人完全不會自己呼吸 |
| **VV-ECMO** | 葉克膜，在體外幫血液加氧、排 CO2，讓肺休息 |

## 🗺️ 總綱：值班決策流程

<div class="oncall">
<div class="oc-start">急性低血氧＋雙側陰影（CXR、CT 或超音波 B-lines）→ 懷疑 ARDS</div>

<div class="oc-q"><span class="oc-n">1</span><div><span class="oc-qt">是 ARDS 嗎？原因是什麼？</span><small>ARDS 是症候群，誘發原因才是要治療的病</small></div></div>
<div class="oc-split">
<div class="oc-box b"><span class="oc-ans">確認與找原因</span><br/><b>1 週內</b>的誘發事件：<b>pneumonia、非肺部 sepsis、aspiration</b>（最常見）；trauma、輸血、pancreatitis<br/>P/F ≤ 300，或 <b>SpO2/FiO2 ≤ 315</b>（SpO2 要 ≤ 97%）<br/><b>心臟超音波</b>：排除隱藏的心因性肺水腫（兩者可並存，但低血氧主因要是非心因性）<br/>感染相關：<b>早期抗生素＋source control</b></div>
<div class="oc-box a"><span class="oc-ans">想想 ARDS mimics</span><br/><b>DAH</b>、<b>acute eosinophilic pneumonia</b>、acute interstitial pneumonia、<b>IPF acute exacerbation</b>、<b>COP</b><br/>找不到原因 → <b>bronchoscopy＋BAL</b>（感染、細胞分類：eosinophil ↑ → 想 AEP）<br/>仍不明 → 外科切片（少做，風險高、未證實改善預後）</div>
</div>

<div class="oc-foot">💡 <b>白話</b>：ARDS 不是一個病，而是「肺發炎、血管漏水，肺泡被水灌滿」的結果。真正要治的是背後的肺炎或敗血症；也要先用心臟超音波確定不是心衰竭造成的肺水腫。</div>

<div class="oc-q"><span class="oc-n">2</span><div><span class="oc-qt">還沒插管：怎麼撐？何時插？</span><small>沒有插管時機的試驗 → 權衡 PSILI 與插管風險</small></div></div>
<div class="oc-split three">
<div class="oc-box g"><span class="oc-ans">HFNO 或 NIV</span><br/><b>HFNO 不劣於 NIV</b>（RENOVATE）<br/>HFNO vs 一般氧氣：插管較少，死亡率相當<br/>兩者都常用</div>
<div class="oc-box b"><span class="oc-ans">清醒俯臥（APP）</span><br/>COVID：安全、降低插管或死亡<br/><b>每天 ≥ 8–10 小時</b>才有效（劑量反應）<br/>越早越好（HFNO 後 24 h 內）<br/>非 COVID：試驗進行中</div>
<div class="oc-box r"><span class="oc-ans">警訊：PSILI</span><br/>吸氣努力過大、Vt 過大、<b>pendelluft</b> → 自傷性肺損傷<br/>看 <b>ROX</b>、呼吸速率、耐受度<br/><b>創傷病人 ROX 閾值高很多</b>（8.5–14.4，不是 5）→ 別延誤插管</div>
</div>

<div class="oc-foot">💡 <b>白話</b>：病人自己很喘時，每一口用力吸都可能把受傷的肺扯得更傷（PSILI）。氧氣撐得住就撐，但越來越喘、ROX 越來越差時，拖太晚插管反而更糟。</div>

<div class="oc-q"><span class="oc-n">3</span><div><span class="oc-qt">剛插管：第一小時怎麼設？</span><small>指引給的是安全起點，下一步再個人化</small></div></div>
<div class="oc-rx">
<div class="oc-rxh">🫁 ARDS 呼吸器初始設定</div>
<div class="oc-rr"><div class="oc-k k-b">模式</div><div class="oc-if">本院 PC</div><div class="oc-drug"><b>PC（A/C）</b>：設 <b>Pinsp、Ti 約 1 秒、RR、PEEP、FiO2</b>｜Vt 是結果 → <b>每次看 exhaled Vt</b>｜設 <b>Vt 上限警報約 8 mL/kg PBW</b>、Vt／MV 下限警報｜病人強吸氣努力時 Vt 會失控（見 9）</div></div>
<div class="oc-rr"><div class="oc-k k-r">Vt</div><div class="oc-if">用 Pinsp 瞄準</div><div class="oc-drug">目標 <b>6 mL/kg PBW</b>（PBW：男 50＋0.91 ×〔身高 cm − 152.4〕；女 45.5＋0.91 ×〔身高 cm − 152.4〕），用<b>身高</b>算<br/><b>Pinsp 從 10–15 起</b>，每次 ±2 調到 exhaled Vt ≈ 目標；<b>Pinsp＋PEEP ≤ 30</b></div></div>
<div class="oc-rr"><div class="oc-k k-r">壓力</div><div class="oc-if">Pplat／ΔP</div><div class="oc-drug"><b>Pplat ≤ 30</b>（個人化目標 28–30）｜<b>ΔP（Pplat − total PEEP）&lt; 15</b>｜PC 被動病人、吸氣末流速歸零 → <b>ΔP ≈ Pinsp</b>，但仍要按 <b>inspiratory／expiratory hold</b> 確認（流速沒歸零、auto-PEEP、病人用力都會讓兩者不同）</div></div>
<div class="oc-rr"><div class="oc-k k-a">末壓</div><div class="oc-if">起點</div><div class="oc-drug">Low PEEP/FiO2 表，或依 P/F：<b>輕 5–10、中 10–15、重 &gt; 15</b>｜或 EXPRESS：往上加到 Pplat 28｜之後依 recruitability 調（見 6）</div></div>
<div class="oc-rr"><div class="oc-k k-g">O2</div><div class="oc-if">目標</div><div class="oc-drug"><b>SpO2 92–96%</b>（或 90–95%）；&gt; 97% 會掩蓋惡化</div></div>
<div class="oc-rr"><div class="oc-k k-g">CO2</div><div class="oc-if">RR</div><div class="oc-drug">調 RR 維持安全 pH；<b>permissive hypercapnia 可接受（pH &gt; 7.20–7.25）</b>；避免 CO2 劇烈變動（右心、ICP）</div></div>
<div class="oc-rr"><div class="oc-k k-b">管路</div><div class="oc-if">死腔</div><div class="oc-drug">低 Vt 時用 <b>heated humidifier 取代 HME</b>，減少器械死腔</div></div>
<div class="oc-rf"><b>不要</b>：用實際體重算 Vt｜<b>設好 Pinsp 就不再看 Vt</b>｜為了排 CO2 加 Pinsp｜看設定的 PEEP 算 ΔP（要用 total PEEP）｜把 SpO2 目標放在 &gt; 97%</div>
</div>

<div class="oc-foot">💡 <b>白話</b>：ARDS 的肺是「只剩小孩大小的濕海綿」：每一口要小（6 mL/kg，用身高算；PC 下就是把 Pinsp 調到吹出這個量）、肺泡壓要低（Pplat ≤ 30）、吐完氣留一點底壓（PEEP）不讓肺泡塌掉。氧氣夠用就好，CO2 稍高可以接受。</div>

<div class="oc-q"><span class="oc-n">4</span><div><span class="oc-qt">ΔP ≥ 15：先別急著降 Vt</span><small>照順序排除，最後才動 Vt</small></div></div>
<div class="oc-split three">
<div class="oc-box a"><span class="oc-ans">① Airway closure？</span><br/>最多 <b>1/3</b> ARDS，<b>肥胖</b>特別常見<br/>標準做法：<b>低流速 VC 吹氣</b>看壓力曲線轉折 → <b>AOP</b>；真正 ΔP ＝ <b>Pplat − AOP</b><br/><b>PC 下</b>：請 RT <b>短暫切 VC 量完再切回</b>；或做 <b>PEEP 遞減試驗</b>（固定 Pinsp，PEEP 每 2 往下）：Vt 在某個 PEEP 以下<b>突然掉</b> → 最低 PEEP 不要低於那裡<br/>處置：<b>PEEP 設在 AOP 以上</b></div>
<div class="oc-box r"><span class="oc-ans">② 過度膨脹？</span><br/>（stress index 只能在 VC 定流速看，<b>PC 不適用</b>）<br/>床邊：<b>持續輕壓胸部或腹部</b><br/>VC：Pplat、ΔP 反而下降<br/><b>PC：同樣 Pinsp，exhaled Vt 反而變大</b>（肺變好吹）→ 過度膨脹<br/>處置：<b>降 PEEP</b>，甚至降 Pinsp</div>
<div class="oc-box b"><span class="oc-ans">③ 才降 Vt（降 Pinsp）</span><br/>PC 下 <b>ΔP ≈ Pinsp</b> → 降 Pinsp 就是同時降 ΔP 和 Vt<br/>Vt 可降到 <b>4 mL/kg PBW</b>（減死腔＋加 RR）<br/>算 <b>VI ＝ 4 × ΔP ＋ RR</b>：ΔP 每降 1 抵 RR 加 4 次<br/>反過來：6 mL/kg 時 ΔP ≤ 10 → 可放寬到 8 mL/kg</div>
</div>

<div class="oc-foot">💡 <b>白話</b>：ΔP＝每一口把肺多撐開多少，越高越傷。但數字高不一定是肺被撐太大：可能是小氣道關起來了（PEEP 太低），也可能是 PEEP 太高把肺吹過頭。先找原因，最後才把每口氣再變小。</div>

<div class="oc-q"><span class="oc-n">5</span><div><span class="oc-qt">P/F 惡化：依嚴重度升階</span><small>NEJM 2026 Figure 3 的「做、考慮、研究、避免」</small></div></div>
<div class="oc-rx">
<div class="oc-rxh">📶 依 P/F 升階</div>
<div class="oc-rr"><div class="oc-k k-g">全部</div><div class="oc-if">P/F ≤ 300</div><div class="oc-drug"><b>Vt 6＋Pplat ≤ 30</b>｜<b>休克解除後：中性到負平衡</b>（FACTT：多呼吸器脫離天數，不傷腎不傷心）</div></div>
<div class="oc-rr"><div class="oc-k k-a">&lt; 200</div><div class="oc-if">中重度</div><div class="oc-drug">考慮<b>較高 PEEP</b>（Pplat 仍 ≤ 30）</div></div>
<div class="oc-rr"><div class="oc-k k-r">&lt; 150</div><div class="oc-if">中重到重度</div><div class="oc-drug"><b>俯臥</b>：優化 12–24 h 後 P/F 仍 &lt; 150（FiO2 ≥ 0.6、PEEP ≥ 5–10）→ <b>每次 ≥ 16 h</b>，越早越好｜考慮 <b>NMBA ≈ 48 h</b>（嚴重人機不同步、頑固低血氧、氣壓傷風險高）</div></div>
<div class="oc-rr"><div class="oc-k k-r">頑固</div><div class="oc-if">重度</div><div class="oc-drug">做完呼吸器優化＋俯臥＋NMBA 仍頑固低血氧或嚴重呼吸性酸中毒 → <b>轉介 VV-ECMO 中心</b>（EOLIA 策略）</div></div>
<div class="oc-rf"><b>避免</b>：<b>持續高壓 recruitment maneuver</b>（ART：死亡增加）、<b>HFOV</b>｜<b>iNO</b> 只當致命低血氧的短暫橋樑｜ECCO2R 再降 Vt 不建議（試驗外）</div>
</div>

<div class="oc-foot">💡 <b>白話</b>：越嚴重，加的武器越多：最有效的是讓病人趴著（受力變平均、死亡率減半），其次是肌肉鬆弛劑讓病人不跟機器打架，最後才是葉克膜。</div>

<div class="oc-q"><span class="oc-n">6</span><div><span class="oc-qt">PEEP 要不要再加？</span><small>先排除 airway closure，再估 recruitability；氧合變好不代表 PEEP 對</small></div></div>
<div class="oc-split">
<div class="oc-box g"><span class="oc-ans">R/I ratio（不需額外設備）</span><br/>PEEP 15 維持 10 分鐘 → RR 暫降 6–8 → 記錄吐氣 Vt → <b>單次呼吸內 PEEP 降到 5</b>（若 AOP &gt; 5 用 AOP）→ 量釋放的容積（<b>PC 下也能做</b>：病人要完全被動，用 hold 量 Pplat；不熟可請 RT 協助）<br/><b>PC 簡易版</b>：固定 Pinsp 做 PEEP 遞減，<b>Vt 最大的那一階＝順應性最好</b><br/><b>R/I &lt; 0.5</b>：可復張性低 → <b>PEEP 8–12</b>、避免 recruitment maneuver<br/><b>R/I 高</b>：較高 PEEP 可能有益、右心負擔小<br/>俯臥後 → <b>重新調 PEEP</b></div>
<div class="oc-box r"><span class="oc-ans">氧合陷阱</span><br/>不可復張的肺加 PEEP → 過度膨脹 → <b>CO 下降 → shunt fraction 下降 → PaO2 假性變好</b>，但 <b>DO2 變差</b><br/>→ 看 PEEP 效果要<b>同時看 ΔP 與血行動力學</b><br/>PEEP 太高或太低都會 <b>↑ PVR、傷右心</b></div>
</div>

<div class="oc-foot">💡 <b>白話</b>：PEEP 是撐開塌陷肺泡的「底壓」。撐得開的肺加 PEEP 有用；撐不開的肺加 PEEP 只是把好的那塊吹更大、還壓到心臟。血氧變好看不一定是好事。</div>

<div class="oc-q"><span class="oc-n">7</span><div><span class="oc-qt">血壓、液體、右心</span><small>右心保護優先；沒有低灌流就不給水</small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">右心（acute cor pulmonale）</span><br/>中重度 ARDS 常見、與死亡相關<br/>氧合、PaCO2、PEEP、升壓劑惡化 → <b>放低心臟超音波門檻</b><br/>看 <b>RV/LV 舒張末面積比</b>、<b>TAPSE</b>、<b>室中膈矛盾運動</b></div>
<div class="oc-box a"><span class="oc-ans">要給水嗎？</span><br/>必須<b>同時有</b>：<b>全身低灌流</b>（CRT、lactate 趨勢、尿量）＋<b>fluid responsiveness</b><br/>低 Vt 時 <b>PPV 假性偏低</b> → <b>Vt challenge</b>：6 → 8 mL/kg（<b>PC：暫時加 Pinsp 到 Vt ≈ 8 mL/kg 約 1 分鐘</b>，量完調回），<b>PPV 絕對值 ↑ ≥ 3.5%</b> → 有反應<br/>嚴重右心衰 → PPV <b>假性偏高</b>，更不要給水</div>
<div class="oc-box g"><span class="oc-ans">休克解除後</span><br/><b>保守／de-resuscitation</b>：利尿或 RRT 主動移除<br/>沒有前負荷依賴再脫水<br/>FACTT：保守組 7 天平衡約 0，寬鬆組約 +7 L</div>
</div>

<div class="oc-foot">💡 <b>白話</b>：正壓呼吸會壓迫右心；肺已經在漏水，多給的水會直接跑進肺。所以要「有灌流不足」而且「給了真的會變好」才給水；休克一好就開始把水排掉。</div>

<div class="oc-q"><span class="oc-n">8</span><div><span class="oc-qt">要不要給類固醇？</span><small>NEJM：非 COVID ARDS 仍屬研究；但依病因已有明確方案</small></div></div>
<div class="oc-rx">
<div class="oc-rxh">💊 依情境（用哪個藥就跟哪個試驗走）</div>
<div class="oc-rr"><div class="oc-k k-g">新冠</div><div class="oc-if">需 O2 或呼吸支持</div><div class="oc-drug"><b>Dexamethasone 6 mg/d</b> IV 或 PO，最多 10 天或至出院（RECOVERY：插管者 28 天死亡 41% → 29%）</div></div>
<div class="oc-rr"><div class="oc-k k-g">肺炎</div><div class="oc-if">嚴重 CAP</div><div class="oc-drug"><b>Hydrocortisone 200 mg/d 持續輸注</b>，入 ICU 24 h 內開始，中位 8 天、最多 14 天後減量</div></div>
<div class="oc-rr"><div class="oc-k k-a">休克</div><div class="oc-if">Septic shock</div><div class="oc-drug">充分輸液後仍依賴升壓劑 → <b>hydrocortisone 200 mg/d</b> ± <b>fludrocortisone 50 μg/d</b>，到休克緩解（約 5–7 天）再減量</div></div>
<div class="oc-rr"><div class="oc-k k-b">其他</div><div class="oc-if">中重度 ARDS</div><div class="oc-drug">（其他回顧的方案）<b>Dexamethasone 20 mg/d × 5 天 → 10 mg/d × 5 天</b>，或 methylprednisolone 1–2 mg/kg/d 再減量；<b>診斷後 24–72 h 內</b>開始，<b>不超過 7 天</b></div></div>
<div class="oc-rf"><b>不要</b>：<b>ARDS 發生 &gt; 14 天才開始</b>（死亡增加）｜<b>流感</b>常規用（除非有其他適應症）｜吸入性、創傷、胰臟炎、TRALI 等非敗血性 ARDS 常規用｜<b>HIV PJP</b> 例外：prednisone 40 mg bid → 40 mg qd → 20 mg qd，共 21 天</div>
</div>

<div class="oc-foot">💡 <b>白話</b>：類固醇不是 ARDS 本身的標準治療，要看「背後是什麼病」：COVID、嚴重肺炎、敗血性休克各有自己的證據和藥。太晚（超過兩週）才開始反而有害。</div>

<div class="oc-q"><span class="oc-n">9</span><div><span class="oc-qt">鎮靜、自主呼吸、準備脫離</span><small>病人的努力是呼吸器看不到的那一半肺應力</small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">努力過度</span><br/><b>P0.1 ≥ 3.5–4（輔助通氣 ≥ 4–5）cmH2O</b><br/><b>ΔPocc 比 −20 cmH2O 更負</b><br/>（用 opioid 時可能沒有呼吸急促）<br/><b>PC 線索</b>：<b>Pinsp 不高但 Vt 一直超標</b>；hold 量到 <b>Pplat 比 Ppeak 還高</b><br/>先矯正：低血氧、高碳酸、酸中毒、發燒、疼痛、焦慮、去復張、不同步<br/>再調呼吸器（PC：<b>rise time</b>、吸氣時間、FiO2、PEEP）→ 才加深鎮靜 → 最後 NMBA</div>
<div class="oc-box g"><span class="oc-ans">努力不足</span><br/><b>P0.1、ΔPocc 低</b>，<b>PMI 負值</b>（Pplat &lt; peak）<br/>波形看到無效努力、睡眠時無呼吸<br/>→ <b>減少支持與鎮靜</b>、矯正鹼血症<br/>降 PS 後 RR 上升 ≠ 不耐受（那是病人真正的速率）</div>
<div class="oc-box b"><span class="oc-ans">鎮靜原則</span><br/>目標是<b>呼吸驅動與努力</b>，不是 RASS<br/><b>Propofol 優於 BZD</b><br/>Opioid：抑制 RR 但增強吐氣肌 → 吸氣努力反而變大<br/><b>Reverse triggering</b> 沒有傷害性力學 → 可試轉輔助通氣</div>
</div>

<div class="oc-foot">💡 <b>白話</b>：病人自己吸氣的力量，呼吸器螢幕看不到，但一樣會傷肺。PC 下更要小心：機器只鎖壓力、不鎖量，病人一用力，Vt 就跟著衝高。用 P0.1、ΔPocc 兩個按鈕量出來：太用力 → 先找原因再壓下來；太不用力 → 減少鎮靜和支持，準備脫離。</div>

<div class="oc-q"><span class="oc-n">10</span><div><span class="oc-qt">特殊族群：同樣的數字，不同意義</span></div></div>
<div class="oc-check">
<div><b>肥胖</b><br/>高 AOP、胸膜腔壓高 → <b>PEEP ≥ 20 可能不算高</b>；以食道壓設 PEEP（跨肺壓≈0）；拔管後 <b>NIV → HFNC</b></div>
<div><b>ECMO</b><br/>超保護：Vt &lt; 4、RR ≈ 10、<b>Pplat ≤ 25</b>；但<b>PEEP 維持 10–15</b> 防塌陷；用 sweep gas 控制病人努力</div>
<div><b>創傷</b><br/>挫傷 24–72 h 惡化；<b>先止痛再試 NIV</b>；長骨／骨盆<b>24 h 內固定</b>；低體溫血氣要<b>溫度校正</b></div>
<div><b>合併 TBI</b><br/>不要延遲插管；ICP 正常 → 常氧常碳酸；ICP 高 → PaCO2 32–35；俯臥非禁忌（神經監測下）</div>
<div><b>俯臥禁忌</b><br/>唯一公認絕對禁忌：<b>不穩定脊椎損傷</b>；肥胖、近期手術、引流管都不是理由</div>
<div><b>恢復期</b><br/>停輔助治療、減鎮靜、<b>早期活動</b>；追蹤 <b>PICS</b>（5 年仍可能有功能障礙）</div>
</div>

<div class="oc-foot">💡 <b>白話</b>：同一個數字在不同病人代表不同意思：胖的人氣道壓高，多半是在對抗肚子和胸壁的重量；葉克膜時肺可以休息，但不能休息到塌掉。</div>

<div class="oc-note">依 Calfee & McAuley NEJM 2026 為主，融合 2026 ICM／Crit Care 七篇回顧整理，自製</div>
</div>

## 🧪 實戰演練：一位 ARDS 病人從插管到俯臥

> [!example] 情境
> 65 歲男性，**170 cm、80 kg**，嚴重 CAP，HFNC 60 L/min、FiO2 0.8 下 SpO2 88%、RR 36、很喘 → 決定插管。

**Step 1｜設定呼吸器（PC mode）**
- PBW ＝ 50 ＋ 0.91 ×（170 − 152.4）≈ **66 kg** → **目標 Vt 6 × 66 ≈ 400 mL**（寫在床頭）
- Mode **PC**、RR **20**、Ti **1.0 秒**、FiO2 **0.8**
- PEEP：查對照表，FiO2 0.8 → **PEEP 14**
- **Pinsp 先給 14** → 看幾口 exhaled Vt：約 **350 mL**（偏少）→ **Pinsp 加到 16** → Vt 約 **400 mL** ✅
- 警報：**Vt 上限約 530 mL**（8 mL/kg PBW）、MV 下限
- 💡 為什麼不用 80 kg 算？目標會變成 480 mL ≈ 7.3 mL/kg PBW，你會一直把 Pinsp 往上加去「追」一個太大的 Vt
- 💡 順便估 compliance：400 ÷ 16 ≈ **25 mL/cmH2O**（很硬的肺）

**Step 2｜1 小時後：按兩個暫停鍵、看流速波形、抽血氣**
- 流速波形：吸氣末**有回到 0**、吐氣末**有回到 0** → Pplat 應該 ≈ Ppeak、沒有 auto-PEEP
- Inspiratory hold：**Pplat 30**（＝16 ＋ 14，符合預期）；expiratory hold：**total PEEP 14**
- **ΔP ＝ 30 − 14 ＝ 16**（≥ 15，偏高）→ PC 被動病人，**ΔP 就是你設的 Pinsp**
- ABG：pH 7.31、PaCO2 50、**PaO2 64** → **P/F ＝ 64 ÷ 0.8 ＝ 80**（重度）
- 💡 判讀：氧合很差（重度 ARDS）、CO2 稍高但 pH 可接受、ΔP 偏高

**Step 3｜ΔP 高：照總綱 4 的順序**
1. Airway closure？請 RT 短暫切 VC 低流速吹一口，壓力曲線沒有明顯轉折 → 不像（量完切回 PC）
2. 過度膨脹？**Pinsp 固定 16，輕壓胸部 → exhaled Vt 反而從 400 變 440** → 同樣壓力吹進更多＝肺變好吹 → **有過度膨脹** → 先把 **PEEP 降到 12**
   - ⚠️ 降 PEEP 時，如果你的機器 Pinsp 是「總壓力」型，ΔP 會自動變大 → 確認 **Pinsp（PEEP 以上）仍是 16**
3. 重新量：Pplat 28、PEEP 12 → **ΔP 16**，仍高 → **Pinsp 降到 14** → Vt 約 **340 mL（≈ 5 mL/kg）**、**RR 加到 24**
- 再量：Pplat 26 → **ΔP 14** ✅；RR 加了以後再看一次**吐氣流速有沒有回到 0**
- 💡 划不划算：VI ＝ 4 × ΔP ＋ RR，從 4 × 16 ＋ 20 ＝ **84** → 4 × 14 ＋ 24 ＝ **80**，有變好
- 💡 降 PEEP 後 SpO2 掉了一點，不代表錯了：過度膨脹時 PaO2 常常是「假性好看」

**Step 4｜接下來 12–24 小時**
- ABG：pH 7.27、PaCO2 56 → 可接受（**> 7.20–7.25**），**不加 Pinsp 去拉 CO2**
- 優化後 FiO2 0.7、PEEP 12，**P/F 仍 < 150** → **開始俯臥，每次 ≥ 16 小時**
- 病人一直和機器打架、**Pinsp 14 但 Vt 一直衝到 500–550 mL**（病人自己用力吸）、氧合越來越差 → 先處理痛、發燒、酸中毒 → 加深鎮靜 → **cisatracurium 約 48 小時**（要先深度鎮靜）
- 翻身後 → 胸壁變硬、肺的分布改變 → **Vt 會跟著變，重新看 Vt、重新調一次 PEEP 和 Pinsp**
- 💡 第一次趴了氧合沒什麼改善 → **不要放棄**，PROSEVA 的好處不靠第一次的氧合反應

**Step 4.5｜半夜護理師打電話：「Vt 變好小」**
- Pinsp、PEEP 沒動，但 **exhaled Vt 從 340 掉到 220 mL**、MV 下降、SpO2 掉到 86%
- PC 下**壓力警報不會叫**，只有 Vt／MV 警報會叫 → 這就是為什麼要設下限警報
- 看流速波形：吸氣流速**慢慢降、吸氣末還沒回到 0**、吐氣流速拖很長 → **阻力問題** → 抽痰抽出一大塊痰 → Vt 回到 340 ✅
- 如果流速**很快就掉到 0**、整個 Vt 變小 → 想**順應性**問題：**pneumothorax**（聽診、超音波）、管子滑進右主支氣管、肚子脹
- 💡 **千萬不要**看到 Vt 變小就直接加 Pinsp：痰塞解除那一刻，Vt 會一口氣衝很大

**Step 5｜血壓與液體**
- 開始俯臥時 MAP 60、lactate 3.5 → 有低灌流
- Vt 6 時 PPV 只有 6%（低 Vt 會讓 PPV 假性偏低）→ **Vt challenge（PC 版）**：暫時把 **Pinsp 加到 Vt ≈ 530 mL**（約 8 mL/kg），**1 分鐘**後 PPV 升到 11%（**↑ 5% ≥ 3.5%**）→ 有 fluid responsiveness → **Pinsp 立刻調回** → 給 bolus
- 心臟超音波：RV 不大、TAPSE 正常
- 第 3 天休克解除 → **開始利尿，目標中性到負平衡**
- 💡 肺水減少、肺變軟後，**同樣的 Pinsp 會吹出更大的 Vt** → 每天看 Vt，必要時降 Pinsp

**Step 6｜類固醇**
- 嚴重 CAP → **hydrocortisone 200 mg/d 持續輸注**（入 ICU 24 h 內開始）
- 💡 這是依「嚴重肺炎」的證據給的，不是因為「ARDS」本身

**Step 7｜好轉後**
- 回仰臥 4 小時後 P/F ≥ 150、PEEP ≤ 10、FiO2 ≤ 0.6 → 停止俯臥
- 停 NMBA、減鎮靜，看到 **reverse triggering** 且沒有傷害性力學（Vt 沒有衝高、沒有 breath stacking）→ 試轉 PS
- 轉 PS 後量 **P0.1 2.5、ΔPocc −12** → 努力適中 ✅；如果 P0.1 ≥ 4–5 或 ΔPocc 比 −20 更負 → 先找原因（痛、發燒、酸中毒、去復張）

（自編教學案例，數字為示意）

## 1. 定義與流行病學

### 從 1967 年的 12 個病人說起

- **1967** 年首次以 12 人的病例系列提出，核心特徵到今天幾乎都沒變：
  - **快速出現的雙側陰影**（像肺水腫）
  - 機械通氣下仍嚴重低血氧
  - **肺順應性低**（肺很硬）
  - 找不到心因性原因
  - 有誘發的危險因子
- 伏筆：12 人中有 **5 人診斷時沒有插管** → 59 年後的 Global Definition 又把未插管病人收回來
- **2012 Berlin definition** 沿用至今；但 **HFNO** 普及後，很多病人延後或避免插管，就不再符合 Berlin（嚴重度需要 PEEP 或 CPAP）→ **2024 Global Definition**

### 原文 Table 1：Berlin vs Global Definition

<div class="orig-fig" data-src="重症醫學/ards-nejm-originals/table-01.png" data-label="Table 1"></div>

| 項目 | Berlin（2012） | Global Definition（2024） |
| --- | --- | --- |
| 概念模型 | 急性瀰漫性發炎性肺損傷，由危險因子誘發，**alveolar–capillary 通透性增加**、肺重增加、充氣肺組織減少 | 同 Berlin |
| 時間 | 急性誘發事件後 **1 週內** | 同 Berlin |
| 胸部影像 | CXR 或 CT **雙側陰影**（不能完全用 atelectasis、effusion、nodule 解釋） | CXR／CT 雙側陰影，**或肺超音波雙側 B-lines 或實質化** |
| 水腫來源 | **不能完全**用心衰竭或 fluid overload 解釋（沒有危險因子時建議做心臟超音波） | 同 Berlin |
| 氧合 | **P/F ≤ 300** | P/F ≤ 300 **或 SpO2/FiO2 ≤ 315**（**SpO2 須 ≤ 97%**） |
| 嚴重度（插管） | 輕 201–300（PEEP 或 CPAP ≥ 5）；中 101–200；重 ≤ 100（PEEP ≥ 5） | 輕：P/F 201–300 或 **S/F 236–315**；中：P/F 101–200 或 **S/F 149–235**；重：P/F ≤ 100 或 **S/F ≤ 148**（都需 PEEP ≥ 5） |
| 其他類別 | 不適用；輕度可用 CPAP | **未插管**：HFNO **≥ 30 L/min** 或 NIV CPAP **≥ 5**；**資源有限地區**：S/F ≤ 315，**不需要氧氣也不需要正壓** |

（依原表內容重新整理）

> [!warning] Global Definition 的但書（NEJM）
> - **還沒完整驗證**；未來學會指引是否採用未知
> - 定義越寬，**異質性越大**（不同病因與機轉，最後長成同一個臨床樣貌）
> - **發生率會上升**（超音波敏感、不需正壓、資源有限地區也適用），**整體死亡率看起來會下降** → 這可能是**定義改了，不是治療進步**；未來研究要分開報告：插管、未插管、資源有限地區

### 有多常見

- 疫情前：美國社區研究估計 **每年 190,600 例**；**LUNG-SAFE**：全球 ICU 病人約 **10%** 符合 ARDS
- 嚴重病毒性肺炎常演變成 ARDS → **COVID-19 讓發生率增加至少 5 倍**

## 2. 致病機轉

<div class="orig-fig" data-src="重症醫學/ards-nejm-originals/figure-01.png" data-label="Figure 1"></div>

### 四條路徑

| 路徑 | 重點 |
| --- | --- |
| **Alveolar–capillary barrier 受損**（最根本的病灶） | **Type I 肺泡上皮**受損最明顯（肺炎時病原可直接傷害）→ surfactant 減少、**肺泡液體清除受損**、釋放發炎與促凝血介質；內皮受損 → **富含蛋白的水腫液**滲入肺泡、嗜中性球移出、微血栓形成；肺泡出血釋出**游離血紅素**加重傷害 |
| **先天與後天免疫失調** | 巨噬細胞與上皮釋放趨化因子 → 嗜中性球湧入；**inflammasome** 被 PAMP／DAMP 活化放大傷害；嗜中性球形成 **NETs** 直接傷害上皮與內皮 |
| **凝血失序與微血管血栓** | 血小板、補體、凝血系統活化 → 內皮更糟；血小板經 P-selectin 和單核球、嗜中性球結合 |
| **肺部修復能力受損** | 修復失敗 → 持續性 ARDS、纖維增生 |

（依原圖與內文重新整理）

→ 合起來造成：**肺水腫、肺泡塌陷、肺變硬、V/Q mismatch、死腔通氣增加、肺與全身發炎** → 嚴重氣體交換障礙與多重器官衰竭

> [!tip] 兩個要更新的觀念
> - **DAD（diffuse alveolar damage）不等於 ARDS**：很多臨床 ARDS 沒有 DAD，有 DAD 的也不一定符合 ARDS（大型解剖研究：符合 Berlin 的只有約 **45%** 有 DAD）
> - **嗜中性球不是全部**：肺泡可以有嗜中性球增多但通透性不增加（Tom Martin 的研究），**嗜中性球低下的病人也會得 ARDS** → 巨噬細胞、單核球、淋巴球同樣關鍵

### VILI：我們自己造成的那一半傷害

- 正常肺用高 Vt、高氣道壓通氣，就能複製出 ARDS
- ARDS 時只有一小部分肺參與通氣 → **baby lung**

| 機轉 | 意義 | 呼吸器上對應的參數 |
| --- | --- | --- |
| **Volutrauma** | 把 Vt 灌進縮小的功能性肺容積 → 過度擴張 | **Vt** |
| **Barotrauma** | 高壓力造成傷害 | **Pplat、ΔP** |
| **Atelectrauma** | 受損肺泡反覆開合（surfactant 失調使其更嚴重） | **PEEP** |
| **Biotrauma** | 週期性牽張活化機械感受性發炎路徑、破壞屏障、妨礙液體運輸、誘發細胞死亡 | 以上全部 |

- **全身效應**：發炎介質從肺溢流到循環 → 肺外器官衰竭；**多數 ARDS 病人死於多重器官衰竭，不是單純缺氧**

### 肺水腫怎麼形成、怎麼量（Schippers, *Crit Care* 2026）

| | **Hydrostatic** | **Hyperpermeability** |
| --- | --- | --- |
| 機轉 | 微血管、微靜脈**靜水壓升高**（常為左心疾病） | 內皮與肺泡上皮**屏障被破壞** |
| 內皮屏障 | **完整**（glycocalyx、adherens junction 擋住 albumin） | 破壞，大分子漏出 |
| 水腫液 | 富含液體 | **富含蛋白** → **ARDS 的標誌** |

- 兩種機轉在 ARDS **常並存並互相加重**
- **排水受損**：
  - 間質多餘液體主要由**淋巴系統**帶走（不是靜脈回流）；超過引流上限 → 間質積水
  - 嚴重發炎時 type I 肺泡細胞壞死 → 肺泡液回收能力下降
- **分階段形成**：先進間質由淋巴引流 → 間質水腫 → 越過上皮造成**肺泡淹水**；一個肺泡要嘛全是空氣、要嘛全是液體
- **低血氧主因是 shunt**（極低 V/Q），不是間質水腫造成的擴散障礙
- **Glycocalyx** 受損是通透性增加的關鍵一步

#### 測量工具

| 工具 | 特性 |
| --- | --- |
| **Gravimetry** | 黃金標準，但**只能死後做** |
| **Transpulmonary thermodilution（PiCCO）** | 臨床黃金標準；**EVLWi > 10** → 有肺水腫；**PVPi < 2** 幾乎是 hydrostatic、**> 3** 幾乎是 hyperpermeability；侵入性、限 ICU |
| **肺超音波** | B-lines，診斷 ARDS 特異度高、敏感度中等；量化不準（與熱稀釋相關係數 0.4–0.9），**無法區分兩型** |
| **胸部 CT（深度學習量化）** | 非侵入、病房也能做，最被看好；需轉送、掃描條件不一 |
| CXR **RALE score** | 判讀一致性不錯，但與黃金標準、預後的相關不一致 |
| 生物標記 | Angiopoietin-2、sRAGE、可溶性 VE-cadherin 與內皮損傷相關，但**沒有單一標記能估計肺水腫** |

- 熱稀釋資料：**肺水腫約在插管時達到高峰**，之後不再明顯增加 → 大部分水腫在**插管前**就累積了
  - 預防水腫的治療（例如強化內皮屏障）要在**病房、插管前**早期給
  - 促進水腫消退的治療適合插管後評估
- 標靶藥物：**imatinib**（穩定 VE-cadherin；counterCOVID 試驗死亡率下降）；IL-6、TNFR1、SP-D 較高的亞群對 imatinib 反應較好；**肺源性 ARDS** 的肺水腫與 PVPi 比肺外源性更重

## 3. 危險因子、影像、鑑別

### 誘發原因與病人因子

| 頻率 | 誘發事件 |
| --- | --- |
| **最常見** | **Pneumonia**、**非肺部 sepsis**、**胃內容物吸入** |
| 較少見 | **嚴重創傷**、**輸血**、**pancreatitis** |
| 罕見 | 藥物過量、吸入性嗆傷、心肺繞道、溺水、**脂肪栓塞**、再灌流肺損傷 |

- 病人因子：**抽菸、飲酒、空氣污染**、**年紀大**、**低白蛋白** → 發生率增加；**糖尿病**與發生率下降有不一致的關聯（原因不明）
- **2019 美國 vaping 相關 ARDS**：歸因於大麻類 vaping 產品中的 **vitamin E acetate**

### 影像

<div class="orig-fig" data-src="重症醫學/ards-nejm-originals/figure-02.png" data-label="Figure 2"></div>

- 雙側陰影可以是**瀰漫對稱**、**斑塊不對稱**或**局部**
- 原圖示範（依原圖內容描述）：CXR 瀰漫或局部雙側陰影；CT 瀰漫 vs 局部分布；超音波 **B-lines**（垂直偽影＝充氣減少）與 **A-lines**（水平偽影＝正常充氣）並存＝異質分布；**胸膜異常、胸膜下實質化**有助於區分 ARDS 與心因性水腫
- **CXR 的限制**：早期敏感度遠低於 CT 或超音波、特異度有限、與肺力學和區域損傷相關性弱、判讀者間變異大 → **長期低度辨識**
  - **LUNG-SAFE：臨床醫師辨識率輕度 51%、重度 79%**

### 鑑別與 workup

1. **找出並治療誘發原因**（肺炎、sepsis）
2. **多數病人都要做心臟超音波**：排除隱藏的心因性肺水腫（兩者可並存，但定義上低血氧主因要是非心因性）
3. **ARDS mimics**：
   - **Diffuse alveolar hemorrhage**
   - **Acute eosinophilic pneumonia**
   - Acute interstitial pneumonia
   - **Acute exacerbation of pulmonary fibrosis**
   - **Cryptogenic organizing pneumonia**
4. 找不到原因 → **bronchoscopy＋BAL**：找感染、看細胞分類（**eosinophilia → 想 eosinophilic pneumonia**）
5. 仍不明 → 胸腔鏡肺切片可考慮，但**沒有證據改善預後**、重症風險高 → 實務上很少做

## 4. 預後

- 院內死亡率隨嚴重度上升：**LUNG-SAFE 輕度 35%、重度 46%**
- 臨床試驗中的死亡率逐年下降，但**社區研究仍偏高** → 進步沒有普及
- **共病與多重器官衰竭**是主要預後決定因素；ARDS 支持策略要與血行動力學、腎功能等優先順序拉扯；frailty、慢性肝病、癌症影響治療目標
- **多數人肺功能最後恢復正常或接近正常**
- 但 **Herridge**：診斷後長達 **5 年**仍有功能障礙（運動受限、生活品質下降、心理健康後遺症）→ 出院不等於結束

## 5. 治療地圖（NEJM Figure 3）

<div class="orig-fig" data-src="重症醫學/ards-nejm-originals/figure-03.png" data-label="Figure 3"></div>

| 層級 | 輕度（P/F 201–300） | 中度（101–200） | 重度（≤ 100） |
| --- | --- | --- | --- |
| **✅ 做（Do）** | **低 Vt（6 mL/kg PBW、Pplat ≤ 30）**、**休克解除後中性到負平衡** | 同左；**P/F < 150 起俯臥** | 同左＋**轉介 ECMO** |
| **🟡 考慮（Consider）** | — | **較高 PEEP**（Pplat 仍 ≤ 30）；P/F < 150 起 **NMBA**（不同步、低血氧惡化） | 同左 |
| **🔬 研究（Research）** | **個人化 PEEP、類固醇、新通氣策略** | 同左 | 同左 |
| **⛔ 避免（Avoid）** | **持續高壓 recruitment maneuver、HFOV** | 同左 | 同左；**iNO** 除非致命低血氧 |

（依原圖內容重新整理；未插管病人證據不足，原圖未納入）

> [!tip] 證據強度的語言（NEJM 是 narrative review，沒有用 GRADE）
> - **Do**：指引強建議＋RCT 支持（低 Vt、俯臥）
> - **Consider**：RCT 結果不一，或只在次族群有好處（較高 PEEP、NMBA）
> - **Research**：證據不足以常規使用（個人化 PEEP、類固醇）
> - **Avoid**：RCT 無效甚至有害（HFOV）

### Munshi 等：輔助治療的「證據強度 vs 使用頻率」（ICM 2026）

| 治療 | 證據 | 實際使用 | 指引 | 實務重點 |
| --- | --- | --- | --- | --- |
| **俯臥** | **強** | **不一（用得不夠）** | **強建議、中等確定性** | 優化 12–24 h 後，FiO2 ≥ 0.6、PEEP ≥ 10 下 P/F 仍 < 150 → 開始；PROSEVA 每次中位 16–20 h，共約 4 次 |
| **持續 NMBA** | 不一 | 廣泛 | ESICM：條件式、低確定性 | 選擇性用在嚴重持續、不同步、高驅動、有害自主呼吸；約 **48 h** |
| **保守輸液** | 不一 | 廣泛（已是標準） | 未特別處理 | 屬於 **de-resuscitation**；血行動力學穩定後的早到中期 |
| **類固醇** | 不一 | 不一 | ATS：條件式、中等確定性 | 依表型、病因、時機；多數試驗 7–10 天 |
| **吸入血管擴張劑**（iNO、epoprostenol） | **很少** | 仍在用 | **不建議常規** | 只當短期橋樑（俯臥、轉院、ECMO 前）；**長期用反而難停** |

（依原文內容整理）

→ 「**該多用的沒用，該少用的一直在用**」：俯臥用不夠、iNO 用太多；也要學會 **de-adopt**

## 6. 肺保護通氣

### 經典證據（NEJM）

- **ARDS Network（ARMA）**：**Vt 6 mL/kg PBW、Pplat ≤ 30** vs **12 mL/kg、Pplat ≤ 50** → **死亡率絕對下降 9 個百分點**
- 指引對**所有** ARDS **強烈建議**低 Vt＋Pplat ≤ 30（全文證據強度最高）
- 機轉：限制 **volutrauma 與 biotrauma**
- **好處可持續到 2 年**
- 再降 Vt（靠 **ECCO2R** 輔助）：**沒有額外降死亡，可能有害** → **試驗外不建議**

> [!warning] PBW 公式可能不夠保護（NEJM）
> 現行 PBW 公式可能**高估年長、矮小、女性、非白人**的肺容積 → 這些病人可能接受了較傷害性的通氣。設 6 mL/kg 時要記得這個限制，**搭配 ΔP 一起看**。

### 床邊個人化：Wongtirawit 等（ICM 2026）

#### 第一小時：VCV vs PCV

| | **VCV**（被動病人首選） | PCV |
| --- | --- | --- |
| Vt | **固定**，力學變化時仍維持目標 | 依病人需求給，早期 ARDS 吸氣努力大時 **Vt 失控** |
| 監測 | 加短暫吸氣末暫停 → 隨時量 **Pplat、ΔP**；暫停還能改善 CO2 排除且不增加 auto-PEEP | 吸氣末仍有流速時，設定壓力 ≠ 真正 ΔP |
| 其他 | 固定流速可縮短吹氣時間，高 RR 時減少動態過度充氣 | 較少 **flow starvation**，**脫離期**可能有利 |

（以上依原文整理；原文作者偏好 VCV）

> [!info] 🫁 本院只用 PC：證據上可以，但要補上 PC 的三個弱點
> - **證據**：PCV vs VCV 在 ALI／ARDS 的 RCT（3 篇、1089 人）**不足以證明哪個模式死亡率較低**（Cochrane 2015）；生理與系統性回顧也看不出兩者在氣體交換、力學上有一致差異（Rittayamai, *Chest* 2015）→ **重點是 Vt 與 ΔP 有沒有守住，不是模式**
> - **PC 的優點**：壓力被鎖住，**Pplat 不容易超過設定**（被動病人時 ΔP ≈ Pinsp，等於直接設 ΔP）；遞減流速較少 flow starvation
> - **PC 的三個弱點與對策**：
>   1. **Vt 不保證** → 肺變好、病人用力時 **Vt 偷偷變大** → **每次看 exhaled Vt＋設 Vt 上限警報**
>   2. **壓力警報抓不到問題**（痰塞、pneumothorax 時只會 Vt 變小）→ **設 Vt／MV 下限警報**
>   3. **病人用力時，真正的肺應力 ＞ 設定壓力**（呼吸器看不到肌肉的力）→ 看 **P0.1、ΔPocc**，hold 量到 Pplat > Ppeak 就是警訊（見第 16 節）

#### 控制通氣期間監測什麼

- **Vt、RR、total PEEP、Pplat、ΔP**
- 技術細節：
  - **Pplat 在吸氣閉合後 0.2–0.3 秒讀取**；閉合太久，stress relaxation、肺異質性或漏氣會讓數值偏低
  - **ΔP 用 total PEEP**（做**吐氣末閉合**找 intrinsic PEEP），不是設定的 PEEP
  - Pplat 受**腹部與胸壁外力**影響（肥胖時尤其重要）
- **==ΔP < 15 cmH2O==** 與較好預後相關 → 可用來個人化 Vt
  - ΔP 高 → 往下調 Vt，減少管路死腔並增加 RR，**通常可降到 4 mL/kg PBW**
  - 6 mL/kg 時 **ΔP ≤ 10**（elastance 低）→ 可考慮放寬到 **8 mL/kg PBW**

#### ΔP 高的三步驟

1. **Airway closure**
   - 多達 **1/3** ARDS，**肥胖**、心因性肺水腫、兒科也有
   - PEEP 設在 **airway opening pressure（AOP）** 以下 → **absorption atelectasis**
   - 此時真正 **ΔP ＝ Pplat − AOP**
   - 找 AOP：**低流速吹氣**的壓力-時間曲線出現**斜率突然轉折**；一般流速下也可從初期壓力上升型態懷疑
   - 🫁 **PC 下**：這個測量需要 **VC 定流速**；可請 RT **短暫切 VC 量完再切回**（只是量，不是改通氣策略）；若不切模式，可用**固定 Pinsp 的 PEEP 遞減試驗**粗估：Vt 在某個 PEEP 以下突然掉 → 最低 PEEP 不要低於那裡（實務替代，不等於 AOP）
   - 處置：**PEEP 設在 AOP 或以上**
2. **Overdistension**
   - 沒有 airway closure 時，ΔP 高＝肺應力真的大
   - 可復張者加 PEEP 可能改善；其他人過度膨脹才是元凶
   - 線索：VCV 固定流速時壓力波形**吹氣末段往上翹**（**stress index > 1**）；**PC 是遞減流速，stress index 不能用**
   - **==床邊輕壓胸部或腹部==**：正常應讓氣道壓上升；**若 Pplat、ΔP 反而下降** → 過度膨脹（暫時降低肺容積緩解了過度膨脹）→ **降 PEEP，甚至降 Vt**
   - 🫁 **PC 下怎麼看**：Pinsp 固定，輕壓胸腹 → **exhaled Vt 反而變大**（同樣壓力吹進更多＝順應性變好）→ 同樣代表過度膨脹（依同一生理推論；原文以 VC 描述）
   - 仰臥相對於半坐臥會降低肺容積，可能有類似效果
3. **最後才降 Vt**（🫁 PC：**降 Pinsp**，ΔP 與 Vt 一起下降）
   - 要提高 RR 維持肺泡通氣，但會**惡化動態過度充氣、增加 auto-PEEP**、提高 **VD/Vt**

#### Ventilation intensity

- Mechanical power 概念好但量測複雜 → 實用替代：
- **VI ＝ 4 × ΔP ＋ RR**
  - ΔP 每增加 1 cmH2O 的傷害 ≈ RR 增加 4 次／分
  - 高 elastance 的肺：**小幅加 RR 換來 ΔP 有意義下降是划算的**

#### 死腔

- Vt 越低，器械死腔影響越大 → **用 heated humidifier 取代 HME**
- 可改善對低 Vt 的耐受度，**合併腦損傷**的 ARDS 尤其重要

## 7. PEEP 與 recruitability

### NEJM：PEEP 仍無定論

- 較高 PEEP 的理論好處：**復張塌陷肺**、**減少 atelectrauma**
- 代價：胸內壓上升 → **氣壓傷、血行動力學、ICP**
- 試過的方法都沒有明顯勝出：高 vs 低固定表、依呼吸力學（含**食道壓**）、依 CT 或 P-V 曲線反曲點
- 統合分析：**中重度（P/F < 200）較高 PEEP 可能有益**，但方案異質大
- **ΔP**：較高 ΔP 與不良預後相關；觀察性分析認為 **ΔP ≤ 15 的目標可能優於低 Vt 目標**，但**前瞻試驗還沒有**，有些降 ΔP 的介入**沒降死亡** → **PRACTICAL** 試驗進行中
- 不論哪種做法：**注意血行動力學、Pplat、氣壓傷**

### Recruitability（Wongtirawit）

| | 可復張的肺 | 不可復張的肺 |
| --- | --- | --- |
| 加 PEEP | 打開沒通氣的區域 → 功能性肺容積變大、潮氣分布改善、減少週期性開合 | 增加的容積很少（本來就開著，或實質化、黏液填滿、需不可接受的高壓）→ **把已開的肺撐更大**，可能加重損傷 |

- **PEEP 對右心是雙向的**：
  - PEEP 太高：撐開肺泡、壓迫**肺泡血管**、惡化死腔與高碳酸 → **PVR ↑**
  - PEEP 太低：肺泡塌陷、壓迫**肺泡外血管**、誘發 **HPV** → **PVR ↑**
  - → 評估 recruitability 是**同時替肺和循環選 PEEP**

#### 評估工具

| 工具 | 重點 |
| --- | --- |
| **CT** | 歷史標準，但要離線分析、轉送、輻射，無法重複 |
| 肺超音波 | 充氣評分與 CT 密度相關，但不同 PEEP 間的變化預測復張較不可靠 |
| 低流速 P-V 曲線 | 吸氣支與呼氣支分離寬（hysteresis）→ 可復張 |
| **R/I ratio** | **最實用、不需額外設備** |
| **EIT** | 第一個能床邊同時看**復張與過度膨脹**的方法 |

#### R/I ratio 怎麼做

1. **PEEP 15** 維持 **10 分鐘**讓復張容積穩定
2. RR 暫降到 **6–8 次／分**（排除 air trapping），記錄吐氣 Vt
3. **單次呼吸內把 PEEP 降到 5**，量釋放出的大量吐氣容積
4. 總吐氣容積 − 前一次 Vt − 已開肺的回彈容積 ＝ **被復張的容積**
5. **先測 AOP**：若 AOP > 5，用 AOP 取代低 PEEP

| R/I ratio | 意義 | 處置 |
| --- | --- | --- |
| **< 0.5** | 可復張性有限 | **低到中等 PEEP（8–12）**，**避開 recruitment maneuver**（氣壓傷、血行動力學不穩） |
| 高 | 較高 PEEP 可能改善肺保護、對右心影響小 | 再用其他方法優化 PEEP |

- 🫁 **PC 下做 R/I**：關鍵步驟是「單次呼吸 PEEP 下降時量吐氣容積」和「用 hold 量 Pplat」，病人**完全被動**時在 PC 也能做；不熟悉時請 RT 協助

> [!tip] 🫁 PC 最順手的床邊工具：固定 ΔP 的 PEEP 試驗
> - 原理：PC 被動病人 **ΔP ≈ Pinsp 固定** → **Vt ÷ Pinsp ＝ compliance**，螢幕上的 Vt 直接反映肺好不好吹
> - 做法：**Pinsp 固定**（例如 14），PEEP 從較高（例如 16–18）**每 2 往下降**，每階等幾分鐘、記錄 **exhaled Vt、SpO2、血壓**
> - 解讀：
>   - **Vt 最大的那一階**＝順應性最好 → PEEP 可設在這一階或上一階（decremental PEEP 的常見做法）
>   - PEEP 往上加 Vt **反而變小** → 過度膨脹
>   - PEEP 往下降到某階 Vt **突然掉** → 開始塌陷（或 airway closure）
> - 限制：PEEP 調整的試驗（例如依 compliance 選 PEEP）**沒有證實降死亡**；ART 試驗把「recruitment maneuver＋依 compliance 選 PEEP」合在一起，結果死亡增加 → **不要先做高壓 recruitment**，只做溫和的 PEEP 階梯，並盯著血壓與右心

- 目標不變：足夠 PEEP 防塌陷、維持復張，同時**不惡化過度膨脹、死腔、低血壓或右心**
- **俯臥後最佳 PEEP 可能改變 → 翻身後重新調**

## 8. 氣體交換怎麼判讀

- **SpO2 目標 92–96%**（或 90–95%）平衡低血氧與高血氧
  - 目標 **> 97%** → 落在解離曲線平坦段，氣體交換惡化也看不出來，連續 SpO2 監測等於白做
- **==不要只看氧合調 PEEP==**：
  - 可復張的肺：PEEP 打開塌陷肺泡 → SpO2 與 DO2 都改善
  - 不可復張的肺：PEEP 造成過度膨脹 → **CO 下降 → shunt fraction 下降 → PaO2 假性變好，但 DO2 變差**
  - → 一個漂亮的 SpO2 反應，分不出是好的復張還是 CO 下降；**必須同時看 ΔP 與血行動力學**
- **CO2**：死腔增加 → 需要更高分鐘通氣量
  - 直接量死腔要 volumetric capnography（少做）；替代：**ventilatory ratio**（相對值，會隨 Vt 變）
  - **Permissive hypercapnia** 可接受，前提是 **pH > 7.20–7.25**
  - CO2 會抬高 **PVR** → 避免劇烈變化、監測右心；**急性腦損傷**要小心 ICP

## 9. 循環與液體

### 右心優先（Wongtirawit）

- **Acute cor pulmonale** 在中重度 ARDS 常見且與死亡相關
- 低血氧、高碳酸、微血管阻塞、肺泡塌陷、過度膨脹 → 都抬高 RV 後負荷；**PEEP 太高太低都傷右心**
- **氣體交換或升壓劑需求惡化時，放低心臟超音波門檻**：
  - **RV/LV 舒張末面積比**（擴張）
  - **TAPSE**（收縮力）
  - **室中膈矛盾運動**（RV 舒張末壓升高）
- 休克原因不明或頑固 → 考慮 PA catheter

### 給不給水

- 沒有休克時**保守**：受損的膜通透性高，別處可耐受的充盈壓在這裡就足以惡化水腫
- 給水要**兩個條件都成立**：**全身低灌流**（微循環 CRT、lactate 趨勢、尿量）＋**fluid responsiveness**
- **PPV 陷阱**：
  - 低 Vt、低順應性時 PPV **假性偏低** → 做 **Vt challenge**：Vt 從 6 暫時升到 8 mL/kg PBW，**PPV 絕對值上升 ≥ 3.5%** → 有反應
    - 🫁 **PC 下**：暫時加 Pinsp 到 exhaled Vt ≈ 8 mL/kg PBW，約 1 分鐘後量 PPV，**量完立刻調回**；PPV 本身也要求病人**完全被動、規則心律**
  - **嚴重右心衰**時 PPV **假性偏高** → 更不該給水（惡化心室互賴、降低 CO）
- 詳細 fluid responsiveness → [[critical-care/icu-book/icu-11-fluid-management|ICU Book 11｜輸液管理]]

### 保守輸液：FACTT（NEJM）

- 保守 vs 寬鬆，**休克解除後**才開始積極管理（這個前提常被忽略）
- 前 7 天淨平衡：**保守組約持平**，寬鬆組約 **+7 L**
- **60 天死亡率無差異**，但保守組**無呼吸器天數較多、ICU 天數較短**
- **沒有增加心血管或腎功能不全**
- 機轉：肺水腫減少（oxygenation index 改善）
- 統合分析：保守或 **de-resuscitation**（初期復甦後**主動移除**多餘液體）增加無呼吸器天數、縮短 ICU 天數
- → **==休克在的時候給，休克一走就開始收==**

## 10. 俯臥（Prone positioning）

### 生理機轉（Ehrmann/Guérin 2026）

- **改善氧合**：V/Q 匹配更好；仰臥時背側肺被心臟、縱膈、腹部壓住，血流多卻塌陷
- **肺保護**（才是存活好處的來源）：減少**腹側過度膨脹**、降低區域 **stress 與 strain** → 同一個 Vt 分配得更均勻，減少 VILI
- **血行動力學**：降低 **RV 後負荷**；前負荷依賴者增加靜脈回流與 CO
- 俯臥期間呼吸器：氧合改善先降 FiO2；俯臥時**胸壁 elastance 上升** → 氣道壓會**高估**肺應力，可用跨肺壓或 EIT 輔助 PEEP（缺乏強臨床證據）

### 試驗史：四次失敗到 PROSEVA

| 試驗 | 人數 | 俯臥時間 | Vt | 結果 |
| --- | --- | --- | --- | --- |
| 2001 | 304 | 每天 6–7 h | 10 mL/kg 實際體重 | 氧合改善；10 天死亡 21.1% vs 25.0%（無差異） |
| 2004 | 791 | 每天約 8 h | 8 mL/kg 實際體重 | 氧合改善、VAP 減少；死亡 32.4% vs 31.5% |
| 2006 | 136（嚴重） | 每天約 20 h | 肺保護 | ICU 死亡 43% vs 58%（未達顯著） |
| 2009 | 342（中重度） | 每天約 20 h | 肺保護 | 28 天死亡 31.0% vs 32.8% |
| 4 試驗 IPD 統合分析 | — | — | — | **P/F < 100** 的族群存活改善 → 找到對的病人 |
| **PROSEVA 2013** | 466 | **每次 ≥ 16 h** | **6 mL/kg PBW** | **28 天死亡 16.0% vs 32.8%；90 天 23.6% vs 41.0%** |

（依原文內容整理）

#### PROSEVA 的設計（每個細節都是成功關鍵）

- 插管 **< 36 小時**
- **PEEP ≥ 5、FiO2 ≥ 0.6** 下 **P/F < 150**
- 先經過**穩定期**，確認 **6 mL/kg PBW** 肺保護通氣
- 每次俯臥 **≥ 16 小時**
- 事先訂好**停止標準**：翻回仰臥 **4 小時後** P/F ≥ 150，且 PEEP ≤ 10、FiO2 ≤ 0.6
- 兩組多數用 **NMBA**；仰臥組避免交叉
- Leave-out 統合分析：PROSEVA 是離群值 → 這正符合它「找對病人、用對劑量」的設計

### 指引

- **ESICM 2023**：中重度 ARDS（P/F < 150、PEEP ≥ 5、已優化通氣）**強烈建議**俯臥以降低死亡
- **ATS 2024**：從原本 P/F < 100 的條件式建議，**升級為中重度 ARDS 的強建議**
- **時機**：插管後**早期**，經過低 Vt＋調 PEEP 的穩定期，期末 P/F 仍 < 150 → 開始
- **劑量**：**每次 ≥ 16 小時**
- **何時停**：**沒有正式指引**；實務照 PROSEVA，在標準化設定、**仰臥姿勢**下評估事先訂好的氧合標準
- 次表型：**LIVE** 試驗中**局部型（focal）ARDS 俯臥沒有降死亡**；機器學習找出的次表型也和俯臥效果無關 → 目前**不能用次表型決定要不要俯臥**

### 氧合反應能預測結果嗎？

- 觀察性研究：第一次俯臥氧合改善 → ICU 死亡較低、免 ECMO 存活較多、無呼吸器天數較多
- 但 **PROSEVA 次級分析：第一次俯臥有反應 vs 無反應，存活沒有差別**
- 氧合會受肺灌流、胸壁力學、ARDS 型態影響；沒反應的人仍可能因區域應力均勻化而受益
- **翻回仰臥後仍持續**的氧合改善，預後價值較高；其他指標：俯臥時 **PaCO2 下降**、順應性改善、4 小時內 V/Q 改善
- **==不要因為「翻了沒反應」就放棄俯臥==**（沒有驗證過的停止標準）

### 副作用、禁忌、人力

- 由訓練過的團隊執行整體安全
- **最常見：壓傷**（與俯臥時間相關）；其他：顏面水腫、翻身時短暫不穩；少見但嚴重：**非計畫性拔管**、管路移位、周邊神經損傷、眼部併發症
- **==唯一公認的絕對禁忌：不穩定脊椎損傷==**；肥胖、近期手術、引流管等歷史上的相對禁忌，**不該讓有經驗的團隊卻步**
- 每次翻身需 **3–5 位**訓練過的人員；成本是**人力**不是耗材

### 實作鴻溝

- 疫情前：**LUNG-SAFE** 重度 ARDS 俯臥 < 20%；**APRONET** 符合 P/F < 150 者只有少數被翻
- 疫情期間：歐洲符合條件者 60–80%；北美 1/3–1/2，高達 47% 從未俯臥
- 疫情後：北美早期俯臥約 **30–40%**
- 瓶頸是**人力、訓練、流程化**，不是證據 → 建議成立**專責俯臥小組**、舒適導向擺位、壓力重分布裝置

### 還在研究的問題

| 問題 | 現況 |
| --- | --- |
| **延長俯臥**（> 16 h） | 9 研究 1,045 人統合分析：90 天死亡無差異（多為 COVID）；**16 vs 24 h RCT** 也無差異（> 85% 非 COVID）；48–120 h 連續俯臥試驗進行中 |
| **ECMO 中俯臥** | 兩個 RCT 不一致：**PRONECMO**（> 95% 上機前已俯臥、> 90% COVID）60 天成功脫離 44% vs 44%；另一試驗（< 15% 上機前俯臥）脫離率較高、ECMO 時間較短；統合分析提示**非 COVID** 可能較有益 |
| **輕到中度 ARDS** | PROMILD 試驗進行中（主要結果：無呼吸器天數） |

### 清醒俯臥（Awake prone positioning, APP）

- 最早的俯臥報告之一就是用在**未插管**病人
- 生理：通氣變得更均勻，但**沒有**插管病人典型的背側再分布；搭配 **HFNC 或一般氧氣**時效果較明顯，搭配 **CPAP／NIV** 時額外效果小（正壓已撐開肺泡）
- PSILI：整體呼吸功下降或不變，但單次吸氣努力（食道壓擺盪）可能上升或不變
- **COVID 證據**：
  - **Meta-trial**（6 國、1,121 位 HFNC COVID 病人）：治療失敗（插管或死亡）**44% → 33%**，提早因有益停止
  - 後續多個 RCT 結果分歧；**較長俯臥時間（中位每天 12 h）插管 27% → 17%**；2025 貝氏分析主要結果改善後驗機率 93.8%
  - → **明顯劑量反應**：**==每天 > 8–10 小時==**才有臨床效益（NEJM：≥ 10 h 與較好結果相關）
- **指引**：ESICM 2023 建議用於 **COVID 相關** AHRF
- **可能受益者**：較年輕、接受進階支持（HFNC、CPAP、NIV）、BMI 中等、輕到中度低血氧、RR 中度上升
- **時機**：越早越好（**HFNC 開始後 24 小時內**或住院早期）
- **監測**：氧合、RR、**ROX index**、耐受度、惡化徵象；第一次俯臥後超音波看到**背側充氣增加** → 插管風險較低
- **非 COVID**：3 個大型 RCT 進行中（PRONELIFE 650 人、英國 1,708 人、法國 1,078 位非 COVID CAP 使用 HFNC）
- 成敗在**配合度**：需要護理、衛教、舒適度優化

## 11. 神經肌肉阻斷劑（NMBA）

| 試驗 | 族群 | 設計 | 結果 |
| --- | --- | --- | --- |
| **ACURASYS**（Papazian） | 340 位 P/F < 150 | cisatracurium 48 h vs 安慰劑，**兩組都深度鎮靜** | **存活改善**、氣壓傷減少 |
| **ROSE** | 1,006 位中重度 | cisatracurium vs 常規照護（**不要求深度鎮靜**）、較高 PEEP | **沒有存活好處** |

（依原文內容整理）

- **關鍵差異**：ROSE 對照組**沒有深度鎮靜** → 兩個試驗比的不是同一件事；也可能 ACURASYS 收的是較持續的 ARDS
- NMBA 有害的疑慮證據不支持：ACURASYS 3 個月四肢肌力無差異；ROSE 早期 NMBA＋淺鎮靜死亡率也無差異
- **指引立場分歧**：**ESICM 建議不要常規持續輸注**；**ATS 條件式建議可用**
- **適應症**（NEJM）：P/F < 150 且有**嚴重人機不同步**、**頑固低血氧**、**氣壓傷風險高**
- **療程盡量短**（約 **48 h**）；要權衡**橫膈不動**與 **ICU-acquired weakness**
- 生理目的：消除努力驅動的肺損傷，嚴格控制 Vt、跨肺壓、人機互動；**高 Ers 的嚴重 ARDS** 尤其相關
- 一旦沒有 NMBA 也能維持保護性通氣就**停掉**；部分 NMBA 是研究中的新策略

## 12. ECMO

### 證據（NEJM）

- **VV-ECMO**：保留給**適當呼吸器設定＋俯臥＋NMBA 後**仍頑固低血氧或嚴重呼吸性酸中毒
- **EOLIA**：早期 VV-ECMO vs 常規，60 天死亡 **35% vs 46%（未達顯著）**
  - 次級**貝氏分析**：獲益的後驗機率高
  - **IPD 統合分析**：重度 ARDS 90 天死亡顯著下降
  - **Target trial emulation**：重度 COVID ARDS 也有類似好處
  - → 不是 ECMO 沒用，而是**單一試驗檢定力不足**
- 極耗資源、需多專科 → **病人選擇關鍵**；適應時應在**符合組織標準的 ECMO 中心**，採 **EOLIA 類似策略**

### ECMO 中的通氣（Wongtirawit）

- 許多中心照 EOLIA：**Vt < 4 mL/kg PBW、RR ≈ 10、PEEP ≈ 10、Pplat ≤ 25**
- 但極低通氣會促成**去復張與塌陷**（加上體外循環引發的發炎性肺水腫）→ **PEEP 要維持住**
- EIT、跨肺壓研究：個體差異大，**很多人需要 PEEP 10–15**
- 更極端的「肺休息」（近乎無呼吸、CPAP）→ 更多去復張、氧合變差
- ECMO 啟動後可**減鎮靜**、早期轉輔助通氣以保存橫膈；自主呼吸能改善下垂肺區復張
- 過度努力要避免：**調 sweep gas 移除 CO2** 就能把病人努力控制在安全範圍

## 13. 插管前的呼吸支持（爭議 1）

- ARDS 可以**幾小時**（TRALI）或**幾天**（COVID）形成
- **HFNO vs NIV vs 一般氧氣**，以及**何時插管**，仍有爭議

| 試驗 | 結果 |
| --- | --- |
| **Frat 2015** | AHRF（多數符合 ARDS）：**HFNO 降低 90 天死亡**（vs NIV 與一般氧氣）→ HFNO 普及 |
| 同團隊較大的新試驗 | HFNO vs 一般氧氣：**死亡率相當**，插管（次要結果）較少 |
| HFNO vs NIV 諸研究 | 結果不一致，兩者都常用 |
| **RENOVATE** | AHRF：**HFNO 不劣於 NIV** |

（依原文內容整理）

- **PSILI（patient self-inflicted lung injury）**：HFNO、NIV 下過強吸氣努力、過大 Vt、**pendelluft**（肺區間氣體移動造成局部過度膨脹）→ 加重肺損傷
  - 動物證據有，**臨床證據間接**
  - **沒有插管時機的試驗** → 權衡理論上的 PSILI 與已知的插管風險

## 14. 類固醇（爭議 2）

### NEJM 的立場：仍屬「研究中」

- 1967 年 12 人中：2 人看似受益、7 人沒有 → 59 年後仍未完全解決
- **COVID ARDS**：RECOVERY 後 **dexamethasone** 成為標準（插管者 **28 天死亡 41% → 29%**）
- **非 COVID ARDS**：系統性回顧大致有**適度但顯著的存活好處**（尤其**早期**給），但採用不一（高血糖、譫妄、續發感染、ICU-acquired weakness 的顧慮）
- 複雜度：很多 ARDS 同時有 **CAP 或 sepsis**，各有獨立的類固醇證據 → 床邊同時受三套證據拉扯
- 兩個大型 RCT 進行中 → 結果出來前放在 **Research**

> [!info] 其他回顧與指引的觀點（Daoud/Villar/Annane, ICM 2026）
> - **2024 SCCM focused update** 與 **ATS 2024** 都對 ARDS 類固醇給**條件式建議**（益處一致，但藥物、劑量、時機、療程不確定）
> - 核心不是「有沒有效」，而是「**用在誰、何時、哪一種、用多久**」
> - 和 NEJM 的差別在於對證據的整體評價；本筆記依參考資料庫（NEJM）分類，以下方案供依病因決策時參考

### 為什麼時機是關鍵

| 時相 | 時間 | 特徵 | 類固醇 |
| --- | --- | --- | --- |
| **滲出期** | 最初 **72 h** | 嗜中性球介導傷害、細胞激素釋放 | 早期給有機會壓下發炎 |
| **增生期** | 第 **4–10 天**（可到 3 週） | 上皮修復、纖維母細胞活化 | 選擇性 |
| **纖維化期** | **10–14 天後** | 不可逆肺損傷 | **> 14 天才開始：死亡增加**（ARDSNet） |

- 標竿試驗：**Meduri**（早期嚴重 ARDS，長療程 methylprednisolone：氧合改善、呼吸器時間縮短）；**ARDSNet**（持續性 ARDS：死亡無改善，**> 14 天開始可能有害**）；**Villar DEXA-ARDS**（中重度早期 dexamethasone：降死亡、增加無呼吸器天數）
- 機轉：GR 抑制 **NF-κB、MAPK**，誘導 GILZ、IκBα、annexin A1、MKP-1、IL-10；重症有**糖皮質素阻抗**（屬於 **CIRCI** 的一環）

### 各情境方案（Daoud 2026）

| 情境 | 藥物與劑量 | 時機與療程 | 證據 |
| --- | --- | --- | --- |
| **中重度非 COVID ARDS** | **Dexamethasone 20 mg/d IV × 5 天 → 10 mg/d × 5 天**；或 methylprednisolone 1–2 mg/kg/d 後減量 | 診斷後 **24–72 h** 內（一般不超過 7 天）；10–28 天，漸進減量 | 中等、條件式 |
| **COVID ARDS** | **Dexamethasone 6 mg/d** IV 或 PO（嚴重者有 20 → 10 mg 方案） | 需要氧氣或呼吸支持就開始；最多 10 天或至出院 | **高、強建議** |
| **嚴重 CAP** | **Hydrocortisone 200 mg/d 持續輸注** | 入 ICU **24 h 內**；中位 8 天、最多 14 天，再減量 | **高、強建議**（CAPE COD） |
| **Septic shock 合併 ARDS** | **Hydrocortisone 200 mg/d** ± **fludrocortisone 50 μg/d PO** | 充分輸液後仍依賴升壓劑；到休克緩解（約 5–7 天）再減量 | 指引支持 |
| **持續性 ARDS（> 7 天）** | Methylprednisolone 約 1–2 mg/kg/d 後長期減量 | 只用在**有持續發炎或纖維增生證據**的選定病人；**不應在 > 14 天才開始** | 低到中等 |
| **流感 ARDS** | **不建議常規** | 除非有其他適應症（頑固 septic shock、氣喘或 COPD 惡化、腎上腺功能不全） | 觀察性研究提示有害（FLUDEX 等試驗進行中） |
| **HIV PJP** | **Prednisone 40 mg bid（第 1–5 天）→ 40 mg qd（6–10 天）→ 20 mg qd（11–21 天）** | 開始抗微生物治療後 **72 h 內** | **高、強建議** |
| 非 HIV PJP | 無首選方案 | 嚴重低血氧者早期考慮，權衡伺機感染 | — |
| **非敗血性 ARDS**（吸入、創傷、胰臟炎、TRALI、吸入性損傷） | **不建議常規** | — | 無驗證方案 |

（依原文內容整理；「首選類固醇」＝該情境證據最好的那個，因為 hydrocortisone、dexamethasone、methylprednisolone 從未直接比較）

### 副作用

- 最一致：**高血糖**，其次可能**高血鈉**
- 統合分析：整體**不太會有意義地增加 GI bleeding 或續發感染**（個別仍需監測）
- 神經肌肉無力、譫妄的額外風險比一般以為的更不確定
- 長期功能結果（肌力、認知）：資料很少

### 表型

- **高發炎型**（約 30%）：IL-6、IL-8、sTNFR1、PAI-1、angiopoietin-2 較高，休克較重、死亡較高 → 次級分析提示**類固醇受益較多**（只是假說）
- **表型會跑**：30 天內每 3 天約 **24%** 高發炎型轉成低發炎型 → 用單一時間點分型決定治療有風險

## 15. PEEP 以外的新通氣方式（爭議 3、4）

- 現行：維持傳統肺保護通氣到肺損傷緩解；**何時轉自主呼吸**仍不確定
- **APRV**：理論上限制週期性牽張、防止塌陷；小型研究不錯，但定義不一、證據有限 → **不能建議常規使用**
- **床邊生理工具**：**AOP、R/I ratio、P0.1、Pocc**；進階：**EIT、橫膈超音波、食道壓**
  - NEJM 評價：**對預後的影響仍未證實**

## 16. 鎮靜、自主呼吸與脫離（Wongtirawit）

### 鎮靜與 NMBA 本身就是肺保護

- 減輕兩個有害現象：**過度吸氣努力**、**人機不同步**（例如 **breath stacking**）
- 早期 ARDS 未受控的自主呼吸 → 很高的整體或局部肺擴張壓力；**吸氣肌產生的壓力呼吸器看不到**

### 兩個不需食道氣球的工具

| 工具 | 意義 | 閾值 |
| --- | --- | --- |
| **P0.1** | 吸氣開始 100 ms 的氣道閉合壓；反映**呼吸驅動**，不受力學影響 | **≥ 3.5–4.0 cmH2O → 高驅動**（輔助通氣時 ≥ 4–5） |
| **ΔPocc** | 吐氣末閉合期間的氣道壓力降幅；評估**吸氣努力**，可估動態跨肺驅動壓 | **比 −20 cmH2O 更負 → 努力過度**；明顯 auto-PEEP 時會低估 |

### 驅動與努力過高：處置順序

1. **先處理可逆原因**：低血氧、高碳酸、代謝性酸中毒、疼痛、焦慮、發燒
2. **再調呼吸器**：
   - 提高吸氣流速緩解 flow starvation（但可能縮短吹氣時間、促成 double triggering）；🫁 **PC 下**流速由壓力決定，對應的旋鈕是**縮短 rise time**；但 PC 給的流速是「病人要多少給多少」→ **病人越用力，Vt 越大**，這時加鎮靜或降驅動才是重點
   - 調吸氣時間、改遞減流速、改 cycling 條件 → 減少早期切換與 double triggering
   - **提高 FiO2** 在某些人可降低驅動（即使沒有明顯低血氧）
   - **重新評估 PEEP**：去復張會放大驅動；較高 PEEP 伴隨較好順應性時可降低努力
3. **才調鎮靜**：目標是**呼吸驅動與努力**，**不是鎮靜量表**（病人可以鎮靜很好但仍高驅動）
   - **Propofol 優於 benzodiazepine**（直接抑制化學受體反應、甦醒可預期）
   - **Opioid**：止痛必要，但不成比例地抑制 RR 並增強吐氣肌 → **吸氣努力反而變大、肺容積變小**
4. **最後 NMBA**

### 轉換到輔助通氣

- 準備度：氣體交換與力學改善、通氣需求下降且沒有失控酸中毒、血行動力學改善；主觀評估可能不必要地延後 → 系統性試誤可能更好
- **Reverse triggering**（呼吸器強制呼吸誘發病人吸氣）：可能代表神經肌肉系統恢復反應 → **沒有傷害性力學表現**時可減鎮靜、試轉輔助通氣；但它也可能造成 breath stacking
- 輔助通氣後**兩個不安全的極端**：

| | 努力不足 | 努力過度 |
| --- | --- | --- |
| 原因 | 過度支持與鎮靜 | 可逆驅動因子 |
| 表現 | **P0.1、ΔPocc 低**；**PMI 負值**（Pplat < peak）；無效努力、睡眠時無呼吸 | **P0.1 ≥ 4–5**、**ΔPocc < −20**；呼吸急促不一定出現（尤其用 opioid） |
| 陷阱 | 降 PS 後 RR 回到病人真正速率，常被誤讀為不耐受 | — |
| 處置 | 避免過度支持、減鎮靜、可行時矯正鹼血症 | 處理低血氧、高碳酸、酸中毒、發燒、疼痛、焦慮、去復張、不同步；調 FiO2、PEEP；頑固者暫回深鎮靜或控制通氣 |

### 比例式模式（PAV+、NAVA）

- **PAV+** 量 **Pmus**；**NAVA** 量橫膈電活性 **EAdi** → 依需求給支持，病人自己決定每口時間與大小
- 生理自我調節：高肺容積時 **Hering-Breuer 反射**降低神經吸氣活動、橫膈力學劣勢 → 呼吸器輸出壓力較低
  - PAV+：多數人 **ΔP < 15**；NAVA：**Vt 維持 6–8 mL/kg**
- **鎮靜較少**：PAV+ 比 PS 用較少鎮靜劑、鎮靜脫離較快，一項 RCT 譫妄較少
- 保留：**高驅動病人**可能放大不安全的呼吸型態；**NAVIATOR** 顯示 NAVA 在選定 AHRF 達到相當的 Vt、Pplat 並增加無呼吸器天數，但**排除中重度 ARDS**

## 17. 輔助治療放回時間軸（Munshi 2026）

| 時期 | 病生理 | 可介入策略 | 可能表型 |
| --- | --- | --- | --- |
| **早期損傷（0–48 h）** | 發炎強、呼吸驅動高、低血氧嚴重 | **早期長時間俯臥（每天 > 16 h）**、NMBA（同步與氧合）、類固醇（依病因、表型、時機） | 高發炎、低發炎、內皮損傷型 |
| **確立期（第 2–7 天）** | 持續損傷、**體液累積**、**RV 負擔** | **保守輸液（de-resuscitation）**、選擇性類固醇、頑固低血氧或右心衰時 **iNO 救援** | 水腫為主、可復張、RV 負擔型 |
| **持續性（> 7 天）** | 發炎不一、**纖維增生**風險、高度異質 | 生物／生理／影像表型分析、監測纖維增生、考慮參加試驗 | 纖維增生、持續發炎、低肌肉量分解代謝型 |
| **恢復期（數週）** | 氧合改善、脫離支持 | **降階**：停輔助治療、減鎮靜、**早期活動**、評估長期功能 | 恢復順利、恢復緩慢、**PICS** 風險 |

（依原文內容整理）

## 18. 特殊族群

### 肥胖（Wongtirawit）

- 腹部與胸壁質量 → **胸膜腔壓與胸內壓升高**（胸壁 elastance 本身正常）→ 肺容積下降、塌陷、可能增加 RV 後負荷
- **Airway closure 與高 AOP 常見** → **常規測 AOP** 決定最低 PEEP
- 低血氧主要來自**額外機械負荷**（鎮靜使其更嚴重）
- 需要**較高 PEEP**：
  - 食道導管估胸膜腔壓（**校正須在 AOP 以上**進行）
  - **PEEP ≈ 吐氣末食道壓**、吐氣末跨肺壓接近 0 而非負值 → 與較好結果相關
  - **==PEEP 可能 ≥ 20 cmH2O，不該視為過高==**：大部分氣道壓在抵銷胸膜腔壓，不是撐肺
- 脫離：肥胖本身不特別與失敗相關；**維持 PEEP、先降 PS**；基礎 RR 本來較高別誤讀；**拔管後預防性 NIV → 再接 HFNC**

### 創傷相關 ARDS（Lassola/Bellani, ICM 2026）

#### 流行病學

- 全部成人 ARDS 中，創傷、肺挫傷只占 **4%、3%**；但**鈍性胸傷**中很常見
  - 法國嚴重胸傷（ISS > 17、CT 挫傷 ≥ 10% 肺容積）147 人：**78% 插管、36% ARDS**
  - 危險因子：**挫傷 > 20%**、早期肺炎、PNX 或 HTX、輸血
- **死亡率較低**（約 17%；輕中重 14%、21%、33%）→ 病人年輕
- 但趨勢：發生率下降，死亡率卻從 2007 年 15.1% 升到 2019 年 29.7%；死亡危險因子：出血性休克、頭部外傷、抗凝、出血疾病、肝硬化、AKI、嚴重 sepsis

#### 多重打擊模型

1. **第一擊**：機械性組織損傷（不限胸部）
2. **第二擊**：失調的全身發炎（TNF-α、IL-1β、IL-6、IL-8；NETs；DAMPs 經 TLR）→ 通透性上升、肺泡水腫
3. **第三擊**：續發感染、**大量輸血與 TRALI**、**fluid overload**、**脂肪栓塞**（機械阻塞＋游離脂肪酸發炎）、大手術
- **==肺挫傷常在 24–72 小時持續惡化==** → 第 1 天看起來還好不代表第 3 天沒事

#### 早期分層與影像

- **TTS（Thoracic Trauma Severity）**：肋骨骨折、肺挫傷、胸膜受侵、P/F、年齡，**0–25 分**，越高風險越高
- **HACOR**、**ROX**：預測非侵襲性支持失敗
- **CXR**：受傷 **24 h 內可能偽陰性**；強項在張力性 PNX、大量 HTX、管路位置
- **肺超音波**：PNX 高敏感；挫傷敏感與特異都高；**挫傷範圍可預測 72 h 內 ARDS**
- **CT**：挫傷 **> 20–24% 總肺容積** → ARDS 與肺炎強烈相關；臨床惡化時條件允許就**重做 CT**

#### 非侵襲性支持

- 舊統合分析（4 RCT）：NIV vs 侵襲性通氣死亡 **3.6% vs 23.8%**（但都是舊時代、比較對象已不是重點）
- **OptiTHO**：輕度低血氧預防性 HFNC＋早期 NIV vs 傳統氧氣＋晚期 NIV → 插管率都低（7.8%），無差異（檢定力不足）
- **頭盔**優於面罩；Trento 回溯：**交替頭盔 CPAP 與 HFNC** 失敗率較低
- NIV 在受傷肺上**沒有增加 PNX**
- **Dexmedetomidine 0.7 mcg/kg/h**（RASS 0 到 −3）：NIV 時間 280 vs 120 分鐘、呼吸不適較低
- **ERS/ATS**：**疼痛控制好且低血氧不嚴重**時才謹慎試 NIV
- **==ROX 閾值和內科不同==**：內科約 5；創傷研究 **12.85**（法國）、失敗組 8.5 vs 成功組 14.4（義大利）→ 套內科閾值會**低估失敗、延誤插管**

#### 侵襲性通氣

- 原則同一般 ARDS，但創傷專屬證據少
- **SIGHs**：每 6 分鐘一次、壓力目標 35（肥胖 40）cmH2O → 無呼吸器天數較多（18.4 vs 16.1）、死亡接近顯著下降、**氣壓傷沒有增加**
- 形態異質（局部挫傷＋相對正常肺）→ 不個人化容易**局部過度膨脹**；**ΔP** 是有用的應力替代指標；**瀰漫型加 PEEP 可能有益，局部型可能過度膨脹**
- **俯臥**：不穩定脊椎骨折＝絕對禁忌；肋骨骨折＝相對禁忌（逐案判斷）；現有資料仍能改善氧合與存活；也有人用交替側臥
- **VV-ECMO**：2025 中國體外生命支持學會指引：多發外傷合併 TBI、對保護性通氣無反應 → 符合條件儘早啟動，**依出血風險「最低限度抗凝」**
- 脫離困難（尤其連枷胸）→ **區域止痛＋非侵襲性支持＋早期物理治療**

#### 輸液：分階段

1. **出血未止、無腦傷**：限制性容積補充，**SBP 目標 80–90 mmHg**（過度復甦惡化致命三聯症：低體溫、酸血症、凝血病變）
2. **ARDS 確立、無進行性休克**：**保守**輸液（294 人回溯：寬鬆輸液 → 呼吸結果差、通氣與 ICU 時間長）
3. 個人化：即使有 fluid responsiveness 也要權衡；可參考肺水量（肺超音波、熱稀釋）與 CVP
4. **脫水**：確認**沒有前負荷依賴**再做

#### 疼痛控制就是呼吸照護

- 疼痛控制不足 → 淺快呼吸、咳嗽無效 → 塌陷、黏液阻塞、肺炎 → 呼吸衰竭（高達 30% 需機械通氣）
- **PIC score**（Pain-Inspiratory effort-Cough）：**≤ 4 分** → 通氣受損、咳嗽無效 → 早期升階到**區域止痛**
- 全身藥：paracetamol＋NSAID＋**ketamine**（不穩定者特別好，保留驅動與咳嗽）；opioid 要小心（抑制努力、損害清痰）；nefopam 可節省 opioid

| 骨折型態 | 分數 | 首選阻斷 | 重點 |
| --- | --- | --- | --- |
| 輕度、單側 ≤ 3 根、無連枷胸 | TTS < 8、PIC ≥ 4 | **全身多模式止痛** | 每小時重評，骨折增加或 PIC 下降就升階 |
| 前側到腋中線（T2–T9） | TTS 8–11、PIC < 4 | **SAPB**（前鋸肌平面） | 技術最簡單、**凝血異常安全**；後側延伸改 ESPB；ropivacaine 0.2–0.375% 20–30 mL |
| 後側或後外側、單側 | TTS 8–11、PIC < 4 | **ESPB**（豎脊肌平面） | 前後都涵蓋、**凝血異常安全**、PNX 風險低於 PVB；T5 橫突處 |
| 後側範圍廣、單側連枷胸 | TTS > 11、PIC < 4 | **PVB**（脊椎旁） | 單側效果極佳、低血壓輕於 TEA；**凝血異常禁忌**、有 PNX 風險；ropivacaine 0.5%；**72 h 仍無法脫離 → 考慮 SSRF** |
| 前側或胸骨（T2–T6） | — | **胸肌肋間筋膜或胸橫肌平面阻斷** | 唯一適合胸骨；常需合併 SAPB |
| **雙側、> 6 根、嚴重連枷胸** | TTS > 11、任何 PIC | **TEA**（胸椎硬膜外，T4–T8） | 黃金標準，減少通氣天數、肺炎、ICU 天數；**禁忌：凝血異常、血行動力學不穩、脊椎損傷**；替代：**雙側 ESPB**；ropivacaine 0.1–0.2%＋fentanyl 2 mcg/mL，5–10 mL/h |

（依原文內容整理）

#### 手術時機是 ARDS 預防

- **長骨骨折 24 h 內固定** → ARDS 減少（切斷第二擊、減少脂肪栓塞）；骨折股骨骨髓 IL-6 是正常的 1000 倍
  - 1,376 例股骨骨折：早期髓內釘 → 肺部併發症減少 60%（3.9% vs 13.4%）、**ARDS 2% → 0.2%**
  - 骨盆骨折 24 h 內穩定 → ARDS **RR 0.38**、肺炎減少 50%
- **Damage control surgery**：把第二擊延到生理穩定後
- **SSRF（肋骨骨折固定）**：適用呼吸受損、脫離困難、最佳藥物下疼痛仍控制不佳；多為第 3–10 肋前外側
  - **82 h 內**：ARDS 0.5% vs 1.5%；嚴重多發外傷 **72 h 內**：ARDS 降 53%
  - **沒有連枷胸**的嚴重胸壁傷：SSRF 反而住院較久、ICU 與無呼吸器天數沒改善 → **好處集中在連枷胸與呼吸受損者**

#### 低體溫騙你兩次

1. **凝血**：凝血酶活性下降；**35°C 以下血小板功能幾乎線性下降** → **主動復溫**是基石
2. **血氣**：低溫時氣體溶解度增加、分壓較低；樣本加溫到 37°C 分析 → **PaO2 被高估** → **要做溫度校正**
- 低體溫也降低代謝、使解離曲線左移，SvO2 常上升

#### 合併 TBI

- 中重度 TBI 高達 **40%** 合併鈍性胸傷；TBI 本身也有 **20–25%** 發生 ARDS
- 腦肺雙向：胸傷的低血氧、高碳酸、發炎惡化續發腦傷；嚴重 TBI 交感活化、神經發炎 → 急性肺損傷、**neurogenic pulmonary edema**
- **不要延遲插管**，快速矯正低血氧與高碳酸
- **ICP 正常**（ESICM）：Vt **6–8 mL/kg PBW**、PEEP 5、Pplat < 30、RR 16–22；**PaO2 80–120**、**PaCO2 35–45**、**CPP > 60**
- **ICP 升高**（Seattle）：**PaCO2 32–35** 安全（U 型關係，兩端才有害）
- 嚴格低 Vt＋高 PEEP 在 TBI **未證實改善存活** → 個人化平衡氧合、CO2、肺力學、顱內動力學
- **中重度 ARDS＋顱內高壓**：recruitment、較高 PEEP、俯臥**都不是禁忌**，但需持續神經與血行動力學監測
- 俯臥時：**EVD**、**反 Trendelenburg**、**頭部正中位**有助控制 ICP

## 19. 未來：次表型與精準醫療

<div class="orig-fig" data-src="重症醫學/ards-nejm-originals/figure-04.png" data-label="Figure 4"></div>

- 幾十年找藥幾乎一無所獲 → 重新檢視「把 ARDS 當一個症候群」的做法；異質性可能正是找不到有效治療的原因
- **Treatable traits**：對特定介入有反應、跨越症候群定義的生物或生理機轉（ARDS、sepsis 定義本身可能都要改）

| 路徑 | 分型 | 已知 | 試驗 |
| --- | --- | --- | --- |
| **生物次表型** | **高發炎型** vs **低發炎型** | 高發炎型**死亡率約 2 倍**；IL-6、IL-8、sTNFr1 大幅升高、Ang-2、sICAM-1 中度升高、protein C 下降；病原量高、**革蘭氏陰性**多、粒線體功能失調、先天免疫旺盛但後天免疫受抑；對 **PEEP、輸液、simvastatin** 反應不同（回溯）；sepsis 中對 activated protein C 反應也不同 | **PANTHER**（依發炎次表型分層；simvastatin、baricitinib） |
| **生理次表型** | **低順應性** vs 高順應性（elastance） | Elastance 修飾對**低 Vt 與 NMBA** 的反應，**肺最硬者受益最大**（回溯） | **PRACTICAL**（依 elastance 分層，比較限制 ΔP vs 傳統低 Vt） |
| **影像次表型** | **瀰漫型**（較可復張） vs **局部型**（易局部過度膨脹） | **LIVE**：依 CT 個人化通氣，ITT 90 天死亡無差異；排除**一開始判讀錯誤**的病人後個人化較有效 | **PEGASUS**（依超音波） |

（依原圖與內文重新整理）

- **LIVE 的教訓**：重症時間壓縮下，**分類錯了，再好的個人化策略也會被稀釋**
- 願景：臨床資料＋影像＋檢體 → 近病人端的生物與生理表型平台 → **多變項表型**個人化治療

### 健康不平等

- LUNG-SAFE（50 國）：發生率、實證治療使用、死亡率都有明顯地理差異
- Global Definition 讓資源有限地區病人能納入試驗
- **PBW 公式可能高估年長、矮小、女性、非白人的肺容積** → 這些病人的通氣可能更具傷害性

## Pearls & Pitfalls

> [!tip] Pearl
> - Vt 用**身高算 PBW**；6 mL/kg 時還要看 **ΔP < 15**
> - ΔP 用 **total PEEP**（吐氣末閉合），Pplat 在閉合後 **0.2–0.3 秒**讀
> - **輕壓胸腹 → Pplat 下降（VC）／Vt 變大（PC）＝過度膨脹**（不花錢的床邊測試）
> - 🫁 **PC 下 Pinsp 就是 ΔP 的旋鈕**：被動病人 ΔP ≈ Pinsp → **Pinsp 最好 ≤ 15、Pinsp＋PEEP ≤ 30**，再看 Vt 有沒有 ≈ 6 mL/kg
> - 🫁 **PC 的 Vt 是結果**：肺變好、翻身後、病人用力 → Vt 變大；痰塞、PNX、auto-PEEP → Vt 變小
> - **R/I < 0.5 → PEEP 8–12**、避免 recruitment
> - **PROSEVA 三要素**：對的病人（P/F < 150、已優化）、對的時機（插管後早期）、對的劑量（≥ 16 h）
> - **ACURASYS vs ROSE**：差在對照組有沒有深度鎮靜
> - 鎮靜目標是**驅動與努力**（P0.1、ΔPocc），不是 RASS
> - **肥胖 PEEP ≥ 20 不一定過高**；**ECMO 時 PEEP 要維持 10–15**
> - 類固醇**跟著試驗走**：COVID dexamethasone 6 mg、sCAP hydrocortisone 200 mg、HIV PJP prednisone

> [!warning] Pitfall
> - 用**實際體重**設 Vt（肥胖、矮小女性特別危險）
> - 🫁 PC 下**設好 Pinsp 就不再看 Vt**；沒設 **Vt 上限／下限警報**
> - 🫁 PC 下 Vt 變小就**直接加 Pinsp**（先找痰、管子、PNX、auto-PEEP）；為了排 CO2 加 Pinsp
> - 🫁 「總壓力」型 Pinsp 的機器，**改 PEEP 忘了 ΔP 會跟著變**
> - 看到 ΔP 高**直接降 Vt**，沒先排除 airway closure 與過度膨脹
> - **只看氧合**判斷 PEEP 好不好（過度膨脹會讓 PaO2 假性變好）
> - SpO2 目標設 > 97%
> - **持續高壓 recruitment maneuver**（ART：死亡增加）、HFOV
> - 第一次俯臥沒反應就放棄
> - 低 Vt 時 PPV 低就認定沒有 fluid responsiveness（做 Vt challenge）
> - **ARDS > 14 天才開始類固醇**；流感 ARDS 常規給類固醇
> - 創傷病人套用內科 **ROX 5** 的閾值
> - 低體溫病人的 PaO2 沒做溫度校正

## 🎯 內專考點

> [!example] 出題規律
> ARDS 是胸腔科重症的固定考點，每年 1–3 題：**Berlin 定義細節**（7 天、不需完全排除心衰、P/F 分級）、**哪些治療降死亡**（低 Vt、PROSEVA 俯臥 vs iNO、ECMO、NMBA）、**呼吸器參數調整題**（給 ABG 與設定，問該調哪個）。注意考年答案和現行證據有落差（類固醇、NMBA、ECMO）。

題號格式為「年份-題號」，可到 [內專刷題網站](http://imboard.dirty-wolf.com/) 用「依年份練習」→「跳題」查看原題與詳解。每張卡片點開即可看到內容。

### 定義

> [!note]- 108-026｜Berlin definition 何者錯誤
> **情境**：關於 ARDS Berlin definition 的五個敘述
>
> **問**：何者錯誤？
> - 危險因子暴露到 ARDS 發生在 7 天內 → 對
> - 影像可用 CXR 或胸部 CT → 對
> - 需完全排除心衰竭或 volume overload → **錯**
> - 重度 ARDS 為 P/F ≤ 100 → 對
> - 取消 acute lung injury 一詞 → 對
>
> **答**：**需完全排除心衰竭或 volume overload**
>
> **重點**：
> - Berlin 的條件是呼吸衰竭「**不能完全用**」心衰或 fluid overload 解釋 → 兩者**可以並存**
> - 沒有危險因子時才需客觀評估（例如心臟超音波）
> - 輕中重度死亡率約 27%、32%、45%

> [!note]- 105-029｜ARDS 敘述何者錯誤：強烈建議低 Vt 和低 PEEP？
> **情境**：關於 ARDS 定義、病因與治療的五個敘述
>
> **問**：何者錯誤？
> - 急性發作、雙側浸潤、PCWP ≤ 18 或無左房壓升高證據 → 對（舊 AECC 要素）
> - Berlin：P/F < 300，分輕中重，不再用 ALI → 對
> - 常見原因：sepsis、pneumonia、aspiration、trauma → 對
> - RCT 強烈建議低 Vt **和低 PEEP** → **錯**
> - 早期 cisatracurium 可增加 severe ARDS 存活 → 對（考年觀點）
>
> **答**：**強烈建議使用低潮氣容積和低 PEEP**
>
> **重點**：
> - 低 Vt 正確（ARMA：死亡 31.0% vs 39.8%）
> - **沒有證據強烈支持低 PEEP**；中重度 ARDS 反而考慮**較高 PEEP**
> - NMBA：ACURASYS 正向，但後來 **ROSE** 沒有存活好處

### 病因

> [!note]- 107-037｜股骨骨折術後 ARDS，最可能原因
> **情境**：70 歲女性，**左股骨骨折剛手術**
> - 術中輸 PRBC 2U
> - 身高 150 cm、體重 80 kg
> - 術後無法脫離呼吸器，氧氣需求增加，PEEP 15、Pplat 越來越高
> - 兩側下肺吸氣期囉音、心跳快
>
> **問**：最可能造成 ARDS 的原因？（VILI／肥胖低通氣／輸血肺損傷／肺栓塞／吸入性肺炎）
>
> **答**：**肺栓塞**（此處指 **fat embolism**）
>
> **重點**：
> - **長骨骨折與髓內固定**後 24–72 h 的低血氧呼吸衰竭 → 想到 **fat embolism syndrome**（機械阻塞＋游離脂肪酸發炎）
> - TRALI 發生在輸血後 6 h 內，本例只輸 2U，情境以骨折為主
> - 連結本章：脂肪栓塞是創傷 ARDS 的「第三擊」；**長骨 24 h 內固定可降低 ARDS**；另外這位病人 Vt 要用 **PBW**（約 43 kg）算，不是 80 kg

### 哪些治療降死亡

> [!note]- 105-040｜哪一種處置對 ARDS 存活沒有幫助
> **情境**：五種 ARDS 處置
>
> **問**：哪一種對存活沒有幫助？
> - Inhaled NO → **沒有幫助**
> - 俯臥 → 有
> - 低潮氣容積 → 有
> - High PEEP／open lung → 有（考年觀點）
> - 早期 NMBA → 有（考年觀點）
>
> **答**：**Inhaled NO**
>
> **重點**：
> - **iNO 只暫時改善氧合，不降死亡**，可能傷腎 → NEJM 列為「**避免**」（除非致命低血氧）
> - PROSEVA 俯臥：28 天死亡 16.0% vs 32.8%
> - 現行：較高 PEEP 為條件式建議；NMBA 在 ROSE 後只是「考慮」

> [!note]- 112-025｜何種處置可降低 ARDS 死亡率
> **情境**：五種 ARDS 處置
>
> **問**：何者可降低死亡率？（類固醇／早期 NMBA／Vt 10 mL/kg／severe ARDS 俯臥／iNO）
>
> **答**：**Severe ARDS 使用俯臥**
>
> **重點**：
> - **PROSEVA**：P/F < 150，每次 ≥ 16 h → 28 天死亡 **16.0% vs 32.8%**（HR 0.39）
> - **ROSE**：早期 NMBA＋深鎮靜 vs 淺鎮靜，90 天死亡 42.5% vs 42.8%
> - Vt 10 mL/kg 不是保護性通氣；iNO 不降死亡
> - 類固醇：考年非答案（現在 DEXA-ARDS、ATS 2024 有條件建議；NEJM 仍列研究中）

> [!note]- 111-025｜ARDS 敘述何者錯誤：輕到中度 ARDS 應俯臥降死亡？
> **情境**：關於 ARDS 定義與治療的五個敘述
>
> **問**：何者錯誤？
> - Berlin 嚴重度以 P/F 區分 → 對
> - 最常見原因是肺炎與 sepsis → 對
> - 肺保護通氣（Vt 6 mL/kg）降低死亡 → 對
> - **Mild to moderate** ARDS 應考慮俯臥以降低死亡 → **錯**
> - 類固醇無法降低 ARDS 死亡 → 對（考年觀點）
>
> **答**：**Mild to moderate ARDS 應考慮俯臥以降低死亡率**
>
> **重點**：
> - 俯臥的證據在 **P/F < 150**（中重到重度）；**輕度沒有降死亡證據**（PROMILD 試驗仍在測輕中度）
> - 類固醇：考年視為無效；現行有 DEXA-ARDS（60 天死亡 21% vs 36%）、ATS 2024 條件式建議

> [!note]- 108-027｜ARDS 治療何者有誤：早期 ECMO 可改善嚴重 ARDS 存活？
> **情境**：關於 ARDS 治療的五個敘述
>
> **問**：何者有誤？
> - 及早找到並治療病因 → 對
> - 低 Vt（6 mL/kg）減少 VILI → 對
> - 俯臥可降低中重度（P/F < 120）死亡率 → 對
> - 早期 ECMO 可改善嚴重 ARDS 存活率 → **錯**（考年觀點）
> - 不建議常規使用類固醇 → 對（考年觀點）
>
> **答**：**早期 ECMO 可改善嚴重 ARDS 存活率**
>
> **重點**：
> - **EOLIA**：60 天死亡 35% vs 46%，**未達統計顯著**（P = 0.09）；ECMO 組出血輸血較多
> - 連結本章：之後的**貝氏分析、IPD 統合分析**支持 ECMO 有益 → NEJM 2026 把「轉介 ECMO」列在**重度的 Do**；考題依考年證據

> [!note]- 113-024、114-074｜ARDS 插管病人處置何者錯誤：短暫高壓 recruitment maneuver
> **情境**：關於 ARDS 插管病人處置的五個敘述
>
> **問**：何者錯誤？
> - 低潮氣容積（4–8 mL/kg）→ 對
> - 中重度 ARDS 俯臥 → 對
> - 短暫高壓（50–60 cmH2O）recruitment maneuver → **錯**
> - 不建議長時間使用 NMBA → 對
> - 適合者轉介 ECMO 中心 → 對
>
> **答**：**建議使用短暫高壓（50–60 cmH2O）recruitment maneuver**
>
> **重點**：
> - **ART** 試驗：recruitment＋依最佳 compliance 調 PEEP → 28 天死亡 **55.3% vs 49.3%**、氣壓傷與需引流 PNX 增加
> - ATS 2024 **強烈建議不要**長時間高壓 recruitment；NEJM 列為「**Avoid**」

> [!note]- 109-029｜COVID ARDS 插管後，哪些處置有幫助
> **情境**：54 歲男性（HTN、DM），接觸國外返國友人後發燒、呼吸道症狀
> - CXR 兩側毛玻璃為主浸潤，SpO2 < 90%
> - 24 h 內惡化，插管上呼吸器
>
> **問**：哪些有幫助？
> - Vt 10 mL/kg 以上確保血氧 → **錯**
> - PEEP 越低越好 → **錯**
> - 俯臥可降低氧氣需求 → 對
> - 鎮靜與 NMBA → 對
> - 水分限制 → 對
>
> **答**：**(3)+(4)+(5)**
>
> **重點**：
> - Vt 應 **4–8 mL/kg PBW**、Pplat < 30
> - 中重度 ARDS 考慮**較高** PEEP
> - 俯臥改善 V/Q；鎮靜＋NMBA 改善人機同步；**休克解除後保守輸液**（FACTT）
> - COVID ARDS 還要加 **dexamethasone**

> [!note]- 109-039｜ECLS 用於呼吸衰竭的效果何者錯誤
> **情境**：體外生命支持（ECLS／ECMO）用於呼吸衰竭的五個效果
>
> **問**：何者錯誤？
> - 改善低血氧 → 對
> - 改善高碳酸血症 → 對
> - 減少 VILI → 對
> - 減少 diaphragm myotrauma → 對（考年觀點）
> - 減少 DIC 的機會 → **錯**
>
> **答**：**減少 DIC 的機會**
>
> **重點**：
> - ECMO 需要**全身抗凝**，血液接觸人工管路會**活化凝血與發炎** → 出血、血栓、溶血、血小板減少
> - EOLIA：ECMO 組出血需輸血 46% vs 28%、嚴重血小板減少 27% vs 16%
> - 好處：直接氧合與移除 CO2 → 呼吸器可降到超保護設定

### 肺保護通氣

> [!note]- 107-027｜肺保護呼吸器策略何者正確
> **情境**：關於 ARDS 肺保護通氣的五個敘述
>
> **問**：何者正確？
> - Vt 10 mL/kg IBW 避免肺泡塌陷 → 錯
> - Pplat 最好 < 30 cmH2O → **對**
> - 不宜用 PEEP，以免 VILI → 錯
> - 增加 CO2 排除避免呼吸性酸中毒 → 錯
> - 給 100% 氧氣 → 錯
>
> **答**：**Plateau pressure 最好小於 30 cmH2O**
>
> **重點**：
> - ARMA：Vt 6 mL/kg PBW＋**Pplat ≤ 30** vs 12 mL/kg → 死亡 31.0% vs 39.8%
> - PEEP 用來防塌陷；容許 **permissive hypercapnia**（pH > 7.20–7.25）；用最低可接受 FiO2

### 呼吸器調整題

> [!note]- 111-033｜COVID ARDS，Vt 600 mL（60 kg），pH 7.34、PaCO2 51：該調哪個？
> **情境**：65 歲男性、體重 60 kg，COVID-19 ARDS，VC mode
> - FiO2 0.55、RR 16、**Vt 600 mL**、PEEP 10、最高吸氣流速 70 L/min
> - ABG：**pH 7.34、PaO2 72、PaCO2 51**、HCO3 28
>
> **問**：應調整哪個參數最妥當？（加 RR／降 FiO2／降 Vt／加吸氣流速／降 PEEP）
>
> **答**：**減少潮氣容積**
>
> **重點**：
> - Vt 600 mL ≈ **10 mL/kg**，遠超過保護範圍（依身高的 PBW 通常更低）
> - 🫁 本院 PC mode 對應的動作：**降 Pinsp** 讓 exhaled Vt 回到約 6 mL/kg PBW
> - pH 7.34、PaCO2 51 是可接受的 **permissive hypercapnia** → 不用加 RR
> - PaO2 72 不宜降 FiO2 或 PEEP

> [!note]- 112-033｜PC mode，FiO2 0.85、PEEP 6，PaO2 55：該調哪個？
> **情境**：75 歲男性、70 kg，ARDS，PC mode
> - **FiO2 0.85**、RR 18、PIP 20、**PEEP 6**
> - ABG：pH 7.34、**PaO2 55**、PaCO2 41、HCO3 26
>
> **問**：應調整哪個參數最妥當？（加 RR／降 FiO2／降 Vt／加吸氣壓力／加 PEEP）
>
> **答**：**增加 PEEP**
>
> **重點**：
> - 問題是**低血氧**（P/F ≈ 65，重度），FiO2 已 0.85 但 **PEEP 只有 6** → 依 PEEP/FiO2 表應搭配較高 PEEP
> - PaCO2 41 通氣尚可，不需調 RR；PIP 20 不高，不需降 Vt
> - 加吸氣壓力會增加 Vt 與 ΔP，不是改善氧合的首選
> - 🫁 PC 小提醒：PEEP 從 6 往上加時，若機器的 Pinsp 是「總壓力」型，ΔP 會被吃掉、Vt 變小 → 加完 PEEP 要回頭看 Vt

> [!note]- 113-034、114-032｜VC mode，Vt 560 mL（80 kg），pH 7.47、PaCO2 31：該調哪個？
> **情境**：70 歲男性、體重 80 kg，ARDS，VC mode
> - FiO2 0.50、RR 18、**Vt 560 mL**、最高吸氣流速 70 L/min、PEEP 10
> - ABG：**pH 7.47、PaO2 85、PaCO2 31**、HCO3 26
>
> **問**：應調整哪個參數最妥當？（加 RR／降 FiO2／降 Vt／加吸氣流速／加 PEEP）
>
> **答**：**減少潮氣容積**
>
> **重點**：
> - **呼吸性鹼中毒** → 分鐘通氣量過多
> - Vt 560 mL 以實際體重算是 7 mL/kg，但要用 **PBW**（依身高），一般身高的 70 歲男性 PBW 低於 80 kg → 很可能 **> 8 mL/kg PBW**
> - 降 Vt 同時符合肺保護並矯正過度通氣；氧合尚可不需動 FiO2、PEEP
> - 🫁 本院 PC mode 對應的動作：**降 Pinsp**（Vt 跟著變小）

### 模擬題

> [!question]- 模擬題 1（點開作答）
> 一位 ARDS 病人插管第 2 天，**PC mode**（被動、無自主呼吸）：Pinsp 17（PEEP 以上）、PEEP 14、FiO2 0.5、SpO2 95%，exhaled Vt 約 6 mL/kg PBW；吸氣末流速有回到 0。下列處置何者**最適當**？
>
> (A) ΔP 約 17，立即把 Pinsp 降到 Vt 4 mL/kg
> (B) 先做吐氣末閉合確認 total PEEP，並在持續輕壓胸腹時觀察 exhaled Vt 的變化
> (C) 做 40 cmH2O 持續 40 秒的 recruitment maneuver，再把 PEEP 加到 18
> (D) 因為 SpO2 不錯，表示 PEEP 14 是最佳設定
> (E) 開始 inhaled nitric oxide 降低 PVR
>
> > [!success]- 答案與詳解
> > **答案：(B)**
> >
> > - 被動、吸氣末流速歸零 → Pplat ≈ 17 ＋ 14 ＝ 31、ΔP ≈ 17（偏高）；但 ΔP 要用 **total PEEP** 算，先確認有沒有 auto-PEEP
> > - PC 下**輕壓胸腹若 exhaled Vt 反而變大**（同樣壓力吹進更多）→ **過度膨脹** → 應先**降 PEEP**，而不是直接降 Pinsp
> > - (A) 降 Vt（降 Pinsp）是最後一步，要先排除 airway closure 與過度膨脹
> > - (C) 持續高壓 recruitment maneuver 屬「避免」（ART 死亡增加）
> > - (D) 氧合好不代表 PEEP 對：過度膨脹讓 CO 下降，PaO2 可能假性改善
> > - (E) iNO 只在致命低血氧短暫使用

> [!question]- 模擬題 2（點開作答）
> 下列關於 ARDS 的敘述，何者**正確**？
>
> (A) PROSEVA 的俯臥應用在 P/F < 300 的所有 ARDS
> (B) 第一次俯臥後氧合沒有改善，就應停止俯臥
> (C) 非 COVID 中重度 ARDS 若要用類固醇，應在診斷後早期開始，不應在 ARDS 發生 14 天後才開始
> (D) 流感相關 ARDS 應常規給予 dexamethasone 6 mg
> (E) 不穩定的骨盆骨折是俯臥的唯一絕對禁忌
>
> > [!success]- 答案與詳解
> > **答案：(C)**
> >
> > - (A) 錯：PROSEVA 收 **P/F < 150**（FiO2 ≥ 0.6、PEEP ≥ 5）
> > - (B) 錯：PROSEVA 次級分析中，第一次有無氧合反應**存活無差別**；沒有驗證過的停止標準
> > - (C) 對：ARDSNet 顯示 > 14 天才開始死亡增加
> > - (D) 錯：流感**不建議常規**使用類固醇
> > - (E) 錯：唯一公認絕對禁忌是**不穩定脊椎損傷**

## 相關筆記

- [[critical-care/icu-sedation|ICU 止痛、鎮靜與肌肉鬆弛劑]]（RASS、propofol／dex、cisatracurium、TOF）
- [[critical-care/patient-ventilator-synchrony|病人與呼吸器同步]]（PC mode 看波形：double trigger、ineffective trigger、先調呼吸器再談鎮靜）
- [[critical-care/ventilator-troubleshooting|呼吸器 Troubleshooting 實戰（PC mode）]]（16 個病例練習：alarm、auto-PEEP、overdrive、疊氣）
- [[critical-care/index|重症醫學]]
- [[critical-care/icu-book/icu-11-fluid-management|ICU Book 11｜輸液管理]]（fluid responsiveness、de-resuscitation）
- [[critical-care/icu-book/icu-10-iv-fluids|ICU Book 10｜靜脈輸液]]
- [[critical-care/icu-nutrition|重症營養]]（EDEN trophic feeding、prone 時的 EN）
- [[critical-care/ccu-orientation/ccu-4-shock-hf|CCU：休克、MCS、急性心衰]]
- [[pulmonology/emergent-airway-management|緊急呼吸道處置]]（插管）
- [[infectious-disease/pneumonia/pna-3-cap-treatment|CAP 治療]]（嚴重 CAP 的類固醇）
- [[infectious-disease/pneumonia/pna-5-hap-vap|HAP／VAP]]
- [[infectious-disease/covid-19-idsa/covid-2-hospitalized|COVID-19 住院治療]]（dexamethasone）
- [[infectious-disease/influenza-idsa/index|流感 IDSA]]
- [[critical-care/severe-community-acquired-pneumonia|重症社區型肺炎 Severe CAP]]（肺炎造成的呼吸衰竭與 ARDS）

## 參考資料

- Calfee CS, McAuley DF. Acute Respiratory Distress Syndrome. *N Engl J Med*. 2026;395:2027–2042. doi:10.1056/NEJMra2601172（參考資料庫：`重症醫學/ARDS NEJM 2026.pdf`）
- Wongtirawit N, Menga LS, Brito R, et al. ARDS management beyond the guidelines: a practical physiology-based approach to individualized care. *Intensive Care Med*. 2026. doi:10.1007/s00134-026-08563-7（老師補充）
- Ehrmann S, Li J, Liu L, Guérin C. Prone positioning in ARDS. *Intensive Care Med*. 2026.（老師補充）
- Munshi L, Rubenfeld G, Wunsch H. Beyond the ventilator: deploying adjuvant therapies across the course of ARDS. *Intensive Care Med*. 2026.（老師補充）
- Daoud T, Villar J, Annane D. Corticosteroids in ARDS: old controversies, new insights, and future directions. *Intensive Care Med*. 2026.（老師補充）
- Lassola S, Cipulli F, Balzani E, et al. ARDS management in trauma patients. *Intensive Care Med*. 2026. doi:10.1007/s00134-026-08581-5（老師補充）
- Schippers JR, Bogaard HJ, Aman J. Measuring and managing pulmonary edema in ARDS: a narrative review. *Crit Care*. 2026;30:258.（老師補充）
- Chacko B, Peter JV, Tharyan P, John G, Jeyaseelan L. Pressure-controlled versus volume-controlled ventilation for acute respiratory failure due to acute lung injury (ALI) or acute respiratory distress syndrome (ARDS). *Cochrane Database Syst Rev*. 2015;(1):CD008807. doi:10.1002/14651858.CD008807.pub2（PC mode 段落）
- Rittayamai N, Katsios CM, Beloncle F, Friedrich JO, Mancebo J, Brochard L. Pressure-controlled vs volume-controlled ventilation in acute respiratory failure: a physiology-based narrative and systematic review. *Chest*. 2015;148(2):340–355. doi:10.1378/chest.14-3169（PC mode 段落）
- 內專考題：[內專刷題網站](http://imboard.dirty-wolf.com/)（105-029、105-040、107-027、107-037、108-026、108-027、109-029、109-039、111-025、111-033、112-025、112-033、113-024、113-034、114-032、114-074）
