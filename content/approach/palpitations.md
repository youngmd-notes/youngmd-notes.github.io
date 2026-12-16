---
title: 心悸 Approach to Palpitations
aliases:
  - Palpitations
  - Palpitation
  - 心悸
  - Approach to palpitations
tags:
  - Approach
  - Harrison
  - 心臟科
  - 心悸
---

> [!abstract] 一句話重點
> - 評估 palpitations 的首要目標：**==先確定是不是 life-threatening arrhythmia==**
> - 高危線索（任一項就要積極追）：
>   - 既有 **CAD 或 CAD risk factors** → ventricular arrhythmia 風險最高
>   - 合併 **syncope、lightheadedness** → hemodynamic compromise
>   - 合併 angina、dyspnea，或有 ventricular dysfunction、AS、HCM、MS
> - 病因比例：cardiac 43%、**psychiatric 31%**、miscellaneous 10%、unknown 16%
> - 診斷關鍵是**抓到症狀當下的 ECG**；monitoring 工具依發作頻率選
> - 大多數病人沒有嚴重的 arrhythmia 或 structural heart disease → 排除後要**明確 reassure**

## 🌳 值班決策流程

```mermaid
flowchart TD
    A["Palpitations"] --> Q1{"有 life-threatening arrhythmia 的線索嗎？"}
    Q1 -->|"syncope・lightheadedness<br/>CAD 或 CAD risk factors<br/>angina・dyspnea<br/>LV dysfunction・AS・HCM・MS"| H["<b>高危</b><br/>當 ventricular arrhythmia 或<br/>sustained tachyarrhythmia 處理<br/>monitor＋立刻 ECG"]
    Q1 -->|"都沒有"| B["Vital signs・JVP・pulse<br/>聽 chest 與 precordium<br/>resting ECG"]
    H --> B
    B --> Q2{"ECG 有抓到 arrhythmia？"}
    Q2 -->|"有"| T["依 arrhythmia 治療"]
    Q2 -->|"沒有"| Q3{"發作型態？"}
    Q3 -->|"exertion 誘發"| E["Exercise ECG"]
    Q3 -->|"常發作"| HO["Holter monitoring"]
    Q3 -->|"不常發作・反覆・原因不明"| L["Loop recorder（external 或 implantable）<br/>或 mobile cardiac outpatient telemetry"]
    E --> D["症狀日記或 event marker<br/>對照症狀與 rhythm"]
    HO --> D
    L --> D
    D -->|"症狀時 rhythm 正常<br/>且無 structural heart disease"| R["找 non-cardiac 病因<br/>psychiatric・thyrotoxicosis・drugs<br/>→ reassure"]
    D -->|"症狀時有 arrhythmia"| T
    classDef bad fill:#d64b4b26,stroke:#d64b4b,stroke-width:2px
    classDef good fill:#2e9e6b26,stroke:#2e9e6b,stroke-width:2px
    class H bad
    class R good
```

<small>依 Harrison Ch 43 的 approach 內容重新整理繪製（原章沒有流程圖）。</small>

## 定義

- Palpitations 是胸口「thumping、pounding、fluttering」的感覺，病人常描述成**異常地感覺到自己的心跳**
- 可以是 intermittent 或 sustained、regular 或 irregular
- 病人最在意的是感覺心臟「skipped」或「missing」一下
- 常在**安靜休息時**才注意到，因為這時其他刺激最少
- **==Positional palpitations==** → 想到心臟內或旁邊的 structural 問題：
  - 心臟內：atrial myxoma
  - 心臟旁：mediastinal mass

## 病因

| 類別 | 比例 | 內容 |
| --- | --- | --- |
| Cardiac | 43% | PAC、PVC、supraventricular 與 ventricular arrhythmias、MVP（不論有無 arrhythmia）、AR、atrial myxoma、myocarditis、pulmonary embolism |
| Psychiatric | 31% | panic attack 或 panic disorder、anxiety states、somatization（可單獨或合併） |
| Miscellaneous | 10% | thyrotoxicosis、drugs、ethanol、chest wall 骨骼肌自發性收縮、pheochromocytoma、systemic mastocytosis |
| Unknown | 16% | |

### 用「節律型態」推病因

| 病人描述 | 最可能 | 為什麼 |
| --- | --- | --- |
| **Intermittent**（跳一下、停一下） | PAC、PVC | 早期收縮後有 pause → 下一跳的 end-diastolic dimension 變大、收縮力變強（**post-extrasystolic potentiation**），病人感覺到的其實是 ==post-extrasystolic beat== |
| **Regular＋sustained** | regular SVT、VT | |
| **Irregular＋sustained** | AF | |

> [!tip] Pearl
> 請病人**用手指「tap out」心悸的節律**，或在發作時自己摸 pulse：規則或不規則、快或慢，常常一下子就把鑑別縮小。

> [!warning] Pitfall
> ==大多數 arrhythmia 並不會造成 palpitations==。沒有心悸不代表沒有 arrhythmia，有心悸也不一定是 arrhythmia。

### Hyperdynamic 與增強收縮力的原因

心跳沒有亂，但每一跳打得比較用力，病人一樣會覺得心悸：

- **Catecholaminergic stimulation**：exercise、stress、pheochromocytoma
- **運動員**常有 palpitations，特別是年紀較大的 endurance athletes
- **AR**：ventricle 變大＋hyperdynamic precordium
- **增強心肌收縮力的物質**：tobacco、caffeine、aminophylline、atropine、thyroxine、cocaine、amphetamines

### Psychiatric 病因的特徵

- 發作**持續時間較長（==> 15 min==）**
- 伴隨的其他症狀比較多

## Approach：先排除致命的

### Step 1｜高危線索

| 線索 | 指向 |
| --- | --- |
| 既有 CAD 或 CAD risk factors | **ventricular arrhythmias 風險最高** |
| Syncope、lightheadedness | hemodynamic compromise，支持 ventricular arrhythmia |
| CAD 病人的 sustained tachyarrhythmia | 可伴隨 **angina pectoris 或 dyspnea** |
| Ventricular dysfunction（systolic 或 diastolic）、AS、HCM、MS（不論有無 CAD） | tachyarrhythmia 時 LA 與 pulmonary venous pressure 上升 → **dyspnea** |

機轉串起來：這些病人的 ventricle 靠足夠的 filling time 維持 output。心跳一快，diastole 縮短，LA pressure 往回堆到 pulmonary vein，所以用「喘」來表現。

### Step 2｜Physical examination

目的有兩個：確認有沒有 arrhythmia，以及它對 hemodynamics 的影響。

- Vital signs
- Jugular venous pressure 與 pulse
- 聽 chest 與 precordium

### Step 3｜抓到當下的 ECG

| 情境 | 工具 |
| --- | --- |
| 當下 | **Resting ECG**：記錄 arrhythmia |
| Exertion 會誘發 | **Exercise ECG** |
| 發作不夠頻繁 | Continuous ECG（**Holter**） |
| | **Telephonic monitoring**：病人感覺到症狀時傳送 ECG |
| | **Loop recorder**（external 或 implantable）：把事件存下來事後判讀 |
| | **Mobile cardiac outpatient telemetry** |

> [!tip] Pearl
> - **Holter 的臨床價值有限**（發作不頻繁時常抓不到）
> - 對於**不常發作、反覆、原因不明**的 palpitations，==implantable loop recorder 與 mobile cardiac outpatient telemetry== 安全，而且可能更符合成本效益
> - 不管用哪一種，都要請病人**寫症狀日記或按 event marker**，標出心悸的時間點，才能對照當時的 rhythm

## 處置

多數病人沒有嚴重的 arrhythmia，也沒有 structural heart disease。處置依病因：

| 病因 | 處置 |
| --- | --- |
| 偶發的 benign PAC、PVC，症狀困擾 | **β-blocker** |
| Alcohol、tobacco、illicit drugs | **戒除** |
| 藥物引起 | 適當時換成替代藥物 |
| Psychiatric | cognitive therapy 或 pharmacotherapy |
| 嚴重病因都排除後 | **Reassure**：palpitations 不會影響 prognosis |

> [!warning] Pitfall
> 不要輕描淡寫帶過。Palpitations 對病人來說至少很困擾，有時是很害怕的經驗。排除嚴重病因之後，要明確告訴病人這不會影響預後。

## 🎯 內專考點

待補（內專刷題網站的相關考題尚未整理進來）。

## 相關筆記

- [[cardiology/syncope/index|暈厥 Syncope]]（palpitations 合併 syncope 是高危線索）
- [[cardiology/atrial-fibrillation/index|心房顫動 AF]]（irregular＋sustained palpitations）
- [[cardiology/ventricular-arrhythmia-esc-2022/index|心室心律不整與猝死預防 VA & SCD（ESC 2022）]]
- [[cardiology/antiarrhythmic-drugs-ehra-2025/index|抗心律不整藥（EHRA 2025）]]
- [[cardiology/pulmonary-embolism-esc/index|肺栓塞 PE]]

## 參考資料

- Loscalzo J. Palpitations. In: Loscalzo J, Fauci AS, Kasper DL, et al., eds. *Harrison's Principles of Internal Medicine*. 21st ed. McGraw-Hill; 2022. Chapter 43.（Young 於對話中上傳的章節截圖）
