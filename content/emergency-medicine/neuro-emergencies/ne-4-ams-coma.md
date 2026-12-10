---
title: ④意識改變與昏迷 Altered Mental Status and Coma
aliases:
  - 急診意識改變
  - Delirium 急診
  - Coma approach
  - bCAM
tags:
  - 急診
  - 神經科
  - Tintinalli
---

> [!abstract] 一句話重點
> - 意識有兩個成分：**arousal**（醒不醒，靠 brainstem 的 ascending reticular activating system）與 **content**（清不清楚，靠大腦皮質）
> - **Delirium ＝ 急性、波動、注意力差**；它不是診斷，是**內科急症的症狀**，老人最常被漏掉的是**安靜型**
> - **Dementia** 慢、穩定、注意力相對好；**dementia 病人突然變差就是 delirium**，直到證明不是
> - **昏迷**只有兩種原因：
>   - 兩側大腦半球廣泛功能不良（**toxic-metabolic**，多數）：==瞳孔小但有反應、檢查對稱==
>   - Brainstem 受損或受壓（**structural**）：==不對稱、瞳孔異常==
> - 昏迷第一步：**ABC、F/S、naloxone、（thiamine）**；CT 開放使用
> - **CT「正常」的突然昏迷 → 想 basilar artery thrombosis**；**抽完 30 分鐘沒醒 → nonconvulsive status**

> [!tip] 💡 先抓主線：為什麼單側大腦中風不會昏迷
> 維持清醒需要「brainstem 的 RAS」＋「至少一側功能正常的大腦半球」。所以：
> - 單側半球病灶本身不會昏迷；**昏迷了代表它已經壓到對側或往下壓到 brainstem（herniation）**
> - 小小的 brainstem 病灶就能昏迷
> - 毒物、代謝異常同時抑制兩側半球 → 昏迷但**沒有 focal sign**，而且**瞳孔反射通常保留**（控制瞳孔的路徑對代謝異常相對有抵抗力）
>
> 所以床邊只要回答：**對稱嗎？瞳孔對光有反應嗎？**

## Delirium、dementia、psychiatric disorder

<div class="orig-fig" data-src="急診醫學/neuro-originals/table-168-01.png" data-label="Table 168-1 三者的比較"></div>

| 特徵 | Delirium | Dementia | Psychiatric |
| --- | --- | --- | --- |
| Onset | 幾天內 | 緩慢、不知不覺 | 突然 |
| 24 小時內的變化 | **波動** | 穩定 | 穩定 |
| 意識 | 下降或過度警醒 | 清醒 | 清醒 |
| **注意力** | **差** | 正常 | 可能差 |
| 定向感 | 差 | 常差 | 可能差 |
| 幻覺 | **視覺**、聽覺 | 通常沒有 | **聽覺**為主 |
| 妄想 | 短暫、零散 | 通常沒有 | 持續、有系統 |
| 動作 | Asterixis、tremor | 通常沒有 | 沒有 |

### Delirium

- 急診老人病人約 10% 有 delirium，但**多數沒被診斷出來**；漏掉的人死亡率較高
- 三種型態：hyperactive（躁動，容易被發現）、**hypoactive（安靜嗜睡，最常見也最常漏）**、mixed
- 機轉：cholinergic 不足＋dopaminergic 過多，加上發炎介質；所以 **anticholinergic 藥物**是最典型的誘因

**篩檢：Delirium Triage Screen → bCAM**

<div class="orig-fig" data-src="急診醫學/neuro-originals/figure-168-01.png" data-label="Figure 168-1 DTS 與 bCAM"></div>

```mermaid
flowchart TD
    A["Step 1 DTS（高敏感，用來排除）"] --> B{"RASS 不是 0？"}
    B -->|"是"| P["DTS 陽性 → 做 bCAM"]
    B -->|"否"| C{"把 LUNCH 倒著拼<br/>錯 2 個以上？"}
    C -->|"是"| P
    C -->|"否（0–1 個錯）"| N["沒有 delirium"]
    P --> F1{"Feature 1<br/>意識急性改變或波動？"}
    F1 -->|"否"| N
    F1 -->|"是"| F2{"Feature 2 注意力差？<br/>月份從 12 月倒唸到 7 月<br/>錯 2 個以上"}
    F2 -->|"否"| N
    F2 -->|"是"| F3{"Feature 3<br/>RASS 不是 0？"}
    F3 -->|"是"| D["Delirium"]
    F3 -->|"否"| F4{"Feature 4 思考混亂？<br/>4 題是非題＋比手指指令<br/>任何錯誤"}
    F4 -->|"是"| D
    F4 -->|"否"| N
```

依原圖內容重新繪製。中文病人可把「LUNCH 倒拼」改成「100 連續減 7」或「星期倒著唸」。

**原因**

<div class="orig-fig" data-src="急診醫學/neuro-originals/table-168-02.png" data-label="Table 168-2 Delirium 的重要內科原因"></div>

| 類別 | 原因 |
| --- | --- |
| **感染** | Pneumonia、**UTI**、meningitis／encephalitis、sepsis |
| **代謝／中毒** | Hypoglycemia、電解質（Na、Ca）、hepatic encephalopathy、uremia、thyroid、alcohol 中毒或 **withdrawal** |
| **神經** | Stroke／TIA、seizure 或 postictal、SAH、ICH、SDH、mass |
| **心肺** | CHF、MI、PE、hypoxia、**CO2 narcosis** |
| **藥物** | **Anticholinergic**、sedative-hypnotic、opioid、SSRI／SNRI、polypharmacy、withdrawal |
| 其他（臨床常見） | 尿滯留、便秘、疼痛、睡眠剝奪、換環境、約束 |

**檢查**：F/S、SpO2、電解質、BUN/Cr、CBC、LFT、ammonia、U/A、CXR、ECG；視情況 VBG、TSH、藥物濃度、tox、CT、LP。

**治療**

- **治療原因**是唯一有效的方法
- 非藥物：家屬陪伴、眼鏡助聽器、開燈、減少管路與約束、處理疼痛與尿滯留
- 躁動危及安全時：
  - **Haloperidol 5–10 mg PO／IM／IV**，**老人 1–2 mg**，20–30 分鐘可重複；注意 QTc、EPS；Parkinson、Lewy body dementia 避免
  - 第二代 antipsychotic（olanzapine、quetiapine、risperidone）可替代
  - **Benzodiazepine 在老人會加重混亂**；例外是 **alcohol 或 sedative withdrawal**、seizure
- **Disposition**：除非原因明確、已矯正、且有人照顧，否則住院

### Dementia

<div class="orig-fig" data-src="急診醫學/neuro-originals/table-168-03.png" data-label="Table 168-3 Dementia 依原因分類"></div>

- Alzheimer 最多，其次 vascular dementia（階梯式惡化、有 focal sign）
- **急診的任務是找可治療的原因與疊加的 delirium**：

| 可逆或可治療 | 線索 |
| --- | --- |
| **Normal pressure hydrocephalus** | **步態異常（最早）＋尿失禁＋失智**；CT 腦室擴大 |
| Subdural hematoma | 跌倒、抗凝劑；可以沒有外傷史 |
| Vitamin B12、folate deficiency | 貧血、周邊神經病變 |
| Hypothyroidism | TSH |
| Neurosyphilis、HIV | 危險因子 |
| Depression（pseudodementia） | 病人自己抱怨記性差、回答「不知道」 |
| 藥物 | Anticholinergic、polypharmacy |
| 腫瘤、慢性 meningitis | 影像、LP |

- 篩檢：先用 DTS／bCAM 排除 delirium，再用 Short Blessed Test 之類的工具篩 dementia
- 急診檢查：CBC、生化、U/A、TSH、CXR；有 focal sign、懷疑 NPH 或新 stroke → CT／MRI

## Coma

### 定位：GCS 與檢查

<div class="orig-fig" data-src="急診醫學/neuro-originals/table-168-04.png" data-label="Table 168-4 Glasgow Coma Scale"></div>

**GCS**：Eye 4（自發、叫、痛、無）＋Verbal 5（定向、混亂、不恰當字詞、聲音、無）＋Motor 6（遵從、定位痛、退縮、屈曲 decorticate、伸直 decerebrate、無）。記錄時三項分開寫。

**昏迷病人的神經學檢查只看五樣**：

| 檢查 | 看什麼 | 意義 |
| --- | --- | --- |
| **瞳孔** | 大小、對稱、對光反射 | 單側放大固定 → uncal herniation（CN III）；兩側針尖 → opioid 或 pons；兩側放大固定 → 嚴重缺氧、anticholinergic、brain death |
| **眼球** | 自發位置、doll's eye（先排除頸椎傷害）、corneal reflex | 兩眼偏向一側 → 看向半球病灶側（或偏離 seizure focus）；doll's eye 消失 → brainstem 受損 |
| **動作** | 自發動作、對痛的反應、posturing、**對稱性** | 不對稱 → structural |
| **呼吸** | 型態 | Cheyne-Stokes、central hyperventilation、ataxic；急性期定位價值有限 |
| **反射與 tone** | 對稱性、Babinski | — |

### 鑑別診斷

<div class="orig-fig" data-src="急診醫學/neuro-originals/table-168-05.png" data-label="Table 168-5 Coma 的鑑別診斷"></div>

| | Toxic-metabolic（廣泛） | Structural：supratentorial | Structural：infratentorial |
| --- | --- | --- | --- |
| 原因 | Hypoxia、hypoglycemia、hyperosmolar、Na／Ca 異常、hepatic、uremia、CO2 narcosis、endocrine、**毒藥物**、sepsis、hypo／hyperthermia、Wernicke | 大片 infarct、ICH、SDH、EDH、tumor、abscess | Cerebellar hemorrhage／infarct、pontine hemorrhage、basilar thrombosis |
| Onset | 漸進（幾小時到幾天） | 可漸進，先有 focal sign 再昏迷 | **突然** |
| 瞳孔 | **小、有反應、對稱** | 先正常 → 單側放大 | 針尖（pons）或固定 |
| 動作 | **對稱**；asterixis、myoclonus | **偏癱**、不對稱 posturing | 四肢癱、兩側 posturing |
| 眼球 | 對稱、doll's eye 存在 | Gaze 偏向病灶 | 眼球運動喪失、skew、ocular bobbing |

**例外要記**：

- **瞳孔異常的 toxic-metabolic**：opioid（針尖）、anticholinergic／sympathomimetic（放大）、嚴重 barbiturate 中毒（放大固定、眼球不動、無呼吸，像 brain death）、methanol、嚴重 anoxia
- **有 focal sign 的 metabolic**：hypoglycemia、hyperosmolar state、hepatic encephalopathy、postictal（Todd paralysis）

### Herniation

| 類型 | 機轉 | 表現 |
| --- | --- | --- |
| **Uncal** | 顳葉內側（uncus）擠過 tentorium，壓到同側 CN III 與 brainstem | **同側瞳孔放大固定** → 對側偏癱（少數因對側 cerebral peduncle 被擠壓而**同側偏癱**，Kernohan notch）→ 昏迷 |
| **Central** | 兩側半球往下壓 diencephalon | 意識逐漸變差、瞳孔小 → 中等大固定、posturing |
| **Tonsillar** | 小腦扁桃體擠進 foramen magnum | 突然呼吸停止、心跳血壓不穩 |

**Cushing reflex**：高血壓＋bradycardia＋不規則呼吸 → ICP 已嚴重升高。

- **CPP ＝ MAP − ICP**；MAP 50–100 mmHg 之間 cerebral blood flow 靠 autoregulation 維持穩定

### Pseudocoma

- 撥眼皮**有抵抗**、放開後迅速閉上
- 眼球總是**轉離檢查者**
- 冷水 caloric test 出現**有快相的 nystagmus**（真昏迷只有慢相偏向冷水側）
- 瞳孔、tone、反射正常
- 排除性診斷，仍要完成基本檢查

### 處置

1. **ABC**：外傷不明 → 頸椎保護；airway 保不住或預期昏迷很久 → 插管
2. **可逆原因**：
   - **F/S → D50W 50 mL IV**
   - **Thiamine 100 mg IV**：酗酒、營養不良者在給 glucose 前或同時給（不必每個人都給）
   - **Naloxone 0.4–2 mg IV**：診斷兼治療；有些 opioid 與混合中毒不一定有針尖瞳孔
   - **Flumazenil 不例行使用**（長期 BZD 使用者、合併 TCA 中毒會誘發 seizure）
3. **病史**：發生速度（突然 → vascular、seizure；漸進 → tumor、SDH、metabolic）、藥物、現場藥瓶、外傷、過去病史
4. **檢查**：F/S、電解質、BUN/Cr、LFT、ammonia、CBC、ABG／VBG、tox、ethanol、ECG、U/A；體溫
5. **CT 開放使用**：臨床判斷常常會錯
6. **CT 正常**時繼續想：
   - 發燒、頸僵、免疫低下 → **LP**（先給抗生素＋acyclovir）
   - 懷疑 SAH → LP 或 CTA
   - 突然昏迷＋brainstem sign → **basilar artery thrombosis**（CT 可能只有 hyperdense basilar artery）→ **CTA／MRI**
   - Seizure 後 **30 分鐘沒醒**、或原因不明的昏迷 → **nonconvulsive status epilepticus** → EEG、會診神經科
   - 毒藥物、代謝、hypothermia、myxedema、adrenal crisis

### ICP 上升的處置

| 措施 | 做法 |
| --- | --- |
| 體位 | 床頭 **30°**、頭擺正（利於靜脈回流）、頸圈不要太緊 |
| 鎮靜止痛 | 避免咳嗽、和呼吸器對抗；必要時 paralytic |
| **Mannitol** | **0.5–1 g/kg IV**；注意低血壓、腎功能 |
| **Hypertonic saline** | 3% NaCl 250 mL 或 23.4% NaCl 30 mL（CVC） |
| **Dexamethasone** | **10 mg IV**：只對**腫瘤、abscess 周圍的 vasogenic edema** 有效；stroke、ICH、TBI 不用 |
| Hyperventilation | 傷後 24 小時內避免 PaCO2 < 35 mmHg；只在 herniation 時短暫使用當橋接 |
| 手術 | 急會神經外科：血腫清除、EVD、decompressive craniectomy |

### Disposition

- 原因明確且立即可逆（例如 insulin 造成的 hypoglycemia，且原因清楚、有人照顧）→ 可出院
  - **Sulfonylurea 造成的低血糖要住院**（作用時間長，會再掉）
- 其他全部住院

## 相關筆記

- [[emergency-medicine/neuro-emergencies/index|神經科急診總綱]]、[[emergency-medicine/neuro-emergencies/ne-7-seizure-status|⑦ Seizure 與 SE]]
- [[emergency-medicine/ed-survival/ed-3-medical-emergencies|急診生存③ 內科急症（意識改變）]]
- [[emergency-medicine/poisoning-general-management|中毒的一般處置]]
- [[critical-care/icu-sedation|ICU 鎮靜與 delirium]]
- [[nephrology/hyponatremia|低血鈉]]

## 參考資料

- Huff JS. Altered Mental Status and Coma. In: *Tintinalli's Emergency Medicine*, 9th ed. McGraw-Hill; 2020. Ch 168（Young 上傳的章節 PDF）
- Han JH, et al. Diagnosing delirium in older emergency department patients: validity and reliability of the Delirium Triage Screen and the Brief Confusion Assessment Method. *Ann Emerg Med* 2013;62:457–465
- Posner JB, Saper CB, Schiff ND, Claassen J. *Plum and Posner's Diagnosis and Treatment of Stupor and Coma*, 5th ed. Oxford University Press; 2019
