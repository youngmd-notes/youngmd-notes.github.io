---
title: ③凝血因子異常與抗凝劑反轉 Coagulation Factor Disorders and Anticoagulant Reversal
aliases:
  - 抗凝劑反轉
  - Anticoagulant reversal
  - Mixing test
  - 後天血友病
  - Acquired hemophilia
  - PCC 劑量
tags:
  - 重症
  - 血液腫瘤
  - Hall Principles of Critical Care
---

> [!abstract] 一句話重點
> - **PT／aPTT 組合定位問題**：只 PT 長 → VII（warfarin、vitamin K、肝病早期）；只 aPTT 長 → 內源段（heparin、血友病、vWD、inhibitor、lupus anticoagulant）；兩者都長 → 共同段或多段（DIC、大量出血、嚴重肝病、Xa 抑制劑）
> - **只有 aPTT 長 → mixing test**：矯正＝缺乏；不矯正＝inhibitor（先排除 heparin）；**anti-FVIII 孵育後更長**
> - **反轉**：UFH → **protamine 1 mg／100 U**；warfarin → **IV vitamin K 5–10 mg＋4F-PCC**；dabigatran → **idarucizumab 5 g**；Xa 抑制劑 → **4F-PCC**（🆕 andexanet 已退出美國市場）

> [!info] 這篇在回答什麼
> 1. PT 或 aPTT 長的時候，**問題在凝血因子的哪一段**？
> 2. 是**缺零件**還是**有東西在擋**？（mixing test）
> 3. **抗凝劑出血**怎麼反轉、給多少？

> [!tip] 💡 先抓主線：凝血因子的問題只有兩種
> - **零件不夠**：做不出來（肝病、vitamin K 缺乏、warfarin 讓肝做出沒功能的因子）、被稀釋（大量輸液）、被用掉（DIC）、天生缺（血友病、vWD）→ **補零件**：PCC、FFP、cryo、因子濃縮劑
> - **零件被擋住**：藥物（heparin、DOAC）或抗體（anti-FVIII）→ **停藥、給解藥**；抗體擋住的就**繞過去**（rFVIIa、aPCC 從 VIII 下游直接推）
>
> 判斷方法：看 PT／aPTT 哪個長 → 在圖上找到是哪一段 → 只有 aPTT 長時，加正常血漿看會不會矯正

## 凝血因子異常有多常見

- ICU 凝血時間延長很常見：英國多中心研究 **約四分之一**病人有 INR ≥ 1.5；回顧研究 14–28%；多數是**後天**，且 PT 延長獨立和 ICU 死亡相關
- 四大機轉：**合成減少、消耗增加、稀釋、inhibitor**


## PT 和 aPTT 各看到哪一段：Table 93-9 不用背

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
| **共同路徑或多段一起** | **兩者都長** | **DIC**、**大量出血／稀釋**、**嚴重肝病**、**嚴重 vitamin K 缺乏**、**Xa 抑制劑**、heparin＋warfarin 一起、fibrinogen／II／V／X 缺乏 | 掉的因子在共同段，或很多段一起掉 |
| **在 fibrin 之後** | **全部正常** | **FXIII 缺乏** | 檢查在 fibrin 形成時就停了，看不到交聯 |
| **不在凝血因子** | **PT、aPTT 正常** | **血小板少或功能差**、vWD 輕型、**ITP、TTP、HELLP** | 要看血小板數、抹片、TEG MA |

> [!tip] 只有 aPTT 長時，用 mixing test 分「缺零件」還是「有破壞者」
> - 加入正常血漿 → **補回零件** → aPTT 回正常 = **缺乏**（血友病、vWD）
> - 加了還是長 = **有東西在抑制**：heparin（先排除）、lupus anticoagulant（加 phospholipid 會矯正）、**anti-FVIII**（37°C 孵育 1–2 小時後**更長**）

<div class="orig-fig" data-src="重症醫學/bleeding-disorders-originals/table-09.png" data-label="Table 93-9"></div>

*依原表內容重新整理*

## 凝血因子抗體（Inhibitor）

- 實驗室特徵：**aPTT 延長、mixing study 不矯正**
  - **Mixing study**：病人血漿＋正常血漿 1:1 → **因子缺乏會矯正**、**inhibitor 不矯正**
  - 要先排除 **heparin 污染**（也不矯正）→ 加 heparin 中和劑或重抽
  - **Antiphospholipid 抗體**：加入過量 phospholipid 後 aPTT **會矯正**
- **後天血友病 A（anti-FVIII）**：
  - 大約一半找不到原因；相關：**癌症、產後**、自體免疫（lupus、RA）
  - 出血治療：**FVIII concentrate、rFVIIa、DDAVP、aPCC**
  - 長期：**類固醇＋cyclophosphamide** 抑制抗體
- **APS**：反而是**血栓**；大血管併發症 → 器官支持、全身抗凝、類固醇，可能 IVIG 或 plasmapheresis

## von Willebrand disease 與 Heyde syndrome

- **vWD 是最常見的遺傳性凝血疾病**；vWF 讓血小板黏到內皮與彼此，並**攜帶保護 FVIII**
- 表現：容易瘀青、皮膚、口咽、鼻、GI、月經出血；**血小板正常、PT 正常**；aPTT 視 FVIII 而定（正常或延長）
- 診斷：vWF 濃度、FVIII 活性、ristocetin cofactor activity、vWF collagen binding
- 治療：**DDAVP**（釋放內皮的 vWF）→ 難治或嚴重缺乏：**FVIII concentrate（含 vWF）或 recombinant vWF**；其他：**TXA、aminocaproic acid**、rFVIIa
- **後天 vWS**：淋巴或骨髓增生疾病、SLE、血紅素病、藥物；**高剪力**：**主動脈瓣狹窄、VSD、HOCM、體外循環**
- **Heyde syndrome**：**主動脈瓣狹窄＋後天 vWS＋GI angiodysplasia 出血**；嚴重 AS 病人 **67–92%** 有 vWF collagen binding 下降、大分子 multimer 消失，和狹窄嚴重度相關 → **換瓣**是根本；急性出血同 vWD（DDAVP、FVIII concentrate）

## 抗凝劑

> [!tip] 💡 白話：反轉抗凝劑的邏輯
> 先問兩件事：**藥還要多久才會自己代謝掉**（半衰期、腎肝功能），以及**有沒有專一的解藥**。
> - **有專一解藥**：UFH → protamine（直接中和）、dabigatran → idarucizumab（抗體抓住藥）
> - **沒有專一解藥、但可以補零件**：warfarin 讓肝做不出有功能的 II、VII、IX、X → **vitamin K 讓肝重新做（要時間）＋PCC 立刻補上濃縮的成品**，兩個一起給；Xa 抑制劑 → 用大量 PCC「蓋過」藥物
> - **FFP** 也是補零件，但很稀（要 1–2 公升），所以是 PCC 沒有時的替代

**通則**：看**出血風險**、**是否仍在出血**、**半衰期**、**有沒有專一解藥**；出血風險和劑量（尤其 heparin）、併用抗血小板藥、器官功能、年紀、近期手術或外傷有關

**Heparin 與類似藥物**

- UFH 劑量反應難預測；出血預測因子：抗血小板藥、高劑量或高 anti-Xa／ACT、肝病、溶栓劑、侵入性處置、女性、入院貧血
- 處置：**立即停藥**＋局部止血
- **==Protamine 1 mg／每 100 U heparin，IV ≤ 5 mg/min==**，用 aPTT 追蹤
  - 魚類來源蛋白 → **過敏、anaphylaxis、低血壓、心搏過慢**（慢推可減少）
  - rFVIIa、heparinase **不建議**常規用來反轉 heparin
- **LMWH**：protamine 只**部分**中和 anti-Xa；人體證據少，但 ACCP（9 版）仍建議危及生命出血時給 protamine
- **Fondaparinux、danaparoid**：protamine **無效**

> [!tip] 為什麼 PCC 比 FFP 快？
> FFP 是「稀的全套零件」：1 mL ≈ 1 單位因子，要 15–30 mL/kg 才夠（70 kg 就是 1–2 公升），還要解凍、配血型、擔心容積與 TRALI。PCC 是**只濃縮 warfarin 缺的那幾個**（II、VII、IX、X），小體積、幾分鐘推完。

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

> [!tip] 這一章的分篇
> [[critical-care/bleeding-disorders/index|總覽]]｜[[critical-care/bleeding-disorders/bd-1-mechanism-tests|①機轉與檢查]]｜[[critical-care/bleeding-disorders/bd-2-platelets|②血小板]]｜[[critical-care/bleeding-disorders/bd-3-factors-anticoagulants|③凝血因子與反轉]]｜[[critical-care/bleeding-disorders/bd-4-dic-transfusion|④DIC 與血品]]｜[[critical-care/bleeding-disorders/bd-5-icu-practice|⑤值班實戰]]｜[[critical-care/bleeding-disorders/bd-exam|⑥內專考點]]

## 相關筆記

- [[critical-care/cerebrovascular/index|重症腦血管疾病]]（AIS 溶栓與取栓、ICH 血壓與反轉、SAH 的 nimodipine、低血鈉與血管痙攣）
- [[cardiology/atrial-fibrillation/af-esc-2024-2-anticoagulation|AF 抗凝]]（OAC 出血的處置）
- [[gastroenterology/antithrombotic-endoscopy-bsg-esge/ate-3-acute-bleeding|抗栓藥物與急性 GI 出血]]
- [[critical-care/ccu-orientation/ccu-2-anticoagulation|CCU 抗凝]]（heparin drip）
- [[critical-care/bleeding-disorders/bd-exam|⑥內專考點]]（PT／aPTT、mixing test、解藥）

## 參考資料

- Kress JP, Drumheller B. Chapter 93: Bleeding Disorders and Tests for Assessing Coagulation. In: Schmidt GA, Kress JP, Douglas IS, eds. *Hall, Schmidt and Wood's Principles of Critical Care*. 5th ed. McGraw Hill; 2024.（Table 93-1～93-11、Figure 93-1～93-3；參考資料庫：`重症醫學/Bleeding disorders重症.pdf`）
- Pollack CV Jr, Reilly PA, van Ryn J, et al. Idarucizumab for dabigatran reversal — full cohort analysis. *N Engl J Med*. 2017;377:431–441.
- Kcentra (prothrombin complex concentrate, human) prescribing information. U.S. FDA.（INR 與體重劑量表）
- Tomaselli GF, Mahaffey KW, Cuker A, et al. 2020 ACC expert consensus decision pathway on management of bleeding in patients on oral anticoagulants. *J Am Coll Cardiol*. 2020;76(5):594–622.
- 🆕 U.S. Food and Drug Administration. Update on the Safety of Andexxa (coagulation factor Xa [recombinant], inactivated-zhzo): FDA Safety Communication. December 18, 2025.
- 🆕 Connolly SJ, et al. Andexanet for factor Xa inhibitor–associated acute intracerebral hemorrhage (ANNEXA-I). *N Engl J Med*. 2024.
