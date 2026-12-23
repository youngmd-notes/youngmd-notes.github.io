---
title: ⑥Vertigo
aliases:
  - 急診頭暈
  - 眩暈
  - HINTS plus
  - Dix-Hallpike
  - Epley maneuver
  - BPPV
tags:
  - 急診
  - 神經科
  - Tintinalli
---

> [!abstract] 一句話重點
> - **不要靠病人形容的「暈法」分類**，用 **timing（持續多久）＋trigger（什麼引起）＋有沒有 nystagmus**
> - 三個最重要的診斷：**BPPV、vestibular neuritis、cerebellar／brainstem stroke**
> - 兩個床邊檢查**各有各的對象，不會同時做**：
>   - **短暫、姿勢誘發、靜止時沒有 nystagmus → Dix-Hallpike** → 陽性就做 **Epley**
>   - **持續幾小時到幾天、有 spontaneous 或 gaze-evoked nystagmus → HINTS plus**
> - HINTS plus **四項全部 peripheral 才是 vestibular neuritis**；任何一項 central → stroke
>   - ==Head impulse test「正常」反而危險==
> - **先看三個 red flag**：focal neurologic sign、劇烈頭痛或頸痛、**自己站不住** → 直接影像
> - **CT 對後顱窩梗塞很不敏感**，不能用來排除 stroke
> - Vestibular suppressant **不超過 3 天**

> [!tip] 💡 先抓主線：vertigo 是兩邊前庭訊號「不平衡」
> - 兩側 labyrinth 平常送出等量的訊號。**一側突然變弱**（neuritis、infarct）或**一側被異常刺激**（BPPV 的耳石在半規管裡滾）→ 大腦解讀成頭在轉 → vertigo＋nystagmus
> - 兩側對稱受損（例如 aminoglycoside）不會 vertigo，而是**走路不穩、oscillopsia**
> - Vestibulo-ocular reflex（VOR）：頭往右轉，眼睛自動往左補償。**Head impulse test 就是在測 VOR**：周邊神經壞了 VOR 就壞（眼睛跟著頭跑，再 catch-up 回來）；**中風多半不傷到 VIII 神經，VOR 正常** → 所以持續眩暈的病人 head impulse「正常」代表問題在中樞

## 解剖與分類

<div class="orig-fig" data-src="急診醫學/neuro-originals/figure-170-01.png" data-label="Figure 170-1 Vestibular innervation"></div>

<div class="orig-fig" data-src="急診醫學/neuro-originals/table-170-01.png" data-label="Table 170-1 Peripheral 與 central 原因"></div>

| | 原因 | 特徵 |
| --- | --- | --- |
| **Peripheral** | **BPPV**（最常見） | 頭位改變誘發、**每次 < 2 分鐘**；Dix-Hallpike 出現 upbeat＋rotatory nystagmus；repositioning maneuver 是第一線，**藥物很少需要** |
| | **Vestibular neuritis**（第二常見） | **持續幾小時到幾天**、沒有聽力症狀；用 HINTS plus 和 stroke 區分；幾天到幾週自行改善 |
| | Labyrinthitis | 像 neuritis＋**聽力下降、耳鳴**；注意 AICA stroke 也可以這樣表現；細菌性（中耳炎併發）嚴重 |
| | Ménière syndrome | 反覆發作 **20 分鐘–12 小時**＋耳鳴、耳悶、波動性聽力下降 |
| | Perilymph fistula | 外傷、潛水、飛行、用力後突然眩暈＋聽力下降 |
| | Superior canal dehiscence | 大聲、咳嗽、用力誘發 |
| | Vestibular schwannoma | 慢性單側聽力下降、耳鳴，眩暈不明顯 |
| | Ramsay Hunt（vestibular ganglionitis） | 耳痛、外耳道水泡、臉癱、聽力下降 |
| | Ototoxic drugs | 見下 |
| **Central** | **Vestibular migraine**（最常見的 central 原因） | 反覆發作 5 分鐘–72 小時；migraine 病史；30% 發作時沒有頭痛 |
| | **Cerebellar／brainstem stroke** | 可以**只有**眩暈、嘔吐、步態不穩；HINTS plus；住院觀察水腫與 hydrocephalus |
| | Posterior circulation TIA | 通常合併其他神經學症狀 |
| | Cerebellar hemorrhage | 持續頭痛、意識變差 |
| | Multiple sclerosis | 年輕、nystagmus 明顯、眩暈輕 |

## 診斷流程

<div class="orig-fig" data-src="急診醫學/neuro-originals/figure-170-02.png" data-label="Figure 170-2 急性 vertigo 的初步診斷流程"></div>

```mermaid
flowchart TD
    A["急性 vertigo"] --> B{"Red flag？<br/>focal neurologic symptom／sign<br/>明顯頭痛或頸痛<br/>無法自己站"}
    B -->|"有"| C["影像＋會診<br/>（stroke、dissection、hemorrhage）"]
    B -->|"沒有"| D{"發作型態"}
    D -->|"短暫（＜2 分鐘）、頭動才暈<br/>靜止時不暈、沒有 nystagmus"| E["Dix-Hallpike"]
    D -->|"持續幾小時到幾天<br/>有 spontaneous 或 gaze-evoked nystagmus"| F["HINTS plus"]
    D -->|"自發性、幾分鐘到幾小時<br/>來的時候已經好了"| M["Vestibular migraine、Ménière、TIA<br/>依病史與危險因子"]
    E -->|"Upbeat＋rotatory nystagmus"| G["Posterior canal BPPV → Epley"]
    E -->|"陰性或不典型"| H["Supine roll test（horizontal canal）<br/>想其他診斷"]
    F -->|"四項全部 peripheral"| I["Vestibular neuritis → 症狀治療"]
    F -->|"任何一項 central"| C
```

依原圖內容重新繪製。Central 的神經學症狀包括：臉或肢體無力麻木、dysarthria、複視、dysphagia、dysphonia、dysmetria、**靜止時（非 Dix-Hallpike 中）的 vertical nystagmus**。

<div class="orig-fig" data-src="急診醫學/neuro-originals/table-170-02.png" data-label="Table 170-2 BPPV、vestibular neuritis、cerebellar stroke 對照"></div>

| | BPPV | Vestibular neuritis | Cerebellar stroke |
| --- | --- | --- | --- |
| 靜止時暈 | 否 | 是 | 是 |
| 能自己站 | 能 | 能 | **可能不能** |
| Spontaneous／gaze-evoked nystagmus | 無 | 有：**單向**、水平帶旋轉 | 有：可**雙向**、可垂直 |
| 頭動更暈 | 是 | 是 | 是（**不能用來區分**） |
| 其他神經學異常 | 無 | 無 | 常有，但**不一定** |
| 新的聽力下降 | 無 | 無 | 可以有 |
| 做 Dix-Hallpike | **做** | 不做 | 不做 |
| 做 HINTS plus | 不做 | **做** | **做** |
| 影像 | 不用 | 不用 | 要 |
| 治療 | Epley | 症狀治療 | Stroke 治療 |

> [!warning] Pitfall
> 「頭一動就更暈」**不能**用來判斷是 peripheral：任何原因的 vertigo 動頭都會更嚴重。要問的是「**不動的時候還暈不暈**」。

## BPPV

**機轉**：utricle 的 otoconia 脫落掉進半規管（**posterior canal 最多**），頭位改變時耳石滾動帶動 endolymph，刺激該側。

### Dix-Hallpike test

**只做在：短暫發作、靜止時沒有 nystagmus 的病人。**

1. 病人坐在床上，位置要讓躺下時頭能懸出床緣
2. 頭**轉向一側 45°**
3. 扶著頭，**快速躺下，頭後仰約 20–30°**
4. 觀察眼睛 30–60 秒
5. 坐起，換另一側

**陽性**：延遲幾秒後出現 **upbeat＋torsional（上極轉向下方那隻耳朵）nystagmus**，伴隨眩暈，**持續 < 1 分鐘**，重複做會減弱。**陽性的那一側就是患側**。

### Epley maneuver（posterior canal）

<div class="orig-fig" data-src="急診醫學/neuro-originals/figure-170-03.png" data-label="Figure 170-3 左側 Epley maneuver"></div>

以**右側**為患側為例（左側則全部相反）：

1. 坐著，頭向**右**轉 45°
2. 快速躺下、頭懸垂後仰（就是 Dix-Hallpike 的姿勢），等 nystagmus 與眩暈停止（約 30–60 秒）
3. 頭向**左**轉 90°（變成朝左 45°），維持 30–60 秒
4. 身體翻向左側躺，頭再往左轉 90°（**臉朝地板**），維持 30–60 秒
5. 保持頭的角度，慢慢坐起

- 一次成功率約 80%，可重複
- 做完不需要特別的姿勢限制
- 事先給止吐藥可提高耐受度

### 其他半規管

| 半規管 | 檢查 | Nystagmus | 治療 |
| --- | --- | --- | --- |
| **Horizontal** | **Supine roll test**：平躺頭抬 30°，快速轉向左、再轉向右 | 水平；geotropic（往地面打）或 apogeotropic | Gufoni、barbecue roll（Lempert） |
| **Anterior**（最少見） | Dix-Hallpike | **Downbeat** | Deep head hanging maneuver |

> [!danger] 姿勢檢查看到的不一定是 BPPV
> 純水平或 **downbeat** 的 positional nystagmus，少數是 central（cerebellar degeneration、stroke、tumor）。**復位無效、nystagmus 不疲乏、沒有延遲、合併其他神經學異常 → 安排影像與追蹤。**

## HINTS plus：vestibular neuritis 還是 stroke

**只做在：持續眩暈＋有 nystagmus 的病人（acute vestibular syndrome）。** 原始研究由神經眼科醫師執行，**比早期 MRI 更敏感**；由神經科住院醫師在急診執行也有 sensitivity 100%、specificity 94%。

| 檢查 | 怎麼做 | Peripheral（neuritis） | **Central（stroke）** |
| --- | --- | --- | --- |
| **N**ystagmus | 先看正前方，再看左、看右 | **單向**水平帶旋轉；看向快相方向更明顯、看反方向減弱但**不換向**；快相**背離患耳** | **雙向（看左打左、看右打右）**、純 vertical、純 torsional |
| **T**est of **S**kew | 病人盯著你的鼻子，交替遮左右眼 | 眼球不動 | 打開時眼球**垂直或斜向**回位 |
| **H**ead **I**mpulse | 病人盯著你的鼻子、放鬆；頭先偏 20°，**快速轉回正中**；方向隨機 | **異常**：頭轉向患側時眼睛跟著跑，再出現 **catch-up saccade** | **正常**：眼睛始終盯住鼻子 |
| **Plus**：聽力 | 在兩耳旁搓手指 | 聽力正常 | **新的單側聽力下降** |

- **四項全部 peripheral → vestibular neuritis**
- **任何一項 central → 當 stroke**
- **AICA stroke** 會梗塞 labyrinth：head impulse **異常**（像 peripheral）＋**聽力下降** → 這就是加「plus」的原因

> [!info] 🆕 新版指引（GRACE-3，SAEM 2023：急診的急性 dizziness 與 vertigo）
> - 急診醫師應接受 **HINTS、Dix-Hallpike、Epley** 的訓練
> - Acute vestibular syndrome＋有 nystagmus：**用 HINTS**（受過訓練者）；沒有 nystagmus：看**步態不穩的嚴重度**
> - **不要用 CT 來排除 stroke**；有受過 HINTS 訓練的醫師時，**MRI 不當第一線例行檢查**
> - 加做**搓手指聽力測試**找新的單側聽力下降
> - Triggered（positional）：**Dix-Hallpike 診斷 posterior canal BPPV、Epley 治療；不做 CT、不例行 MRI**
> - Spontaneous episodic：找腦缺血的症狀徵象；懷疑 TIA → **CTA 或 MRA**，不用 CT
> - **Vestibular neuritis 可考慮短期 steroid**
> - 與原書方向一致，並把「timing and triggers」分類正式化

## 影像

<div class="orig-fig" data-src="急診醫學/neuro-originals/table-170-03.png" data-label="Table 170-3 各診斷的影像選擇"></div>

| 情況 | 影像 |
| --- | --- |
| 典型 BPPV、vestibular neuritis、典型 Ménière、典型 vestibular migraine | **不需要** |
| Cerebellar／brainstem stroke，可能可溶栓或取栓 | **CTA** |
| HINTS plus central、不做急性介入、症狀 **> 48 h** | 急做 MRI |
| HINTS plus central、症狀 **< 48 h** | 住院，**2–3 天後 MRI**（早期 DWI 在後顱窩有偽陰性） |
| 懷疑 vertebral artery dissection（持續頸痛） | CTA 或 MRI／MRA head and neck |
| TIA＋眩暈以外的神經學症狀 | CTA 或 MRI／MRA |
| 單純眩暈的 TIA（已緩解） | 危險因子多者考慮 CTA／MRA；最佳策略未定 |
| 懷疑 cerebellar hemorrhage（頭痛、意識差）、外傷後 | Noncontrast CT |
| MS、vestibular schwannoma、bacterial labyrinthitis | MRI |
| Superior canal dehiscence | Temporal bone CT |

## 治療

### Vestibular neuritis

- 症狀治療＋短期止吐；**盡早下床活動**促進 central compensation
- 🆕 可考慮短期 steroid（GRACE-3）；原書把 methylprednisolone、valacyclovir 列為「效果未證實」

### 藥物

<div class="orig-fig" data-src="急診醫學/neuro-originals/table-170-04.png" data-label="Table 170-4 Vertigo 與 dizziness 的藥物"></div>

| 類別 | 藥物與劑量 | 備註 |
| --- | --- | --- |
| **Antihistamine（H1）** | **Dimenhydrinate 50–100 mg** IM／IV／PO q4h｜**Diphenhydramine 25–50 mg** IM／IV／PO q4h｜**Meclizine 25 mg PO** BID–QID | 嗜睡、anticholinergic；H2 blocker 無效 |
| Anticholinergic | Scopolamine 0.5 mg transdermal patch（耳後） | 吐的人適用 |
| **Antiemetic** | **Metoclopramide 10–20 mg** IV／PO TID｜**Ondansetron 4 mg IV** BID–TID 或 8 mg PO BID｜Promethazine 25 mg IM／PO／PR TID–QID｜Hydroxyzine 25–50 mg PO QID | EPS；姿勢性低血壓者不用 prochlorperazine、chlorpromazine |
| **Benzodiazepine** | **Diazepam 2–5 mg PO** BID–QID｜Clonazepam 0.5 mg PO BID | **≤ 3 天**，妨礙代償 |
| Calcium antagonist | Cinnarizine 25 mg PO BID–TID｜flunarizine、nimodipine | Scopolamine、antihistamine 無效時 |
| Betahistine | 48 mg/day（分次） | Ménière；可能促進代償 |

> [!warning] 用藥原則
> - **BPPV 不靠藥**，做 Epley
> - 症狀治療**盡早停**
> - 不要把 anticholinergic 與 antidopaminergic 類疊加
> - **老人非旋轉性的頭暈、disequilibrium 不要開 antivertigo 藥**（只會增加跌倒）

### 其他疾病

| 疾病 | 處置 |
| --- | --- |
| **Vestibular migraine** | 診斷標準（Table 170-5）：≥ 5 次中重度前庭症狀、每次 5 分鐘–72 小時、有 migraine 病史、至少一半發作合併 migraine 特徵（頭痛、畏光畏聲、visual aura）；急性期止暈止吐，預防用 migraine 預防藥 |
| **Ménière** | 急性期 antihistamine、betahistine；低鹽、利尿劑（triamterene＋HCTZ）；轉 ENT（intratympanic steroid 或 gentamicin） |
| **Perilymph fistula** | 臥床、症狀治療；**合併急性聽力下降 → 緊急轉 ENT** |
| **Ramsay Hunt** | Antiviral＋steroid，見 [[emergency-medicine/neuro-emergencies/ne-8-peripheral-neuro\|⑧]] |
| **Wallenberg syndrome** | 同側：臉麻、corneal reflex 消失、Horner、軟顎與咽喉麻痺（dysphagia、dysphonia）、ataxia；對側：身體痛溫覺喪失 → 急做 MRI、會診 |
| **Posttraumatic** | Labyrinthine concussion、temporal bone fracture、外傷誘發的 BPPV；先用 CT 排除顱內出血 |
| **Cerebellar／brainstem stroke** | **住院**：監測水腫與 hydrocephalus；次級預防 |

<div class="orig-fig" data-src="急診醫學/neuro-originals/table-170-05.png,急診醫學/neuro-originals/table-170-06.png" data-label="Table 170-5 Vestibular migraine 診斷標準、Table 170-6 Ototoxic 與 vestibulotoxic 藥物"></div>

**Ototoxic／vestibulotoxic 藥物**：

| 藥物 | 劑量相關 | 可逆 |
| --- | --- | --- |
| **Aminoglycoside** | 是 | **通常不可逆** |
| Erythromycin、minocycline、fluoroquinolone、antimalarial | 否 | 可逆 |
| NSAIDs、salicylate | 是 | 可逆 |
| **Loop diuretic** | 否 | 可能不可逆 |
| Cytostatic（cisplatin 等） | 是 | 不可逆 |
| Anticonvulsant | 是 | 可逆（phenytoin 長期可造成不可逆小腦毒性） |

Central 前庭症狀的藥物：TCA、neuroleptic、opioid、alcohol、phencyclidine。

## Disposition

| 可以回家 | 住院 |
| --- | --- |
| BPPV（Epley 後改善） | 任何 central 原因 |
| Vestibular neuritis：HINTS plus 全 peripheral、**能自己走**、能喝水 | **走不了**或吐到無法進食 |
| Vestibular migraine、Ménière 典型發作已緩解 | HINTS 做不出來或不確定＋血管危險因子多 |

**出院前一定要看病人走路。**

## 相關筆記

- [[approach/hints-exam|HINTS plus 床邊實作（逐步操作與示意圖）]]
- [[approach/dizziness|頭暈 Approach to Dizziness（timing＋trigger 分型、問診清單、內科病因）]]
- [[emergency-medicine/neuro-emergencies/index|神經科急診總綱]]
- [[emergency-medicine/ed-survival/ed-2-chief-complaints|急診生存② 常見主訴（頭暈、HINTS 示範截圖）]]
- [[emergency-medicine/neuro-emergencies/ne-3-stroke-tia|③ Stroke 與 TIA]]、[[emergency-medicine/neuro-emergencies/ne-5-ataxia-gait|⑤ Ataxia 與步態異常]]

## 參考資料

- Goldman B, Johns P. Vertigo. In: *Tintinalli's Emergency Medicine*, 9th ed. McGraw-Hill; 2020. Ch 170（Young 上傳的章節 PDF）
- Edlow JA, et al. Guidelines for reasonable and appropriate care in the emergency department 3 (GRACE-3): acute dizziness and vertigo in the emergency department. *Acad Emerg Med* 2023;30:442–486
- Kattah JC, et al. HINTS to diagnose stroke in the acute vestibular syndrome. *Stroke* 2009;40:3504–3510
- Newman-Toker DE, et al. HINTS outperforms ABCD2 to screen for stroke in acute continuous vertigo and dizziness. *Acad Emerg Med* 2013;20:986–996
- Bhattacharyya N, et al. Clinical practice guideline: benign paroxysmal positional vertigo (update). *Otolaryngol Head Neck Surg* 2017;156(3 Suppl):S1–S47
