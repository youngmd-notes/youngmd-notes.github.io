---
title: ②自發性 SAH 與 ICH Spontaneous Subarachnoid and Intracerebral Hemorrhage
aliases:
  - 急診 SAH
  - 急診 ICH
  - Ottawa SAH rule
tags:
  - 急診
  - 神經科
  - Tintinalli
---

> [!abstract] 一句話重點
> - Hemorrhagic stroke 占所有 stroke 的 15%：三分之二 ICH、三分之一 SAH
> - **SAH**
>   - Thunderclap headache 的病人 11–25% 是 SAH；「和以前不一樣」的頭痛就要想
>   - **CT 敏感度隨時間下降**：6–12 h 98% → 24 h 91–93% → 1 週 50%
>   - CT 陰性＋仍懷疑 → **LP**（xanthochromia 約 12 h 後才可靠）或 CTA
>   - 急診處置：**==SBP 120–160、nimodipine 60 mg PO q4h、止痛止吐、call 神經外科==**
> - **ICH**
>   - 表現和 ischemic stroke 分不出來，**只有 CT 能分**
>   - 三件事：**反轉抗凝劑、降血壓、找神經外科**
>   - 🆕 SBP 150–220 → 目標 140（維持 130–150），**不要 < 130**
>   - **吃抗血小板藥的人不輸血小板**；不給 steroid

> [!tip] 💡 先抓主線：兩種出血、兩種敵人
> - **SAH 的敵人是「再破」**：破掉的動脈瘤上只有一層脆弱的血塊，前 2–12 小時最容易再破 → 血壓不要高、不要痛、不要吐、盡快把動脈瘤處理掉
> - **ICH 的敵人是「血腫變大」**：前幾小時血腫還在長 → 反轉凝血、降血壓
> - 兩者之後都會遇到 **ICP 上升與 hydrocephalus**：意識變差就重照 CT

## Subarachnoid hemorrhage

### 原因與危險因子

- 非外傷性 SAH **75% 是 aneurysm 破裂**，20% 找不到原因（包含 perimesencephalic），其餘是 AVM、sympathomimetic 藥物等
- 20% 的病人有第二顆 aneurysm
- Aneurysm 多在 circle of Willis 的分叉處；> 5–10 mm 較容易破

<div class="orig-fig" data-src="急診醫學/neuro-originals/table-166-01.png" data-label="Table 166-1 SAH 危險因子"></div>

危險因子：**hypertension、smoking**、酗酒、**polycystic kidney disease**、家族史、coarctation of aorta、Marfan、Ehlers-Danlos type IV、α1-antitrypsin deficiency。

### 臨床表現

- 突然、幾秒內到頂的劇烈頭痛；通常持續數天
- 伴隨：LOC、seizure、複視、頸部僵硬、嘔吐、畏光、意識改變
- 約 20% 在血壓上升的活動中發生（運動、性行為、解便）
- **Sentinel headache**：大出血前幾天到幾週的小滲漏，是唯一能提早抓到的機會

### 誰需要檢查：Ottawa SAH Rule

適用對象：≥ 15 歲、意識清楚、**新的、非外傷性、1 小時內到頂的劇烈頭痛**。下列**任何一項**就要檢查：

| 項目 |
| --- |
| 年齡 **≥ 40 歲** |
| **頸痛或頸部僵硬** |
| 有人目擊的 **LOC** |
| **用力時**發生 |
| **Thunderclap**（瞬間到頂） |
| PE：**頸部屈曲受限** |

- 全部沒有 → 敏感度 100%，可以不檢查；但 specificity 低，只能用來 rule out
- 不適用：已有神經學異常、曾有 aneurysm 或 SAH、腦瘤、反覆同型頭痛

### 診斷流程

```mermaid
flowchart TD
    A["懷疑 SAH"] --> B["Noncontrast head CT"]
    B -->|"有 SAH"| C["CTA 找 aneurysm<br/>call 神經外科、ICU"]
    B -->|"陰性"| D{"發作到 CT<br/>是否 6 小時內？"}
    D -->|"是，且神經學正常<br/>新一代 CT、有經驗判讀"| E["幾乎排除 SAH<br/>找其他原因"]
    D -->|"否，或條件不符"| F["LP 或 CTA"]
    F -->|"Xanthochromia<br/>或最後一管 RBC 明顯升高"| C
    F -->|"無 xanthochromia<br/>RBC 極少"| E
```

<div class="orig-fig" data-src="急診醫學/neuro-originals/figure-166-01.png,急診醫學/neuro-originals/figure-166-02.png" data-label="Figure 166-1、166-2 SAH 的 CT"></div>

**CT 敏感度**：

| 發作後時間 | 敏感度 |
| --- | --- |
| < 6 h | 接近 100% |
| 6–12 h | 98% |
| 24 h | 91–93% |
| 1 週 | 約 50% |

**LP 判讀**：

- **Xanthochromia**（RBC 分解成 bilirubin）：發作後約 **12 小時**才穩定出現，可持續 2 週
- Traumatic tap 和 SAH 的區分：第 1 管到第 4 管 RBC 遞減不可靠
- 最後一管 RBC **< 100** 幾乎排除；**> 10,000** 時 SAH 機率大增（odds 約 6 倍）
- CT 正常＋沒有 xanthochromia＋RBC 極少（< 5 × 10^6/L）→ 可排除
- CT 正常但 **xanthochromia 陽性或第 4 管 RBC 高** → 當 SAH

**CT＋CTA 策略**：可取代 LP，缺點是會發現與症狀無關的小 aneurysm（約 2–3% 的人有）。

<div class="orig-fig" data-src="急診醫學/neuro-originals/table-166-02.png" data-label="Table 166-2 SAH 的鑑別診斷"></div>

### 分級

<div class="orig-fig" data-src="急診醫學/neuro-originals/table-166-03.png" data-label="Table 166-3 Hunt-Hess 與 WFNS"></div>

| Grade | Hunt and Hess | WFNS |
| --- | --- | --- |
| 1 | 輕微頭痛、意識正常、無神經學異常 | GCS 15，無 motor deficit |
| 2 | 劇烈頭痛、意識正常，可有 cranial nerve palsy | GCS 13–14，無 motor deficit |
| 3 | 嗜睡、混亂，可有輕度 motor deficit | GCS 13–14，有 motor deficit |
| 4 | Stupor、中重度 motor deficit | GCS 7–12 |
| 5 | Coma、posturing | GCS 3–6 |

### 急診處置

| 目標 | 做法 |
| --- | --- |
| **防再破** | **SBP 120–160 mmHg**（原書）；用可滴定的 **labetalol** 或 **nicardipine**；**避免 nitroprusside、NTG**（增加腦血流量與 ICP） |
| | 止痛（fentanyl）、止吐、安靜、軟便 |
| | 反轉抗凝劑 |
| **防 vasospasm／DCI** | **==Nimodipine 60 mg PO q4h==**，96 小時內開始（禁忌：過敏、腸道無法使用、肝病）；vasospasm 在第 2 天到 3 週 |
| **避免二次傷害** | 體溫正常、glucose 正常、euvolemia |
| **監測** | GCS、瞳孔定時評估；**GCS 掉 1 分就可能是併發症** → 重照 CT |
| Seizure | 5–20% 會發生；預防性 ASM 有爭議，和神經外科討論 |
| Antifibrinolytic | 原書：一般不用；無法盡快處理 aneurysm 時，與神經外科討論後短期使用 |

> [!info] 🆕 新版指引（AHA/ASA 2023 aSAH 指引）
> - **Ottawa SAH Rule** 可用來找出不需要進一步檢查的病人
> - **血壓**：沒有訂出單一目標值；重點是**避免嚴重高血壓、低血壓與血壓大幅波動**，逐步平穩地降
> - **Antifibrinolytic（tranexamic acid）例行使用不改善功能預後**，不建議
> - Aneurysm 盡早處理，**最好 24 小時內**；轉到有經驗的中心
> - **Nimodipine** 維持建議；**維持 euvolemia**，不做預防性 hypervolemia
> - 預防性 ASM 不例行使用（高風險者可短期）

### Disposition

- 全部住 **ICU**＋神經外科
- 頭痛發生 2 週內、CT 與 CSF 都正常 → 可排除，找其他原因，可出院
- 超過 2 週才來、病史很像 → 檢查正常也考慮會診

## Intracerebral hemorrhage

### 流行病學與原因

- 占急性 stroke 的 8–11%，是 SAH 的兩倍
- 7 天死亡率約 30%、1 年 55%；存活者只有五分之一在 1 年後能獨立生活
- 位置（高血壓性）：**putamen > thalamus > pons > cerebellum**
- 其他原因：cerebral amyloid angiopathy（老人、lobar）、AVM、aneurysm、腫瘤、hemorrhagic transformation、CVT、cocaine／amphetamine、**抗凝劑**
- Warfarin 使用者每年 ICH 0.3–0.6%；INR 超過 4.5 後每增加 0.5 風險約加倍；DOAC 的 ICH 風險比 warfarin 低

### 臨床表現

- **和 ischemic stroke 無法用臨床區分**；較常見：頭痛、嘔吐、血壓很高、意識快速變差
- 依位置：

| 位置 | 表現 |
| --- | --- |
| Putamen | 對側 hemiparesis、hemisensory loss、gaze 偏向病灶側 |
| Thalamus | 對側感覺喪失為主、眼球向下內看、小瞳孔 |
| Pons | **昏迷、針尖瞳孔、四肢癱**、高燒 |
| Cerebellum | **頭痛、嘔吐、vertigo、ataxia**，肢體力量可正常；可迅速壓迫 brainstem |
| Lobar | 依腦葉；seizure 較多 |

<div class="orig-fig" data-src="急診醫學/neuro-originals/figure-166-03.png" data-label="Figure 166-3 ICH 的 CT"></div>

### 急診處置

**1. 血壓**

<div class="orig-fig" data-src="急診醫學/neuro-originals/table-166-04.png" data-label="Table 166-4 ICH 的血壓處置"></div>

| 情況 | 原書 | 🆕 AHA/ASA 2022 |
| --- | --- | --- |
| SBP 150–220 | 急降到 140 是安全的，可能改善功能預後 | 目標 **140**，維持 **130–150**；**< 130 可能有害** |
| SBP > 220 | 考慮持續輸注積極降壓 | 證據較少；謹慎降、密集監測 |
| 怎麼降 | Nicardipine、labetalol | **平穩、少波動**比降得快重要；發病 2 小時內開始、1 小時內達標 |

- ATACH-2：把 SBP 壓到 110–139 沒有比 140–179 好，腎傷害較多
- 藥物：**nicardipine 5 mg/h**，每 5–15 分鐘加 2.5 mg/h，max 15 mg/h；**labetalol 10–20 mg IV** bolus 後可重複或接輸注

**2. 反轉抗凝劑**

<div class="orig-fig" data-src="急診醫學/neuro-originals/table-166-05.png" data-label="Table 166-5 抗凝劑反轉"></div>

| 藥物 | 反轉 | 備註 |
| --- | --- | --- |
| **Warfarin** | **Vitamin K 5–10 mg IV**＋**PCC 50 IU/kg**（原書）；沒有 PCC 才用 FFP 15 mL/kg | Vitamin K 2 小時開始作用、6–24 小時最大，所以一定要併用 PCC；🆕 2022 指引：4-factor PCC 優先於 FFP，INR 1.3–1.9 可用 10–20 IU/kg、≥ 2.0 用 25–50 IU/kg |
| **UFH** | **Protamine 1 mg / 100 U heparin**（算過去 3 小時的量），max 50 mg，慢推（≤ 5 mg/min） | 過快會低血壓、bradycardia |
| **LMWH** | 8 小時內：protamine 1 mg / 1 mg enoxaparin；8–12 小時：0.5 mg / 1 mg；> 12 小時通常不用 | 只能部分反轉 |
| **Dabigatran** | **Idarucizumab 5 g IV** | 沒有的話可考慮 PCC、透析 |
| **Xa inhibitor** | 原書：PCC | 🆕 2022：**andexanet alfa** 或 **4-factor PCC 50 IU/kg** |
| **抗血小板藥** | **不輸血小板**（PATCH：輸了預後更差） | 例外：要做神經外科手術 |
| rFVIIa | 不建議 | 血腫較小但預後沒改善、血栓增加 |

**3. 支持治療**

- 床頭 30°、glucose 正常、體溫正常、止痛
- **不給 steroid**
- Seizure 才治療，不預防
- ICP 上升：mannitol、hypertonic saline、短暫 hyperventilation 當橋接

**4. 神經外科**

- **Cerebellar hemorrhage**：> 3 cm、意識惡化、brainstem 受壓、hydrocephalus → **緊急手術**
- IVH＋hydrocephalus → EVD
- 幕上：傳統開顱沒有明確好處；🆕 lobar hemorrhage 可考慮 minimally invasive surgery（ENRICH，見 [[critical-care/cerebrovascular/cv-2-intracerebral-hemorrhage|重症：ICH]]）

> [!warning] Pitfall
> - 年輕、沒有高血壓、lobar 或有 SAH 成分 → 加做 **CTA**（AVM、aneurysm、CVT）
> - 忘了問 **DOAC**：PT、aPTT 正常不能排除
> - 血壓降太快太低（< 130）
> - 早期就下 DNR 或消極處置：前 24–48 小時的預後判斷不可靠，🆕 2022 指引建議先積極治療

### Disposition

全部住 ICU 或 stroke unit；會診神經外科。

## 相關筆記

- [[emergency-medicine/neuro-emergencies/index|神經科急診總綱]]、[[emergency-medicine/neuro-emergencies/ne-1-headache|① 頭痛]]、[[emergency-medicine/neuro-emergencies/ne-3-stroke-tia|③ Stroke 與 TIA]]
- [[critical-care/cerebrovascular/cv-2-intracerebral-hemorrhage|重症：ICH]]、[[critical-care/cerebrovascular/cv-3-subarachnoid-hemorrhage|重症：SAH]]、[[critical-care/cerebrovascular/cv-5-drug-dosing|急性期用藥與劑量]]
- [[critical-care/bleeding-disorders/bd-3-factors-anticoagulants|抗凝劑反轉]]

## 參考資料

- Nelson AM, Mase CA, Ma OJ. Spontaneous Subarachnoid and Intracerebral Hemorrhage. In: *Tintinalli's Emergency Medicine*, 9th ed. McGraw-Hill; 2020. Ch 166（Young 上傳的章節 PDF）
- Hoh BL, et al. 2023 Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage. *Stroke* 2023;54:e314–e370
- Greenberg SM, et al. 2022 Guideline for the Management of Patients With Spontaneous Intracerebral Hemorrhage. *Stroke* 2022;53:e282–e361
- Perry JJ, et al. Clinical decision rules to rule out subarachnoid hemorrhage for acute headache. *JAMA* 2013;310:1248–1255
- Qureshi AI, et al. Intensive blood-pressure lowering in patients with acute cerebral hemorrhage (ATACH-2). *N Engl J Med* 2016;375:1033–1043
- Baharoglu MI, et al. Platelet transfusion versus standard care after acute stroke due to spontaneous cerebral haemorrhage associated with antiplatelet therapy (PATCH). *Lancet* 2016;387:2605–2613
