---
title: ICU 出血疾病與凝血檢查 Bleeding Disorders and Tests for Assessing Coagulation
aliases:
  - Bleeding disorders
  - Coagulopathy in ICU
  - ICU 凝血異常
  - 出血疾病
  - HIT
  - Heparin-induced thrombocytopenia
  - DIC
  - Disseminated intravascular coagulation
  - Massive transfusion
  - TEG ROTEM
  - 抗凝劑反轉
tags:
  - 重症
  - 血液腫瘤
  - Hall Principles of Critical Care
---

> [!abstract] 一句話重點
> - **ICU 出血分三類**：
>   1. **血小板問題**（數量少或功能差）
>   2. **凝血因子問題**（PT、aPTT 延長）
>   3. **兩者都有**（DIC、massive transfusion、肝病、ECMO、HELLP）
> - **先顧三個輔因子**：**ionized Ca > 1.1 mmol/L**、**體溫 < 34°C 就積極回溫**、pH < 7.1 會影響凝血，但**不為了止血打 bicarbonate**
> - **看 PT／aPTT 的組合**：只 PT 長 → FVII、vitamin K、肝、warfarin；只 aPTT 長 → heparin、FVIII/IX/XI、vWD、inhibitor、lupus anticoagulant → 做 **mixing test**；兩者都長 → common pathway、DIC、嚴重肝病、大量出血
> - **HIT**：用 heparin **5–10 天**血小板掉 ≥ 50% → 先算 **4Ts** → 中高分就**停所有 heparin（含沖管）**、改 **argatroban 或 bivalirudin**；**==不輸血小板（除非出血）==**；**==血小板恢復前不開 warfarin==**
> - **DIC 是症候群不是診斷**：治療原因；出血或高風險者 **血小板 > 50k、INR ≤ 1.5、fibrinogen > 100 mg/dL**；有血栓才給 heparin
> - **抗凝劑出血**：
>   - UFH → **protamine 1 mg／100 U**
>   - warfarin → **IV vitamin K 5–10 mg＋4F-PCC**（第一線）
>   - dabigatran → **idarucizumab**
>   - Xa 抑制劑 → **4F-PCC**
>   - 🆕 **andexanet alfa 2025-12 已退出美國市場**
> - **Massive transfusion**：**RBC:plasma:platelet ≈ 1:1:1**、血品加溫、追 iCa；外傷 3 小時內 **TXA**
> - 🆕 **2025 AABB／ICTMG**：可壓迫部位放 CVC → **血小板 < 10k** 才輸（原書 20k）；腰椎穿刺 < 20k

> [!info] 這篇的來源與讀法
> - **主要來源**：Kress JP, Drumheller B. Chapter 93: Bleeding Disorders and Tests for Assessing Coagulation. *Hall, Schmidt and Wood's Principles of Critical Care*, 5th ed（參考資料庫：`重症醫學/Bleeding disorders重症.pdf`）
> - 原書之後的新資料已用 🆕 標出：
>   - **REVISE 2024**（呼吸器病人的 pantoprazole 預防）
>   - **Andexanet alfa 退出美國市場**（FDA 2025-12；ANNEXA-I）
>   - **2025 AABB／ICTMG 血小板輸注指引**、**PACER 2023**（放 CVC 前要不要輸血小板）
>   - **ISTH 2025 DIC 新定義與評分**、**SIC score**
>   - **CRYOSTAT-2 2023**（外傷早期大劑量 cryo）
> - 和其他筆記的分工：
>   - [[critical-care/thrombotic-microangiopathy|TMA（TTP、HUS）]]：原書把 TTP 放在下一章，這篇只講鑑別
>   - [[critical-care/ccu-orientation/ccu-2-anticoagulation|CCU 抗凝]]：heparin drip 怎麼調、HIT 流程投影片
>   - [[gastroenterology/antithrombotic-endoscopy-bsg-esge/ate-3-acute-bleeding|抗栓藥物與急性 GI 出血]]、[[cardiology/atrial-fibrillation/af-esc-2024-2-anticoagulation|AF 抗凝]]：抗凝劑出血在各科的處理
> - **怎麼讀**：🧠 先打通邏輯（四步驟地圖：機轉 → 檢驗 → 疾病 → 治療）→ 🔰 重症小白先讀（照著做）→ 🗺️ 總綱（值班一張圖）→ 📚 原書深入（細節與證據）

## 🧠 先打通邏輯：從凝血機轉到治療

> [!info] 這段在做什麼
> 把整章串成**一張地圖**：止血分四步 → 每一步的「零件」→ 零件壞了是什麼病 → 哪個檢查看得到 → 補什麼或拿掉什麼。之後讀任何一個疾病，都回到這張地圖找位置。依原書 Table 93-3、Table 93-4、Table 93-9 與一般凝血生理整理。

### 一張地圖：止血的四個步驟

<div class="ov">
<div class="ov-head">🧭 止血四步驟：壞在哪一步，就補哪一步</div>
<div class="ov-grid">
<div class="ov-card"><div class="ov-t">① 血小板栓（primary hemostasis）</div><ul><li><b>零件</b>：血管壁、<b>血小板</b>（數量＋功能）、<b>vWF</b>（把血小板黏到 collagen）</li><li><b>壞掉</b>：血小板少（ITP、sepsis、稀釋）、功能差（aspirin、clopidogrel、<b>尿毒</b>）、vWD／後天 vWS（ECMO、AS）</li><li><b>檢查</b>：血小板數、抹片；TEG <b>MA</b>；<b>PT／aPTT 看不到功能異常</b></li><li><b>修</b>：<b>血小板</b>、<b>DDAVP</b>（放出 vWF）、停藥、透析</li></ul></div>
<div class="ov-card"><div class="ov-t">② 凝血因子 → thrombin → fibrin（secondary hemostasis）</div><ul><li><b>零件</b>：VII（外源）、XII／XI／IX／VIII（內源）、<b>X、V、II、fibrinogen</b>（共同）＋Ca</li><li><b>壞掉</b>：<b>抗凝劑</b>、vitamin K 缺乏、肝病、血友病、<b>inhibitor</b>、稀釋、消耗（DIC）</li><li><b>檢查</b>：<b>PT、aPTT</b>、TT、fibrinogen；TEG <b>R、K、α</b></li><li><b>修</b>：<b>解藥</b>（protamine、vitamin K、idarucizumab）、<b>PCC</b>、<b>FFP</b>、<b>cryo</b>（fibrinogen）</li></ul></div>
<div class="ov-card"><div class="ov-t">③ 凝塊穩定（交聯）</div><ul><li><b>零件</b>：<b>FXIII</b> 把 fibrin 交聯成牢固的網</li><li><b>壞掉</b>：FXIII 缺乏（罕見）→ <b>延遲性出血</b></li><li><b>檢查</b>：<b>PT、aPTT、TT、fibrinogen 全部正常</b>（內專 112-132）</li><li><b>修</b>：cryo（含 FXIII）、FXIII 濃縮劑</li></ul></div>
<div class="ov-card"><div class="ov-t">④ 纖溶（把凝塊拆掉）</div><ul><li><b>零件</b>：plasminogen → <b>plasmin</b>（tPA 啟動）</li><li><b>壞掉</b>：<b>纖溶亢進</b>（外傷、肝病、DIC 某些型、大量輸血）</li><li><b>檢查</b>：D-dimer／FDP（只說「有在拆」）；TEG <b>LY30</b>（拆太快）</li><li><b>修</b>：<b>TXA</b>、aminocaproic acid</li></ul></div>
</div>
</div>

> [!tip] 整個系統的「環境」：Ca、體溫、pH
> 四個步驟都是酵素反應或細胞功能，所以**低血鈣、低體溫、嚴重酸中毒會讓每一步同時變差**——這就是為什麼大量輸血要先補 Ca、加溫（第 4 節）。

### PT 和 aPTT 各看到哪一段

```mermaid
flowchart TB
    subgraph PTONLY["只有 PT 看得到"]
        F7["VII"]
    end
    subgraph APTTONLY["只有 aPTT 看得到"]
        direction LR
        F12["XII"] --> F11["XI"] --> F9["IX"] --> F8["VIII（vWF 保護）"]
    end
    subgraph COMMON["PT、aPTT 都看得到（共同路徑）"]
        direction LR
        X["X"] --> V["V"] --> II["II（prothrombin → thrombin）"] --> FG["Fibrinogen → fibrin"]
    end
    F7 --> X
    F8 --> X
    FG --> TT["TT／fibrinogen 只看最後一步"]
    style PTONLY fill:#eef6ff,stroke:#5b8def
    style APTTONLY fill:#fff4e5,stroke:#e0a040
    style COMMON fill:#fde8e8,stroke:#d9534f
    style TT fill:#e8f7ee,stroke:#3a9a5b
```

*依原書 Figure 93-1 與 Table 93-9 的內容重新繪製*

把疾病和藥物放到這張圖上，Table 93-9 就不用背：

| 壞在哪 | 結果 | 例子 | 為什麼 |
| --- | --- | --- | --- |
| **只有 VII** | **只有 PT 長** | **Warfarin 初期**、**輕度 vitamin K 缺乏**、**肝病早期** | Vitamin K 依賴因子是 **II、VII、IX、X**；其中 **FVII 半衰期最短（幾小時）**，所以最先掉、PT 最先長 |
| **只有內源段** | **只有 aPTT 長** | **UFH**、血友病 A／B（VIII／IX）、**vWD**、**anti-FVIII inhibitor**、lupus anticoagulant、FXII 缺乏 | UFH 讓 antithrombin 抑制 thrombin 與 Xa，臨床用 aPTT 監測；**vWD 因為 VIII 失去 vWF 保護**；FXII 只影響試管、不出血 |
| **共同路徑或多段一起** | **兩者都長** | **DIC**、**大量出血／稀釋**、**嚴重肝病**、**嚴重 vitamin K 缺乏**、**Xa 抑制劑**、低 fibrinogen | 掉的因子在共同段，或很多段一起掉 |
| **在 fibrin 之後** | **全部正常** | **FXIII 缺乏** | 檢查在 fibrin 形成時就停了，看不到交聯 |
| **不在凝血因子** | **PT、aPTT 正常** | **血小板少或功能差**、vWD 輕型、**ITP、TTP、HELLP** | 要看血小板數、抹片、TEG MA |

> [!tip] 只有 aPTT 長時，用 mixing test 分「缺零件」還是「有破壞者」
> - 加入正常血漿 → **補回零件** → aPTT 回正常 = **缺乏**（血友病、vWD）
> - 加了還是長 = **有東西在抑制**：heparin（先排除）、lupus anticoagulant（加 phospholipid 會矯正）、**anti-FVIII**（37°C 孵育 1–2 小時後**更長**）

### 出血長相也指向是哪一步

| | ① 血小板栓的問題 | ② 凝血因子的問題 |
| --- | --- | --- |
| **出血部位** | **皮膚黏膜**：petechiae、瘀斑、牙齦、鼻、GI、月經 | **深部**：肌肉血腫、**後腹腔**、關節 |
| **時間** | 傷口**一開始就流**（第一道栓塞沒形成） | **先止住、之後又流**（血小板栓有了，但沒有 fibrin 加固） |
| **ICU 例子** | 導管口、插管處滲血、GI 黏膜出血 | 自發性肌肉或後腹腔血腫（**後天血友病**、抗凝過量） |

*依一般凝血生理整理（原書在各疾病段落分別描述）*

### 一個關鍵轉折：血小板低，不一定是「缺」

<div class="oncall">
<div class="oc-start">血小板低或凝血因子低的時候，先問：<b>它們是被「用掉在血栓裡」了嗎？</b></div>
<div class="oc-split">
<div class="oc-box b"><span class="oc-ans">真的缺（出血病）</span><br/>生成少、稀釋、被抗體清掉、功能差、被藥物抑制<br/>例：大量輸血稀釋、warfarin、血友病、ITP、尿毒<br/>→ <b>補零件或給解藥</b></div>
<div class="oc-box r"><span class="oc-ans">被血栓用掉（血栓病）</span><br/><b>HIT</b>：抗體活化血小板 → 血栓<br/><b>TTP</b>：大型 vWF → 微血管血小板栓<br/><b>DIC</b>：全身凝血活化 → 消耗<br/><b>APS</b>：aPTT 長卻是血栓<br/>→ <b>關掉引擎</b>（停 heparin＋抗凝、TPE、治療原因）；<b>沒出血不補血小板</b></div>
</div>
<div class="oc-note">這就是為什麼 HIT、TTP 不預防性輸血小板，而 DIC 只在出血或高風險時補</div>
</div>

### 治療也是同一張地圖

| 哪一步 | 補零件 | 移除破壞者／解藥 | 原書重點 |
| --- | --- | --- | --- |
| **環境** | **Ca**（iCa > 1.1）、**加溫** | — | 不用 bicarbonate 止血 |
| **① 血小板栓** | **血小板**（random 每單位 +5–10k；apheresis +30–60k） | 停 aspirin、clopidogrel；**透析**（尿毒） | **DDAVP**：放出 vWF、FVIII → 尿毒、vWD、輕型血友病 A |
| **② 凝血因子** | **4F-PCC**（濃縮的 II、VII、IX、X）、**FFP**（全部因子但稀、量大）、**cryo**（fibrinogen、VIII、vWF、XIII） | **Protamine**（UFH）、**vitamin K**（warfarin，要時間）、**idarucizumab**（dabigatran） | Warfarin：vitamin K **重新製造**＋PCC **立刻補上**，兩個一起給 |
| **③ 交聯** | Cryo、FXIII 濃縮劑 | — | — |
| **④ 纖溶** | — | **TXA**（擋 plasminogen） | 外傷 3 小時內有效；GI 出血沒效、VTE 增加 |

> [!tip] 為什麼 PCC 比 FFP 快？
> FFP 是「稀的全套零件」：1 mL ≈ 1 單位因子，要 15–30 mL/kg 才夠（70 kg 就是 1–2 公升），還要解凍、配血型、擔心容積與 TRALI。PCC 是**只濃縮 warfarin 缺的那幾個**（II、VII、IX、X），小體積、幾分鐘推完。

**TEG 也是同一張地圖**：R time ＝ ② 開始得慢（缺因子、heparin）→ FFP／PCC／protamine；K、α ＝ ② 長得慢（fibrinogen）→ cryo；MA ＝ ① 不夠硬（血小板）→ 血小板、DDAVP；LY30 ＝ ④ 拆太快 → TXA。

### 用同一套三個問題推理

> [!example] 三個問題
> 1. **壞在哪一步？**：出血長相＋血小板數＋PT／aPTT／fibrinogen（必要時 mixing test、TEG）
> 2. **為什麼壞？**：缺（生成少、稀釋、抗體清除）、被抑制（藥物、inhibitor）、還是**被血栓用掉**
> 3. **怎麼修？**：補那一步缺的零件、給解藥或移除原因；**血栓病就先關引擎**

| 病人 | ① 壞在哪一步 | ② 為什麼 | ③ 怎麼修 |
| --- | --- | --- | --- |
| **吃 warfarin、GI 出血、INR 4.5** | ②；PT 長（II、VII、IX、X 少） | **被藥物抑制**（肝臟做不出有功能的因子） | **Vitamin K**（重新製造，要數小時）＋**4F-PCC**（馬上補）；PCC 沒有才 FFP |
| **Heparin 第 8 天血小板 240k → 88k、新 DVT** | ①；血小板少、PT／aPTT 正常 | **被血栓用掉**（抗 PF4-heparin 抗體活化血小板） | **關引擎**：停所有 heparin、argatroban；**不輸血小板**；血小板恢復前不開 warfarin（protein C 半衰期短，太早開更容易血栓） |
| **Septic shock、血小板 40k、INR 2.1、fibrinogen 80、D-dimer 很高、導管口滲血** | ①＋②＋④ 都有 | **全身凝血被 sepsis 活化 → 消耗**（DIC） | **治療 sepsis**；正在出血 → 血小板 > 50k、FFP 讓 INR ≤ 1.5、cryo 讓 fibrinogen > 100；有血栓才 heparin |
| **70 歲、自發後腹腔血腫、PT 正常、aPTT 長、mixing 孵育後更長** | ②；只有內源段（VIII） | **被抑制**（anti-FVIII 自體抗體） | 補 VIII 會被抗體吃掉 → **繞過 VIII**：rFVIIa、aPCC；免疫抑制拿掉抗體 |

> [!tip] 讀完這段再往下
> 🔰 小白版是「怎麼做」、🗺️ 總綱是「值班一張圖」、📚 原書深入是「細節與證據」；每個疾病都可以先問：**它在四步驟的哪一步？是缺、被抑制，還是被血栓用掉？**

## 🔰 重症小白先讀：血小板低、INR 高、一直滲血的病人

> [!info] 這段在做什麼
> 把原書整合成一條能照著做的路線。實際藥物、劑量與輸血門檻依院內藥典、輸血委員會規範與血液科意見調整。

### 先建立兩個觀念

1. **數字異常 ≠ 要矯正**：ICU 病人 PT、D-dimer、血小板異常非常常見，**沒有出血、也不做高風險處置**時，多數不需要預防性輸血；原書引用的研究顯示，**輕度凝血異常的人做 CVC、thoracentesis、paracentesis，出血不會比較多**
2. **先分類再處理**：每一類的「藥」不一樣——HIT 要**換抗凝劑**、ITP 要**類固醇／IVIG**、TTP 要 **TPE**、warfarin 要 **PCC**、DIC 要**治療原因**；把所有血小板低都拿去輸血小板，會在 HIT、TTP 犯大錯

> [!tip] 一句話版本
> **「出血先壓、先顧 Ca／體溫／pH → 看血小板與 PT／aPTT／fibrinogen 的組合分類 → 找原因（藥物、heparin、sepsis、肝、輸血）→ 有出血或要做高風險處置才針對缺什麼補什麼」**

### ICU 出血的三大類一眼看

<div class="ov">
<div class="ov-head">🧭 ICU 出血三大類（依原書分類整理）</div>
<div class="ov-grid">
<div class="ov-card"><div class="ov-t">① 血小板數量少</div><ul><li><b>生成少</b>：感染、酒精、化療、B12／folate、MDS、肝硬化</li><li><b>破壞多</b>：<b>sepsis</b>、DIC、<b>HIT</b>、ITP、TTP、藥物（DITP）、PTP</li><li><b>分布／稀釋</b>：脾腫大、大量輸血</li><li>先排除 <b>EDTA 假性血小板低</b></li></ul></div>
<div class="ov-card"><div class="ov-t">② 血小板功能差</div><ul><li><b>藥物</b>：aspirin、clopidogrel、GP IIb/IIIa</li><li><b>尿毒症</b>：透析＋DDAVP</li><li><b>ECMO</b>、主動脈瓣狹窄：後天 vWS</li><li>先天：Bernard-Soulier、Glanzmann</li></ul></div>
<div class="ov-card"><div class="ov-t">③ 凝血因子</div><ul><li><b>抗凝劑</b>：heparin、warfarin、DOAC</li><li><b>Vitamin K 缺乏</b>、肝病</li><li><b>Inhibitor</b>：後天血友病（anti-FVIII）</li><li>vWD、血友病</li></ul></div>
<div class="ov-card"><div class="ov-t">④ 兩者都有</div><ul><li><b>DIC</b></li><li><b>Massive transfusion</b>／外傷</li><li><b>末期肝病</b></li><li><b>ECMO</b>、<b>HELLP</b></li></ul></div>
</div>
</div>

### 🧮 實戰演練：MICU 第 7 天血小板掉一半的病人

> [!info] 虛構病例，自行設計；原書沒有這個病例

> [!example] 情境
> 68 歲男性、**70 kg**，因 pneumonia 併 septic shock 插管住 MICU。入院起 **UFH 5,000 U SC q8h** 預防 DVT，動脈導管用 heparin 沖洗。
> - 入院血小板 **240k**；第 7 天 **95k**，第 8 天 **88k**
> - 第 8 天右腿腫脹，超音波：**右 femoral vein DVT**
> - 感染指標在改善、血壓已脫離升壓劑；PT／aPTT 正常、fibrinogen 410 mg/dL

**第 0 分鐘：這是 sepsis 的血小板低嗎？**

- Sepsis 的血小板低通常在**前幾天**出現，隨感染改善回升
- 這個病人**感染在改善、血小板反而第 7 天開始掉**，又**出現新的血栓** → 要想到 **HIT**
- **PT、aPTT、fibrinogen 正常** → 不像 DIC

**第 5 分鐘：算 4Ts**

| 項目 | 病人 | 分數 |
| --- | --- | --- |
| **T**hrombocytopenia | 240k → 88k，掉 **63%**、最低 88k（≥ 20k） | 2 |
| **T**iming | heparin 第 **7 天**開始掉（第 5–10 天） | 2 |
| **T**hrombosis | **新的 DVT** | 2 |
| o**T**her causes | Sepsis 可能也有貢獻 | 1 |
| **合計** | | **7 → 高度可能（6–8）** |

**第 10 分鐘：處置（不等檢驗結果）**

- **停掉所有 heparin**：SC UFH、**動脈導管沖洗液**、heparin-coated catheter、LMWH 都要停
- 送 **anti-PF4 immunoassay**；陽性或灰色地帶 → 送**功能性檢驗**（SRA、HIPA）
- **立刻開始非 heparin 抗凝**：原書建議 **IV argatroban 或 bivalirudin**，用 **aPTT** 監測
- **不輸血小板**（沒有出血）
- **不開 warfarin**：等血小板回到基準值
- 病歷、過敏欄位**標註 HIT**

**之後幾週**

- 每天追血小板，直到回到基準值
- 血小板恢復後才開始 **warfarin**，和 argatroban **重疊**到 INR 達標
- 這個病人**有血栓 → 至少 3 個月**；沒有血栓的 HIT → 再 **4–6 週**

> [!tip] 這個病人教了我們什麼
> 1. **Sepsis 病人血小板低很常見，但「時間點不對」要想 HIT**：heparin 第 5–10 天、感染改善卻反而掉
> 2. **HIT 是「血栓」的病，不是出血的病**：血小板很少 < 20k、出血少見
> 3. **沖管的 heparin 也算**
> 4. **Warfarin 太早開**（血小板還低時）→ protein C 下降 → venous limb gangrene

### 🩺 每天查房：出血與凝血五問

| # | 問題 | 看什麼 | 怎麼決定 |
| --- | --- | --- | --- |
| 1 | **有沒有在出血？多嚴重？** | 生命徵象、Hb 趨勢、引流、傷口、大便、神經學 | 依原書 **Table 93-2**：心跳 ↑ ≥ 20、收縮壓掉 ≥ 20 mmHg、Hb 掉 ≥ 2 g/dL、關鍵部位（顱內、心包膜、脊髓、後腹腔）、輸 2 單位 Hb 不升 → **major bleeding** |
| 2 | **血小板在掉嗎？為什麼？** | 血小板趨勢（**比基準掉 ≥ 30% 就有意義**）、抹片、heparin 暴露天數 | 抹片有團塊 → citrate tube 重驗；heparin 5–10 天 → 4Ts；schistocytes → TTP／DIC |
| 3 | **PT／aPTT／fibrinogen 是哪種組合？** | 原書 **Table 93-9**、**Table 93-11** | 只 aPTT 長 → 先排除 heparin 污染，再做 mixing test |
| 4 | **輔因子有顧好嗎？** | **iCa、體溫、pH** | iCa > 1.1 mmol/L；< 34°C 回溫；不用 bicarbonate 止血 |
| 5 | **抗凝、抗血小板、PPI、DVT 預防該不該繼續？** | 出血風險 vs 血栓風險 | 出血 → 停藥、反轉；呼吸器病人 → 🆕 **pantoprazole 預防**（REVISE 2024） |

### 🚑 出狀況怎麼辦

| 狀況 | 先想到 | 怎麼處理 |
| --- | --- | --- |
| **大出血＋休克** | Massive transfusion | 壓住出血源、**啟動 MTP**（RBC:plasma:platelet ≈ **1:1:1**）、**血品加溫**、追 **iCa、K**、INR、aPTT、fibrinogen、血小板；外傷 → **TXA**（3 小時內） |
| **吃 warfarin 出血、INR 高** | VKA 出血 | **停 warfarin**＋**IV vitamin K 5–10 mg**＋**4F-PCC**（依 INR 與體重；沒有 PCC 才用 FFP 15–30 mL/kg） |
| **吃 dabigatran 大出血** | DTI | **Idarucizumab 5 g IV** |
| **吃 apixaban、rivaroxaban 大出血** | Xa 抑制劑 | **4F-PCC**；🆕 andexanet 已退出美國市場 |
| **UFH drip 中出血** | Heparin | 停 drip；**protamine 1 mg／每 100 U**（估最近幾小時給的量）、**≤ 5 mg/min** 慢推 |
| **Heparin 第 5–10 天血小板掉一半、新血栓** | **HIT** | 4Ts；停**所有** heparin；**argatroban／bivalirudin**；不輸血小板 |
| **Sepsis＋PT／aPTT 長、血小板低、fibrinogen 低、D-dimer 很高** | **DIC** | 治療原因；出血或高風險 → 血小板 > 50k、**INR ≤ 1.5**（FFP）、**fibrinogen > 100**（cryo）；有血栓才 heparin |
| **輸血後 3–12 天血小板極低（常是經產婦）** | **PTP** | **IVIG**＋類固醇；嚴重者換血 |
| **尿毒症病人滲血** | Uremic platelet dysfunction | **透析**＋**DDAVP** |
| **ECMO 病人黏膜出血** | 後天 vWS、抗凝 | 檢查 aPTT、血小板、fibrinogen；依原因處理 |
| **只有 aPTT 長、自發性肌肉或後腹腔血腫、老人或產後** | **後天血友病 A**（anti-FVIII） | Mixing test **不矯正**（孵育後更長）；照會血液科；**bypassing agent（rFVIIa、aPCC）**、免疫抑制 |
| **懷孕、高血壓、RUQ 痛、血小板 < 100k、LDH > 600** | **HELLP** | 控制血壓、**盡快生產**；血小板 < 20k 才輸 |

### 👥 特殊病人速查

| 病人 | 重點 |
| --- | --- |
| **肝硬化** | PT 長不等於會出血（抗凝蛋白也少）；**TEG 引導**可大幅減少輸血（原書 RCT：任何輸血 **31% vs 100%**）；D-dimer 基礎值就高 |
| **ITP** | 輸的血小板很快被破壞 → **只有危及生命出血**才輸，同時給 **IVIG＋類固醇** |
| **TTP** | 避免預防性輸血小板，見 [[critical-care/thrombotic-microangiopathy|TMA]] |
| **洗腎、尿毒症** | 透析＋DDAVP；DDAVP 重複給會**快速耐受**（tachyphylaxis） |
| **ECMO** | 血小板低、fibrinogen 先高後低、**後天 vWS**；ACT 監測高劑量 heparin |
| **主動脈瓣狹窄＋GI 出血** | **Heyde syndrome**（angiodysplasia＋後天 vWS）；換瓣才是根本 |
| **懷孕** | **HELLP**（PT／aPTT 正常、D-dimer 正常）vs DIC vs TTP；HELLP 補體活化，有 eculizumab 有效的報告 |
| **血液惡性腫瘤** | 預防性輸血小板門檻 **10k**（原書；🆕 2025 指引同） |
| **HIT 病史要再用 heparin**（例如心臟手術） | 照會血液科；平常病歷要標註 |

### 💬 護理師常問

> [!question]- 「血小板 35k，病人要放 central line，要不要先輸？」
> - 原書：床邊針刺類處置（**CVC、LP**）**20k** 就夠；輕度凝血異常做 CVC、thoracentesis、paracentesis 出血都很少
> - 🆕 **2025 AABB／ICTMG**：**可壓迫部位**（jugular、femoral）放 CVC → **< 10k** 才建議輸（條件式建議）
> - 🆕 **PACER 2023**（血小板 10–50k）：不輸的那組 catheter 相關出血較多，**未達不劣性**；出血多在血液科病房、血小板 < 30k
> - 實務：**超音波引導**、選**可壓迫部位**、有經驗的人放

> [!question]- 「病人要做 thoracentesis，INR 1.8，要先給 FFP 嗎？」
> - 原書：608 位 thoracentesis／paracentesis，整體出血 **0.2%**；**PT、aPTT < 2 倍、血小板 50–100k** 的病人出血沒有增加
> - FFP 本身有 **TRALI、TACO、感染**風險，而且 **10 mL/kg 常常矯正不了 INR**

> [!question]- 「病人 HIT，血小板只有 40k，要輸血小板嗎？」
> - **不要**（除非有明顯出血）：HIT 是**血栓**的病，輸血小板可能「火上加油」
> - 重點是**停 heparin＋開 argatroban**

> [!question]- 「動脈導管的 heparin 沖洗液也要拿掉嗎？」
> - **要**：HIT 時任何 heparin 暴露都要停，包括**低劑量沖管**、heparin-coated catheter、LMWH
> - 改用 **生理食鹽水**沖洗

> [!question]- 「Protamine 怎麼打？病人說臉紅、血壓掉？」
> - 劑量：**1 mg 中和 100 U heparin**；用 aPTT 追蹤效果
> - **慢推 ≤ 5 mg/min**：太快會**過敏、低血壓、心搏過慢**
> - Protamine 對 **LMWH 只部分中和**；對 **fondaparinux、danaparoid 無效**

> [!question]- 「Cryo 一次要輸幾單位？」
> - 原書：目標 **fibrinogen > 100 mg/dL**，起始通常 **5–10 單位**；之後依 fibrinogen 濃度調整
> - Cryo 體積小（每單位 10–15 mL），適合**容積負荷過多**的病人

> [!question]- 「血小板輸了沒升？」
> - 原書：每單位 random-donor 血小板升 **5–10k**（所以常給 **6 單位一組**）；**一袋 apheresis 升 30–60k**
> - 輸完要追血小板；沒升 → 想**破壞增加**：ITP、抗血小板抗體、DIC、DITP、sepsis

### 📝 醫囑範例（依院內藥典、輸血規範調整）

> [!example] 範例 A：高度懷疑 HIT（70 kg，4Ts 7 分、有 DVT）
> - **D/C 所有 heparin**：SC UFH、heparin flush（動脈導管改 **N/S**）、LMWH
> - 送 **anti-PF4/heparin antibody**（immunoassay）；依結果送功能性檢驗
> - **Argatroban** IV continuous infusion，依 **aPTT** 調整（起始劑量依院內 protocol；**肝功能差要減量**）
> - 每天 CBC；**不輸血小板**（除非出血）
> - 血小板回到基準值後：開 **warfarin**，和 argatroban 重疊到 INR 達標（argatroban 本身會讓 INR 上升，依院內轉換流程）
> - 療程：有血栓 **≥ 3 個月**
> - 過敏欄位：**Heparin（HIT）**

> [!example] 範例 B：Warfarin 病人消化道大出血（70 kg、INR 4.5）
> - **Hold warfarin**
> - **Vitamin K 10 mg IV**（原書 5–10 mg；數小時開始作用，INR 約 24 小時矯正）
> - **4F-PCC**：INR 4–6 → **35 U/kg**（≈ 2,450 U；上限 3,500 U）；INR 2–< 4 → 25 U/kg；INR > 6 → 50 U/kg（依 Kcentra 仿單；院內可能用固定劑量）
> - 給完 15–30 分鐘追 INR
> - 沒有 PCC → **FFP 15–30 mL/kg**（注意容積負荷、TRALI）

> [!example] 範例 C：Massive transfusion（外傷或大出血）
> - 啟動 **MTP**：**RBC:FFP:platelet ≈ 1:1:1**
> - **所有血品加溫**
> - 每 30–60 分鐘：**INR、aPTT、fibrinogen、血小板、iCa、K**、ABG
> - 目標：**INR／aPTT < 1.5 倍**、**血小板 > 50k**（ICH 或神經手術 > 100k）、**fibrinogen > 150–200 mg/dL**（原書 1.5–2.0 g/L）、**iCa > 1.1 mmol/L**、體溫正常
> - **外傷**：**TXA 1 g IV 10 分鐘 → 1 g IV 8 小時**，**受傷 3 小時內**（CRASH-2）

## 🗺️ 總綱：ICU 出血或凝血異常的病人

<div class="oncall">
<div class="oc-start">出血或凝血數字異常 → <b>先評估嚴重度</b>（Table 93-2）、能壓的先壓、<b>iCa &gt; 1.1、體溫 &gt; 34°C</b>、看藥單（heparin、warfarin、DOAC、antiplatelet）→ 抽 CBC＋抹片、PT/INR、aPTT、fibrinogen、D-dimer（需要時 TEG／ROTEM）</div>

<div class="oc-q"><span class="oc-n">1</span><div><span class="oc-qt">血小板低：是哪一種？</span><small>原書 Table 93-5、93-6、93-8、93-11</small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">要馬上換治療的</span><br/><b>HIT</b>：heparin 第 5–10 天、掉 ≥ 50%、血栓 → 4Ts<br/><b>TTP</b>：schistocytes、PT/aPTT 正常 → TPE<br/><b>DIC</b>：PT/aPTT 長、fibrinogen 低</div>
<div class="oc-box a"><span class="oc-ans">藥物或輸血</span><br/><b>DITP</b>：用藥 5–10 天、常 &lt; 20k<br/>（vancomycin、TMP-SMX、β-lactam、GP IIb/IIIa…）<br/><b>PTP</b>：輸血後 3–12 天 → IVIG</div>
<div class="oc-box b"><span class="oc-ans">其他</span><br/><b>Sepsis</b>（最常見）<br/>ITP、肝硬化脾腫大、稀釋<br/>先排除 <b>EDTA 假性</b> → citrate tube</div>
</div>

<div class="oc-q"><span class="oc-n">2</span><div><span class="oc-qt">PT／aPTT 哪一個長？</span><small>原書 Table 93-9</small></div></div>
<div class="oc-split three">
<div class="oc-box a"><span class="oc-ans">只有 PT 長</span><br/>FVII 缺乏<br/>輕度 vitamin K 缺乏<br/>肝病早期<br/>Warfarin</div>
<div class="oc-box b"><span class="oc-ans">只有 aPTT 長</span><br/>UFH（含檢體污染）<br/>FVIII、IX、XI、XII 缺乏<br/>vWD<br/><b>Inhibitor</b>、lupus anticoagulant<br/>→ <b>mixing test</b></div>
<div class="oc-box r"><span class="oc-ans">兩者都長</span><br/>Fibrinogen、II、V、X 缺乏<br/>嚴重肝病、嚴重 vitamin K 缺乏<br/>Heparin＋warfarin 一起<br/>Xa 抑制劑<br/><b>DIC</b>、<b>大量出血</b></div>
</div>

<div class="oc-rx">
<div class="oc-rxh">💊 反轉與補充（依原書內文重新整理；PCC 劑量依 Kcentra 仿單；🆕 andexanet 依 FDA 2025）</div>
<div class="oc-rr"><div class="oc-k k-r">UFH</div><div class="oc-if"><b>Heparin 出血</b></div><div class="oc-drug"><b>Protamine 1 mg／100 U</b>、<b>≤ 5 mg/min</b>，aPTT 追蹤｜LMWH 只部分中和｜fondaparinux、danaparoid 無效</div></div>
<div class="oc-rr"><div class="oc-k k-o">VKA</div><div class="oc-if"><b>Warfarin 出血</b></div><div class="oc-drug"><b>IV vitamin K 5–10 mg</b>＋<b>4F-PCC</b>（INR 2–&lt;4：25 U/kg；4–6：35；&gt; 6：50）｜沒有 PCC：FFP 15–30 mL/kg｜沒出血、INR &gt; 9 或高風險：口服 vitamin K 2.5–5 mg</div></div>
<div class="oc-rr"><div class="oc-k k-a">DOAC</div><div class="oc-if"><b>DOAC 大出血</b></div><div class="oc-drug">Dabigatran：<b>idarucizumab 5 g IV</b>｜Xa 抑制劑：<b>4F-PCC</b>（ACC 專家共識建議 50 U/kg）｜🆕 andexanet：FDA 認為風險大於效益，2025-12 停售（美國）</div></div>
<div class="oc-rr"><div class="oc-k k-g">血品</div><div class="oc-if"><b>補什麼</b></div><div class="oc-drug"><b>血小板</b>：出血＋&lt; 50k、ICH／神經手術 &gt; 100k｜<b>FFP</b>：出血＋INR／aPTT &gt; 1.5 倍；10–15 mL/kg（常不夠）｜<b>Cryo</b>：fibrinogen &lt; 100（MT 時 &lt; 150–200）；5–10 U｜<b>TXA</b>：外傷 3 小時內</div></div>
<div class="oc-rf"><b>Massive transfusion</b>：1:1:1、血品加溫、iCa &gt; 1.1、追 K；<b>rFVIIa 仿單外使用沒有降低死亡、增加血栓</b></div>
</div>

<div class="oc-q"><span class="oc-n">3</span><div><span class="oc-qt">兩者都異常：是哪一種複合型？</span><small>原書 Table 93-10、93-11</small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">DIC</span><br/>有誘因（sepsis、外傷、癌症、產科）<br/>ISTH score <b>≥ 5</b><br/>PT/aPTT 長、fibrinogen ↓、D-dimer ↑、schistocytes<br/>→ 治療原因、依出血補</div>
<div class="oc-box a"><span class="oc-ans">肝病／ECMO</span><br/>肝：PT 長、aPTT 正常、纖溶亢進<br/>ECMO：fibrinogen 先高後低、<b>後天 vWS</b><br/>→ TEG 引導</div>
<div class="oc-box b"><span class="oc-ans">HELLP／APS</span><br/>HELLP：PT/aPTT 正常、肝指數高 → 生產<br/>APS：aPTT 長、血小板正常、<b>血栓</b>為主</div>
</div>

<div class="oc-note">依 Hall's Principles of Critical Care 5th ed, Chapter 93 整理，自製；🆕＝REVISE 2024、FDA 2025 andexanet、AABB／ICTMG 2025、ISTH 2025 DIC</div>
</div>

## 📚 原書深入

> [!info] 以下依原書 Chapter 93 的順序整理
> 上面的小白版是「怎麼做」；以下是「為什麼」：評估工具、凝血生理、檢驗、各類疾病與血品。新資料已用 🆕 標在對應段落。

## 1. 原書重點（Key points）

- ICU 病人**常見**出血疾病與出血併發症
- 出血疾病分成三類：**血小板低（或功能差）**、**可溶性凝血因子缺乏**、**複合型**
- 血小板低的處置差很多，要早點認出 **HIT、TTP、DIC** 等特定疾病
- 凝血因子異常靠 **PT/INR、aPTT、fibrinogen、TEG／ROTEM** 發現
- 因子缺乏、inhibitor、vWD、DIC、HELLP、massive transfusion、抗凝劑相關出血，**各有特定治療**
- 血小板、cryo、FFP、濃縮或活化凝血因子、抗纖溶劑**各有適應症**

## 2. ICU 出血的評估與流行病學

**出血評估工具**

- **WHO 出血分級**（原書 Table 93-1）：0 無出血、1 petechiae、2 輕度失血、3 明顯失血、4 致殘性失血；原本為癌症治療病人設計，**不太適合 ICU**
- **ICU 出血嚴重度**（原書 Table 93-2，Arnold 2007）：

| 分級 | 條件（任一） |
| --- | --- |
| **Fatal** | 出血致死 |
| **Major** | 心跳 ↑ ≥ 20 bpm；坐起時收縮壓掉 ≥ 10 mmHg；收縮壓自發下降 ≥ 20 mmHg；**Hb 掉 ≥ 2 g/dL**；**關鍵部位出血**（顱內、心包膜、脊髓內、非外傷關節內、眼內非結膜下、後腹腔）；**輸 ≥ 2 單位 RBC Hb 沒升**；傷口出血需要處置 |
| **Minor** | 不符合上面兩類 |

<div class="orig-fig" data-src="重症醫學/bleeding-disorders-originals/table-01.png" data-label="Table 93-1"></div>
<div class="orig-fig" data-src="重症醫學/bleeding-disorders-originals/table-02.png" data-label="Table 93-2"></div>

*依原表內容重新整理*

**多常見？**

- 一個 medical-surgical ICU 的詳細評估：100 位病人中 **90 位**有出血、共 480 次，平均住 5 天；只有 **5% 是 major**
  - 危險因子：**血小板低、凝血檢查異常**；**腎衰竭與藥物性 DVT 預防不是**危險因子
- 住 ICU 後 major bleeding 約 **5–15%**；最常見是 **GI**（危險因子：呼吸器、營養不良、腎衰竭、抗凝劑、抗潰瘍藥）
- Cook 等：臨床重要 GI 出血 **1.5%**，獨立危險因子是**呼吸衰竭與凝血異常**；有出血者死亡率 **48.5% vs 9.1%**
- **Acid suppression 有爭議**：原書引用 > 3,000 人的隨機試驗，pantoprazole 不改變存活，但減少臨床重要 GI 出血（原書；已更新，見下方 🆕）

> [!info] 🆕 新版證據（REVISE trial, NEJM 2024）
> - **4,821 位插管病人**、68 個 ICU，**pantoprazole 40 mg IV qd vs placebo**
> - **臨床重要上消化道出血：1.0% vs 3.5%**（HR 0.30）
> - **90 天死亡率沒有差別**；VAP、*C. difficile* 等次要結果相近
> - 臨床意義：**插管病人用 PPI 做 stress ulcer prophylaxis 有效，且沒看到死亡率上升的訊號**

- **Heparin DVT 預防**：大型 meta-analysis 顯示 VTE 減少、major bleeding 沒差（**4.9% vs 4.0%**）；dalteparin 或 UFH 預防的 ICU 病人 major bleeding **5.6%**，危險因子：血小板低、**治療劑量 heparin**、抗血小板藥、**RRT**、近期手術
- Severe sepsis 的 major bleeding 從 1–2% 到 12–15% 不等

## 3. 正常凝血生理

**三個系統**

- **血管**：內皮受傷 → 暴露 collagen、tissue factor；血管炎可表現為 palpable purpura 或肺出血
- **血小板**：
  - **黏附**：GP Ib 透過 **vWF** 黏到 collagen（缺乏 → Bernard-Soulier、vWD）
  - **活化**：thrombin（PAR-1）、ADP（P2Y12）、thromboxane A2 → 釋放 granule 內容物
  - **聚集**：**GP IIb/IIIa** 與 fibrinogen 交聯（缺乏 → Glanzmann）
  - 藥物靶點：**aspirin**（COX → TXA2）、**clopidogrel**、ticlopidine、prasugrel（P2Y12）、**abciximab、tirofiban、eptifibatide**（GP IIb/IIIa）
- **凝血因子**：

| 步驟 | 結果 | 主要分子 |
| --- | --- | --- |
| 1. 活化 prothrombin → thrombin | Fibrinogen 變 fibrin | **外源（主要）**：tissue factor＋Ca → FVII → FX；**內源（次要）**：kallikrein → XII → XI → IX → VIII → X |
| 2. Fibrinogen → fibrin | 不溶性 fibrin 交聯、血小板聚集 | Thrombin |
| 3. 放大 | Thrombin 大量生成 | Thrombin 活化 V、VIII、XI |
| 4. 終止 | 停止 thrombin 活化 | **Antithrombin**、thrombomodulin、protein C／S、TFPI |
| 5. 纖溶 | Fibrin 分解成 FDP | **Plasmin**、tPA、urokinase |

<div class="orig-fig" data-src="重症醫學/bleeding-disorders-originals/table-03.png" data-label="Table 93-3"></div>

*依原表內容重新整理*

<div class="orig-fig" data-src="重症醫學/bleeding-disorders-originals/figure-01.png" data-label="Figure 93-1"></div>

```mermaid
flowchart TB
    subgraph EXT["外源路徑（主要）"]
        TF["Tissue factor＋Ca²⁺"] --> F7["VII → VIIa"]
    end
    subgraph INT["內源路徑（contact activation）"]
        K["HMWK＋kallikrein"] --> F12["XII → XIIa"] --> F11["XI → XIa"] --> F9["IX → IXa"] --> F8["VIII → VIIIa"]
    end
    F7 --> X["X → Xa"]
    F8 --> X
    X --> V["V → Va"]
    V --> PT["Prothrombin → Thrombin"]
    PT --> FG["Fibrinogen → Fibrin"]
    PT -.放大.-> F8
    PT -.放大.-> V
    style EXT fill:#eef6ff,stroke:#5b8def
    style INT fill:#fff4e5,stroke:#e0a040
    style X fill:#f3e8ff,stroke:#8b5cf6
    style PT fill:#fde8e8,stroke:#d9534f
    style FG fill:#e8f7ee,stroke:#3a9a5b
```

*依原圖內容重新繪製*

- 傳統分成內源、外源是為了**解釋實驗室檢查**；體內實際上是 **cell-based model**：tissue factor 細胞啟動 → 血小板表面放大 → 大量 thrombin
- **外源路徑是體內最主要的啟動**；contact pathway 對體內凝血不重要，但參與放大、纖溶、血管調節、發炎

## 4. 三個凝血輔因子：Ca、體溫、pH

| 輔因子 | 原書重點 | 怎麼做 |
| --- | --- | --- |
| **Calcium** | FII、V、VII、IX、X 活化都需要；血小板功能、fibrin 穩定也要；ICU 常因稀釋、失血、**輸血的 citrate 螯合**而低 | **==目標 ionized Ca > 1.1 mmol/L==**（正常下限；同時影響心肌與血管張力） |
| **體溫** | < 36°C 和失血、凝血異常有關；但血小板與凝血因子功能要到 **≤ 33–34°C** 才明顯下降；**單純深度低溫（< 30°C）沒出血時反而可能偏血栓** | 有出血且 **< 34°C → 積極回溫**；**所有血品加溫** |
| **pH** | **pH < 7.1** 時 in vitro 凝血因子、血小板功能、fibrin 形成都變差，但臨床上多半合併其他凝血問題 | **==不建議為了止血用 bicarbonate 矯正 pH==** |

## 5. 凝血檢查怎麼看

| 檢查 | 測什麼 | 什麼時候延長 | 原書重點 |
| --- | --- | --- | --- |
| **PT／INR** | 外源＋共同路徑（VII、X、V、II、fibrinogen） | Warfarin、vitamin K 缺乏、肝病、DIC；DOAC 也可能 | 因子要掉到 **≤ 10%** 才延長；**heparin 通常不影響**（試劑含 heparin 中和劑）；INR 為了比較 warfarin 效果 |
| **aPTT** | 內源＋共同路徑 | 血友病（VIII、IX、XI）、**heparin**、lupus anticoagulant、inhibitor | 因子掉到 **15–30%** 才延長 |
| **Thrombin time** | Fibrinogen → fibrin | 低 fibrinogen、dysfibrinogenemia、**thrombin 抑制劑**（heparin、bivalirudin、argatroban）、myeloma 高蛋白 | **Reptilase time** 不受 heparin 影響 → 分辨低 fibrinogen vs heparin |
| **Fibrinogen（Clauss）** | 功能性 fibrinogen 濃度 | 消耗、稀釋、肝病 | 高濃度 thrombin 可降低 heparin 影響；脂肪、膽紅素、溶血會干擾 |
| **ACT** | 全血凝固 | 凝血因子＋血小板 | 對 heparin 較不敏感 → 用在**高劑量 heparin**（CABG、介入、**ECMO**） |
| **FDP／D-dimer** | 纖溶產物（D-dimer 只來自交聯 fibrin） | DIC、大血栓 | ICU **非常常見且不專一**（外傷、手術、肝病、懷孕、發炎、癌症）；肝病基礎值就高 |
| **Anti-Xa** | 抑制 Xa 的藥物濃度 | Heparin、LMWH、rivaroxaban、apixaban、edoxaban | 監測抗凝是否足夠 |

## 6. Viscoelastic testing：TEG 與 ROTEM

- **床邊、全血**的即時檢查：同時看**凝血因子、血小板、fibrinogen、纖溶**
- TEG：**杯子轉、針不動**；ROTEM：**杯子不動、針轉**；概念相似但數值**不能直接互換**

<div class="orig-fig" data-src="重症醫學/bleeding-disorders-originals/figure-02.png,重症醫學/bleeding-disorders-originals/figure-03.png" data-label="Figure 93-2、93-3"></div>

<div style="margin:1em 0">
<svg viewBox="0 0 640 230" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TEG 曲線示意">
<line x1="40" y1="115" x2="620" y2="115" stroke="#999" stroke-dasharray="4 4"/>
<line x1="40" y1="20" x2="40" y2="210" stroke="#555"/>
<line x1="40" y1="210" x2="620" y2="210" stroke="#555"/>
<path d="M40 115 L120 115 C150 115 170 60 230 45 L380 42 C450 44 520 60 610 72" fill="none" stroke="#d9534f" stroke-width="3"/>
<path d="M40 115 L120 115 C150 115 170 170 230 185 L380 188 C450 186 520 170 610 158" fill="none" stroke="#d9534f" stroke-width="3"/>
<line x1="120" y1="25" x2="120" y2="205" stroke="#5b8def" stroke-dasharray="3 3"/>
<line x1="180" y1="25" x2="180" y2="205" stroke="#5b8def" stroke-dasharray="3 3"/>
<line x1="320" y1="42" x2="320" y2="188" stroke="#3a9a5b" stroke-width="2"/>
<text x="60" y="105" style="fill:#5b8def;font-size:13px">R</text>
<text x="138" y="105" style="fill:#5b8def;font-size:13px">K</text>
<text x="190" y="80" style="fill:#8b5cf6;font-size:13px">α angle</text>
<text x="328" y="120" style="fill:#3a9a5b;font-size:13px">MA</text>
<text x="500" y="105" style="fill:#e0a040;font-size:13px">LY30</text>
<text x="560" y="225" style="fill:#555;font-size:12px">時間</text>
</svg>
</div>

*依原圖內容重新繪製（示意，非真實比例）*

| 參數（TEG／ROTEM） | 代表什麼 | 正常（kaolin TEG） | 異常的原因 | 治療 |
| --- | --- | --- | --- | --- |
| **R time／CT** | 開始凝固的時間 | 5–10 分 | **凝血因子不足**、抗凝（heparin） | **FFP**、PCC、**protamine**（heparinase 版本正常 → heparin 效應） |
| **K time／CFT** | 到 20 mm 振幅 | 1–3 分 | Thrombin 不足、**fibrinogen 不足**、血小板交聯差 | **Cryo**、fibrinogen concentrate、血小板、DDAVP |
| **α angle** | 凝塊生成速度 | 53–72° | 同上 | 同上 |
| **MA／MCF** | 最大凝塊強度 | 50–70 mm | **血小板**、fibrinogen | **血小板**、DDAVP、cryo（FIBTEM 低 → 補 fibrinogen） |
| **LY30／ML** | 30 分（或 60 分）溶解 % | 0–7.5%（ROTEM ML < 15%） | **纖溶亢進** | **TXA**、aminocaproic acid |

<div class="orig-fig" data-src="重症醫學/bleeding-disorders-originals/table-04a.png,重症醫學/bleeding-disorders-originals/table-04b.png" data-label="Table 93-4"></div>

*依原表內容重新整理*

**證據**

- **肝硬化高風險侵入性處置**的 RCT（Vuyyuru 2020，58 人，INR ≥ 1.8 或血小板 ≤ 50k）：TEG 組 vs 標準組
  - 任何輸血：**31% vs 100%**；血小板：**6.9% vs 72.4%**；FFP 也大幅減少
  - 處置後出血沒差
- 預後：sepsis 病人 hypocoagulable 的 TEG 與較高死亡有關
- 限制：TEG／ROTEM **對 warfarin、DTI 等抗凝劑不敏感**、對抗血小板藥也不敏感

## 7. 血小板疾病

### 血小板低（Thrombocytopenia）

- 定義：**< 150,000/µL**；ICU 最常見的凝血異常之一；**嚴重（< 50k）**較少見
- **血小板比基準掉 ≥ 30%** 即使還在正常範圍也有意義
- 和疾病嚴重度、ICU 死亡率、出血、輸血相關；ICU 的血小板低**多在前幾天出現**，**快速回升者預後較好**
- **< 20k** 的病人最容易出血

**原因（原書 Table 93-5）**

| 類別 | 原因 |
| --- | --- |
| **假性** | **EDTA 誘發血小板凝集**、採血不良 → 抹片看到團塊 → **citrate 或 heparin tube 重驗** |
| **生成減少** | 感染（EBV、HIV、parvovirus、varicella）；藥物與毒物（**酒精**、化療、抗癲癇藥、抗生素、salicylates、GP IIb/IIIa、H2 blocker）；營養（**B12、folate**、鐵）；MDS；肝硬化（TPO 減少） |
| **破壞增加** | **Sepsis**、**DIC**、**TTP**、ITP、**PTP**、APS、**HELLP** |
| **分布異常／稀釋** | 門脈高壓脾腫大、**大量輸血** |

<div class="orig-fig" data-src="重症醫學/bleeding-disorders-originals/table-05.png" data-label="Table 93-5"></div>

*依原表內容重新整理*

- 流程：病史、用藥、輸血、heparin 暴露時間、**抹片**、其他血球、營養狀態；需要系統性地找出可能的多重原因

### 藥物誘發血小板低（DITP）

- 典型：**用藥後 5–10 天**、**血小板常 < 20k**（比 HIT 低得多）
- 原書 Table 93-6 的臨床判斷標準（不需特殊檢驗）：

| # | 條件 |
| --- | --- |
| 1 | 用藥在血小板低之前，**停藥後完全恢復**並維持 |
| 2 | 該藥是發生前**唯一**使用的藥，或其他藥繼續用／重新用後血小板仍正常 |
| 3 | **排除其他原因** |
| 4 | **再次暴露**又發生 |

- **Definite**：1–4 都符合；**Probable**：1–3；**Possible**：只有 1；**Unlikely**：1 不符合

<div class="orig-fig" data-src="重症醫學/bleeding-disorders-originals/table-06.png" data-label="Table 93-6"></div>

- 常見藥物（原書 Table 93-7）：
  - **抗生素**：penicillin、methicillin、**vancomycin**、rifampin、ciprofloxacin、**TMP-SMX**、sulfonamides、linezolid、amphotericin B
  - **止痛**：ibuprofen、diclofenac、naproxen、acetaminophen
  - **Cinchona alkaloids**：quinine、quinidine
  - 心臟藥：digoxin、procainamide、amiodarone
  - 化療與免疫抑制：oxaliplatin、fludarabine、cyclosporine、rituximab、金、d-penicillamine
  - 利尿劑：chlorothiazide、hydrochlorothiazide
  - **Heparins**；H2 blocker（cimetidine、ranitidine）
  - **抗血小板**：abciximab、eptifibatide、tirofiban
  - 鎮靜與抗癲癇：carbamazepine、haloperidol、phenytoin、valproic acid、diazepam
- 有一致抗體證據的：quinine、quinidine、TMP-SMX、vancomycin、penicillin、rifampin、carbamazepine、ceftriaxone、ibuprofen、mirtazapine、oxaliplatin、suramin、GP IIb/IIIa、heparin

<div class="orig-fig" data-src="重症醫學/bleeding-disorders-originals/table-07.png" data-label="Table 93-7"></div>

### Heparin-induced thrombocytopenia（HIT）

**機轉**

- IgG 抗體認得 **heparin–PF4 複合物** → 透過 **FcγRIIa** 活化血小板與單核球 → **血小板被破壞，同時大量形成血栓**
- 傳統的「type 1 HIT」：開始 heparin 前幾天的**非免疫性輕度下降**，沒有臨床後果

**臨床**

- **==開始 heparin 5–10 天==**出現輕到中度血小板低；**近期用過 heparin 的人可在數小時內發生**
- 任何 heparin 都可能：SC 預防、IV 治療、**低劑量沖管**、LMWH，甚至 **fondaparinux**
- **血栓是第二個特徵**：**靜脈（DVT、PE）最常見**，動脈（stroke、MI、肢體壞死）也不少；**出血很少**
- 風險：**UFH 1–5% vs LMWH 0.1–1%**；年紀大、女性、**術後**（骨科、心臟手術 > 內科、產科）
- **血小板 ≤ 20k 反而比較不像 HIT**（較像其他 DITP）

**4Ts（原書 Table 93-8）**

| 4Ts | 2 分 | 1 分 | 0 分 |
| --- | --- | --- | --- |
| **Thrombocytopenia** | 掉 **≥ 50%** 且最低 **≥ 20k** | 掉 30–50% 或最低 10–19k | 掉 < 30% 或最低 < 10k |
| **Timing** | **第 5–10 天**明確開始；或 30 天內用過 heparin、**≤ 1 天**就掉 | 符合 5–10 天但不確定；> 10 天；或 30–100 天前用過、≤ 1 天就掉 | **< 4 天**且近期沒用過 |
| **Thrombosis** | **新血栓**、皮膚壞死、打 UFH 後急性全身反應 | 進展或復發的血栓、疑似血栓 | 無 |
| **o T her causes** | 沒有其他原因 | 可能有 | **很可能有** |

- **1–3 分：低**；**4–5 分：中**；**6–8 分：高**

<div class="orig-fig" data-src="重症醫學/bleeding-disorders-originals/table-08.png" data-label="Table 93-8"></div>

*依原表內容重新整理*

**檢驗**

- **Anti-PF4 immunoassay**：敏感度高（**OD < 0.4 時 99%**、OD < 1.0 時 95%）、30 分鐘出結果 → **用來排除 HIT**；但中間值（OD 0.45–2）**特異度只有 74–86%** → 低風險病人偽陽性多
- **功能性檢驗**（serotonin release、platelet aggregation）：敏感度、特異度都高，**視為確診**；但要幾天、不是到處都有

**治療**

- 確診或高度懷疑 → **立刻停所有 heparin**＋**立刻開始非 heparin 抗凝**
- **不輸血小板**，除非有臨床顯著出血
- 起始：**IV direct thrombin inhibitor——argatroban 或 bivalirudin**，用 **aPTT** 監測
- 追血小板直到回到基準值；HIT 病人**恢復後數週仍有高血栓風險** → 接口服抗凝
- **==Warfarin 要等血小板回到基準值==**（太早 → **protein C 下降** → 二次血栓），和 IV 抗凝**重疊**到 warfarin 達治療效果
- 療程：**沒有血栓 → 再 4–6 週**；**有血栓 → 至少 3 個月**

> [!tip] 原書引用的 ASH 2018 HIT 指引還有哪些選項
> - ASH 2018 把非 heparin 抗凝劑都列為可選：**argatroban、bivalirudin、danaparoid、fondaparinux、DOAC**（條件式建議，依臨床狀況選）
> - **4Ts 低分 → 不需檢驗、不需經驗性治療**
> - 細節見 [[critical-care/ccu-orientation/ccu-2-anticoagulation|CCU 抗凝]] 的 HIT 流程

### 輸血後紫斑（Post-transfusion purpura, PTP）

- 輸**任何含血小板的血品**（血小板、RBC）後 **3–12 天**
- 抗體針對 **HPA-1a** 等血小板抗原；常是**經產婦**（懷孕致敏）或曾輸血者
- 嚴重血小板低＋出血，可持續數天到數週；鑑別 DITP、ITP
- 治療：**IVIG**＋類固醇；難治 → 換血（exchange transfusion）

### 免疫性血小板低（ITP）

- 抗血小板 GP 抗體 → 周邊破壞＋抑制巨核細胞
- **排除性診斷**：其他血球、PT/aPTT 正常，無其他原因（藥物、感染、SLE、淋巴增生疾病）；抗血小板抗體檢驗**不建議**用來確診
- 原書：**高出血風險與嚴重血小板低（30,000–50,000）**才需治療
  - 第一線：**類固醇（常用 pulse）、IVIG**，或兩者
  - 難治：splenectomy、免疫抑制（azathioprine、cyclophosphamide、cyclosporine）、**TPO receptor agonist（eltrombopag、romiplostim）**

### TTP 與 HUS

- 原書放在 Chapter 94 → 見 [[critical-care/thrombotic-microangiopathy|TMA 筆記]]

### 血小板功能異常

- 血小板數正常但**聚集、黏附、分泌**差 → petechiae、ecchymoses、**黏膜出血**、手術出血
- **藥物**：aspirin、NSAID、clopidogrel、GP IIb/IIIa
- **尿毒症**：GP IIb/IIIa 功能異常、vWF 異常
- **體外循環**（CRRT、ECMO、cardiopulmonary bypass）：消耗血小板、**剪力造成後天 vWS**
- 先天：Bernard-Soulier（GP Ib）、Glanzmann（GP IIb/IIIa）罕見
- 治療：輸血小板、停藥；**尿毒症出血 → 透析＋DDAVP**
  - DDAVP 常用劑量：**0.3 µg/kg IV，15–30 分鐘輸注**（依藥典；重複給會快速耐受）

## 8. 可溶性凝血因子異常

- ICU 凝血時間延長很常見：英國多中心研究 **約四分之一**病人有 INR ≥ 1.5；回顧研究 14–28%；多數是**後天**，且 PT 延長獨立和 ICU 死亡相關
- 四大機轉：**合成減少、消耗增加、稀釋、inhibitor**

**PT／aPTT 組合（原書 Table 93-9）**

| 組合 | 原因 |
| --- | --- |
| **PT 長、aPTT 正常** | FVII 缺乏、輕度 vitamin K 缺乏、肝病、**warfarin** |
| **PT 正常、aPTT 長** | FVIII、IX、XI、XII 缺乏；**UFH**；**vWD**；**凝血因子抗體**；**antiphospholipid 抗體** |
| **兩者都長** | Fibrinogen、thrombin、FV、FX 缺乏；**嚴重肝病**；**嚴重 vitamin K 缺乏**；heparin＋warfarin；**Xa 抑制劑**（rivaroxaban、apixaban）；**DIC**；**大量出血** |

<div class="orig-fig" data-src="重症醫學/bleeding-disorders-originals/table-09.png" data-label="Table 93-9"></div>

*依原表內容重新整理*

### 凝血因子抗體（Inhibitor）

- 實驗室特徵：**aPTT 延長、mixing study 不矯正**
  - **Mixing study**：病人血漿＋正常血漿 1:1 → **因子缺乏會矯正**、**inhibitor 不矯正**
  - 要先排除 **heparin 污染**（也不矯正）→ 加 heparin 中和劑或重抽
  - **Antiphospholipid 抗體**：加入過量 phospholipid 後 aPTT **會矯正**
- **後天血友病 A（anti-FVIII）**：
  - 大約一半找不到原因；相關：**癌症、產後**、自體免疫（lupus、RA）
  - 出血治療：**FVIII concentrate、rFVIIa、DDAVP、aPCC**
  - 長期：**類固醇＋cyclophosphamide** 抑制抗體
- **APS**：反而是**血栓**；大血管併發症 → 器官支持、全身抗凝、類固醇，可能 IVIG 或 plasmapheresis

### von Willebrand disease 與 Heyde syndrome

- **vWD 是最常見的遺傳性凝血疾病**；vWF 讓血小板黏到內皮與彼此，並**攜帶保護 FVIII**
- 表現：容易瘀青、皮膚、口咽、鼻、GI、月經出血；**血小板正常、PT 正常**；aPTT 視 FVIII 而定（正常或延長）
- 診斷：vWF 濃度、FVIII 活性、ristocetin cofactor activity、vWF collagen binding
- 治療：**DDAVP**（釋放內皮的 vWF）→ 難治或嚴重缺乏：**FVIII concentrate（含 vWF）或 recombinant vWF**；其他：**TXA、aminocaproic acid**、rFVIIa
- **後天 vWS**：淋巴或骨髓增生疾病、SLE、血紅素病、藥物；**高剪力**：**主動脈瓣狹窄、VSD、HOCM、體外循環**
- **Heyde syndrome**：**主動脈瓣狹窄＋後天 vWS＋GI angiodysplasia 出血**；嚴重 AS 病人 **67–92%** 有 vWF collagen binding 下降、大分子 multimer 消失，和狹窄嚴重度相關 → **換瓣**是根本；急性出血同 vWD（DDAVP、FVIII concentrate）

### 抗凝劑

**通則**：看**出血風險**、**是否仍在出血**、**半衰期**、**有沒有專一解藥**；出血風險和劑量（尤其 heparin）、併用抗血小板藥、器官功能、年紀、近期手術或外傷有關

**Heparin 與類似藥物**

- UFH 劑量反應難預測；出血預測因子：抗血小板藥、高劑量或高 anti-Xa／ACT、肝病、溶栓劑、侵入性處置、女性、入院貧血
- 處置：**立即停藥**＋局部止血
- **==Protamine 1 mg／每 100 U heparin，IV ≤ 5 mg/min==**，用 aPTT 追蹤
  - 魚類來源蛋白 → **過敏、anaphylaxis、低血壓、心搏過慢**（慢推可減少）
  - rFVIIa、heparinase **不建議**常規用來反轉 heparin
- **LMWH**：protamine 只**部分**中和 anti-Xa；人體證據少，但 ACCP（9 版）仍建議危及生命出血時給 protamine
- **Fondaparinux、danaparoid**：protamine **無效**

**Warfarin（VKA）**

- INR 過高的危險因子：發燒、腹瀉、心衰竭、肝病；出血風險和 **INR、年紀**直接相關；其他：中風史、出血史、> 75 歲、肝腎病、癌症、血小板低、高血壓未控制、酒精、貧血、跌倒
- **嚴重出血（任何 INR）**：**同時**反轉 vitamin K 拮抗＋補充凝血因子
  - **IV vitamin K 5–10 mg**：數小時開始作用，**INR 到 24 小時才矯正**
  - **FFP 15–30 mL/kg**：容積負荷、**肺損傷**、感染
  - **==PCC 是第一線==**：3-factor（II、IX、X）或 **4-factor（II、VII、IX、X、protein C、S）**，快速、小體積；有血栓風險，但 RCT 中和 FFP 比沒有明顯較多
- **沒出血、INR 過高**：
  - 高出血風險、**INR > 9**、要緊急處置 → 停 warfarin＋**口服 vitamin K 2.5–5 mg**
  - **INR < 9、低風險** → 停藥、密切追蹤即可；也可給低劑量口服 vitamin K **1 mg**
  - INR 回到治療範圍再以**較低劑量**重新開始

> [!info] 4F-PCC 的劑量（Kcentra 仿單；依 INR 與體重）
> | 治療前 INR | 劑量（FIX 單位／kg） | 上限 |
> | --- | --- | --- |
> | 2–< 4 | 25 | 2,500 U |
> | 4–6 | 35 | 3,500 U |
> | > 6 | 50 | 5,000 U |
>
> - 體重以 100 kg 為上限計算；同時給 IV vitamin K
> - 很多醫院採**固定劑量**（例如 1,000–2,000 U）；依院內規範

**DOAC**

- Dabigatran（DTI）、rivaroxaban、apixaban、edoxaban（Xa 抑制劑）；半衰期 **5–15 小時**；major bleeding 比 LMWH、warfarin 少
- **Idarucizumab**（單株抗體片段，結合 dabigatran）、**andexanet alfa**（失活的 recombinant FXa，結合 rivaroxaban、apixaban）都曾經 FDA 核准用於 major bleeding
- 原書：兩者都**沒有和 placebo 或 4F-PCC 比較**，臨床止血效果證據不足 → 多個急診、重症學會**沒有一致推薦**（原書；已更新，見下方 🆕）

> [!info] 🆕 新版資料（FDA Safety Communication 2025；ANNEXA-I, NEJM 2024）
> - **ANNEXA-I**（Xa 抑制劑相關 ICH，andexanet vs usual care〔多為 4F-PCC〕）：血腫控制較好，但**血栓事件約 14.6% vs 6.9%**、血栓相關死亡也較多
> - **FDA 2025-12**：上市後資料顯示嚴重、致死性血栓事件，**認為風險大於效益**；AstraZeneca **2025-12-22 停止在美國販售**
> - 實務：**Xa 抑制劑大出血 → 4F-PCC**（ACC 專家共識：50 U/kg）；dabigatran → **idarucizumab 5 g IV**
> - 其他國家（含台灣）供應狀況依當地藥典

## 9. 血小板＋凝血因子的複合型異常

**分辨各種凝血病（原書 Table 93-11）**

| | PT、aPTT | 血小板 | Fibrinogen | D-dimer | 其他 |
| --- | --- | --- | --- | --- | --- |
| **ITP** | 正常 | ↓ | 正常 | 正常 | RBC 正常 |
| **TTP-HUS** | 正常 | ↓ | 正常 | 正常 | **Schistocytes** |
| **DIC** | **延長** | ↓ | **↓** | **↑** | Schistocytes |
| **HELLP** | 正常 | ↓ | 正常到 ↑ | 正常 | 懷孕、**肝指數 ↑** |
| **Massive transfusion／外傷** | 延長 | ↓ | ↓ | ↑ | **低體溫、酸中毒、低血鈣**、纖溶亢進 |
| **末期肝病** | **PT 延長、aPTT 正常** | ↓ | ↓ | ↑ | 纖溶亢進 |
| **ECMO** | PT 正常；抗凝時 aPTT 延長 | ↓ | **先 ↑ 後 ↓**（出血時） | ↑ | **後天 vWS** |
| **APS** | PT 正常、**aPTT 延長** | 正常 | 正常到 ↑ | ↑ | Schistocytes |

<div class="orig-fig" data-src="重症醫學/bleeding-disorders-originals/table-11.png" data-label="Table 93-11"></div>

*依原表內容重新整理*

### DIC

- **後天症候群**：凝血系統全身活化 → 微血管血栓、器官衰竭 → 同時**消耗**血小板與凝血因子 → 出血
- 誘因：**sepsis**、外傷、癌症（尤其 **APL**）、產科（胎盤早期剝離、羊水栓塞）、嚴重胰臟炎、輸血反應
- 死亡率 **45–78%**
- 實驗室：血小板 ↓、**PT／aPTT 延長**、**fibrinogen ↓**（但它是 acute phase reactant，可能「正常」）、**FDP／D-dimer ↑**、antithrombin ↓、各凝血因子 ↓（**但 FVIII 常正常或升高**：主要由內皮、單核球、巨噬細胞製造，不只靠肝）

**ISTH overt DIC score（原書 Table 93-10）**

1. **先問：有沒有已知會造成 overt DIC 的疾病？** 沒有就不要用這個分數
2. 計分：

| 項目 | 0 分 | 1 分 | 2 分 |
| --- | --- | --- | --- |
| 血小板（×10⁹/L） | > 100 | 50–99 | < 50 |
| Fibrin 相關指標（D-dimer、FDP） | 沒升高 | 中度升高 | 高度升高 |
| PT 延長 | < 3 秒 | 3–6 秒 | > 6 秒 |
| Fibrinogen | > 1.0 g/L | < 1.0 g/L | — |

3. **≥ 5 分：符合 overt DIC**（每天重算）；**< 5 分：疑似但不確定**

- 和專家判斷比較：**敏感度 91%、特異度 97%**（單一中心前瞻性研究）

<div class="orig-fig" data-src="重症醫學/bleeding-disorders-originals/table-10.png" data-label="Table 93-10"></div>

*依原表內容重新整理*

> [!info] 🆕 新版指引（ISTH SSC 2025 DIC 定義與評分；Iba et al., J Thromb Haemost 2025）
> - **分期**：**pre-DIC → early-phase DIC → overt DIC**；依原病（sepsis、外傷、癌症）調整判讀；並分**血栓型**與**出血型**
> - **Overt DIC score 的 D-dimer 改成明確倍數**：**> 3 倍上限 → 2 分**、**> 7 倍上限 → 3 分**（原書表中為中度 1 分、高度 2 分；已更新）；血小板、PT、fibrinogen 的計分不變，**≥ 5 分**為 overt DIC
> - **Sepsis 用 SIC score 抓早期 DIC**（sepsis-induced coagulopathy，ISTH 2019 採用、2025 再確認）：
>
> | 項目 | 1 分 | 2 分 |
> | --- | --- | --- |
> | 血小板（×10⁹/L） | 100–149 | < 100 |
> | PT-INR | 1.3–1.4 | > 1.4 |
> | SOFA（呼吸、心血管、肝、腎四項總和） | 1 | ≥ 2 |
>
> - **總分 ≥ 4**，且**血小板＋INR 兩項合計 > 2** → SIC

**治療（原書）**

- **==治療原因==**
- 沒在出血或低出血風險 → **預防性輸血效益未被證實**
- 高風險或正在出血：
  - **血小板 ≥ 50,000**；沒出血者可接受較低（**> 10–20k**）
  - **FFP、cryo**：維持 **INR ≤ 1.5**、**fibrinogen > 100 mg/dL**
- **出現臨床血栓 → heparin**
- DIC 是**光譜**：從血栓、輕度凝血異常到大量出血 → **逐案判斷**

### HELLP syndrome

- 懷孕相關、**生產後緩解**；機轉不完全清楚（胎盤因子造成肝竇內皮細胞死亡）；和 preeclampsia、肝發炎、**補體活化**（對 **eculizumab** 有反應的報告）相關
- 少見：**< 1% 懷孕**；表現：**高血壓、腹痛、嘔吐、頭痛**
- 診斷：**MAHA**、**血小板 < 100,000**、**LDH > 600 IU/L**、**總膽紅素 ≥ 1.2 mg/dL**、**AST ≥ 70 IU/L**
- 治療：**控制血壓**、**儘快生產**、血小板 **< 20,000** 才支持性輸注

### 外傷凝血病與 massive transfusion

- **約三分之一**外傷病人入院時就有凝血異常；無法控制的出血是主要死因；原則也適用於內科大出血、動脈瘤破裂
- 機轉：損傷相關發炎、凝血與纖溶全身活化、**稀釋**、**低血鈣**、**酸中毒**、**低體溫**
- 凝血病讓輸液復甦效果變差 → 需求更多、休克更久、器官衰竭與死亡更多
- 原則：**早點找到所有出血點**、**能物理止血就止血**、**維持體溫**、**監測矯正電解質**、**密切監測凝血**、**早期給血品**

**定義**

- **24 小時內換掉 > 50% 血量**；其他定義：12 小時內 100% 血量、**24 小時 > 10 單位 RBC**

**監測**

- 一到院就測 **INR、aPTT、fibrinogen、血小板**，之後整個復甦期間定期追
- **Ionized Ca 維持正常**；腎病病人特別追 **K**

**輸什麼**

| 血品 | 原書適應症 |
| --- | --- |
| **FFP** | 臨床顯著出血＋**INR 或 aPTT > 1.5 倍** |
| **血小板** | 出血＋**血小板功能差（如 clopidogrel）**或 **< 50,000** |
| **Cryo 或 fibrinogen concentrate** | **Fibrinogen < 1.5–2.0 g/L** |
| **RBC** | 休克＋明顯大出血 → **立即輸**，並考慮**比例式 protocol** |

- **==外傷大出血：RBC:plasma:platelet ≈ 1:1:1==** 減少短期失血死亡與後續輸血；protocol 讓血品快速到床邊，但可能浪費
- **所有血品都要加溫**

**TXA**

- **CRASH-2**：受傷 **3 小時內**給 TXA（**1 g IV 10 分鐘 → 1 g 輸注 8 小時**）→ **死亡率下降**，血栓或其他併發症沒有增加 → 已納入外傷大量輸血指引

## 10. 血小板輸注、血品與促凝藥物

### 血小板輸注

- 兩大適應症：**出血**（血小板低或功能差）、**預防**（極低血小板）
- 原書門檻：

| 情境 | 維持血小板 |
| --- | --- |
| **危及生命出血、顱內出血、神經或血管手術** | **> 100,000** |
| 多數出血、一般手術、內視鏡切片 | **> 50,000** |
| **床邊針刺處置**（**CVC**、**LP**） | **> 20,000**（原書；CVC 已更新，見下方 🆕） |
| **血液惡性腫瘤預防** | **10,000** 似乎有好處 |

- 劑量：**random-donor 每單位升 5–10k**（常 pooled **6 單位**）；**一袋 apheresis 升 30–60k**
- **輸完追血小板**；不升 → 破壞或消耗：**ITP、抗血小板抗體、DIC、DITP、sepsis**；**破壞性的血小板低，輸了也會用同樣機轉被破壞**

> [!info] 🆕 新版指引（Platelet Transfusion: 2025 AABB and ICTMG International Clinical Practice Guidelines, JAMA 2025）
> 整體方向：**偏向限制性輸注**（21 個 RCT、13 個觀察研究；限制性策略多數族群沒有增加死亡或出血）
>
> | 情境（成人） | 建議 | 強度 |
> | --- | --- | --- |
> | 化療或 allo-HSCT、沒出血 | **< 10k** 才輸 | 強 |
> | **LP** | **< 20k** | 強 |
> | **可壓迫部位放 CVC** | **< 10k**（原書 20k） | 條件式 |
> | 消耗性血小板低、沒有大出血 | **< 10k** | 條件式 |
> | **介入放射處置** | 低風險 < 20k、**高風險 < 50k** | 條件式 |
> | **非 neuraxial 大手術** | **< 50k** | 條件式 |
> | auto-HSCT、再生不良性貧血、沒出血 | **不建議預防性輸** | 條件式 |
> | 非手術 ICH、**血小板 > 100k（含吃抗血小板藥）** | **不建議輸** | 條件式 |
> | 心血管手術（含 bypass）、沒大出血、沒血小板低 | 不建議輸 | 條件式 |
> | Dengue、消耗性血小板低、沒大出血 | 不建議輸 | 強 |
>
> - **PACER trial（NEJM 2023）**：血小板 **10–50k**、超音波引導放 CVC，**不預防性輸血小板**的 grade 3–4 導管出血 **4.9% vs 2.1%**，**未達不劣性**；出血多在血液科、血小板 < 30k → 2025 指引仍定 < 10k（可壓迫部位、條件式），實務上個別判斷

### FFP

- 含所有凝血因子與抑制因子；**1 mL ≈ 1 單位因子活性**
- 常用 **10–15 mL/kg**（預期回到 25–30%）；有人認為不足，**30 mL/kg** 才能矯正所有因子；觀察研究中 INR 有矯正者中位劑量 **17 mL/kg**、沒矯正者 **10 mL/kg**
- 適應症：**出血病人 INR > 1.5–2 倍**；高風險處置前可預防性給
- **不要**用 FFP 矯正**單一先天因子缺乏**或後天 inhibitor
- 系統性回顧（80 個試驗）：預防或治療性使用**都看不到好處**；**急性肺損傷**在所有血品中 **FFP 風險最高**

### Cryoprecipitate

- 含 **fibrinogen、fibronectin、vWF、FXIII、FVIII**；**每單位 10–15 mL**，適合容積過多的病人
- 主要適應症：**稀釋、大量輸血、消耗**造成的低 fibrinogen
- 目標 **fibrinogen > 100 mg/dL**；起始通常 **5–10 單位**，之後頻繁追蹤

### Fibrinogen concentrate

- 歐洲因 cryo 病原體減活不足而改用；標準濃度、重組（或血漿來源）、**病原體減活**
- 外傷早期 fibrinogen 是**最早被耗盡**的凝血蛋白之一 → 多個早期 RCT；原書：**等更大試驗**才建議常規使用

> [!info] 🆕 新版證據（CRYOSTAT-2, JAMA 2023）
> - 1,604 位啟動 major hemorrhage protocol 的外傷病人，標準治療 **vs 加上早期、經驗性、大劑量 cryo（3 pools）**
> - **28 天死亡率沒有差別（25.3% vs 26.1%）**，血栓事件也相近
> - 意義：**不需要對所有外傷大出血經驗性早給 cryo**；仍依 fibrinogen 濃度或 viscoelastic 檢查補

### rFVIIa

- 開發給**有 inhibitor 的血友病**出血
- 仿單外（外傷、ICH、肝病、warfarin）**沒有臨床效益**；系統性回顧**沒有降低死亡**，**==還增加血栓==**

### TXA 與 aminocaproic acid

- **TXA**：可逆地阻斷 plasminogen 的結合位 → 不變成 plasmin → 凝塊不被分解
- 美國仿單：血友病、月經過多；常見仿單外：手術失血（子宮、心臟）、產後與外傷出血
- 大型 RCT：外傷、**GI 出血**、產後出血、SAH、TBI、ICH → **只有外傷出血有說服力的好處**；最新的試驗（**HALT-IT**，GI 出血）看到 **VTE 增加**的訊號
- **Aminocaproic acid**：同機轉、親和力較低，主要用在心臟手術

## 11. 床邊處置前要不要矯正？

- 輕度 PT、aPTT、血小板異常時**常規預防性輸血的證據有限**：
  - **1,825 位放 CVC**：未矯正凝血異常（血小板 12–46k、INR 1.1–1.5）的 88 人中 **3 人**出血，**沒有嚴重併發症**
  - **76 位**凝血異常或血小板低者放 CVC：只有 **1 次**需要輸血的出血
  - **40 位**肝移植病人（PT 29%、aPTT 92 秒、血小板 47k）**259 次**導管放置，未矯正，**沒有嚴重出血**
  - **608 位 thoracentesis／paracentesis**：整體出血 **0.2%**；輕度異常組（PT、aPTT < 2 倍、血小板 50–100k）**沒有增加**
- 原書結論：**床邊放管、thoracentesis、paracentesis 在凝血異常病人是安全的**（CVC 的血小板門檻 🆕 見上方 2025 指引與 PACER）

## Pearls & Pitfalls

> [!tip] Pearls
> - **先顧 Ca、體溫、pH**：iCa > 1.1、< 34°C 回溫、不用 bicarbonate 止血
> - **PT 要到因子 ≤ 10%、aPTT 要到 15–30% 才延長**
> - **只有 aPTT 長 → mixing test**：矯正是缺乏、不矯正是 inhibitor（先排除 heparin 污染）；**後天血友病 A 孵育後更長**
> - **HIT 是血栓病**：血小板很少 < 20k、出血少見；**< 20k 反而較像其他 DITP**
> - **DIC 的 FVIII 常正常或升高**（肝外製造）→ 可和肝病區分
> - **HELLP、TTP 的 PT／aPTT 正常**；DIC 延長
> - **TEG 的 R → FFP、K／α → cryo、MA → 血小板、LY30 → TXA**
> - **破壞性血小板低（ITP、DITP），輸血小板升不起來**
> - **4F-PCC 是 warfarin 大出血的第一線**；vitamin K 一定要一起給

> [!warning] Pitfalls
> - **HIT 只停 SC heparin，忘了沖管液、heparin-coated catheter、LMWH**
> - **HIT 輸血小板**（沒出血時）
> - **HIT 血小板還低就開 warfarin** → venous limb gangrene
> - **把 sepsis 病人第 7 天以後的血小板下降都歸給 sepsis**
> - **EDTA 假性血小板低**沒看抹片就輸血小板
> - **FFP 10 mL/kg 就期待 INR 正常**
> - **用 protamine 中和 fondaparinux**（無效）
> - **Protamine 推太快** → 低血壓、心搏過慢、過敏
> - **床邊處置前反射性輸 FFP、血小板**
> - **rFVIIa 當萬用止血藥**：沒有降低死亡、增加血栓

> [!danger] 安全重點
> - **Protamine**：**1 mg／100 U heparin、≤ 5 mg/min**；魚類過敏、曾用含 protamine 胰島素者過敏風險較高（一般藥理）
> - **4F-PCC**：依 INR、體重給（上限 5,000 U）；**有血栓風險**
> - **Argatroban**：肝功能差要減量；會讓 INR 上升（轉 warfarin 時要注意）
> - **Massive transfusion**：**低血鈣**（citrate）、**高血鉀**、**低體溫** → 加溫、追 iCa 與 K
> - **TXA**：外傷要在 **3 小時內**；GI 出血不建議常規使用（HALT-IT：VTE 增加）
> - 🆕 **Andexanet alfa**：FDA 認為風險大於效益，美國已停售

## 🎯 內專考點

> [!example] 出題規律
> 內專的出血題幾乎都在血液腫瘤科，分四路：**HIT 的時序與特徵**（5–10 天、LMWH 較少、易血栓、很少 < 20k）、**PT／aPTT 組合與 mixing test**（**後天血友病 A** 是最愛：老人或產後自發性肌肉、後腹腔血腫＋只有 aPTT 長＋混合後不矯正）、**cryo 的成分與適應症**（fibrinogen、FVIII、vWF、FXIII，沒有 FVII、albumin）、**TRALI**（6 小時內、donor anti-HLA 抗體、支持治療）。ITP 題主要考「**什麼時候不用治療、不用輸血小板、不用驗抗體或骨髓**」；抗凝劑解藥另見 AF 筆記。

題號格式「年份-題號」，可到 [內專刷題網站](http://imboard.dirty-wolf.com/) 用「依科目 → 血液腫瘤 → ITP-TTP-Platelet／Hemophilia-vWD／Transfusion」找到該題（網站每題沒有獨立網址）。TTP 的 **107-167** 整理在 [[critical-care/thrombotic-microangiopathy|TMA 筆記]]。

### HIT

> [!note]- 105-164｜HIT 的敘述何者錯誤？
> **問**：關於 heparin 引起的血小板低，哪一項錯？
> - 第一次用的病人，一般在用藥後 **2–3 星期**發生 → **錯**（典型 5–10 天）
> - LMWH 發生機會比 UFH 小 → 對
> - 容易併發栓塞 → 對
> - 血小板很少掉到 20,000 以下 → 對
> - 血中可測到抗 heparin／PF4 抗體 → 對
>
> **答**：**(A)**
>
> **重點**：時序是 4Ts 的一個 T：**第一次暴露 5–10 天**；近期（尤其 30 天內）用過可在 24 小時內發生；HIT 的血小板最低點多在 50–60k，出血少、血栓多

> [!note]- 111-133｜沒用過 heparin 的人，HIT 最常在何時出現？
> **問**：選項為 1 天內、1–3 天、5–10 天、14–28 天、1 個月後
>
> **答**：**(C) 5–10 天**
>
> **重點**：
> - 沒暴露過 → 需要時間產生抗體 → **5–10 天**
> - **< 1 天**：rapid-onset（近 30–100 天用過，抗體已存在）
> - **1–3 天**：多是非免疫性（舊稱 type 1）或術後稀釋、sepsis 等其他原因

### 血小板低：ITP 的處置與檢查

> [!note]- 108-169｜34 歲、只有皮膚紫斑、血小板 12k：哪些治療適當？
> **情境**：34 歲男性，皮膚紫斑，沒吃藥
> - Hb 13.2、**血小板 12,000**、白血球與分類正常
> - 肝腎功能、尿液、糞便正常
>
> **問**：(1) 輸血小板 (2) 口服類固醇 (3) 脾臟切除，哪些適當？
>
> **答**：**(B) 只有 (2)**
>
> **重點**：新診斷 ITP、血小板 < 30k → **類固醇**；**輸血小板只留給危及生命出血**（會很快被破壞）；脾切是第二線，且建議診斷後至少約 12 個月再考慮

> [!note]- 107-160｜35 歲偶有瘀青、血小板 47k、檢查都陰性：怎麼處置？
> **情境**：35 歲，上下肢偶有瘀青，健檢發現
> - **血小板 47,000**，Hb、WBC 與分類正常，肝腎正常
> - HBsAg、anti-HCV、HIV 陰性；C3、C4、ANA 正常；胃鏡沒發現
>
> **問**：輸血小板、口服類固醇、IVIG、rituximab、觀察追蹤，何者最適當？
>
> **答**：**(E) 觀察及追蹤**
>
> **重點**：成人新診斷 ITP，**血小板 ≥ 30k 且沒出血或只有輕微皮膚出血 → 觀察**；類固醇用在 < 30k 或有明顯出血；IVIG 用在要快速升血小板時

> [!note]- 113-129｜32 歲手腳瘀青、血小板 52k、其他都正常：怎麼處置？
> **情境**：32 歲女性，手臂輕微瘀青、沒有黏膜出血
> - Hb 12.3、WBC 7,250 分類正常、**血小板 52,000**
> - 無 B、C 型肝炎，肝腎正常，自體抗體正常
>
> **問**：骨髓檢查、腹部超音波、抗血小板抗體、輸血小板、密切觀察，何者最適當？
>
> **答**：**(E) 密切觀察及追蹤**
>
> **重點**：同 107-160 的觀念；**典型年輕 ITP 不需骨髓**、**抗血小板抗體不建議常規驗**、**不輸血小板**

> [!note]- 106-164、111-078｜鑑別血小板低原因，哪個檢驗幫助最小？
> **問**：H. pylori、SLE 血清學、HCV、HIV、**抗血小板抗體**，何者幫助最小？
>
> **答**：**(E) 抗血小板抗體**
>
> **重點**：抗血小板抗體敏感度、特異度都差（陰性不能排除、陽性不能確診），指引不建議常規驗；其他四項都在找**可治療的續發性原因**

> [!note]- 110-133｜35 歲輕微紫斑、血小板 36k：哪個檢查最不需要？
> **情境**：35 歲男性，碰撞時偶有紫斑，沒有其他出血
> - Hb 13.2、WBC 5,650 分類正常、**血小板 36,000**
>
> **問**：HCV、自體免疫、H. pylori、antiphospholipid 抗體、**骨髓**，何者最不需要？
>
> **答**：**(E) 骨髓檢查**
>
> **重點**：年輕、只有血小板低、抹片正常的典型 ITP **不需骨髓**；年紀大（排除 MDS）、其他血球異常、抹片異常、治療無效才做

> [!note]- 104-160｜難治 ITP 準備脾切，術前用什麼？
> **情境**：27 歲男性 ITP，prednisolone、azathioprine 效果不好，建議脾切
>
> **問**：eltrombopag、GM-CSF、desmopressin、高劑量 dexamethasone、TXA，術前何者最適當？
>
> **答**：**(A) Eltrombopag**
>
> **重點**：要持續升血小板 → **TPO receptor agonist**；DDAVP 是釋放 vWF／FVIII、TXA 是抗纖溶，都不會升血小板；類固醇本例已無效

> [!note]- 106-163｜Eltrombopag 的作用機轉？
> **問**：anabolic hormone、類固醇、免疫抑制劑、TPO receptor agonist、JAK inhibitor，何者？
>
> **答**：**(D) Thrombopoietin receptor agonist**
>
> **重點**：ITP 是「破壞增加＋生成相對不足」；類固醇、IVIG、rituximab 減少破壞，**TPO-RA（eltrombopag、romiplostim）增加生成**；TPO-RA 是活化 JAK-STAT，和 JAK inhibitor 方向相反

### PT／aPTT 的組合

> [!note]- 104-166｜vWD 大多會出現哪些檢驗異常？
> **問**：(1) 血小板功能異常 (2) PT 延長 (3) aPTT 延長 (4) FVIII 下降
> - (1) → 對：vWF 負責血小板黏附（GP Ib）
> - (2) → 錯：外源路徑正常
> - (3) → 對：FVIII 下降（輕型可正常）
> - (4) → 對：vWF 攜帶、保護 FVIII
>
> **答**：**(E) (1)+(3)+(4)**
>
> **重點**：**vWF 兩個功能 = 血小板黏附＋保護 FVIII**；所以 vWD 是「血小板功能異常＋aPTT 可能延長、PT 正常」

> [!note]- 106-167｜哪些狀況 PT 正常但 aPTT 延長？
> **問**：(1) 肝衰竭 (2) APS (3) vWD (4) DIC
> - (1) → 錯：FVII 半衰期最短，**PT 先長**
> - (2) → 對：lupus anticoagulant 在試管內延長 aPTT
> - (3) → 對：FVIII 下降
> - (4) → 錯：消耗 → PT、aPTT 都長
>
> **答**：**(D) (2)+(3)**
>
> **重點**：對照原書 Table 93-9：**只有 aPTT 長 = 內源路徑或 inhibitor**

> [!note]- 110-135｜aPTT 延長，可能的診斷？
> **問**：(1) 血友病 (2) APS (3) heparin (4) vWD
>
> **答**：**(E) 全部**
>
> **重點**：四個都會延長 aPTT；**APS 是試管內延長、臨床卻是血栓**

> [!note]- 112-132｜INR 1.1、aPTT 39 秒，何者不是可能原因？
> **問**：vWD、後天血友病 A、heparin、**FXIII 缺乏**、APS，何者例外？
>
> **答**：**(D) FXIII 缺乏**
>
> **重點**：**FXIII 負責 fibrin 交聯**，作用在 fibrin 形成之後 → **PT、aPTT、TT、fibrinogen 全部正常**；其他四個都會延長 aPTT

> [!note]- 108-091｜PT 和 aPTT 都延長，最不可能是什麼？
> **情境**：PT 16.3 秒（INR 1.52）、aPTT 54.3 秒，兩者都延長
>
> **問**：warfarin、rivaroxaban、aspirin、**FXII 缺乏**、肝病，何者最不可能？
>
> **答**：**(D) FXII 缺乏**（官方答案）
>
> **重點**：
> - 兩者都長 → common pathway 或多因子缺乏：warfarin、肝病、Xa 抑制劑都可以
> - **FXII 缺乏只延長 aPTT**，而且**不會出血**
> - 網站詳解提醒：aspirin 只影響血小板 COX-1，也不影響 PT／aPTT，本題有爭議；作答依官方答案

### Mixing test 與後天血友病 A

> [!note]- 105-167｜55 歲兩腳瘀青、血腫，PT 正常、aPTT 58，mixing 0 小時 37、2 小時 54
> **情境**：55 歲，最近一週兩腳多處瘀青，超音波有軟組織血腫
> - PT 12 秒（INR 0.95）、**aPTT 58 秒**（正常 25.6–32.6）
> - Mixing：**0 小時 37 秒 → 2 小時 54 秒**
>
> **問**：最可能診斷？
>
> **答**：**(A) Acquired hemophilia**
>
> **重點**：**立即部分矯正、孵育後又延長 = 時間與溫度依賴的 inhibitor** → anti-FVIII 自體抗體；lupus anticoagulant 是**立即**抑制、臨床為血栓；vWD、FXII 缺乏混合後會矯正

> [!note]- 107-161｜68 歲腹內 5 公分血腫、PT 正常、aPTT 55、混合後 48
> **情境**：68 歲女性腹痛，下腹腫塊，超音波腹內 **5 cm 血腫**，過去沒有出血傾向
> - Hb 10.5、血小板 175,000、PT 12 秒、**aPTT 55 秒**
> - 和正常血漿混合後 aPTT **48 秒**（沒有矯正）
>
> **問**：APS、肝衰竭、後天血友病、vWD、DIC，何者最可能？
>
> **答**：**(C) 後天血友病**
>
> **重點**：**老人＋新發大出血＋只有 aPTT 長＋混合不矯正** → anti-FVIII；APS 也不矯正但臨床是血栓；肝病是 PT 先長、混合可矯正

> [!note]- 108-166｜後天血友病 A 的敘述何者錯誤？
> **情境**：58 歲大腿肌肉內血腫，診斷後天血友病 A
>
> **問**：
> - 多為免疫媒介 → 對
> - PT 正常 → 對
> - Thrombin time 正常 → 對
> - **Mixing test 混合 2 小時後 aPTT 恢復正常 → 錯**
> - 可用 aPCC 治療 → 對
>
> **答**：**(D)**
>
> **重點**：anti-FVIII 抗體是**時間與溫度依賴** → 37°C 孵育 1–2 小時後 aPTT **再延長**；治療用 **bypassing agent（aPCC、rFVIIa）**＋免疫抑制（原書：FVIII concentrate、rFVIIa、DDAVP、aPCC；長期類固醇＋cyclophosphamide）

> [!note]- 109-098｜58 歲小腿瘀青腫痛，aPTT 77，混合 39 → 1 小時 51
> **情境**：58 歲女性，兩邊小腿瘀青、腫脹疼痛
> - Hb 12.1、血小板 225,000、PT 11.3 秒（INR 1.02）、**aPTT 77.3 秒**
> - 1:1 mixing：**開始 39.2 秒 → 1 小時後 51.2 秒**
>
> **問**：APS、後天血友病、vWD、warfarin 過量、肝功能異常，何者最可能？
>
> **答**：**(B) 後天血友病**
>
> **重點**：和 105-167 同觀念：**立即大致矯正、孵育後再延長**

> [!note]- 114-133｜65 歲後腹腔血腫，aPTT 40、混合後 37
> **情境**：65 歲腹痛，CT 見 **retroperitoneal hematoma**
> - Hb 10、WBC 10,500、血小板 165k、PT INR 1.1、**aPTT 40 秒**（對照 27）
> - 混合後 aPTT **37 秒**（沒矯正到正常）
>
> **問**：遺傳性 FVIII 缺乏、遺傳性 FVII 缺乏、**後天 FVIII inhibitor**、後天 FVII inhibitor、APS，何者最可能？
>
> **答**：**(C) Acquired inhibitor to factor VIII**
>
> **重點**：65 歲才第一次大出血不像遺傳性（而且遺傳性缺乏混合會矯正）；FVII 問題會是 **PT 延長**

### 抗凝劑的解藥

📖 這三題也整理在 [[cardiology/atrial-fibrillation/af-exam|AF 內專考點]]；🆕 andexanet 已退出美國市場（見第 8 節）

> [!note]- 104-200｜換瓣＋AF 服 warfarin，腦出血、INR 5.5：怎麼最快矯正？
> **情境**：55 歲女性
> - 風濕性心臟病、換過瓣膜、AF，服口服抗凝劑
> - 腦出血送急診；INR 5.5
>
> **問**：哪些治療能最快恢復凝血功能？（vitamin K、FFP、血小板、PCC、全血的組合）
>
> **答**：**官方送分（A、B、C 都給分）**
>
> **重點**：依現行建議，VKA 相關顱內出血要
> - **首選 4-factor PCC**（比 FFP 快很多），同時給 **IV vitamin K** 避免 INR 再上升
> - Vitamin K 單用要好幾個小時才有效；FFP 需要大量輸注、比較慢
> - 血小板和全血不能矯正 INR

> [!note]- 107-019｜口服抗凝劑的機轉與 warfarin 中和，選出錯誤的組合
> **問**：五項敘述中哪些是錯的？
> 1. Rivaroxaban 作用於 factor Xa → 對
> 2. Apixaban 作用於 thrombin → 錯
> 3. Edoxaban 作用於 factor Xa → 對
> 4. Dabigatran 作用於 factor Xa → 錯
> 5. Warfarin 過量出血時用 protamine 中和 → 錯
>
> **答**：**(E) (2)+(4)+(5)**
>
> **重點**：**protamine 是中和 heparin**；warfarin 出血用 vitamin K 加 4-factor PCC

> [!note]- 109-015｜抗凝劑的解毒劑，何者錯誤？
> **問**：哪一組藥和解毒劑配錯了？
> - Heparin 用 protamine → 對
> - Warfarin 用 vitamin K → 對
> - Dabigatran 用 idarucizumab → 對
> - Rivaroxaban 用 andexanet → 對
> - **Apixaban 用 idarucizumab → 錯（答案）**
>
> **答**：**(E)**
>
> **重點**：**idarucizumab 只能中和 dabigatran**；Xa 抑制劑當時的專一解藥是 andexanet alfa（🆕 2025-12 已退出美國市場，實務改用 4F-PCC）

### 血品：cryo 與 TRALI

> [!note]- 108-167、112-080、113-136｜Cryoprecipitate 可治療哪些病人？
> **問**：(1) hypofibrinogenemia (2) hypoalbuminemia (3) hemophilia A (4) vWD（113-136 項目順序不同）
> - Hypofibrinogenemia → 對（現在的主要適應症）
> - Hypoalbuminemia → 錯：cryo 沒有 albumin
> - Hemophilia A → 對：含 FVIII（現在首選 FVIII concentrate）
> - vWD → 對：含 vWF（現在首選 DDAVP 或含 vWF 的濃縮劑）
>
> **答**：**(D)**：fibrinogen 低＋hemophilia A＋vWD
>
> **重點**：cryo = FFP 低溫解凍的沉澱物，**富含 fibrinogen、FVIII、vWF、FXIII、fibronectin**

> [!note]- 109-168、114-136｜Cryoprecipitate 含哪些凝血因子？
> **問**：(1) fibrinogen (2) FVII (3) FVIII (4) vWF
>
> **答**：**(D) (1)+(3)+(4)**
>
> **重點**：**cryo 沒有 FVII**（也沒有 II、IX、X）；FVII 在 FFP、4F-PCC、rFVIIa

> [!note]- 109-166｜TRALI 的敘述何者錯誤？
> **問**：
> - 原因多為捐血者有高濃度 anti-HLA class II 抗體 → 對
> - **一般發生在輸血後 24 小時 → 錯**
> - 病人缺氧 → 對
> - 出現肺水腫 → 對
> - 輸男性或沒懷孕過女性的血可減少發生 → 對
>
> **答**：**(B)**
>
> **重點**：TRALI 在**輸血中或輸血後 6 小時內**；donor 的 anti-HLA（class I／II）或 anti-HNA 抗體活化受血者中性球；**經產婦血漿**風險高，所以用男性血漿降低發生率

> [!note]- 111-136｜TRALI 的敘述哪些正確？
> **問**：(1) 多在輸血 3 天後發生 (2) 常與捐血者有抗受血者 HLA class II 抗體有關 (3) 胸部 X 光兩側浸潤
> - (1) → 錯：6 小時內
> - (2) → 對
> - (3) → 對：非心因性肺水腫
>
> **答**：**(C) (2)+(3)**
>
> **重點**：時間窗是 TRALI 最常考的陷阱

> [!note]- 112-133｜TRALI 的敘述何者錯誤？
> **問**：
> - 常在輸血中或 6 小時內發生 → 對
> - 常因輸入血漿含抗受血者 HLA class II 抗體 → 對
> - 缺氧、呼吸急促 → 對
> - 胸部 X 光常有間質浸潤 → 對
> - **治療以類固醇為主 → 錯**
>
> **答**：**(E)**
>
> **重點**：TRALI 是**支持治療**：停輸血、給氧、肺保護通氣、血壓支持；類固醇沒有證據、利尿劑沒好處；多數 48–96 小時改善

### 模擬題

> [!question]- 模擬題 1｜ICU 的 HIT 處置
> 72 歲男性，冠狀動脈繞道手術後住 ICU，術後持續 UFH 預防。術前血小板 210k，術後第 2 天 130k、第 4 天 150k、**第 8 天 70k**，同時左上肢新發 DVT。目前沒有出血。下列處置何者**最不適當**？
> (A) 停止所有 heparin，包括動脈導管的 heparin 沖洗液
> (B) 送 anti-PF4/heparin 抗體檢驗
> (C) 開始 argatroban，以 aPTT 監測
> (D) 輸注血小板，把血小板拉到 100k 以上再抗凝
> (E) 血小板回到基準值後再開始 warfarin，並和 argatroban 重疊
>
> > [!success]- 答案與詳解
> > **答案：(D)**
> >
> > - 術後第 1–4 天的下降與回升是手術稀釋與消耗，**第 8 天再掉一半＋新血栓 → 4Ts 高分**
> > - HIT 是**血栓**的病：**沒有出血不輸血小板**，抗凝不能等
> > - (A) 對：所有 heparin 暴露都要停
> > - (B) 對：anti-PF4 免疫分析敏感度高，可用來排除；陽性再做功能性檢驗
> > - (C) 對：原書建議 IV DTI（argatroban、bivalirudin）
> > - (E) 對：太早開 warfarin → protein C 下降 → venous limb gangrene

> [!question]- 模擬題 2｜凝血檢查與血品
> 下列關於 ICU 凝血異常的敘述，何者**錯誤**？
> (A) 末期肝病通常 PT 延長、aPTT 相對正常
> (B) HELLP 的 PT、aPTT 通常正常
> (C) DIC 病人的 FVIII 常正常或升高
> (D) 輸血小板前後血小板沒上升，可能是 ITP、DIC 或 sepsis 造成破壞或消耗
> (E) Massive transfusion 時應以 sodium bicarbonate 矯正 pH 來改善凝血
>
> > [!success]- 答案與詳解
> > **答案：(E)**
> >
> > - 原書：pH < 7.1 雖然會影響凝血，但**不建議為了止血用 bicarbonate**；該做的是止血、輸血品、**加溫、補 Ca**
> > - (A) 對：原書 Table 93-11
> > - (B) 對：HELLP 和 TTP 一樣 PT、aPTT 正常，和 DIC 不同
> > - (C) 對：FVIII 主要由內皮、單核球、巨噬細胞製造
> > - (D) 對：破壞性血小板低，輸進去的血小板也會被破壞

## 相關筆記

- [[critical-care/thrombotic-microangiopathy|TMA（TTP、HUS）]]（MAHA＋血小板低的鑑別、TPE）
- [[critical-care/ccu-orientation/ccu-2-anticoagulation|CCU 抗凝]]（heparin drip、ASH 2018 HIT 流程）
- [[gastroenterology/antithrombotic-endoscopy-bsg-esge/ate-3-acute-bleeding|抗栓藥物與急性 GI 出血]]
- [[gastroenterology/upper-gi-bleeding-acg/index|上消化道出血 ACG]]
- [[cardiology/atrial-fibrillation/af-esc-2024-2-anticoagulation|AF 抗凝]]（OAC 出血的處置）
- [[critical-care/massive-hemoptysis|大量咳血]]（抗凝反轉、TXA）
- [[critical-care/oncologic-emergencies|腫瘤急症]]（APL 的 DIC、血液惡性腫瘤的血小板輸注）
- [[nephrology/therapeutic-plasma-exchange|血漿置換 TPE]]（TRALI、citrate 低血鈣）
- [[critical-care/ards|ARDS]]（TRALI 的鑑別）

## 參考資料

- Kress JP, Drumheller B. Chapter 93: Bleeding Disorders and Tests for Assessing Coagulation. In: Schmidt GA, Kress JP, Douglas IS, eds. *Hall, Schmidt and Wood's Principles of Critical Care*. 5th ed. McGraw Hill; 2024.（Table 93-1～93-11、Figure 93-1～93-3；參考資料庫：`重症醫學/Bleeding disorders重症.pdf`）
- Arnold DM, Donahoe L, Clarke FJ, et al. Bleeding during critical illness: a prospective cohort study using a new measurement tool. *Clin Invest Med*. 2007;30(2):E93–E102.
- Cuker A, Arepally GM, Chong BH, et al. American Society of Hematology 2018 guidelines for management of venous thromboembolism: heparin-induced thrombocytopenia. *Blood Adv*. 2018;2(22):3360–3392.
- Vuyyuru SK, Singh AD, Gamanagatti SR, et al. A randomized control trial of thromboelastography-guided transfusion in cirrhosis for high-risk invasive liver-related procedures. *Dig Dis Sci*. 2020;65:2104–2111.
- CRASH-2 collaborators, Shakur H, Roberts I, et al. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2). *Lancet*. 2010;376:23–32.
- HALT-IT Trial Collaborators. Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in patients with acute gastrointestinal bleeding (HALT-IT). *Lancet*. 2020;395:1927–1936.
- Pollack CV Jr, Reilly PA, van Ryn J, et al. Idarucizumab for dabigatran reversal — full cohort analysis. *N Engl J Med*. 2017;377:431–441.
- Kcentra (prothrombin complex concentrate, human) prescribing information. U.S. FDA.（INR 與體重劑量表）
- Tomaselli GF, Mahaffey KW, Cuker A, et al. 2020 ACC expert consensus decision pathway on management of bleeding in patients on oral anticoagulants. *J Am Coll Cardiol*. 2020;76(5):594–622.
- DDAVP (desmopressin acetate) injection prescribing information.（0.3 µg/kg IV 15–30 分鐘）
- 🆕 Cook D, Deane A, Lauzier F, et al. Stress ulcer prophylaxis during invasive mechanical ventilation (REVISE). *N Engl J Med*. 2024;391(1):9–20.
- 🆕 U.S. Food and Drug Administration. Update on the Safety of Andexxa (coagulation factor Xa [recombinant], inactivated-zhzo): FDA Safety Communication. December 18, 2025.
- 🆕 Connolly SJ, et al. Andexanet for factor Xa inhibitor–associated acute intracerebral hemorrhage (ANNEXA-I). *N Engl J Med*. 2024.
- 🆕 Metcalf RA, Nahirniak S, Guyatt G, et al. Platelet transfusion: 2025 AABB and ICTMG international clinical practice guidelines. *JAMA*. 2025;334(7):606–617.
- 🆕 van Baarle FLF, van de Weerdt EK, van der Velden WJFM, et al. Platelet transfusion before CVC placement in patients with thrombocytopenia (PACER). *N Engl J Med*. 2023;388(21):1956–1965.
- 🆕 Iba T, Levy JH, Maier CL, et al. Updated definition and scoring of disseminated intravascular coagulation in 2025: communication from the ISTH SSC Subcommittee on Disseminated Intravascular Coagulation. *J Thromb Haemost*. 2025;23(7):2356–2362.
- 🆕 Davenport R, Curry N, Fox EE, et al. Early and empirical high-dose cryoprecipitate for hemorrhage after traumatic injury (CRYOSTAT-2). *JAMA*. 2023;330(19):1882–1891.
