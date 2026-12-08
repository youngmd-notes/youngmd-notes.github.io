---
title: ①凝血機轉、出血評估與檢查 Hemostasis and Coagulation Tests
aliases:
  - 凝血檢查
  - TEG ROTEM
  - 凝血生理
tags:
  - 重症
  - 血液腫瘤
  - Hall Principles of Critical Care
---

> [!abstract] 一句話重點
> - **出血多嚴重**看生命徵象、Hb 掉多少、出血在哪裡（Table 93-2），不是看凝血數字
> - **PT 看外源＋共同段、aPTT 看內源＋共同段**；兩者都要因子掉很多才會延長（PT ≤ 10%、aPTT 15–30%）
> - **Ca、體溫、pH** 是凝血的施工環境：**iCa > 1.1**、**< 34°C 回溫**、**不用 bicarbonate 止血**
> - **TEG**：R 慢 → 因子（FFP／PCC）、K／α 慢 → fibrinogen（cryo）、MA 低 → 血小板、LY30 高 → TXA

> [!info] 這篇在回答什麼
> 1. 這個病人的出血**多嚴重**？
> 2. 凝血**正常時怎麼運作**？（後面所有疾病都是這裡的某一步壞掉）
> 3. 每個凝血檢查**看的是哪一步**、**看不到什麼**？
>
> 總覽與四步驟地圖見 [[critical-care/bleeding-disorders/index|出血疾病總覽]]

## 原書重點（Key points）

把整章濃縮成六句話；第一次讀可以先跳過，讀完分篇再回來看。

- ICU 病人**常見**出血疾病與出血併發症
- 出血疾病分成三類：**血小板低（或功能差）**、**可溶性凝血因子缺乏**、**複合型**
- 血小板低的處置差很多，要早點認出 **HIT、TTP、DIC** 等特定疾病
- 凝血因子異常靠 **PT/INR、aPTT、fibrinogen、TEG／ROTEM** 發現
- 因子缺乏、inhibitor、vWD、DIC、HELLP、massive transfusion、抗凝劑相關出血，**各有特定治療**
- 血小板、cryo、FFP、濃縮或活化凝血因子、抗纖溶劑**各有適應症**

## ICU 出血的評估與流行病學

> [!tip] 💡 白話
> 凝血數字異常不等於在出血。決定「要不要緊急處理」的是**病人的表現**：心跳變快、血壓掉、Hb 掉、出血在顱內這類**關鍵部位**、輸了血 Hb 也不升。這一段告訴你怎麼分 major／minor，以及 ICU 出血有多常見、哪些病人容易出血。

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

### 出血長相也指向是哪一步壞掉

| | ① 血小板栓的問題 | ② 凝血因子的問題 |
| --- | --- | --- |
| **出血部位** | **皮膚黏膜**：petechiae、瘀斑、牙齦、鼻、GI、月經 | **深部**：肌肉血腫、**後腹腔**、關節 |
| **時間** | 傷口**一開始就流**（第一道栓塞沒形成） | **先止住、之後又流**（血小板栓有了，但沒有 fibrin 加固） |
| **ICU 例子** | 導管口、插管處滲血、GI 黏膜出血 | 自發性肌肉或後腹腔血腫（**後天血友病**、抗凝過量） |

*依一般凝血生理整理（原書在各疾病段落分別描述）*


## 正常凝血生理

> [!tip] 💡 白話
> 這段是整章的地基。記三件事就夠：
> 1. **血小板先黏**（靠 vWF 黏到 collagen、靠 GP IIb/IIIa 和 fibrinogen 互相黏），抗血小板藥就是打這幾個點
> 2. **凝血因子做出 thrombin**：體內主要由 **tissue factor＋VII** 啟動（外源），內源路徑主要是用來**解釋 aPTT**
> 3. **系統會自己踩煞車**（antithrombin、protein C／S）和**拆凝塊**（plasmin）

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

## 三個凝血輔因子：Ca、體溫、pH

> [!tip] 💡 白話
> 凝血因子是酵素，血小板是細胞，兩者都怕冷、怕酸，也需要 Ca 當橋樑。大量輸血時血品裡的 **citrate 會抓走 Ca**、冷的血品讓體溫下降、休克讓 pH 下降——三個一起發生，再多的血品也止不住血。所以**先修環境**，再談補零件。

| 輔因子 | 原書重點 | 怎麼做 |
| --- | --- | --- |
| **Calcium** | FII、V、VII、IX、X 活化都需要；血小板功能、fibrin 穩定也要；ICU 常因稀釋、失血、**輸血的 citrate 螯合**而低 | **==目標 ionized Ca > 1.1 mmol/L==**（正常下限；同時影響心肌與血管張力） |
| **體溫** | < 36°C 和失血、凝血異常有關；但血小板與凝血因子功能要到 **≤ 33–34°C** 才明顯下降；**單純深度低溫（< 30°C）沒出血時反而可能偏血栓** | 有出血且 **< 34°C → 積極回溫**；**所有血品加溫** |
| **pH** | **pH < 7.1** 時 in vitro 凝血因子、血小板功能、fibrin 形成都變差，但臨床上多半合併其他凝血問題 | **==不建議為了止血用 bicarbonate 矯正 pH==** |

## 凝血檢查怎麼看

> [!tip] 💡 白話
> 每個檢查都是在試管裡「重演」凝血的一段：PT 從 tissue factor 開始（外源），aPTT 從 contact activation 開始（內源），兩條路最後走同一段共同路徑。**你只要知道每個因子在哪一段，就能從 PT／aPTT 的組合推出問題在哪**（下面那張圖）。另外記住兩個限制：因子要掉很多才會延長；**血小板和 FXIII 的問題，PT、aPTT 都看不到**。

| 檢查 | 測什麼 | 什麼時候延長 | 原書重點 |
| --- | --- | --- | --- |
| **PT／INR** | 外源＋共同路徑（VII、X、V、II、fibrinogen） | Warfarin、vitamin K 缺乏、肝病、DIC；DOAC 也可能 | 因子要掉到 **≤ 10%** 才延長；**heparin 通常不影響**（試劑含 heparin 中和劑）；INR 為了比較 warfarin 效果 |
| **aPTT** | 內源＋共同路徑 | 血友病（VIII、IX、XI）、**heparin**、lupus anticoagulant、inhibitor | 因子掉到 **15–30%** 才延長 |
| **Thrombin time** | Fibrinogen → fibrin | 低 fibrinogen、dysfibrinogenemia、**thrombin 抑制劑**（heparin、bivalirudin、argatroban）、myeloma 高蛋白 | **Reptilase time** 不受 heparin 影響 → 分辨低 fibrinogen vs heparin |
| **Fibrinogen（Clauss）** | 功能性 fibrinogen 濃度 | 消耗、稀釋、肝病 | 高濃度 thrombin 可降低 heparin 影響；脂肪、膽紅素、溶血會干擾 |
| **ACT** | 全血凝固 | 凝血因子＋血小板 | 對 heparin 較不敏感 → 用在**高劑量 heparin**（CABG、介入、**ECMO**） |
| **FDP／D-dimer** | 纖溶產物（D-dimer 只來自交聯 fibrin） | DIC、大血栓 | ICU **非常常見且不專一**（外傷、手術、肝病、懷孕、發炎、癌症）；肝病基礎值就高 |
| **Anti-Xa** | 抑制 Xa 的藥物濃度 | Heparin、LMWH、rivaroxaban、apixaban、edoxaban | 監測抗凝是否足夠 |

## Viscoelastic testing：TEG 與 ROTEM

> [!tip] 💡 白話
> PT、aPTT 是用血漿、只看到 fibrin 開始形成的那一刻就停了。TEG／ROTEM 用**全血**，從開始凝、凝得多快、凝得多硬，一路看到**有沒有被拆掉**，等於把四步驟一次畫成一條曲線。曲線哪一段不正常，就補那一段的東西。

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

> [!tip] 這一章的分篇
> [[critical-care/bleeding-disorders/index|總覽]]｜[[critical-care/bleeding-disorders/bd-1-mechanism-tests|①機轉與檢查]]｜[[critical-care/bleeding-disorders/bd-2-platelets|②血小板]]｜[[critical-care/bleeding-disorders/bd-3-factors-anticoagulants|③凝血因子與反轉]]｜[[critical-care/bleeding-disorders/bd-4-dic-transfusion|④DIC 與血品]]｜[[critical-care/bleeding-disorders/bd-5-icu-practice|⑤值班實戰]]｜[[critical-care/bleeding-disorders/bd-exam|⑥內專考點]]

## 相關筆記

- [[critical-care/bleeding-disorders/bd-3-factors-anticoagulants|③凝血因子與反轉]]（PT／aPTT 組合怎麼定位問題）
- [[critical-care/bleeding-disorders/bd-4-dic-transfusion|④DIC 與血品]]（TEG 異常時補什麼）
- [[critical-care/ccu-orientation/ccu-2-anticoagulation|CCU 抗凝]]

## 參考資料

- Kress JP, Drumheller B. Chapter 93: Bleeding Disorders and Tests for Assessing Coagulation. In: Schmidt GA, Kress JP, Douglas IS, eds. *Hall, Schmidt and Wood's Principles of Critical Care*. 5th ed. McGraw Hill; 2024.（Table 93-1～93-11、Figure 93-1～93-3；參考資料庫：`重症醫學/Bleeding disorders重症.pdf`）
- Arnold DM, Donahoe L, Clarke FJ, et al. Bleeding during critical illness: a prospective cohort study using a new measurement tool. *Clin Invest Med*. 2007;30(2):E93–E102.
- Vuyyuru SK, Singh AD, Gamanagatti SR, et al. A randomized control trial of thromboelastography-guided transfusion in cirrhosis for high-risk invasive liver-related procedures. *Dig Dis Sci*. 2020;65:2104–2111.
- 🆕 Cook D, Deane A, Lauzier F, et al. Stress ulcer prophylaxis during invasive mechanical ventilation (REVISE). *N Engl J Med*. 2024;391(1):9–20.
