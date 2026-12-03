---
title: 中毒病人的一般處置 General Management of Poisoned Patients
aliases:
  - General Management of Poisoned Patients
  - 中毒概論
  - 中毒處置
  - Toxicology approach
  - Tintinalli Ch 176
tags:
  - 急診
  - 中毒
  - Tintinalli
---

> [!abstract] 一句話重點
> - 順序：**==先 resuscitation，再 risk assessment==**，最後才決定 antidote、decontamination、enhanced elimination
> - 大部分中毒病人只需要 **good supportive care＋觀察**；serious effect < 5%，院內死亡率 < 1%
> - 少數 antidote 要在穩定 ABC **之前**給：**naloxone**（opioid）、**cyanide antidote**、**atropine**（organophosphate）
> - Altered mental status 不能排除 hypoglycemia → **IV dextrose**；有 Wernicke 風險者給 thiamine，**==不必等 thiamine 才給 dextrose==**
> - Toxin-induced seizure：**benzodiazepine** 第一線；INH → **pyridoxine**；**==phenytoin 沒有角色，可能更糟==**
> - Toxin-induced dysrhythmia：先矯正 hypoxia、酸鹼、電解質；**sodium channel blocker 的 wide QRS → sodium bicarbonate**；antiarrhythmic 不是第一線
> - **==Acetaminophen level 是常規篩檢==**（早期無症狀、antidote 越早越有效）；**ECG** 每位都做；UDS 很少改變處置
> - **GI decontamination 不是常規**：做之前問三個問題（會不會中毒很重？會不會改變結果？會不會弊大於利？）；**==催吐沒有角色==**
> - Enhanced elimination（MDAC、urinary alkalinization、HD）只適用少數毒物
> - Disposition：**多數觀察 6 小時**足夠；modified-release CCB、tramadol、venlafaxine 等要延長觀察；自殺意圖者一定要精神評估

> [!info] 🆕 新版指引已併入
> 原書（Tintinalli 9th ed, 2020）之後，**AHA 2023 Focused Update（中毒造成的 cardiac arrest 或 life-threatening toxicity）**更新了 high-dose insulin、lipid emulsion、cyanide antidote、VA-ECMO 等建議，已在下方各段用 🆕 框標出。

## 🌳 值班決策流程

```mermaid
flowchart TD
    A["中毒病人到院"] --> B["Resuscitation<br/>Airway・Breathing・Circulation<br/>arrest 依 ACLS＋toxin-specific 處置"]
    B --> C{"需要立即 antidote？<br/>opioid・cyanide・organophosphate"}
    C -- "是" --> D["Naloxone / hydroxocobalamin / atropine<br/>可在穩定 ABC 前給"]
    C -- "否" --> E
    D --> E["Glucose・體溫・意識<br/>AMS → 驗血糖或給 dextrose ± thiamine"]
    E --> F["處理併發症<br/>dysrhythmia・seizure・agitation・hyper/hypothermia"]
    F --> G["Risk assessment<br/>history・exam・toxidrome<br/>APAP level・ECG・必要的 drug level"]
    G --> H{"GI decontamination？<br/>三個問題都要過"}
    H -- "大多數：否" --> I
    H -- "少數：是" --> J["Activated charcoal 50 g<br/>或 WBI／lavage（極少）"]
    J --> I{"需要 enhanced elimination？"}
    I -- "少數毒物" --> K["MDAC・urinary alkalinization<br/>HD／hemoperfusion"]
    I -- "否" --> L
    K --> L["Disposition<br/>觀察 ≥ 6 h（延遲毒性藥物更久）<br/>自殺意圖 → 精神評估"]

    classDef key fill:#e8eef6,stroke:#3d5a80,color:#1f2d3d
    classDef warn fill:#fdf0e6,stroke:#c0703a,color:#5a2d0c
    class B,G key
    class D warn
```

（依原書章節邏輯整理，非原書圖表）

## 1. 一開始：哪些病人可以安心觀察

原書判定「**nontoxic exposure**」的條件，**三項都要符合**：

1. **Unintentional**（非故意）暴露，而且是**明確的單一物質**
2. **劑量**可以估計
3. 有公認的資訊來源（例如 poison center）確認**這個劑量不具毒性**

→ **沒有症狀**的 nontoxic exposure 病人短暫觀察後，若能取得後續諮詢、出院環境安全，就可以出院。

- 暴露途徑最常是 **ingestion**；其他有 inhalation、insufflation、皮膚黏膜、injection
- Serious clinical effect **< 5%**，院內死亡率 **< 1%**（已開發國家）

## 2. Resuscitation

### Cardiac arrest

- 依 **ACLS** 進行，再加上可能對中毒有效的處置
- **延長急救通常是合理的**：病人多半年輕、原本器官功能好
- 毒性消退前，可用 **extracorporeal cardiac／respiratory support** 撐過去

#### 原書 Table 176-1：中毒造成 cardiac arrest 時可考慮的處置

<div class="orig-fig" data-src="急診醫學/tox-originals/table-176-01.png" data-label="Table 176-1"></div>

| 毒物 | 處置 |
| --- | --- |
| Digoxin | **Digoxin Fab** |
| Organophosphate | **Atropine** |
| Envenomation | Antivenom |
| **Sodium channel blocker** 或 wide-complex tachycardia | **Sodium bicarbonate** |
| **CCB 或 beta-blocker** | **High-dose insulin infusion** |
| Local anesthetic、lipophilic cardiotoxin | **IV lipid emulsion** |
| 其他可考慮 | Cardiac pacing、IABP、**ECMO** |

（依原表內容重新整理）

> [!info] 🆕 新版指引（AHA 2023 Focused Update：中毒造成的 cardiac arrest／life-threatening toxicity）
> - **High-dose insulin**：life-threatening **beta-blocker** 與 **CCB** 中毒的低血壓，**建議早期使用（Class 1）**
> - **Lipid emulsion**：**local anesthetic** 中毒 **Class 1**；**==beta-blocker、CCB 中毒用 lipid emulsion：No Benefit（Class 3）==**；sodium channel blocker 中毒其他治療無效才考慮（2b）
> - **Sodium bicarbonate**：TCA 等 sodium channel blocker 的 life-threatening cardiotoxicity **Class 1**；cocaine 的 wide-complex tachycardia 或 arrest 2a；**lidocaine** 為 class Ia／Ic 中毒的第二線（2b）
> - **VA-ECMO**：BB、CCB、sodium channel blocker 造成的 **refractory cardiogenic shock** → **2a**；因建置費時，**反應不佳就要早點找 ECMO 團隊**
> - **Digoxin Fab**：digoxin／digitoxin 中毒 **Class 1**；**HD 對 digoxin 無益（Class 3）**
> - **Flumazenil**：**==cardiac arrest 不用（No Benefit）==**；有 seizure 或 dysrhythmia 風險者 **Harm**
> - 早期諮詢 medical toxicologist 或 poison center

### Airway、Breathing、Circulation

- 呼吸道保護不足或呼吸驅力下降 → **mechanical airway＋assisted ventilation**
- 低血壓第一線：**IV crystalloid 10–20 mL/kg bolus**
  - 沒有毒物造成的體液流失時，病人通常**不缺水** → 避免給太多液體
- 輸液後仍低血壓：
  1. 先想有沒有**對應的 antidote**
  2. 沒有 → 小心使用 **inotrope**，依毒物的作用機轉與循環型態選擇（**pump failure vs vasodilatory shock**）
  3. 其他治療都無效的 cardiovascular failure → 考慮 **ECMO**

## 3. Antidotes

- ABC 穩定後，再評估 **blood glucose、體溫、意識**
- Antidote 很重要，但**只有少數要在 cardiopulmonary stabilization 之前給**：
  - **Naloxone**（opioid）
  - **Cyanide antidote**（cyanide）
  - **Atropine**（organophosphate）

### 原書 Table 176-2：急性中毒 resuscitation 常用 antidote

<div class="orig-fig" data-src="急診醫學/tox-originals/table-176-02.png" data-label="Table 176-2"></div>

| Antidote | 成人起始劑量 | 兒童起始劑量 | 適應症 |
| --- | --- | --- | --- |
| **Calcium chloride 10%**（27.2 mg/mL elemental Ca） | 10 mL IV | 0.15 mL/kg IV | CCB |
| **Calcium gluconate 10%**（9 mg/mL elemental Ca） | 10–30 mL IV | 0.5–0.45 mL/kg IV（原表寫法） | Hypermagnesemia、CCB |
| Amyl nitrite（cyanide kit；原書；已更新，見下方 🆕） | 壓破吸入 30 秒，或放進 ventilation bag，30 秒開／30 秒關 | 通常不用 | Cyanide |
| **Sodium nitrite 3%** | 10 mL IV | 依 Hb 給；不知道 Hb 時假設 12 g/dL → 0.33 mL/kg IV | Cyanide；**hydrogen sulfide（只用 sodium nitrite）** |
| **Sodium thiosulfate 25%** | 50 mL IV | 1.65 mL/kg IV | Cyanide |
| **Dextrose** | 1 g/kg IV | 0.5–1.09 g/kg IV（原表寫法） | Insulin、口服降血糖藥 |
| **Digoxin Fab**（acute toxicity） | 10 vials IV | 5–10 vials IV | Digoxin 與其他 cardioactive steroid |
| Flumazenil | 0.2 mg IV | 0.01 mg/kg IV | Benzodiazepine |
| **Glucagon** | 5 mg IV | CCB：30 μg/kg IV 1–2 分鐘；BB：30–150 μg/kg IV 1–2 分鐘 | CCB、beta-blocker |
| **Hydroxocobalamin** | **5 g IV over 15 min** | 70 mg/kg（max 5 g）IV over 15 min | Cyanide、nitroprusside |
| **IV lipid emulsion 20%** | **100 mL IV bolus over 1 min**（每 5 分鐘可重複 2 次）→ 18 mL/min 輸注 20 分鐘 | 1.5 mL/kg bolus over 1 min（可重複 2 次）→ 0.25 mL/kg/min 輸注 20 分鐘 | LAST；lipophilic cardiotoxin 的 rescue |
| **Methylene blue** | 1 mg/kg IV | 1 mg/kg IV；新生兒 0.3–1 mg/kg | Oxidizing toxin（nitrite、benzocaine、sulfonamide）→ methemoglobinemia |
| **Naloxone** | 起始 **0.1–0.4 mg IV**，依需要追加 | 起始 0.01 mg IV | Opioid、clonidine |
| **Pyridoxine** | 已知 INH 量 → **gram for gram**；未知 → **5 g IV** | 未知 → 70 mg/kg IV（max 5 g） | **Isoniazid** |
| **Sodium bicarbonate** | **1–2 mEq/kg IV over 1–2 min → 0.3 mEq/kg/h** | 同成人 | Sodium channel blocker、urinary alkalinization |
| **Thiamine** | 100 mg IV | 5–10 mg IV | Wernicke、wet beriberi |

（依原表內容重新整理；細節用法見各毒物章節）

> [!danger] 劑量提醒
> - **Lipid emulsion 20%** 成人 **100 mL bolus**，不是 1.5 mL/kg 以上的大量盲推；bolus 最多重複 2 次
> - **Sodium nitrite** 會造成 **methemoglobinemia 與低血壓** → 兒童一定依 Hb 算量
> - **Pyridoxine** 不知道 INH 量時，成人給 **5 g**

> [!info] 🆕 新版指引（AHA 2023；FDA 核准產品）
> - **Cyanide**：**==懷疑就立即治療，不等確認檢驗==**；**hydroxocobalamin 優先（Class 1）**，沒有時用 **sodium nitrite（Class 1）**，**sodium thiosulfate** 可加在 hydroxocobalamin 或 nitrite 之後（2a）
> - 美國 FDA 核准的 cyanide 產品是 **Cyanokit（hydroxocobalamin）** 與 **Nithiodote（sodium nitrite＋sodium thiosulfate）**；Nithiodote **不含 amyl nitrite**，原書的 amyl nitrite 吸入已不在核准產品內
> - **Methylene blue**：methemoglobinemia **Class 1**；CCB 造成的 refractory vasodilatory shock 用處不確定（2b）
> - **Flumazenil**：純 benzodiazepine 中毒的呼吸抑制可用（2a）；**不明藥物的 coma 風險大於好處**；benzodiazepine＋opioid 合併中毒，先給 **naloxone**（2a）

### Hypoglycemia 與 coma cocktail

- 低血糖 → **IV dextrose**
- **Wernicke** 高風險者也給 **thiamine**，但 **==不需要在 dextrose 之前給==**
- Altered mental status 且**無法排除 hypoglycemia** → 就是給 dextrose 的適應症
- 「**O2＋thiamine＋glucose＋naloxone**」coma cocktail：
  - 已開發國家安全又便宜，但在資源有限地區未必划算
  - 理想上**先快速問病史、做重點檢查，再決定要給哪個 antidote**
- Antidote 沒反應、或和暴露史不符 → 再找 metabolic、infectious、surgical（例如 **intracranial injury**）原因

### Cardiac dysrhythmia

- **Antidysrhythmic 藥物不是第一線**：多數本身就有 prodysrhythmic 與 negative inotropic 作用
- 先處理：**hypoxia、代謝與酸鹼異常、給 antidote**（例如 digoxin Fab）
- **Sodium channel blocker** 造成 **wide QRS tachydysrhythmia** → **sodium bicarbonate**
- Ventricular tachydysrhythmia 可能對 **overdrive pacing** 有反應

### Seizure

- 第一線：**titrated IV benzodiazepine**
- 例外：**==INH 造成的 seizure → pyridoxine==**
- 同時快速排除 **hypoglycemia、hyponatremia**
- Benzodiazepine 無效（且已排除 INH）→ 第二線 **propofol、barbiturate**
- Levetiracetam：小型研究顯示安全，效果待更大研究
- **Phenytoin 沒有角色**：理論上與實證上都無效，**可能加重毒性**

> [!warning] Pitfall
> Toxin-induced seizure 照一般 status epilepticus 流程推 phenytoin 是錯的；毒物的 seizure 用 benzodiazepine，INH 用 pyridoxine。詳細 seizure 處置見 [[neurology/seizure-management|癲癇處置]]。

### Agitation

- **Titrated benzodiazepine**；可能要很大劑量，要在可做 advanced airway 的監測環境
- Antipsychotic 常作為第二線，但理論上有缺點：
  - **Anticholinergic** 與 **extrapyramidal** effect
  - 第一代（例如 **haloperidol**）與 **QT prolongation**、dysrhythmia 有關，但實際發生率似乎很低

### Hyperthermia 與 hypothermia

| 狀況 | 處置 |
| --- | --- |
| **核心體溫 > 39°C** | **積極主動降溫**，預防 rhabdomyolysis、器官衰竭、DIC；無效 → sedation、neuromuscular paralysis、插管 |
| Sympathomimetic toxidrome | **Benzodiazepine** |
| Serotonin toxidrome | **Cyproheptadine** |
| Neuroleptic malignant syndrome | **Bromocriptine** |
| **核心體溫 < 32°C** | **Active rewarming**（藥物造成的 coma 加上環境暴露，或 opioid、phenothiazine、ethanol 本身） |

### Naloxone

- **Competitive opioid antagonist**；IV、IM、intranasal 都可以
- 可**診斷兼治療**：**呼吸速率 < 12 次/分** 預測對 naloxone 有反應
- 給法：**==小劑量 bolus titrate（通常 0.1–0.4 mg）==**，目標是**足夠通氣**，不是完全清醒
  - 終點：呼吸速率足夠、room air 下 SpO2 正常、對聲音有言語或動作反應
- 大劑量一次推的風險：**嘔吐吸入**、**急性 opioid withdrawal**、躁動不合作
- **Miosis 不能當療效指標**：有些 opioid 不影響瞳孔
- Naloxone 作用 **20–60 分鐘**，很多 opioid 比它更久 → **==給完觀察 2–3 小時==**，注意呼吸抑制復發

### IV lipid emulsion

- 機轉假說：**lipid sink**，在血管內吸附 lipophilic toxin
- 角色：
  - **Bupivacaine 造成的 cardiac arrest** → 處置的一部分
  - 其他藥物（amitriptyline、CCB、非脂溶性 beta-blocker、cocaine、diphenhydramine、lamotrigine、bupropion、malathion）**證據不支持當第一線**
  - 原書結論：**lipophilic cardiotoxin 造成的 life-threatening cardiotoxicity、傳統治療無效時的 rescue therapy**
- 副作用：**干擾常規檢驗**、ECMO 管路 fat deposition、增加血栓

## 4. Risk assessment

- 目的：預測臨床病程、需要的處置、病人去處
- 依據 **history＋exam＋輔助檢查**；**中毒是動態的，評估要隨時間重做**

### History

- 病人常無法提供可靠病史（精神疾病、毒物本身、怕被逮捕或被家人責怪）
- 重點：**物質、劑量、途徑、時間**
- 向家人、朋友、病歷、EMS 取得資訊：**空藥罐、現場環境**（氣味、可疑物質）
- 也問：**嗜好、職業、遺書、最近行為改變**

### Physical examination

<div class="orig-fig" data-src="急診醫學/tox-originals/table-176-03.png" data-label="Table 176-3"></div>

| 系統 | 看什麼 | 發現 → 想到 |
| --- | --- | --- |
| 整體 | 意識、外觀、外傷、氣味、營養、vital signs | 頭皮 hematoma → **intracranial injury**；**苦杏仁味 → cyanide**；營養不良 → IV drug use、HIV |
| CNS | 意識、瞳孔、眼球運動、cerebellar function | **Miosis → opioid、organophosphate、phenothiazine、clonidine**；**nystagmus／ataxia → anticonvulsant、ethanol** |
| 心血管 | HR、BP、聽診 | Murmur → endocarditis（IV drug use） |
| 呼吸 | SpO2、RR、聽診 | Fever＋crackles＋hypoxia → aspiration pneumonia；**bronchorrhea＋crackles＋hypoxia → organophosphate** |
| GI | 口咽、腹部、膀胱 | **Urinary retention → anticholinergic**；口腔灼傷 → corrosive；**hypersalivation → cholinergic** |
| 周邊神經 | 反射、張力、fasciculation、tremor、clonus | Tremor／fasciculation → **lithium**；**lead-pipe rigidity → NMS**；**clonus／hyperreflexia → serotonin** |
| 皮膚 | 瘀青、cyanosis、潮紅、乾濕、注射痕、水泡 | **紅、熱、乾 → anticholinergic**；**熱、濕 → sympathomimetic**；bullae → 長時間 coma、barbiturate |

（依原表內容重新整理）

- 也要檢查**皮膚皺褶、體腔、衣物**有沒有藏藥

### Toxidromes

<div class="orig-fig" data-src="急診醫學/tox-originals/table-176-04.png" data-label="Table 176-4"></div>

| Toxidrome | 代表藥物 | 關鍵表現 |
| --- | --- | --- |
| **Anticholinergic** | Atropine、Datura、antihistamine、antipsychotic | AMS、**mydriasis**、**乾紅皮膚**、**urinary retention**、腸音減少、hyperthermia、乾黏膜；seizure、dysrhythmia、rhabdomyolysis |
| **Cholinergic** | Organophosphate、carbamate、sarin、VX | 流涎、流淚、**出汗**、嘔吐、排尿、腹瀉、**bronchorrhea**、fasciculation、無力；miosis 或 mydriasis、bradycardia、seizure |
| Ethanolic | Ethanol | CNS depression、ataxia、dysarthria、酒味 |
| Extrapyramidal | Risperidone、haloperidol、phenothiazine | Dystonia、torticollis、rigidity；choreoathetosis、hyperreflexia、seizure |
| Hallucinogenic | PCP、psilocybin、mescaline、LSD | 幻覺、dysphoria、焦慮；噁心、sympathomimetic sign |
| Hypoglycemic | Sulfonylurea、insulin | AMS、出汗、tachycardia、高血壓；dysarthria、行為改變、seizure |
| **NMS** | Antipsychotic | **Lead-pipe rigidity**、**bradyreflexia**、hyperpyrexia、AMS；autonomic instability、出汗 |
| **Opioid** | Codeine、heroin、morphine | **Miosis、呼吸抑制、CNS depression**；hypothermia、bradycardia |
| **Salicylate** | Aspirin、oil of wintergreen | AMS、**respiratory alkalosis＋metabolic acidosis**、**tinnitus**、tachypnea、tachycardia、嘔吐；低度發燒 |
| Sedative-hypnotic | Benzodiazepine、barbiturate | CNS depression、ataxia、dysarthria；bradycardia、呼吸抑制 |
| **Serotonin** | SSRI、MAOI、TCA、amphetamine、**fentanyl**、St. John's wort | AMS、**hyperreflexia、clonus（下肢 > 上肢）**、tachycardia、出汗；高血壓、潮紅、tremor |
| **Sympathomimetic** | Amphetamine、cocaine、cathinone | 躁動、tachycardia、高血壓、hyperpyrexia、**出汗**；seizure、ACS |

（依原表內容重新整理）

> [!tip] Pearl：Anticholinergic vs sympathomimetic
> 兩者都有 tachycardia、mydriasis、高體溫、躁動；**看皮膚**最快：**anticholinergic 乾**、**sympathomimetic 濕（出汗）**。再加上 urinary retention、腸音減少 → anticholinergic。

> [!tip] Pearl：Serotonin syndrome vs NMS
> | | Serotonin syndrome | NMS |
> | --- | --- | --- |
> | 藥物 | Serotonergic（SSRI、MAOI、tramadol、fentanyl…） | Antipsychotic（dopamine antagonist） |
> | 神經肌肉 | **Hyperreflexia、clonus** | **Lead-pipe rigidity、bradyreflexia** |
> | 特定藥物 | Cyproheptadine | Bromocriptine |

### Diagnostic testing

- **Serum acetaminophen：常規篩檢**
  - 早期 APAP 中毒**常無症狀**、沒有可辨識的 toxidrome，而 antidote 在早期最有效
  - AMS、自傷吞藥、病史不可靠者特別重要
- **ECG**：找 conduction abnormality，辨認心血管不良事件高風險者
- **Drug level**：多數中毒不需要，但下列藥物的濃度會影響處置

<div class="orig-fig" data-src="急診醫學/tox-originals/table-176-05.png" data-label="Table 176-5"></div>

| 會影響處置的血中濃度 |  |  |
| --- | --- | --- |
| Acetaminophen | Ethylene glycol | Methotrexate |
| Carbamazepine | Iron | Paraquat |
| Carbon monoxide | Lithium | Phenobarbital |
| Digoxin | Methanol | Phenytoin |
| Ethanol | Methemoglobin | Salicylate |
| Theophylline | Valproic acid |  |

（依原表內容重新整理）

### Urine drug screen（UDS）

- 多為 **enzyme immunoassay**：
  - **Cross-reactivity 常見** → false positive
  - 同類藥物有些**驗不到** → false negative
  - 尿太稀驗不到低濃度；藥物在尿中存在很久 → 陽性**不一定**和現在的症狀有關
- **==成人多數中毒，UDS 很少改變處置==**
- 用途：**法醫**目的；**兒童**懷疑不當給藥或虐待時（兒童 UDS 驗出非法藥物 → 通報兒保）

<div class="orig-fig" data-src="急診醫學/tox-originals/table-176-06.png" data-label="Table 176-6"></div>

| 篩檢項目 | 常見 false positive（證據較強者） | 容易驗不到 | 可驗出期間 |
| --- | --- | --- | --- |
| **Amphetamine** | **Bupropion**、**labetalol**、**metformin**、**pseudoephedrine**、ephedrine、**ranitidine**、**selegiline**、dimethylamylamine | **MDMA** | 單次約 48 小時 |
| Barbiturate | Ibuprofen、naproxen | — | 短效 24 小時；長效 21 天 |
| **Benzodiazepine** | **Oxaprozin**、**sertraline** | **Alprazolam、clonazepam、lorazepam**、flunitrazepam、triazolam | 短效 3 天；長效 30 天 |
| Cannabinoid | **Efavirenz**、NSAID、pantoprazole、promethazine | **Synthetic cannabinoid（K2、spice）**、nabilone | 單次 3 天；長期使用 > 30 天 |
| **Cocaine** | 很少（**高度專一**） | — | 單次 2–4 天 |
| Methadone | **Diphenhydramine**、**doxylamine**、**verapamil**、quetiapine | — | 3 天 |
| **Opiate** | **Ofloxacin** 等 fluoroquinolone、**rifampin**、**罌粟籽**、dextromethorphan、diphenhydramine | **Fentanyl、methadone、oxycodone、buprenorphine、tramadol**、meperidine | 2–4 天 |
| PCP | **Dextromethorphan**、**diphenhydramine**、**tramadol**、**venlafaxine**、MDPV | — | 單次 8 天 |
| **TCA** | **Carbamazepine**、**cyclobenzaprine**、**quetiapine** | Clomipramine | 2–7 天 |

（依原表內容重新整理，粗體為原表中證據較強的 false positive）

> [!warning] Pitfall：Opiate screen 陰性 ≠ 沒有 opioid
> 一般 opiate immunoassay 測的是 morphine 類；**fentanyl、methadone、oxycodone、tramadol、buprenorphine 這些 synthetic opioid 常驗不到**。臨床有 opioid toxidrome 就照 opioid 處理。

## 5. Decontamination

### 皮膚

- 大範圍皮膚暴露**一定要 decontamination**
- 醫護穿 **PPE**（或至少 gown、手套、護目鏡），協助脫衣、**大量清水沖洗**
- 污染衣物裝袋處理；理想上在**急診旁的獨立區域**進行，避免交叉污染

### 眼睛

- 可先點 **0.5% tetracaine** 局部麻醉＋眼瞼撐開器，用 crystalloid 大量沖洗
- **Alkali 比 acid 傷害更深**（liquefaction）→ 可能要沖 **1–2 小時**
- 沖洗後 **10 分鐘**測 conjunctival sac pH，持續沖到 **pH 7.2–7.4**
- **所有 alkali 眼睛暴露都要照會眼科**

### GI decontamination

> [!important] 做之前先問三個問題
> 1. 這個暴露**有可能造成嚴重毒性**嗎？
> 2. GI decontamination **有可能改變臨床結果**嗎？
> 3. GI decontamination **有可能弊大於利**嗎？
>
> → **不是常規處置**；證據顯示好處很少、併發症不少

<div class="orig-fig" data-src="急診醫學/tox-originals/table-176-07.png" data-label="Table 176-7"></div>

| | **Orogastric lavage** | **Single-dose activated charcoal** | **Whole-bowel irrigation** |
| --- | --- | --- | --- |
| 劑量 | 見下方 Table 176-8 | **成人 50 g PO；兒童 1 g/kg PO** | **PEG 成人 2 L/h；兒童 25 mL/kg/h（max 2 L/h）** |
| 適應症 | **極少用**；吞下 **< 1 小時**、致命量、吸收後**沒有有效治療**的毒物 | 吞下 **1 小時內**、會被 charcoal 吸附、**評估好處大於風險** | Iron > 60 mg/kg 且 X 光看得到；**diltiazem／verapamil** 致命量；**body packer／stuffer**；SR potassium；lead（含油漆碎片）；有症狀的 arsenic trioxide；**lithium** 致命量 |
| 禁忌 | **Corrosive／hydrocarbon**；支持治療或 antidote 就會恢復；**airway 未保護**；不穩定（低血壓、seizure） | 無毒吞食；**不會被吸附的毒物**；不給也會恢復；**airway 未保護**；**corrosive**；可能 upper GI perforation | **Airway 未保護**；GI perforation、obstruction、ileus、出血；**intractable vomiting**；心血管不穩定 |
| 併發症 | **Aspiration**、水中毒、hypothermia、laryngospasm、GI 機械性傷害、**延誤**其他治療 | **嘔吐、吸入 charcoal**、影響口服 antidote 吸收 | 噁心嘔吐、**吸入**、耗時延誤 |

（依原表內容重新整理）

- **Emesis（ipecac）**：**==急診沒有角色==**；沒有證據有效，且有不良後果
- **Orogastric lavage**：沒有證據改善多數病人結果、併發症多 → **很少適用**

#### 原書 Table 176-8：減少 lavage 併發症的原則

<div class="orig-fig" data-src="急診醫學/tox-originals/table-176-08.png" data-label="Table 176-8"></div>

1. 意識下降 → **先保護 airway**
2. 管徑：成人 **36–40 Fr** orogastric tube（兒童 22–24 Fr）
3. **左側臥、頭低 20°**
4. 插入長度 ≈ **下巴到劍突**的距離
5. 打空氣確認位置
6. 每次灌 **200 mL 溫自來水**（兒童 10 mL/kg），每次都讓它流出來
7. **流出液清澈**為止
8. 拔管前可考慮從管子給 **activated charcoal**

（依原表內容重新整理）

#### Single-dose activated charcoal 補充

- 碳化物質超高溫加熱 → 多孔、表面積大，**泡成 slurry 口服**；毒物吸附在 charcoal 上排出
- **==吸附不好的：metal、corrosive、alcohol==**（例如 lithium、iron）
- 不是常規，要個別評估風險
- **超過 60 分鐘**仍可能有效：
  - 會**減慢 GI motility** 的毒物（例如 anticholinergic）
  - 大量吞食、會形成 **bezoar**（例如 salicylate）
- 可混冰淇淋改善兒童接受度；插管病人可經 OG／NG tube 給

#### Whole-bowel irrigation 補充

- **Polyethylene glycol**：等滲電解質液，大量灌入**機械性推動**腸內物質、減少吸收
- 清醒合作者可口服，但意識可能變差時要考慮**正式保護 airway**
- 減少吸入：**頭抬高 30°**、灌注時確認有**腸音**、1:1 護理抽吸口腔、插管者用有 cuff 的 ET tube
- 證據只有志願者研究與 case report
- 無症狀 **body packer** 越來越常用非手術的 WBI
- 腹脹嘔吐 → 可用 **metoclopramide**
- **終點：直腸流出液清澈＋影像確認沒有異物**

## 6. Enhanced elimination

<div class="orig-fig" data-src="急診醫學/tox-originals/table-176-09.png" data-label="Table 176-9"></div>

### Multidose activated charcoal（MDAC）

- 機轉：
  - 打斷 **enteroenteric、enterohepatic、enterogastric recirculation**
  - Lipophilic、**低 Vd**、低蛋白結合、低分子量的藥物會順濃度梯度從血管擴散到腸腔
  - 也吸附殘留在腸內（減慢腸蠕動、形成 bezoar）的藥物
- 劑量：**起始 50 g（兒童 1 g/kg）→ 每 2 小時 25 g（兒童 0.5 g/kg）**
- **適應症**：
  - **Carbamazepine coma**（縮短 coma 時間）
  - **Phenobarbital coma**（縮短 coma 時間）
  - **Dapsone** 中毒合併明顯 **methemoglobinemia**
  - **Quinine** 過量
  - **Theophylline** 過量（HD／hemoperfusion 不可用時）
- 禁忌：**airway 未保護**、**bowel obstruction**；GI motility 下降的毒物要小心
- 併發症：嘔吐、吸入、便秘、**charcoal bezoar、腸阻塞、穿孔**
- 實務：插管者經 OG／NG 給，**定期抽胃內容物**避免脹氣；**沒有腸音就不要給**；定期重新評估是否繼續
- 原書提醒：清除率增加有實證，但**改善臨床結果的證據有限**

### Urinary alkalinization

- 機轉：鹼性尿讓**弱酸**在腎小管**離子化**，無法再吸收 → 從尿排出（**ion trapping**）
- 最適合：**弱酸**、主要經腎排除、容易被腎絲球過濾、**Vd 小**
- **==Hypokalemia 會讓鹼化失敗==** → 先補鉀
- **主要適應症：中到重度 salicylate 中毒，但還沒達到 HD 標準**
- 其他：phenobarbital（MDAC 較好）、chlorophenoxy herbicide（2,4-D、mecoprop；需尿量 600 mL/h）、chlorpropamide（支持治療＋IV dextrose 通常就夠）
- 禁忌：**fluid overload**、**renal impairment**、**未矯正的 hypokalemia**
- 併發症：**hypokalemia**、volume overload、alkalemia、輕度 hypocalcemia
- **Urinary acidification**（amphetamine、PCP）：**風險（例如 rhabdomyolysis）大於好處 → 不做**
- **Forced diuresis**：任何中毒都**沒有適應症**（chlorophenoxy herbicide 例外）

#### 原書 Table 176-10：成人 urinary alkalinization（腎功能正常）

<div class="orig-fig" data-src="急診醫學/tox-originals/table-176-10.png" data-label="Table 176-10"></div>

1. **先矯正 hypokalemia**
2. **NaHCO3 1–2 mEq/kg IV bolus**
3. **100 mEq NaHCO3 加入 1 L D5W，250 mL/h**
4. 可加 **KCl 20 mEq** 維持正常血鉀
5. **每 2–4 小時**驗 K 與 HCO3（偵測 hypokalemia、過度 alkalemia）
6. **每 15–30 分鐘**驗尿 pH，**==目標尿 pH 7.5–8.5==**
7. 鹼化不夠 → 可再給 **1 mEq/kg** bolus

（依原表內容重新整理）

### Extracorporeal removal

- 包含 **hemodialysis、hemoperfusion、CRRT**；需要重症環境、昂貴、侵入性、不一定隨時有
- 2016 年美國 poison center 案例中只有 **0.13%** 使用

> [!tip] Pearl：毒物能不能被洗掉？
> 要在合理時間內被有效移除，毒物通常要：
> - **Vd 小（< 1 L/kg）**
> - **分子量小（< 500 Da）**
> - **蛋白結合低**
> - **內生清除率低**
>
> 一般來說，extracorporeal removal 要**讓內生清除率增加 > 30%** 才有臨床意義。

<div class="orig-fig" data-src="急診醫學/tox-originals/table-176-11.png" data-label="Table 176-11"></div>

| | **Hemodialysis** | **Hemoperfusion** | **CRRT** |
| --- | --- | --- | --- |
| 原理 | 溶質順濃度梯度通過半透膜 | 血液流過 **activated charcoal**（或其他吸附劑），毒物被吸附 | 溶質隨靜水壓梯度通過半透膜；可合併 dialysis |
| 毒物條件 | **低 Vd、低蛋白結合、低內生清除、低分子量** | 低 Vd、低內生清除、**能被 charcoal 吸附**（可克服分子量與蛋白結合限制） | — |
| 適應症 | Life-threatening：**==lithium、phenobarbital、salicylate、valproic acid、methanol／ethylene glycol、metformin-induced lactic acidosis、potassium salts、theophylline==** | Life-threatening：**theophylline**（high-flux HD 也可）、**carbamazepine**（MDAC 或高效 HD 也有效）、**paraquat**（理論上要很早做） | HD／hemoperfusion 有適應症但**不可用或血行動力學不穩**時 |
| 禁忌 | **血行動力學不穩**、嬰兒（一般）、血管通路不良、明顯 coagulopathy | 同 HD，加上**毒物不被 charcoal 吸附** | HD 或 hemoperfusion 可用時；血管通路不良、明顯 coagulopathy |

（依原表內容重新整理）

- 併發症：**低血壓**限制使用（CRRT 例外）、**antidote 也被移除**、導管感染或出血、抗凝造成 **intracranial hemorrhage**
- 選擇順序：**能做 HD 或 hemoperfusion 就做**；**CRRT 只在 HD 不可用或病人無法耐受（例如低血壓）時**；CRRT 清除率低，改善中毒結果的證據少
- 技術持續進步（例如 **high-flux HD**），宜與 intensivist、腎臟科討論；個別毒物可參考 **EXTRIP（Extracorporeal Treatments in Poisoning）workgroup** 的共識建議
- 透析相關急症見 [[nephrology/hemodialysis-emergencies|血液透析急症]]；toxic alcohol、salicylate 的酸鹼判讀見 [[nephrology/high-anion-gap-metabolic-acidosis|HAGMA]]

## 7. Disposition

- 從一開始的 risk assessment 就要規劃去處
- **收住院**：持續或嚴重毒性、需要較長療程
- **==多數病人觀察 6 小時==**足以排除嚴重毒性
- **延遲出現毒性**的藥物要延長觀察，例如：
  - **Modified-release CCB**
  - **Tramadol、venlafaxine**（selective NE reuptake inhibitor）
  - 新一代 antipsychotic（**amisulpride**）
- 需要非重症住院照護的中毒病人，**多數 24 小時內緩解** → 適合 toxicology 或短期病房
- **==故意自我中毒者，出院前一定要做精神評估==**

## Pearls & Pitfalls

> [!tip] Pearl
> - 中毒病人最常需要的是 **good supportive care**，不是 antidote
> - 意識不清的中毒病人：**先驗血糖、做 ECG、送 APAP level**
> - Naloxone 的目標是**呼吸**，不是叫醒病人
> - 低血壓先想 **pump failure 還是 vasodilatory**，再選 inotrope／vasopressor 與 antidote

> [!warning] Pitfall
> - 大劑量 naloxone 一次推 → 吸入、withdrawal、躁動
> - Naloxone 作用比很多 opioid 短 → 醒了就放走，呼吸抑制會回來
> - Toxin-induced seizure 給 phenytoin
> - Airway 沒保護就給 activated charcoal 或做 lavage
> - Iron、lithium、alcohol、corrosive 給 activated charcoal（吸附不好）
> - 沒有腸音還繼續 MDAC
> - Hypokalemia 沒先補就做 urinary alkalinization
> - UDS opiate 陰性就排除 opioid（fentanyl、methadone、oxycodone 驗不到）

## 🎯 內專考點

> [!example] 出題規律
> 內專很少單獨考中毒概論，主要藏在**腎臟科（哪些藥能洗掉）**、**精神科（opioid 過量處置、serotonin syndrome vs NMS）**。重點：**可透析毒物的條件**、**naloxone 的起效與觀察**、**toxidrome 鑑別**。

題號格式為「年份-題號」，可到 [內專刷題網站](http://imboard.dirty-wolf.com/) 用「依年份練習」→「跳題」查看原題與詳解。每張卡片點開即可看到內容。

### Enhanced elimination：哪些藥 HD 洗不掉

> [!note]- 104-071、111-076｜腎排泄、腎差要調量，但過量時 HD 洗不掉的是哪兩個
> **情境**：五個藥：aspirin、digoxin、lithium、tobramycin、vancomycin
>
> **問**：哪些主要經腎排除、腎功能差要調整劑量，但過量時**無法用 HD 移除**？（1+2／2+3／2+5／2+4／3+5）
>
> **答**：**(2)+(5) digoxin＋vancomycin**
>
> **重點**：
> - 能不能透析看**分子量、Vd、蛋白結合**：小分子、Vd 小、低蛋白結合 → 可透析
> - **Digoxin**：**Vd 極大**、大量結合在組織 → HD 幾乎無效；解毒靠 **digoxin Fab**
> - **Vancomycin**：依考年觀念（傳統 low-flux 膜）HD 清除有限；現代 high-flux 膜其實能移除相當比例
> - **Salicylate、lithium**：可透析，而且是 HD 的經典適應症
> - **Tobramycin**（aminoglycoside）：小分子、低蛋白結合 → 可透析

### Opioid 過量處置

> [!note]- 105-189｜Opioid overdose 處置何者錯誤
> **情境**：Opioid 過量的處置敘述
>
> **問**：何者錯誤？
> - 維持 airway 為首要，必要時插管 → 對
> - Naloxone 0.4–2 mg，可 IM、IV、經 ET tube 給 → 對
> - Naloxone IV 後 10–20 分鐘見效 → **錯**
> - 呼吸仍不理想要重複給 → 對
> - 呼吸抑制解除後，每小時給起始有效劑量的 1/2–2/3 維持 → 對
>
> **答**：**Naloxone IV 後 10–20 分鐘見效**
>
> **重點**：
> - **IV naloxone 1–2 分鐘內起效**；IM、IN 稍慢
> - Naloxone 半衰期**短於多數 opioid** → 要觀察 re-narcotization；長效 opioid（methadone、緩釋劑型）可用 continuous infusion（每小時約有效 bolus 的 2/3）
> - 治療目標是**恢復足夠呼吸**，不是完全清醒；opioid 依賴者小劑量起始，避免 precipitated withdrawal

### Toxidrome：serotonin syndrome

> [!note]- 105-182｜憂鬱症用藥＋發燒、出汗、意識不清、rigidity、hyperreflexia
> **情境**：40 歲女性，憂鬱症在精神科門診用藥
> - 大量出汗、發燒、意識不清
> - 脈搏 120/分
> - 肢體 rigidity、**hyperreflexia**
>
> **問**：最可能的診斷？（Wernicke encephalopathy／viral encephalitis／NMS／tranquilizer overdose／serotonin syndrome）
>
> **答**：**Serotonin syndrome**
>
> **重點**：
> - **憂鬱症用藥（serotonergic）＋autonomic instability＋neuromuscular hyperactivity（hyperreflexia）** → serotonin syndrome
> - **NMS**：dopamine antagonist（antipsychotic）引起，**lead-pipe rigidity、反射正常或降低**；本題是**憂鬱症治療**＋**反射亢進**
> - Wernicke：眼肌麻痺、ataxia、confusion；sedative overdose：意識與呼吸抑制、張力**降低**
> - Hunter criteria 以 **clonus** 為核心（自發、可誘發、眼球 clonus）

> [!note]- 113-149｜哪個藥不會增加 serotonin syndrome 風險
> **情境**：Serotonin syndrome 的危險藥物
>
> **問**：何者**不會**增加風險？
> - Acetaminophen → **不會**
> - Tramadol → 會
> - Metoclopramide → 會
> - Lithium → 會
> - MAOI → 會
>
> **答**：**Acetaminophen**
>
> **重點**：
> - **Tramadol**：抑制 serotonin 再吸收（還會造成 seizure）
> - **MAOI**：風險最高；合併 SSRI、meperidine、dextromethorphan、linezolid 可致命
> - **Lithium**：增強 serotonin 傳導，合併 SSRI 可誘發
> - **Metoclopramide**：作用在 5-HT 受體，有合併 SSRI 引發的報告
> - Acetaminophen 沒有 serotonergic 作用

### Enhanced elimination：metformin 與 HD

> [!note]- 110-064、113-075｜CKD G4 糖尿病人，AG 26 的代謝性酸中毒、bicarbonate 矯正不了
> **情境**：74 歲女性，DM 合併 **CKD stage 4**，口服降血糖藥＋insulin
> - 意識不清送急診
> - Metabolic acidosis，**AG 26 mmol/L**
> - 積極給 sodium bicarbonate 仍矯正不了
>
> **問**：哪個口服降血糖藥最可能是誘因？（DPP-4 inhibitor／PPAR-γ agonist／α-glucosidase inhibitor／metformin／sulfonylurea）
>
> **答**：**Metformin**
>
> **重點**：
> - **Metformin 經腎排除**，CKD 會蓄積 → **metformin-associated lactic acidosis**
> - Sulfonylurea 會造成 hypoglycemia 而意識不清，但不會有 AG 26
> - 連結本章：**metformin-induced lactic acidosis 是 HD 的適應症之一**（Table 176-11）；bicarbonate 救不起來時要想到透析

### 模擬題

> [!question]- 模擬題 1（點開作答）
> 45 歲男性被發現吞了一整瓶不明藥物，約 40 分鐘前。到院 GCS E2V2M4，呼吸 10 次/分，SpO2 88%，血壓 100/60 mmHg。下列處置何者**最不適當**？
>
> (A) 給 naloxone 0.1–0.4 mg IV，依呼吸反應追加
> (B) 驗指尖血糖，並送 serum acetaminophen level
> (C) 立即經鼻胃管給 activated charcoal 50 g，以減少吸收
> (D) 做 12 導程 ECG
> (E) 給藥後若醒來，仍需至少觀察 2–3 小時
>
> > [!success]- 答案與詳解
> > **答案：(C)**
> >
> > - 病人意識下降、**airway 未保護** → 是 activated charcoal 的**禁忌**；要先保護 airway，再評估 decontamination 的三個問題
> > - (A) 呼吸速率 < 12 預測對 naloxone 有反應；**小劑量 titrate** 是正確做法
> > - (B) AMS 要排除 hypoglycemia；**APAP level 是常規篩檢**
> > - (D) ECG 是每位中毒病人的基本檢查
> > - (E) Naloxone 作用 20–60 分鐘，很多 opioid 更久 → 觀察 2–3 小時

> [!question]- 模擬題 2（點開作答）
> 下列關於 enhanced elimination 的敘述，何者**正確**？
>
> (A) Urinary alkalinization 的目標是尿液 pH 7.0–7.2
> (B) Hypokalemia 不影響 urinary alkalinization 的效果
> (C) Lithium、salicylate、valproic acid、methanol 的 life-threatening 中毒是 hemodialysis 的適應症
> (D) Iron 大量吞食應給 multidose activated charcoal
> (E) CRRT 是中毒病人 extracorporeal removal 的首選
>
> > [!success]- 答案與詳解
> > **答案：(C)**
> >
> > - (A) 錯：目標尿液 **pH 7.5–8.5**
> > - (B) 錯：**hypokalemia 會讓鹼化失敗**，要先補鉀
> > - (C) 對：都是小分子、Vd 小、可被 HD 清除的毒物
> > - (D) 錯：**iron 不被 charcoal 吸附**；大量 iron（> 60 mg/kg 且 X 光可見）考慮 **whole-bowel irrigation**
> > - (E) 錯：**能做 HD 或 hemoperfusion 就做**；CRRT 只在 HD 不可用或低血壓無法耐受時

## 相關筆記

- [[emergency-medicine/index|急診醫學]]
- [[cardiology/resuscitation-aha-2025/cpr25-3-post-arrest-special|特殊情境急救（AHA 2025）]]（中毒、致命性高體溫）
- [[critical-care/ccu-orientation/ccu-3-resuscitation|CCU：急救與 ROSC 後照護]]
- [[neurology/seizure-management|癲癇處置]]（toxin-induced seizure）
- [[nephrology/high-anion-gap-metabolic-acidosis|HAGMA]]（toxic alcohol、salicylate、metformin）
- [[nephrology/hemodialysis-emergencies|血液透析急症]]
- [[pulmonology/emergent-airway-management|緊急呼吸道處置]]

## 參考資料

- Greene S. General Management of Poisoned Patients. In: Tintinalli JE, et al., eds. *Tintinalli's Emergency Medicine: A Comprehensive Study Guide*. 9th ed. McGraw-Hill; 2020. Chapter 176.（參考資料庫：`急診醫學/中毒概論.pdf`）
- Lavonas EJ, Akpunonu PD, Arens AM, et al. 2023 American Heart Association Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning. *Circulation*. 2023;148:e149–e184. doi:10.1161/CIR.0000000000001161
- U.S. Food and Drug Administration. Products approved for chemical emergencies: cyanide poisoning（Cyanokit、Nithiodote、Sodium Nitrite Injection）.
- 內專考題：[內專刷題網站](http://imboard.dirty-wolf.com/)（104-071、111-076、105-189、105-182、113-149、110-064、113-075）
