---
title: 咳血 Approach to Hemoptysis
aliases:
  - Approach to hemoptysis
  - Hemoptysis approach
  - 咳血 approach
tags:
  - Approach
  - Harrison
  - 胸腔科
  - 咳血
---

> [!abstract] 一句話重點
> - 看到「咳血」先問三件事，順序不能亂：
>   1. **真的是 hemoptysis 嗎？** → 排除 epistaxis（nasal cavity、oropharynx）與 hematemesis（GI tract）
>   2. **量多大？** → **==> 400 mL／24 h，或一次 100–150 mL==** 就是 massive（life-threatening）hemoptysis，要 emergent intervention
>   3. **從哪裡來、為什麼？** → 病因三大類：**infection、malignancy、vascular disease**
> - Massive hemoptysis 的死因是 **==asphyxiation，不是 exsanguination==** → 第一步永遠是保護 airway 與 nonbleeding lung
> - 多數 hemoptysis 來自 **bronchial circulation**（從 aorta 來的高壓系統）→ 比較難自己停，所以 **bronchial artery embolization** 是 massive hemoptysis 的首選止血方式
> - Nonmassive：
>   - 沒有 malignancy risk factors＋CXR 正常 → 當 bronchitis 治療＋密切追蹤
>   - **age > 40 或有 smoking history** → **CT with contrast → flexible bronchoscopy**
> - Massive hemoptysis 只佔 5–15%；這篇以 non–life-threatening hemoptysis 為主，massive 的完整處置見 [[critical-care/massive-hemoptysis|大量咳血 Massive Hemoptysis]]

## 🌳 值班決策流程

```mermaid
flowchart TD
    A["病人說咳血"] --> Q0{"真的是 hemoptysis？"}
    Q0 -->|"檢查 nasal cavity・oropharynx<br/>問 GI 症狀"| X["Epistaxis 或 hematemesis<br/>→ 走各自的 workup"]
    Q0 -->|"是，來自 respiratory tract"| Q1{"量多大？<br/>問 flecks・pink-tinged・frank blood・clot<br/>用杯子估（1 US cup 約 236 mL）"}
    Q1 -->|"> 400 mL／24 h<br/>或一次 100–150 mL<br/>或 hypoxemia・hemodynamic instability"| M["<b>Massive</b><br/>① 保護 airway 與 nonbleeding lung<br/>bleeding side down<br/>② 定位 ③ 止血"]
    Q1 -->|"量少"| N["<b>Nonmassive</b>"]
    M --> Q2{"出血停了嗎？"}
    Q2 -->|"持續"| E["CT angiography 或直接 angiography<br/>→ <b>bronchial artery embolization</b><br/>失敗且持續出血才考慮 surgical resection"]
    Q2 -->|"停了"| W
    N --> Q3{"有 risk factors？<br/>age > 40・smoking history<br/>或初步評估有其他異常"}
    Q3 -->|"沒有＋CXR 正常"| B["當 bronchitis 治療<br/>（多半是 infection）<br/>＋密切追蹤"]
    Q3 -->|"有"| W["CXR・CBC・UA<br/>creatinine・coagulation studies"]
    B -->|"persistent bleeding"| W
    W --> CT["CT with contrast<br/>懷疑 PE → 做 CT for PE"]
    CT --> BR["Flexible bronchoscopy<br/>（影像已有可直接取樣的病灶則可省略）"]
    BR --> T["治療 underlying disease"]
    T -->|"persistent bleeding"| E
    classDef bad fill:#d64b4b26,stroke:#d64b4b,stroke-width:2px
    classDef good fill:#2e9e6b26,stroke:#2e9e6b,stroke-width:2px
    class M,E bad
    class B good
```

<small>依 Harrison Ch 39 Figure 39-1 與內文重新整理繪製（版面與分支文字為自行編排）。</small>

<div class="orig-fig" data-src="胸腔科/hemoptysis-approach-originals/figure-39-1.png" data-label="Figure 39-1"></div>

## 定義與嚴重度

- **Hemoptysis**：從 respiratory tract 咳出血
- 會被誤認成 hemoptysis 的兩個來源：
  - **Hematemesis**：GI tract 出血
  - **Epistaxis**：nasal cavity 出血
- 確認是 hemoptysis 之後，下一步是**量化**（volume 與 frequency）

### Massive（life-threatening）hemoptysis

- 沒有公認的切點，原書建議把以下任一項當成 life-threatening：
  - **==24 h 內 400 mL==**
  - **==一次咳出 100–150 mL==**
- 這兩個數字怎麼來的：整個 tracheobronchial tree 的容積大約只有 **100–200 mL**。血只要填滿這個空間，氣就進不去
- 所以病人很少死於 exsanguination，而是 **==airways 與 airspaces 被血填滿造成的 asphyxiation==**
- 幸好 life-threatening hemoptysis 只佔所有 hemoptysis 的 **5–15%**

> [!tip] Pearl
> 病人講不出幾 mL。改問「大概幾杯？」比較實際：**1 US cup 約 236 mL**。也請病人描述痰的樣子（flecks of blood、pink-tinged、frank blood 或 clot），看不到檢體時特別有用。

## 血從哪裡來：兩套循環

Hemoptysis 可以來自 glottis 到 alveolus 之間的任何位置，最常見是 **bronchi 或 medium-sized airways**。肺有兩套血液供應，這是理解「為什麼難止血」的關鍵：

| | Pulmonary circulation | Bronchial circulation |
| --- | --- | --- |
| 來源 | 右心 | **Aorta** |
| 壓力 | 低壓 | **高壓（systemic）** |
| 功能 | Alveolar level 的 gas exchange | 供應 airways |
| 和 hemoptysis 的關係 | 少數 | **==多數 hemoptysis 的來源==** |

- Bronchial arteries 會對病灶做 **neovascularization**：tumors、bronchiectasis 擴張的 airways、cavitary lesions
- 高壓系統出血 → 不容易自己停 → 這也是 embolization 鎖定 bronchial artery 的原因

## 病因

三大類：**infection、malignancy、vascular disease**。最常見的病因依地區不同：

| 地區 | 最常見病因 |
| --- | --- |
| 美國（工業化國家） | **viral bronchitis、bronchiectasis、malignancy** |
| 世界其他地區 | **==tuberculosis==** |

### Infection

| 病因 | 重點 |
| --- | --- |
| **Viral bronchitis** | 多數 blood-tinged sputum 與 small-volume hemoptysis 的原因 |
| Chronic bronchitis | 容易 bacterial superinfection（*Streptococcus pneumoniae*、*Haemophilus influenzae*、*Moraxella catarrhalis*）→ airway inflammation 加重 → 出血 |
| **Bronchiectasis** | 反覆感染讓 airways 擴張、發炎、血管增生，而且由 bronchial circulation 供應；exacerbation 時容易出血。多個 case series 中是 **==massive hemoptysis 與其死亡的首要病因==** |
| **Tuberculosis** | 長期是全球最常見病因，工業化國家已被 bronchitis 與 bronchiectasis 超越。出血多來自 **cavitary disease**；少見但要知道：pulmonary artery aneurysm 侵蝕進既有的 cavity（**Rasmussen's aneurysm**） |
| 其他造成 cavitary lung disease 的感染 | Endemic fungi、*Nocardia*、nontuberculous mycobacteria |
| ***Aspergillus*** | 在既有的 cavity 裡長成 **mycetoma**，周圍 neovascularization → 出血 |
| Pulmonary abscess、necrotizing pneumonia | Lung parenchyma 壞死 → 出血。常見菌：*Staphylococcus aureus*、*Klebsiella pneumoniae*、oral anaerobes |
| **Paragonimiasis** | 表現像 tuberculosis；Southeast Asia 與 China 常見，北美也有生食 crayfish 的病例 → 來自流行區的新移民咳血要想到 |

### Vascular

| 病因 | 重點 |
| --- | --- |
| Pulmonary edema（LVEDP 上升） | 經典是 **pink, frothy sputum**，但實際上可以到 frank blood，特別是現在 anticoagulants 與 antiplatelet 用得多 |
| **Pulmonary embolism** | 有 parenchymal infarction 時可以咳血，但 ==PE 並不常造成 hemoptysis== |
| Airway 的 ectatic vessel、pulmonary arteriovenous malformation | 可以是出血來源 |
| **Aortobronchial fistula** | 少見。發生在 aortic aneurysm 或 pseudoaneurysm 等 aortic pathology；小量的 **sentinel bleed** 是 massive hemoptysis 的前兆 |
| **Diffuse alveolar hemorrhage（DAH）** | 見下方 |

**DAH 的幾個重點**：

- 血大量流進 lung parenchyma，但 ==常常沒有 hemoptysis==
- Chest imaging 是 **diffuse ground glass opacities**
- 病因：
  - Immune-mediated capillaritis（例如 systemic lupus erythematosus）
  - Cocaine 與其他 inhalants 的 toxicity
  - Stem cell transplantation
  - **Pulmonary-renal syndromes**：granulomatosis with polyangiitis、anti–glomerular basement membrane disease → hemoptysis＋hematuria（兩者不一定同時出現）
  - **Vaping-induced lung injury**（較新被認識的病因）

### Malignancy

| 病因 | 重點 |
| --- | --- |
| **Bronchogenic carcinoma** | 任何 histology 都是常見病因（massive 與 nonmassive 都是）。咳血代表腫瘤侵犯 airway |
| **Small cell、squamous cell carcinoma** | 多半位置 central → 比較容易侵蝕 major pulmonary vessels → ==massive hemoptysis== |
| Carcinoid tumors | 常長在 proximal airways 的 vascular lesion，hemoptysis 可以是 presenting symptom |
| Pulmonary metastases | Melanoma、sarcoma、breast 與 colon 的 adenocarcinoma |
| Kaposi's sarcoma | Advanced AIDS；血管非常豐富，從 bronchi 到 oral cavity 都可能長 |

### Mechanical 與其他

| 病因 | 重點 |
| --- | --- |
| Pulmonary endometriosis | 週期性出血 → **catamenial hemoptysis** |
| Foreign body aspiration | Airway irritation → 出血 |
| Left atrial procedures（例如 pulmonary vein isolation） | 造成 **pulmonary vein stenosis** |
| **Pulmonary artery catheter** | Distal balloon 一直維持充氣 → **pulmonary artery rupture** |
| Thrombocytopenia、coagulopathy、anticoagulation、antiplatelet therapy | 有這些背景時，==很小的 insult 也會咳血== |

## Approach：一步一步來

### Step 1｜病史：先問量，再問線索

第一步是評估出血的**量與嚴重度**（見上方定義）。接著用病史指向病因：

| 病史線索 | 指向 |
| --- | --- |
| Fever、chills、前幾天先 cough | **Infection** |
| Smoking history、unintentional weight loss | **Malignancy** |
| Inhalational exposures（包括 **vaping**） | Inhalant toxicity、vaping-induced lung injury |
| 既有 chronic pulmonary disease | 依原本的病想 |
| Cystic fibrosis、sarcoidosis | **Bronchiectatic lung disease** |
| Anticoagulants、antiplatelet | 小 insult 就出血 |
| 月經週期相關 | Catamenial hemoptysis |
| 來自 paragonimiasis 或 tuberculosis 流行區 | Paragonimiasis、tuberculosis |
| 最近做過 left atrial procedure、放過 pulmonary artery catheter | Iatrogenic |

### Step 2｜Physical examination

| 看什麼 | 為什麼 |
| --- | --- |
| **Vital signs**（最重要的第一步） | Life-threatening hemoptysis 會有 hypoxemia、tachycardia、hemodynamic instability |
| **Nasal 與 oral cavities** | 確認出血位置，排除 epistaxis 與口腔來源 |
| 聽 lungs、看 clubbing | 找病因線索 |
| **Focal wheezing** | 想到 **foreign body aspiration** |
| Skin 或 mucosal ecchymoses、petechiae | Bleeding diathesis |
| Telangiectasias | 提示其他病因 |

### Step 3｜初步檢查

| 檢查 | 目的 |
| --- | --- |
| **CBC** | Infection、anemia、thrombocytopenia |
| **Coagulation parameters** | Coagulopathy |
| Electrolytes、renal function | |
| **Urinalysis** | ==排除 pulmonary-renal disease== |
| **Chest imaging** | **每個病人都要做** |

- 通常先做 **chest radiograph**
- 但要知道它的限制：常常無法定位出血點，而且可以看起來完全正常

### Step 4｜依風險分流（nonmassive）

| 情境 | 做法 |
| --- | --- |
| 沒有 malignancy risk factors、初步評估沒有其他異常、**CXR 正常** | 當 **bronchitis** 治療＋**密切追蹤**；持續出血再進一步檢查 |
| 有 malignancy risk factors（**==age > 40 或 smoking history==**） | 進一步檢查 ↓ |

進一步檢查的順序：

1. **CT with contrast**：找 masses、bronchiectasis、parenchymal lesions
   - 病史或 PE 符合 pulmonary embolism → 做針對 PE 的 CT
2. **Flexible bronchoscopy**：排除 bronchogenic carcinoma
   - 例外：影像已經看到不用 bronchoscopy 就能取樣的病灶

> [!tip] Pearl
> 小型 case series 顯示：hemoptysis 的病人如果 bronchoscopy 沒有發現，==outcome 是好的==。檢查做完都陰性時，可以用這點跟病人說明。

> [!warning] Pitfall
> - **CXR 正常不能排除病因**：有 risk factors 的病人仍然要做 CT
> - **沒有 hemoptysis 不能排除 DAH**；有 hemoptysis 而沒有 hematuria 也不能排除 pulmonary-renal syndrome → 記得驗 urinalysis

## Massive hemoptysis 的處置

三個目標**同時進行**：

| 目標 | 做法 |
| --- | --- |
| ① 保護 nonbleeding lung | 最優先，因為 asphyxiation 發生得很快 |
| ② 找出 bleeding site | CXR、CT angiography、bronchoscopy、angiography |
| ③ 控制出血 | 從 airway lumen、從血管、或 surgical resection |

### ① 保護 airway 與 nonbleeding lung

- 知道哪一側出血 → **==bleeding side down==**，用重力把血留在出血側
- **盡量不要 intubation**：從 endotracheal tube 抽吸清除血與 clot 的效果，==比不上病人自己的 cough reflex==
- 真的需要 intubation 時，要想辦法保護好的那一側：
  - Selective intubation（插到 nonbleeding lung 那一側）
  - 或 double-lumen endotracheal tube

> [!info] 和重症筆記的差別
> [[critical-care/massive-hemoptysis|大量咳血]]（Hall's *Principles of Critical Care*）主張用大口徑單腔 ETT（≥ 8.0）搭配 bronchial blocker，不建議 double-lumen tube。兩本書說法不同，這裡照 Harrison 原文呈現；實際操作細節以重症筆記為主。

### ② 定位

| 工具 | 定位能力 |
| --- | --- |
| Chest radiograph | 有新的 opacities 時有幫助，但單靠它不夠 |
| **CT angiography** | 可以看到 active extravasation → 幫忙定位 |
| Flexible bronchoscopy | 可以判斷哪一側出血，但找到確切出血點的機會只有約 **50%** |
| **Angiography** | 診斷加治療一次完成 → 直接做也是合理策略 |

- Bronchoscopy 的時機，專家沒有共識
- **Cystic fibrosis** 的 massive hemoptysis：==不建議先做 bronchoscopy==，因為會延誤 definitive management

### ③ 止血：三條路

| 路徑 | 方法 | 定位 |
| --- | --- | --- |
| 從 **airway lumen** | Flexible bronchoscope：抽 clot、放 balloon catheter 或 bronchial blocker 堵住出血的 airway | 多半只是 **temporizing** |
| | Rigid bronchoscopy（interventional pulmonologist 或 thoracic surgeon）：photocoagulation、cautery | 可以直接治療出血的 airway lesion |
| 從**血管** | **==Bronchial artery embolization==** | **首選**，因為多數 life-threatening hemoptysis 來自 bronchial circulation |
| **Surgical resection** | 切除病灶 | 最後一線 |

**Bronchial artery embolization**：

- 立即止血成功率 **> 80%**
- Underlying disease 沒處理（例如 mycetoma）就會再出血
- 要知道的嚴重併發症：栓塞到 **==anterior spinal artery==**

**Surgical resection**：

> [!danger] 手術死亡率高
> - Mortality 高達 **15–40%**
> - 只在前面的方法都失敗、而且還在出血時才考慮
> - 理想人選：**病灶局限、其餘 lung parenchyma 正常**

## 🎯 內專考點

> [!example] 出題規律
> 咳血在內專的考法有三種：**病因與血管來源**（工業化國家 bronchitis、全球 tuberculosis；出血量大的是高壓的 bronchial artery）、**穩定病人的下一步**（CT → bronchoscopy；massive → embolization），以及 **pulmonary-renal syndrome**（咳血＋glomerulonephritis）。

相關考古題的題目重點卡已整理在 [[critical-care/massive-hemoptysis#🎯 內專考點|大量咳血的內專考點]]，這裡不重複放。這篇對應的觀念：

| 考點 | 這篇的答案 |
| --- | --- |
| 已開發國家最常見病因 | Viral bronchitis、bronchiectasis、malignancy |
| 全球最常見病因 | Tuberculosis |
| 哪條血管出血量大 | Bronchial artery（systemic 高壓） |
| Massive hemoptysis 的死因 | Asphyxiation |
| Massive hemoptysis 首選止血 | Bronchial artery embolization |
| Nonmassive＋age > 40 或 smoker | CT with contrast → flexible bronchoscopy |

### 模擬題

> [!question]- 模擬題 1｜58 歲男性，抽菸 30 pack-years，痰中帶血絲兩週，vital signs 穩定，CXR 正常。下一步？
> - (A) 當 bronchitis 治療，症狀持續再回診
> - (B) Chest CT with contrast
> - (C) 直接安排 bronchial artery embolization
> - (D) 立刻 intubation 保護 airway
>
> > [!success]- 答案與詳解
> > **答**：**(B)**
> >
> > **重點**：
> > - Nonmassive hemoptysis，但有 malignancy risk factors（age > 40、smoking history）→ 即使 CXR 正常也要往下做
> > - 順序：CT with contrast → flexible bronchoscopy（排除 bronchogenic carcinoma）
> > - (A) 只適用於沒有 risk factors 且 CXR 正常的病人
> > - (C)(D) 是 massive hemoptysis 的處置

> [!question]- 模擬題 2｜Bronchiectasis 病人一次咳出約 200 mL 鮮血，SpO₂ 88%，CXR 顯示右下肺新的 opacity。關於處置何者錯誤？
> - (A) 讓病人右側朝下 → 對
> - (B) 病人死亡的主要機轉是 asphyxiation → 對
> - (C) 能咳的話，cough 清血的效果比 endotracheal tube 抽吸好 → 對
> - (D) 第一線止血方式是 surgical resection → 錯
>
> > [!success]- 答案與詳解
> > **答**：**(D)**
> >
> > **重點**：
> > - 一次 100–150 mL 以上就是 massive hemoptysis
> > - 出血側朝下，保護 nonbleeding lung
> > - 首選止血是 bronchial artery embolization（立即成功率 > 80%）
> > - Surgical resection 的 mortality 15–40%，是其他方法失敗且持續出血時的最後一線

## 相關筆記

- [[critical-care/massive-hemoptysis|大量咳血 Massive Hemoptysis]]（ICU 完整處置：airway、bronchial blocker、BAE、TXA、凝血矯正、DAH）
- [[pulmonology/emergent-airway-management|緊急氣道處置]]
- [[cardiology/pulmonary-embolism-esc/index|肺栓塞 PE]]
- [[nephrology/therapeutic-plasma-exchange|血漿置換]]（pulmonary-renal syndrome、DAH）
- [[gastroenterology/upper-gi-bleeding-acg/index|上消化道出血 UGIB]]（確認是 hematemesis 時）
- [[approach/palpitations|心悸 Approach to Palpitations]]

## 參考資料

- D'Ambrosio CM. Hemoptysis. In: Loscalzo J, Fauci AS, Kasper DL, et al., eds. *Harrison's Principles of Internal Medicine*. 21st ed. McGraw-Hill; 2022. Chapter 39.（Young 於對話中上傳的章節截圖；Figure 39-1 原圖存於參考資料庫 `胸腔科/hemoptysis-approach-originals/`）
