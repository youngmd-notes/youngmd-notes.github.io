---
title: 呼吸器脫離：早期復健、脫離 Protocol 與 Cuff Leak Test（ATS/CHEST 2017） Liberation from Mechanical Ventilation
aliases:
  - Liberation from mechanical ventilation
  - Ventilator weaning
  - Ventilator liberation protocol
  - Cuff leak test
  - Postextubation stridor
  - 呼吸器脫離
  - 脫離呼吸器
  - 拔管
  - 拔管後喘鳴
tags:
  - 胸腔科
  - 重症醫學
  - 呼吸器
  - 指引圖表
---

> [!abstract] 一句話重點
> - 對象：**插管使用呼吸器 > 24 h 的急性住院成人**。這份指引回答四個問題，四個都是 **conditional recommendation**（「we suggest」）
> - 每天該做的兩件事
>   1. **Protocolized rehabilitation**：朝 early mobilization 做 → 呼吸器天數少約 ==2.7 天==、出院時能走路的比例較高
>   2. **Ventilator liberation protocol**：由 protocol 每天找出可以脫離的人 → 呼吸器時間少約 ==25 h==、ICU 少住約 1 天，死亡率與 reintubation 不變
> - **SBT 怎麼做**：切 PS 5–8 cmH₂O 做 30 分鐘，看 RR、RSBI、SpO₂、HR、BP 與外觀（細節見「SBT 具體怎麼做」）
> - 拔管前的兩件事
>   1. **==Cuff leak test 只做在 postextubation stridor 高風險的人==**，不是每個人都做（全做會讓約 9% 的人白白延後拔管）
>   2. Cuff leak test 沒過、其他條件都可以拔 → **==拔管前至少 4 h 給 systemic steroid==**，給完**不用重測**

> [!info] 本篇主要依據
> Girard TD, et al. ATS/CHEST 官方指引〈Liberation from Mechanical Ventilation in Critically Ill Adults: Rehabilitation Protocols, Ventilator Liberation Protocols, and Cuff Leak Tests〉*Am J Respir Crit Care Med* 2017。
> 這是整套指引的後半（Question 4–6）；前半（SBT 怎麼做、鎮靜、拔管後 NIV）刊在 *Chest* 2017，本篇只在「整套指引一覽」列出結論。文末另附 2022–2025 的新證據（TEAM trial、PADIS 2025）。

## 先認識名詞與縮寫

| 縮寫 | 意思 |
| --- | --- |
| **MV** | Mechanical ventilation，本篇指經 endotracheal tube 的 invasive MV |
| **ETT** | Endotracheal tube |
| **Liberation** | 脫離呼吸器（指引刻意不用 weaning，強調「找出已經可以脫離的人」而不是慢慢減） |
| **SBT** | Spontaneous breathing trial：把支持降到很低，看病人能不能自己呼吸 |
| **SAT** | Spontaneous awakening trial：每日中斷鎮靜 |
| **Ventilator liberation protocol** | 依固定流程（通常由 RT 或護理師執行）每天判斷病人是否準備好脫離 |
| **Rehabilitation** | 本指引指任何朝 mobilization 進行的計畫，不論由護理師、物理治療師或其他人執行 |
| **CLT** | Cuff leak test：把 ETT 的 cuff 放氣，看有沒有氣從管子旁邊漏出來；**沒漏或漏太少 ＝ fail**，代表管子周圍可能被 laryngeal edema 塞住 |
| **PES** | Postextubation stridor：拔管後因上呼吸道狹窄出現的吸氣喘鳴 |
| **NIV** | Noninvasive ventilation |
| **GRADE** | 評估證據品質與建議強度的系統 |
| **RR／OR／MD／CI** | Relative risk／odds ratio／mean difference／confidence interval |
| **LR** | Likelihood ratio：檢查結果讓疾病機率上升或下降多少倍 |

## 🗺️ 總綱：插管超過 24 小時的病人，每天怎麼想

```mermaid
flowchart TD
    A["插管使用呼吸器 &gt; 24 h"] --> B["每天做兩件事<br/>① Protocolized rehabilitation（early mobilization）<br/>② Liberation protocol：SAT → SBT"]
    B --> C{"通過 SBT<br/>符合拔管條件？"}
    C -- "否" --> D["找失敗原因並處理<br/>明天再評估"]
    D --> B
    C -- "是" --> E{"PES 高風險？<br/>traumatic intubation、插管 &gt; 6 天<br/>大號 ETT、女性<br/>unplanned extubation 後重插"}
    E -- "否" --> H["直接拔管<br/>不需要 CLT"]
    E -- "是" --> F["做 cuff leak test"]
    F -- "Pass（有足夠漏氣）" --> H
    F -- "Fail（沒漏或漏太少）" --> G["Systemic steroid<br/>拔管前至少 4 h 開始<br/>給完不用重測 CLT"]
    G --> H
    H --> I{"Extubation failure 高風險？<br/>高齡、COPD、心衰竭<br/>SBT 時 hypercapnia"}
    I -- "是" --> J["拔管後立刻接預防性 NIV"]
    I -- "否" --> K["一般氧氣治療與觀察"]
```

（依指引四項建議與同系列 *Chest* 2017 指引自行繪製；原文沒有流程圖）

## 整套指引一覽

整套 ATS/CHEST 2017 指引共 6 題，依「照顧一位插管病人的先後順序」排列。本篇來源是第 4–6 題。

| # | 問題 | 建議 | 強度／證據 |
| --- | --- | --- | --- |
| 1 | 第一次 SBT 怎麼做 | 用 **inspiratory pressure augmentation 5–8 cmH₂O**，而不是 T-piece 或 CPAP | Conditional／moderate |
| 2 | 鎮靜 | 用**盡量減少鎮靜**的 protocol | Conditional／low |
| 3 | 拔管後 | Extubation failure 高風險且通過 SBT → **拔管後立刻接預防性 NIV** | **Strong**／moderate |
| **4** | 復健 | **Protocolized rehabilitation，朝 early mobilization** | Conditional／low |
| **5** | 脫離流程 | **Ventilator liberation protocol**（人員執行或電腦執行都可以） | Conditional／low |
| **6a** | Cuff leak test | 符合拔管條件且 **PES 高風險**才做 | Conditional／very low |
| **6b** | CLT 沒過 | **拔管前至少 4 h 給 systemic steroid** | Conditional／moderate |

> [!tip] Pearl：院內只用 PC 與 PS，怎麼對應
> - SERVO-i 上的 SBT 就是切到 **PS**，把 PS 降到 **5–8 cmH₂O**（第 1 題的建議），這和指引的做法一致；實際操作與判讀見下一節
> - PC 的 Pinsp 需求逐日下降，就是可以開始評估 SBT 的訊號，見 [[critical-care/ventilator-troubleshooting|呼吸器 Troubleshooting 實戰]] 病例 13
> - SAT 怎麼做、失敗後鎮靜怎麼重開，見 [[critical-care/icu-sedation|ICU 止痛、鎮靜與肌肉鬆弛劑]]

## SBT 具體怎麼做、看哪些參數

> [!info] 這一段的來源
> ATS/CHEST 指引只回答「SBT 要不要加壓力支持」，沒有寫操作細節。以下依 2007 年國際共識（Boles, *Eur Respir J*）、2024 年 *Breathe* 回顧與兩個大型 RCT 整理，和上面指引本文分開標示。

### 第一步：先篩 readiness（每天早上做）

SBT 是考試，readiness screen 是報名資格。以下是「可以試」的指標，**不必每一項都符合**才開始：

| 面向 | 條件 |
| --- | --- |
| 病因 | 當初插管的原因已改善 |
| 氧合 | **==FiO₂ ≤ 0.4 時 SpO₂ > 90%==**（或 PaO₂/FiO₂ ≥ 150）、**PEEP ≤ 8 cmH₂O** |
| 循環 | HR ≤ 140、SBP 90–160 mmHg、**沒有或只有極低劑量 vasopressor** |
| 呼吸 | RR ≤ 35、Vt > 5 mL/kg、沒有明顯 respiratory acidosis |
| 意識 | 沒有鎮靜，或在鎮靜下意識足夠（先做 SAT） |
| 氣道 | 咳嗽有力、痰不多 |
| 其他 | 體溫 36–38°C、沒有明顯電解質異常 |

### 第二步：SERVO-i 上怎麼設

1. 從 PC 切到 **PS**
2. **PS 設 5–8 cmH₂O**（指引建議的範圍；兩個大型 RCT 都用 8）
3. PEEP：試驗有用 0 的，也有維持低 PEEP 的；實務上多數維持 **5 cmH₂O**，依院內 RT 流程
4. FiO₂ 維持原設定（應已 ≤ 0.4）
5. 時間 **==30 分鐘==**；extubation failure 高風險的人可延長到 **120 分鐘**
6. 一天做一次，過程中人要在床邊看

### 第三步：看哪些參數

多數失敗在前 30 分鐘內就會出現。出現下表任何一項就算 **fail**，立刻停止：

| 看什麼 | Fail 的標準 | 代表什麼 |
| --- | --- | --- |
| **RR** | **> 35/min** | 負荷大於呼吸肌能力 |
| **RSBI**（RR ÷ Vt，Vt 以 L 計） | **==> 105==** | 又快又淺，典型的撐不住 |
| **SpO₂** | **< 90%** | 氧合撐不住 |
| **HR** | > 140，或比 SBT 前變化 ≥ 20% | 交感興奮、心臟負荷 |
| **SBP** | > 180 或 < 90 mmHg，或變化 ≥ 20% | 同上；血壓飆高要想到 weaning-induced pulmonary edema |
| **心律** | 新出現的 arrhythmia | 心臟撐不住 |
| **外觀** | Accessory muscle use、diaphoresis、表情痛苦 | Work of breathing 上升 |
| **意識** | Agitation、anxiety，或變得 somnolent | Somnolent 要想到 CO₂ retention |
| **ABG**（有疑慮時抽） | PaCO₂ > 50 mmHg 或明顯上升、出現 respiratory acidosis | 通氣不足 |

RSBI 怎麼算：螢幕上 RR 25、Vt 400 mL → 25 ÷ 0.4 ＝ **62.5**，通過；RR 36、Vt 250 mL → 36 ÷ 0.25 ＝ **144**，fail。

> [!warning] Pitfall：RSBI 的 105 是在「完全沒有支持」下訂出來的
> - 原始研究是讓病人脫離呼吸器、自己呼吸第 1 分鐘時測的
> - 在 PS 下 Vt 會被撐大，RSBI 看起來比實際好，所以**接近 105 不要當成通過**，要合併看 RR、外觀與趨勢
> - 30 分鐘內 RSBI 一路往上爬，比單一數值更值得擔心

### 第四步：結果怎麼處理

**Fail**

1. 切回 SBT 前舒服的設定（原本的 PC，或較高的 PS），讓呼吸肌休息
2. 找原因：volume overload 或心臟功能、痰多或 bronchospasm、鎮靜太深或 delirium、呼吸肌無力、電解質（低磷、低鎂）、ETT 太細或阻塞
3. **明天再試一次**，同一天不重複考

**Pass：通過 SBT 不等於可以拔管**，還要確認氣道這一關

| 問題 | 怎麼確認 |
| --- | --- |
| 能不能保護氣道 | 意識清楚、能配合指令 |
| 咳不咳得出來 | 抽痰時咳嗽有力 |
| 痰多不多 | 不需要頻繁抽痰 |
| 上呼吸道通不通 | PES 高風險 → 做 CLT（見下方 Q3） |

- 拔管前先接回原設定**休息約 60 分鐘**再拔，可以減少 48 h 內 reintubation
- 拔管時床頭抬高、拔管前後抽痰、**reintubation 的器材放在床邊**
- Extubation failure 高風險 → 拔管後立刻接預防性 NIV

> [!tip] Pearl：為什麼用 PS 8 做 30 分鐘就夠
> - **Subirà 2019**（JAMA，1,153 人）：PS 8 cmH₂O × 30 分鐘 vs T-piece × 2 小時 → 成功拔管 **82.3% vs 74.0%**，reintubation 沒有比較多（11.1% vs 11.9%）
> - **Thille 2022**（NEJM，969 位高風險病人）：PS 8 cmH₂O vs T-piece → 28 天 ventilator-free days 相同（中位數都是 27 天），24 h 內拔管 77.7% vs 72.2%
> - 讀法：PS 的 SBT 比較容易過，過了之後也沒有比較容易重插，所以不需要用更難的考法

## 怎麼讀這份指引的建議強度（GRADE）

指引的用字本身就是答案：**「we recommend」＝ strong，「we suggest」＝ conditional**。本篇四項建議全部是 conditional，意思是好處「大概」大於壞處，不同病人可以有不同選擇，不應該被當成硬性規定或品質指標。

**Table 1 證據確定性**（依原表內容重新整理）

<div class="orig-fig" data-src="胸腔科/liberation-originals/table-01.png" data-label="Table 1"></div>

| 等級 | 意思 |
| --- | --- |
| High | 很有把握真實效果接近估計值 |
| Moderate | 真實效果可能接近估計值，但也可能差很多 |
| Low | 真實效果可能和估計值差很多 |
| Very low | 真實效果很可能和估計值差很多 |

**Table 2 建議強度對不同人的意義**（依原表內容重新整理）

<div class="orig-fig" data-src="胸腔科/liberation-originals/table-02.png" data-label="Table 2"></div>

| 對象 | Strong | Conditional |
| --- | --- | --- |
| 病人 | 幾乎所有人都會想要這個做法 | 多數人想要，但不少人不想 |
| 臨床醫師 | 多數病人都該做，可當品質指標 | 不同病人適合不同選擇，要花時間和病人（或家屬）討論 |
| 政策制定者 | 多數情況可直接定為政策 | 需要多方討論，各地做法可以不同 |

## Q1｜早期復健 Protocolized Rehabilitation

### 為什麼要做

重症病人躺著不動會同時傷到好幾個系統，這是早期復健的理論基礎：

1. **Bedrest 本身有害**：肌肉骨骼、心血管、呼吸、免疫系統都退化，恢復變慢
2. **不動的併發症多**：pressure ulcer、venous thromboembolism
3. **ICU-acquired weakness 很常見**：出院後可持續數月到數年，而且和出 ICU 後的存活較差有關

肌肉流失在 ICU 的頭幾天就很快發生，等到轉出 ICU 才開始復健效果有限，所以重點是「在 ICU 裡、早點開始」。

### 證據

4 個 RCT（收案時已插管 < 72 h 到 ≥ 7 天不等），介入方式差異很大：床上腳踏車、坐椅子、原地踏步與阻力運動，或每日中斷鎮靜後做 range of motion → 床上活動 → 坐 → 站 → 走。

**Table 3 早期復健 vs 常規照護**（依原表內容重新整理）

<div class="orig-fig" data-src="胸腔科/liberation-originals/table-03.png" data-label="Table 3"></div>

| Outcome | 復健組 vs 對照組 | 效果 | 證據 |
| --- | --- | --- | --- |
| **呼吸器天數** | 1 個 RCT | **==少 2.7 天==**（95% CI 1.19–4.21） | Low |
| **出院時能獨立行走** | 64.0% vs 41.4% | **RR 1.56**（1.15–2.10） | Moderate |
| Mortality | 15.5% vs 15.3% | RR 1.02（0.62–1.67），沒差 | Moderate |
| ICU length of stay | 4 個 RCT | MD −0.56 天（−2.76 到 1.63），沒差 | Low |
| 出 ICU 時能獨立行走 | 9.7% vs 13.9% | RR 0.70（0.18–2.68），沒差 | Low |
| 6-minute-walk distance | 1 個 RCT | MD ＋53 m（−17 到 123），沒差 | Low |
| Ventilator-free days | 1 個 RCT | MD ＋2.4 天（−3.59 到 8.39），沒差 | Low |
| Serious adverse events | Case series，5,267 次 PT | **每 1,000 次治療 6.5 件**；arrhythmia 每 1,000 次 1.9 件 | Low |

怎麼解讀：

- 委員會認為 2.7 天是很大的效果，因為這些試驗的平均呼吸器時間只有約 8 天
- 安全性資料來自 case series，RCT 本身沒有好好報告 adverse event
- 試驗無法 blinding、人數少，所以整體證據只有 low
- 委員會整理完證據後又發表了 2 個 RCT，比較「加強版」與「標準」復健，結果沒有差別

### 建議

- **插管 > 24 h 的急性住院成人，建議做朝 early mobilization 的 protocolized rehabilitation**（conditional，low）
- **沒有足夠證據說哪一種復健 protocol 比較好**
- 價值取捨：看重縮短呼吸器時間與出院時能走路，較不看重人力成本

> [!info] 🆕 指引之後的新證據
> - **TEAM trial**（NEJM 2022，750 位插管病人）：比常規更多的 early active mobilization（減少鎮靜＋每日物理治療）**沒有增加** 180 天內存活且不住院的天數，而且可能與活動有關的 **==adverse event 較多（9.2% vs 4.1%）==**，主要是 arrhythmia、血壓變化與 desaturation
> - **PADIS 2025 focused update**（SCCM）：建議對 ICU 成人提供 **enhanced** mobilization／rehabilitation，優於常規（conditional，moderate）。用字從 early 改成 enhanced，指「比單位原本做的多」
> - 實務上的讀法：要做復健，但「越早越多越好」沒有被證實；活動當下要盯 rhythm、血壓與 SpO₂，不穩就停

## Q2｜Ventilator Liberation Protocol

### 為什麼要用 protocol

呼吸衰竭的原因改善後，越早讓病人「證明自己可以不靠呼吸器」，就越早能拔管。多個 RCT 已經顯示：**每天做 SBT 找出可以脫離的人**，比逐步減 PS 或減 SIMV 次數的 gradual weaning 更快拔管，而且安全。Protocol 的作用是把這件事變成每天固定發生，減少「醫師今天沒想到」造成的延遲。

指引對 protocol 的定義：**依流程引導、用來判斷病人是否準備好脫離 invasive MV 的做法**。多數試驗由 RT 或護理師執行流程，最後由醫師同意拔管。

### 證據

Cochrane review 的 17 個試驗（15 個 RCT＋2 個 quasi-randomized）：13 個由人員執行（其中 8 個以 SBT 為主、4 個逐步降支持、1 個兩者並用），4 個由電腦執行。

**Table 4 有 protocol vs 沒有 protocol**（依原表內容重新整理）

<div class="orig-fig" data-src="胸腔科/liberation-originals/table-04.png" data-label="Table 4"></div>

| Outcome | Protocol vs 無 protocol | 效果 | 證據 |
| --- | --- | --- | --- |
| **呼吸器時間** | 14 個 RCT | **==少 25 h==**（95% CI 12.5–35.5） | Low |
| **ICU length of stay** | 8 個 RCT | **少 0.96 天**（0.24–1.7） | Low |
| Mortality | 22.3% vs 22.2% | OR 1.02（0.82–1.26），沒差 | Moderate |
| Hospital mortality | 26.8% vs 26.0% | OR 1.04（0.82–1.32），沒差 | Moderate |
| ICU mortality | 12.5% vs 13.9% | OR 0.93（0.58–1.48），沒差 | Very low |
| Reintubation（48 h 內） | 10.6% vs 11.9% | OR 0.74（0.44–1.23），沒差 | Low |
| 自拔管 | 3 個試驗 | OR 0.43（0.14–1.34），沒差 | — |

怎麼解讀：

- 多數 ICU 的呼吸器時間中位數約 5 天，少 25 h 算很大
- 人員執行與電腦執行的效果相近
- 擔心的壞處是「住院醫師會不會因此學不會脫離」。一個觀察性研究比較了在高度使用 protocol 的環境受訓的重症醫師，沒有看到呼吸器知識變差

### 建議

- **插管 > 24 h 的急性住院成人，建議用 ventilator liberation protocol 管理**（conditional，low）
- 人員執行或電腦執行都可以；**沒有足夠證據說哪一種 protocol 比較好**
- 價值取捨：看重縮短呼吸器時間與 ICU 天數，較不看重資源成本

## Q3｜Cuff Leak Test 與 Steroid

### 機轉：為什麼拔管後會 stridor

ETT 壓著喉部黏膜會造成 **laryngeal edema**，==插管超過 36 h 後較常見==，PES 的發生率各研究在 **6–37%**。有 PES 的人 reintubation 風險上升，而 reintubation 本身和併發症、死亡率上升有關。

問題是 ETT 還在的時候，很難直接看到 vocal cord，所以用 CLT 當替代指標：cuff 放氣後，如果管子周圍有空間，氣就會漏出來；沒漏代表周圍可能腫起來了。

兩難在於：CLT 沒過就延後拔管，病人多待在呼吸器上一天，就多一天 barotrauma 與 ventilator-associated pneumonia 的風險。

### CLT 的診斷能力：specific 但不 sensitive

各研究對 fail 的定義不同：4 個用床邊聽診判斷，5 個用「沒呼出的 tidal volume 百分比」（10–24%），8 個用「呼出少掉的 tidal volume」（88–283 mL）。

| CLT fail 預測 | Sensitivity | Specificity | LR＋（fail） | LR−（pass） |
| --- | --- | --- | --- | --- |
| Upper airway obstruction | 0.56 | **0.92** | 5.90 | 0.48 |
| Reintubation | 0.63 | 0.86 | 4.04 | 0.46 |

Sensitivity 只有五到六成，代表 **pass 不能完全排除**；specificity 高，代表 fail 有意義。

> [!tip] Pearl：為什麼只做在高風險的人（用 LR 算給你看）
> 以下是用上表 LR 自行試算的示意，不是指引內的數字：
>
> | 檢查前機率 | CLT fail 後 | CLT pass 後 |
> | --- | --- | --- |
> | 低風險，約 7% | 約 30% | 約 3% |
> | 高風險，約 30% | 約 72% | 約 17% |
>
> - 低風險的人即使 fail，七成其實沒事，卻被延後拔管、多打 steroid
> - 高風險的人 fail 後機率明顯上升，這時候給 steroid 才划算
> - 高風險的人即使 pass，仍有不小的機率 stridor，拔管後還是要盯著

### 全部的人都做 CLT 會怎樣

沒有 RCT 直接比較，委員會用 14 個觀察性研究的資料**模擬**了一個試驗：CLT fail 的人延後 1 天拔管，其他人直接拔。

**Table 5 模擬試驗：依 CLT 處置 vs 不做 CLT**（依原表內容重新整理）

<div class="orig-fig" data-src="胸腔科/liberation-originals/table-05.png" data-label="Table 5"></div>

| Outcome | 做 CLT vs 不做 | 效果 | 證據 |
| --- | --- | --- | --- |
| Reintubation | 2.4% vs 4.2% | RR 0.58（0.40–0.83），絕對值少 1.8% | Very low |
| PES | 4.0% vs 6.7% | RR 0.60（0.47–0.77），絕對值少 2.7% | Very low |
| **延後拔管** | **9.2%** vs 0% | **==每 100 人有 9 人被延後==** | Very low |

- 好處很小（reintubation 少 1.8%），壞處不小（9.2% 延後拔管，多數是 false positive）
- 假設 reintubation 會多用 12 天呼吸器，兩組的總呼吸器天數幾乎一樣（每 1,000 人 491 vs 504 天）；如果 reintubation 只多 11 天或更少，做 CLT 就沒有好處，甚至有害
- 不做 CLT 的人，絕大多數本來就能順利拔管

所以結論是：**CLT 留給高風險的人**。CLT 本身簡單、便宜、安全（做之前要先做好口腔清潔與抽痰）。

### PES 的高風險因子

> [!warning] 符合任何一項，拔管前考慮做 CLT
> - **Traumatic intubation**（插管困難、多次嘗試）
> - **==插管 > 6 天==**
> - **大號 ETT**
> - **女性**
> - **Unplanned extubation 後重新插管**

### CLT 怎麼做

指引本身沒有規定做法與閾值。文獻最常引用的是 Miller & Cole 1996 的定量方法：

1. 先抽乾淨 ETT 內與口腔的分泌物（避免放氣時嗆入）
2. Cuff 充氣狀態下，記錄吸入與呼出的 tidal volume，確認兩者接近
3. **Cuff 放氣**
4. 連續看 6 個呼吸的 expired tidal volume，取**最低 3 個的平均**
5. **Cuff leak volume ＝ 放氣前的 tidal volume − 放氣後的平均 expired tidal volume**
6. **==< 110 mL 視為 fail==**（其他研究也有用 tidal volume 的 10–24% 當閾值）
7. 做完把 cuff 打回去，確認 cuff pressure

> [!warning] Pitfall：院內只用 PC，做法要調整
> - 原始方法是在 **volume-cycled assist control** 下做的，吸入量固定，所以「吸入 − 呼出」就是漏掉的量
> - **PC 下吸入量不固定**：cuff 一放氣，呼吸器為了維持設定壓力會送更多氣，螢幕上的 inspired tidal volume 會變大。這時候應該比較**放氣前後的 expired tidal volume**，不要用放氣後的「吸入 − 呼出」
> - 病人咳嗽、自己用力呼吸都會讓數字失真，盡量在病人安靜、被動呼吸時測
> - 以上 PC 的調整是依原理推論，不是指引或原始研究的內容；實際做法請和 RT 確認院內流程

### CLT 沒過：Systemic Steroid

3 個 RCT 專門收 CLT fail 的病人，比較 steroid 與 placebo。

**Table 6 CLT fail 的病人：steroid vs placebo**（依原表內容重新整理）

<div class="orig-fig" data-src="胸腔科/liberation-originals/table-06.png" data-label="Table 6"></div>

| Outcome | Steroid vs placebo | 效果 | 證據 |
| --- | --- | --- | --- |
| **PES** | 10.8% vs 31.9% | **RR 0.35**（0.20–0.63） | Moderate |
| **Reintubation** | 5.8% vs 17.0% | **==RR 0.32==**（0.14–0.76） | Moderate |

效果大、療程短所以副作用少，好壞比 CLT 本身清楚得多，這是四項建議中證據最好的一項。

**用藥一次看完**：指引只說「systemic steroid、拔管前至少 4 h」，**沒有指定藥物與劑量**。下表是指引引用的試驗實際用的 regimen（劑量依原始試驗查證）：

| 試驗 | 對象 | Regimen | 何時拔管 |
| --- | --- | --- | --- |
| **Cheng 2011** | Cuff leak < 24% tidal volume | **==Methylprednisolone 40 mg IV 單次==** | 給藥後 **4 h** |
| **Cheng 2006** | Cuff leak < 24% tidal volume | Methylprednisolone 40 mg IV **q6h × 4 劑**（另一組為單次 40 mg） | 第一劑後 24 h |
| **Lee 2007** | 插管 > 48 h、cuff leak < 110 mL | **Dexamethasone 5 mg IV q6h × 4 劑** | 最後一劑後 24 h |
| François 2007 | 插管 > 36 h，**沒做 CLT**，全部都給 | Methylprednisolone 20 mg IV **q4h，共 4 劑**，拔管前 12 h 開始 | 12 h 療程結束時 |

> [!danger] 用藥重點
> - **==至少在拔管前 4 h 給==**：拔管前才臨時打一劑沒有證據支持
> - 最短的有效 regimen 是 **methylprednisolone 40 mg IV 單次，4 h 後拔管**；多劑 regimen 共 80–160 mg methylprednisolone 或 20 mg dexamethasone，療程都在 24 h 內
> - **給完不需要重做 CLT**，時間到、其他條件仍符合就拔
> - 模擬分析假設 fail 後延後 1 天，但實際試驗中只延後 4–12 h

> [!note] 原文的一個不一致
> 建議本文寫「至少 4 h」，文末 Summary 卻寫成「拔管前不到 24 h 內給 steroid」。兩者合起來看就是試驗的做法：**拔管前 4–24 h 之間開始給**。

### 建議

- **符合拔管條件、且 PES 高風險的插管成人，建議做 CLT**（conditional，very low）
- **CLT 沒過但其他條件可以拔管 → 建議拔管前至少 4 h 給 systemic steroid**（conditional，moderate）
- 價值取捨：看重避免 reintubation、PES 與延後拔管，較不看重做 CLT 的負擔與 steroid 副作用

## Pearls & Pitfalls

> [!tip] Pearl
> - 四項建議都是 conditional：方向明確，但做法（哪種復健、哪種 protocol、哪種 steroid）指引都沒有指定
> - Protocol 省下的是「沒人想到今天可以試」的時間，所以重點是**每天固定評估**
> - CLT 的價值在高風險病人；steroid 的價值在 CLT fail 的病人。兩者要串在一起用

> [!warning] Pitfall
> - **每個要拔管的人都做 CLT** → false positive 讓約 9% 的人白白多插一天
> - **CLT pass 就放心** → sensitivity 只有約 0.56，高風險的人拔管後仍要觀察 stridor
> - **CLT fail 就一直不拔** → 給 steroid 4 h 以上就可以拔，不需要等到 CLT 變 pass
> - **復健做越多越好** → TEAM trial 顯示加量沒有更好，adverse event 反而較多

## 🎯 內專考點

待補（這次沒有連到內專刷題網站，相關考題尚未整理進來）。

### 模擬題

> [!question]- 模擬題 1（點開作答）
> 68 歲女性，因 pneumonia 合併 respiratory failure 插管第 8 天，插管當時嘗試 3 次才成功。今天通過 SBT，意識清楚、咳嗽有力、分泌物少。下列處置何者最適當？
>
> (A) 直接拔管，不需要其他評估
> (B) 先做 cuff leak test，若 fail 則給 systemic steroid，至少 4 h 後拔管
> (C) 先做 cuff leak test，若 fail 則每天重測，直到 pass 才拔管
> (D) 不做 cuff leak test，拔管前 30 分鐘給 dexamethasone 一劑
> (E) 直接安排 tracheostomy
>
> > [!success]- 答案與詳解
> > **答案：(B)**
> >
> > 她有三個 PES 高風險因子：**女性、插管 > 6 天、traumatic intubation**，符合拔管條件時建議先做 CLT。
> >
> > - (A) 錯：高風險的人建議先做 CLT
> > - (B) 對：CLT fail → systemic steroid，**至少 4 h 後**拔管
> > - (C) 錯：給完 steroid **不需要重測**，一直等只會延長插管
> > - (D) 錯：steroid 要在拔管前至少 4 h 給才有證據
> > - (E) 錯：已通過 SBT，沒有理由直接氣切

> [!question]- 模擬題 2（點開作答）
> 關於 ATS/CHEST 2017 呼吸器脫離指引，下列敘述何者**錯誤**？
>
> (A) 插管超過 24 h 的病人，建議做朝 early mobilization 的 protocolized rehabilitation
> (B) Ventilator liberation protocol 可縮短呼吸器時間，但沒有降低死亡率
> (C) 所有準備拔管的病人都應該常規做 cuff leak test
> (D) Cuff leak test 對 upper airway obstruction 的 specificity 高於 sensitivity
> (E) 第一次 SBT 建議用 inspiratory pressure augmentation 5–8 cmH₂O
>
> > [!success]- 答案與詳解
> > **答案：(C)**
> >
> > CLT 只建議用在 **PES 高風險**的人。全部都做會讓約 9% 的人因 false positive 延後拔管，而 reintubation 只少約 1.8%。
> >
> > - (A) 對：conditional，low
> > - (B) 對：呼吸器時間少約 25 h、ICU 少約 1 天，mortality 與 reintubation 沒差
> > - (D) 對：sensitivity 0.56、specificity 0.92
> > - (E) 對：優於 T-piece 或 CPAP（conditional，moderate）

## 相關筆記

- [[critical-care/icu-sedation|ICU 止痛、鎮靜與肌肉鬆弛劑]]（SAT＋SBT、淺鎮靜、ABCDEF bundle 的 E：早期活動）
- [[critical-care/ventilator-troubleshooting|呼吸器 Troubleshooting 實戰（PC mode）]]（PC 每日滴定與 PS 脫離中的問題）
- [[critical-care/patient-ventilator-synchrony|病人與呼吸器同步]]（PS 下的 asynchrony、P0.1）
- [[pulmonology/emergent-airway-management|緊急呼吸道處置]]（拔管失敗需要重新插管時）
- [[infectious-disease/pneumonia/pna-5-hap-vap|院內型肺炎與呼吸器相關肺炎]]（VAP bundle：每日評估拔管）
- [[critical-care/icu-nutrition|重症營養]]（拔管後 dysphagia 與吞嚥篩檢）

## 參考資料

- Girard TD, Alhazzani W, Kress JP, et al. An Official American Thoracic Society/American College of Chest Physicians Clinical Practice Guideline: Liberation from Mechanical Ventilation in Critically Ill Adults. Rehabilitation Protocols, Ventilator Liberation Protocols, and Cuff Leak Tests. *Am J Respir Crit Care Med*. 2017;195(1):120–133. DOI: 10.1164/rccm.201610-2075ST（Young 上傳的 PDF；原表存於參考資料庫 `胸腔科/liberation-originals/`）
- Schmidt GA, Girard TD, Kress JP, et al. Official Executive Summary of an ATS/CHEST Clinical Practice Guideline: Liberation from Mechanical Ventilation in Critically Ill Adults. *Am J Respir Crit Care Med*. 2017;195(1):115–119.
- Ouellette DR, Patel S, Girard TD, et al. Liberation from Mechanical Ventilation in Critically Ill Adults: Inspiratory Pressure Augmentation During SBTs, Protocols Minimizing Sedation, and NIV Immediately After Extubation. *Chest*. 2017;151(1):166–180.
- Boles JM, Bion J, Connors A, et al. Weaning from mechanical ventilation. *Eur Respir J*. 2007;29(5):1033–1056.
- Weaning from mechanical ventilation in the ICU（review）. *Breathe*. 2024;20(3):240122.
- Yang KL, Tobin MJ. A prospective study of indexes predicting the outcome of trials of weaning from mechanical ventilation. *N Engl J Med*. 1991;324:1445–1450.
- Subirà C, Hernández G, Vázquez A, et al. Effect of pressure support vs T-piece ventilation strategies during spontaneous breathing trials on successful extubation. *JAMA*. 2019;321(22):2175–2182.
- Thille AW, Gacouin A, Coudroy R, et al. Spontaneous-breathing trials with pressure-support ventilation or a T-piece. *N Engl J Med*. 2022;387:1843–1854.
- Blackwood B, Burns KE, Cardwell CR, O'Halloran P. Protocolized versus non-protocolized weaning for reducing the duration of mechanical ventilation in critically ill adult patients. *Cochrane Database Syst Rev*. 2014;11:CD006904.
- Ochoa ME, Marín MC, Frutos-Vivar F, et al. Cuff-leak test for the diagnosis of upper airway obstruction in adults: a systematic review and meta-analysis. *Intensive Care Med*. 2009;35:1171–1179.
- Miller RL, Cole RP. Association between reduced cuff leak volume and postextubation stridor. *Chest*. 1996;110:1035–1040.
- Pluijms WA, van Mook WN, Wittekamp BH, Bergmans DC. Postextubation laryngeal edema and stridor resulting in respiratory failure in critically ill adult patients: updated review. *Crit Care*. 2015;19:295.
- Cheng KC, Hou CC, Huang HC, Lin SC, Zhang H. Intravenous injection of methylprednisolone reduces the incidence of postextubation stridor in intensive care unit patients. *Crit Care Med*. 2006;34:1345–1350.
- Cheng KC, Chen CM, Tan CK, et al. Methylprednisolone reduces the rates of postextubation stridor and reintubation associated with attenuated cytokine responses in critically ill patients. *Minerva Anestesiol*. 2011;77:503–509.
- Lee CH, Peng MJ, Wu CL. Dexamethasone to prevent postextubation airway obstruction in adults: a prospective, randomized, double-blind, placebo-controlled study. *Crit Care*. 2007;11:R72.
- François B, Bellissant E, Gissot V, et al. 12-h pretreatment with methylprednisolone versus placebo for prevention of postextubation laryngeal oedema: a randomised double-blind trial. *Lancet*. 2007;369:1083–1089.
- TEAM Study Investigators and ANZICS Clinical Trials Group. Early Active Mobilization during Mechanical Ventilation in the ICU. *N Engl J Med*. 2022;387:1747–1758.
- Lewis K, Balas MC, Stollings JL, et al. A Focused Update to the Clinical Practice Guidelines for the Prevention and Management of Pain, Anxiety, Agitation/Sedation, Delirium, Immobility, and Sleep Disruption in Adult Patients in the ICU. *Crit Care Med*. 2025;53(3):e711–e727.
