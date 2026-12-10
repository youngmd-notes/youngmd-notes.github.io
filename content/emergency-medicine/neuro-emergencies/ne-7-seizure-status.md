---
title: ⑦Seizure 與 Status Epilepticus
aliases:
  - 急診抽搐
  - First seizure 急診
  - 急診 status epilepticus
tags:
  - 急診
  - 神經科
  - Tintinalli
---

> [!abstract] 一句話重點
> - Seizure 是**症狀**：先問「真的是 seizure 嗎」，再問「為什麼今天抽」
> - **多數 seizure 1–2 分鐘自己停，不需要給藥**；給了只會讓之後的意識評估變困難
> - **==抽 > 5 分鐘，或兩次之間沒恢復意識 ＝ status epilepticus==**：越晚治越難停
>   1. **Benzodiazepine**：lorazepam IV（首選）；沒有 IV → midazolam IM
>   2. **20 分鐘內**上第二線：fosphenytoin／phenytoin、levetiracetam、valproate（效果相當）
>   3. 兩種藥無效 ＝ **refractory** → 插管＋propofol 或 midazolam 輸注、EEG
> - **SE 中不做 LP**；懷疑感染就先給抗生素與 acyclovir
> - **第一次 unprovoked seizure**：恢復 baseline、檢查正常 → 可回家，**不必在急診開始 ASM**
> - 已知 epilepsy 再發：最常見原因是**沒吃藥**
> - 抽完 **30 分鐘沒醒** → nonconvulsive status，做 EEG

> [!info] 這篇和另一篇的分工
> SE 的完整時間軸、每個 ASM 的劑量與禁忌、院內 ICU 流程 → [[neurology/seizure-management|癲癇發作的臨床處置]]（依 NEJM 2021 與 JICS 2025）。這篇是 Tintinalli 的**急診第一線觀點**：鑑別、檢查、誰可以回家。兩邊劑量有出入時，以那一篇的指引版為準。

> [!tip] 💡 先抓主線：為什麼 5 分鐘是分界
> Seizure 是 glutamate（興奮）壓過 GABA（抑制）。抽超過 5 分鐘後：
> - 突觸上的 **GABA-A receptor 被內吞、數量減少** → **benzodiazepine 越來越沒效**
> - **NMDA receptor 增加** → 更容易持續放電（這也是 ketamine 在 refractory SE 有角色的原因）
> - Blood-brain barrier 破壞，K 與 albumin 進入腦組織，進一步興奮
> - 20 分鐘後：低血壓、缺氧、酸中毒、高體溫、低血糖、心律不整、肺水腫
>
> 所以 SE 的治療是和時間賽跑：**早給、給足劑量**。

## 定義與分類

<div class="orig-fig" data-src="急診醫學/neuro-originals/table-171-01.png" data-label="Table 171-1 Seizure 分類"></div>

| 名詞 | 意思 |
| --- | --- |
| Seizure | 腦神經元異常放電造成的一次發作 |
| Epilepsy | 腦本身 seizure threshold 低，**反覆 unprovoked** seizure；alcohol withdrawal、代謝異常造成的反覆發作不算 |
| Primary（idiopathic） | 找不到原因 |
| Secondary（provoked、reactive） | 有可辨認的原因 |
| **Status epilepticus** | 發作 **> 5 分鐘**，或 ≥ 2 次發作之間意識沒有恢復 |
| **Refractory SE** | 足量給了**兩種** ASM 仍持續；通常已超過 60 分鐘；約三成 SE 會走到這步 |

| 類型 | 特徵 |
| --- | --- |
| **Generalized tonic-clonic** | 突然僵直倒地（tonic）→ 對稱節律性抽動（clonic）；apnea、發紺、尿失禁；**60–90 秒**（旁人常高估）；之後 flaccid、深快呼吸、**postictal confusion** 數小時 |
| **Absence** | 幾秒鐘的恍神、不倒地、**沒有 postictal**；學齡兒童；成人類似發作多半是 complex partial，不要叫 absence |
| **Simple partial（focal aware）** | 意識不受影響；症狀定位：單側肢體 → 對側 motor cortex；視覺 → occipital；嗅味覺幻覺 → medial temporal |
| **Complex partial（focal impaired awareness）** | 意識受影響；多來自 temporal lobe；**automatism**（咂嘴、摸衣服、重複短句）、上腹部上升感、幻覺、恐懼、déjà vu；**常被當成精神科問題** |
| **Partial → secondary generalization** | 從局部擴散到全身（Jacksonian march）；**仍算 focal**，要找 structural lesion |

> [!tip] Pearl
> **Focal seizure 比較可能有 structural lesion**。成人新發 seizure 即使看起來是 generalized，也可能是擴散很快的 focal seizure。

## 病史與檢查

**先確定是不是 seizure**（問病人也問目擊者，請他們**描述動作**而不是下結論）：

| 像 seizure | 不像 |
| --- | --- |
| **突然**開始、突然結束 | 幾分鐘慢慢發生 |
| 1–2 分鐘 | 很久、時強時弱 |
| **想不起來**（simple partial 除外） | 過程記得清楚 |
| 無目的的動作 | 有目的、可被打斷 |
| **Postictal confusion、嗜睡** | 立刻清醒 |
| 舌頭**側邊**咬傷、尿失禁、肌肉痠痛 | — |

**已知 epilepsy**：這次和以前一樣嗎？誘因：**漏藥**、換藥或換廠牌、睡眠不足、劇烈活動、感染、電解質、酒精或藥物（使用或戒斷）。

**第一次**：之前有沒有不明原因受傷、夜間咬舌、尿床（沒被發現的 seizure）；頭部外傷（新或舊）；頭痛；**懷孕或剛生產**；癌症；抗凝劑；毒物；藥物與酒精。

**PE**：vital signs、**F/S**；找受傷（頭、頸椎、**舌頭**、牙齒、**posterior shoulder dislocation**、vertebral compression fracture）、aspiration；完整神經學檢查並**重複評估意識**。

- **Todd paralysis**：focal seizure 後的短暫單側無力，**48 小時內恢復**；仍要先排除 stroke 與 structural lesion

## Provoked seizure 的原因

<div class="orig-fig" data-src="急診醫學/neuro-originals/table-171-02.png" data-label="Table 171-2 Provoked seizure 的常見原因"></div>

| 類別 | 原因 |
| --- | --- |
| Structural | 外傷（新或舊）、ICH／SDH／EDH／SAH、AVM、aneurysm、腫瘤（原發或轉移）、退化性疾病、先天異常 |
| 感染 | Meningitis、encephalitis、abscess、neurocysticercosis |
| **代謝** | **Hypoglycemia**、hyperglycemia、**hyponatremia**、hypernatremia、hyperosmolar、uremia、hepatic failure、hypocalcemia、hypomagnesemia |
| **毒藥物** | Cocaine、lidocaine、antidepressant（TCA、bupropion）、theophylline、**isoniazid**、tramadol、*Gyromitra* 蕈類、hydrazine |
| 戒斷 | **Alcohol**、BZD、barbiturate |
| 產科 | **Eclampsia**（可發生到產後 8 週） |
| 其他 | Hypertensive encephalopathy、anoxic-ischemic injury |

## 鑑別診斷：seizure mimics

| Mimic | 區分 |
| --- | --- |
| **Syncope** | 前驅頭昏、冒汗、噁心、tunnel vision（cardiac syncope 可以沒有）；倒地後可以**短暫抽幾下、失禁、受傷**；**恢復很快、沒有 postictal** |
| **Psychogenic nonepileptic seizure（pseudoseizure）** | 情緒事件後、有旁人在時；**頭左右甩、骨盆挺動、四肢交替不同步**；會避開痛刺激；少失禁受傷；沒有 postictal；可應指令停止；**可以和真的 epilepsy 並存**；確診靠 video EEG |
| Hyperventilation | 漸進；喘、焦慮、口周麻 → carpopedal spasm |
| Movement disorder | Dystonia、chorea、myoclonus、tremor、tic；**意識清楚**、可暫時抑制 |
| Migraine aura | Scintillating scotoma、可有 hemiparesis；沒有抽動 |
| 其他 | TIA、narcolepsy／cataplexy、rigors、decerebrate posturing |

**抽血幫忙區分**：

- **Lactate**：真的 generalized seizure 後升高，**30 分鐘內恢復**
- **Prolactin**：發作後 15–60 分鐘內短暫升高
- 事件後 10–15 分鐘內 lactate、prolactin 都正常 → 真的 seizure 可能性低

## 檢查

| 情境 | 檢查 |
| --- | --- |
| **已知 epilepsy、單次典型發作、已恢復** | **Glucose＋相關 ASM 濃度**就夠 |
| **第一次或病史不清** | Glucose、電解質（Na、Ca、Mg）、BUN/Cr、lactate、**pregnancy test**、tox screen；視情況 ASM 濃度、CBC、LFT、ECG |
| **CT** | **第一次 seizure、型態改變**、任何懷疑急性顱內病變（外傷、抗凝劑、癌症、免疫低下、發燒、focal deficit、持續頭痛或意識不清、focal onset、> 40 歲）；**即使已找到代謝原因，有疑慮仍要照** |
| MRI | 門診追蹤：新發 seizure 約四分之一 MRI 有病灶，focal onset 高達 53% |
| **LP** | **發燒、免疫低下**、懷疑 SAH 而 CT 正常 |
| **EEG** | 急診少用；**持續不明原因意識改變（NCSE）**、插管用了肌鬆之後的 SE |

**ASM 濃度怎麼看**：

- 「治療範圍」只是參考；有效濃度是**控制住發作又沒有副作用**的那個濃度
- **濃度很低 → 沒吃藥**，是 breakthrough seizure 最常見的原因
- 濃度突然改變 → 順從性、換藥、吸收不良、交互作用

## 治療：沒有持續發作的病人

### 正在抽（還沒到 5 分鐘）

- **保護病人**：側躺、移開危險物、不要往嘴裡塞東西、抽吸與 airway 備著
- 發作當中通常無法也不需要 bag ventilation；停了再清 airway
- **不必給 IV ASM**，但要準備好：超過 5 分鐘就是 SE

### 已知 epilepsy

1. 找誘因並矯正
2. **濃度很低 → 補 loading dose**，再恢復或調整原本的藥
   - Phenytoin 口服 loading 要 **20 mg/kg 分三次、每 2–4 小時一次**，急診停留時間不夠 → 用 **IV**
   - **先驗濃度再 loading**，避免中毒
   - 沒有濃度可驗的藥（**levetiracetam、lacosamide**）漏藥 → 在急診補一次平常的劑量
3. 濃度足夠、單次發作、頻率在病人平常範圍內 → 不必特別處理
4. 沒有誘因的 breakthrough → 與原本的醫師討論調藥，**1–3 天內回診**
5. 出院條件：vital signs 正常、意識回到 baseline、有可靠的人陪

### 第一次 unprovoked seizure

- **不建議住院、不建議在急診開始 ASM**，前提是：
  - 已回到神經學 baseline
  - 神經學檢查正常
  - 沒有急慢性共病
  - 檢查（含 noncontrast CT）正常
  - 意識正常
- 復發風險主要看**原因與 EEG** → 門診做 EEG、MRI 再決定
- 若要開始治療：單一藥物，與神經科討論；成人新發 seizure 可選 valproate、lamotrigine、topiramate、levetiracetam、oxcarbazepine（選藥更新見 [[neurology/seizure-management|癲癇發作的臨床處置]]：🆕 valproate 不新開給育齡女性與 < 55 歲）
- **Provoked seizure** → 通常住院治療原因

### 出院衛教

- **不開車**（直到神經科評估；依當地法規）
- 不游泳、不泡澡（改淋浴）、不爬高、不操作危險機械
- 規律睡眠、不喝酒
- 寫在病歷上

## Status epilepticus

**常見原因**：ASM 濃度不足、舊的神經學病灶（CNS 感染後、外傷後、舊 stroke）、**急性 stroke**、缺氧、代謝異常、酒精或藥物（中毒或戒斷）。

**預後差**：延誤診斷或治療、**nonconvulsive**、> 60 歲、沒有 seizure 病史（代表有急性原因）。

### Nonconvulsive status epilepticus（NCSE）

- 昏迷或波動性意識改變、混亂，**沒有明顯抽動**
- 線索：generalized seizure 後 **postictal 太久**；細微動作（**眼皮或嘴角抽動、眨眼、眼球偏向一側、nystagmus**）；原因不明的 stupor
- 診斷：**EEG**

### 處置

<div class="orig-fig" data-src="急診醫學/neuro-originals/figure-171-01.png" data-label="Figure 171-1 Active seizure 與 SE 的處置流程"></div>

**目標：盡快，且在到院 30 分鐘內控制住。**

| 階段 | 做什麼 | 藥物（原書） |
| --- | --- | --- |
| **0–5 分鐘** | 保護病人、IV（大口徑）、monitor、SpO2、EtCO2、給氧、**F/S** | 低血糖 → glucose；輸液用 **N/S**（phenytoin 遇 glucose 會沉澱） |
| **5–10 分鐘：established SE** | **Benzodiazepine** | **Lorazepam IV**：一次 2–4 mg，總量到 0.1 mg/kg｜或 **Diazepam IV** 5–10 mg（原圖 10–20 mg）｜沒有 IV：**midazolam IM**、rectal diazepam、buccal midazolam |
| **＋ 20 分鐘內** | **第二線 ASM（擇一）**；考慮插管 | **Fosphenytoin 20 PE/kg**，150 PE/min｜**Phenytoin 20 mg/kg**，50 mg/min｜**Levetiracetam 2000–4000 mg**（20–60 mg/kg）｜**Valproate 20–40 mg/kg**｜Lacosamide 200 mg 滴 15 分鐘 |
| **< 30 分鐘：refractory SE** | **插管**、neuro ICU、**continuous EEG** | **Propofol** 1 mg/kg → 1–10 mg/kg/h｜**Midazolam** 0.2 mg/kg → 0.05–0.4 mg/kg/h（內文；原圖寫到 2 mg/kg/h）｜**Phenobarbital 20 mg/kg**，50–75 mg/min｜**Ketamine** bolus 0.5–4.5 mg/kg，輸注到 5 mg/kg/h |

> [!info] 🆕 新版證據與指引
> - **ESETT（NEJM 2019）**：benzodiazepine 無效的 SE，**levetiracetam 60 mg/kg（max 4500 mg）、fosphenytoin 20 PE/kg（max 1500 mg PE）、valproate 40 mg/kg（max 3000 mg）** 三者停止發作的比例相同（約 45–47%），安全性相當。原書寫的「多中心試驗進行中」就是這個；結論是**三選一，依病人條件挑**，並且用 ESETT 的足量
> - **Benzodiazepine 給足量**：AES 2016 指引 lorazepam **0.1 mg/kg IV（一次最多 4 mg，可重複一次）**；midazolam **10 mg IM**（> 40 kg）；diazepam 0.15–0.2 mg/kg IV（一次最多 10 mg，可重複一次）。**劑量不足是最常見的錯誤**
> - 院內實作（含 propofol 上限、台灣沒有 fosphenytoin 時用 phenytoin）見 [[neurology/seizure-management|癲癇發作的臨床處置]]

### 各藥重點

| 藥 | 優點 | 注意 |
| --- | --- | --- |
| **Lorazepam** | 起效約 3 分鐘、**作用 12–24 小時**，復發少；比 phenytoin、phenobarbital 當第一線更有效 | 呼吸抑制、低血壓（合併酒精、opioid、其他鎮靜藥時更明顯） |
| **Diazepam** | 起效約 2 分鐘 | **作用只有 15–60 分鐘**（重新分布），一定要接第二線 |
| **Midazolam IM** | 沒有 IV 時最快（RAMPART：不劣於甚至優於 IV lorazepam） | — |
| **Fosphenytoin** | 水溶性 prodrug，可**快打**（150 PE/min）、可 IM、注射部位反應少 | 低血壓、心律不整同 phenytoin |
| **Phenytoin** | 普遍 | 溶劑含 propylene glycol → **心肌抑制、低血壓**；一般 ≤ 25 mg/min，SE 可到 **50 mg/min**；常需 > 1000 mg；**只配 N/S**、不可 IM；外滲壞死；**2° 或 3° AV block 禁用**；輸注中每 5–15 分鐘量血壓、接 monitor |
| **Levetiracetam** | 打得快、交互作用少、副作用少 | 腎功能調維持劑量；躁動 |
| **Valproate** | 有效 | **肝衰竭、pancreatitis** 警語；懷孕、肝病、粒線體疾病避免；原書提醒不要和 phenytoin 同時給（互相置換蛋白結合） |
| **Propofol** | 半衰期短、醒得快 | 低血壓；**propofol infusion syndrome**（高劑量、長時間） |
| **Midazolam 輸注** | 容易滴定 | 腎功能差時蓄積、醒得慢；tachyphylaxis |
| **Phenobarbital、pentobarbital** | 第三線 | 呼吸抑制、低血壓明顯；半衰期長 |
| **Ketamine** | NMDA antagonist，針對 refractory 階段的機轉；血壓較穩 | 證據多為回溯性 |

### 同時要做的事

- **插管**：用**短效肌鬆**（避免蓋住發作）；用過肌鬆後盡快上 **EEG**
- 抽血：glucose、電解質（Ca、Mg）、lactate、pregnancy test、tox、ASM 濃度
- 持續量體溫，高體溫 → 降溫
- Foley、NG
- 懷疑中毒 → 去污與解毒劑（**INH → pyridoxine**）
- **SE 中不做 LP**；懷疑 meningitis／encephalitis → **立刻給抗生素、acyclovir**
- CT 等發作控制後再做

## 特殊族群

| 族群 | 重點 |
| --- | --- |
| **HIV** | Mass lesion、toxoplasmosis、*Cryptococcus*、neurosyphilis、HIV encephalopathy、zoster、meningitis；CT 沒有 mass 且沒有 ICP 升高 → **LP**；仍無解 → contrast CT 或 MRI |
| **Neurocysticercosis** | *Taenia solium* 幼蟲；開發中國家 provoked seizure 最常見原因；影像：1–2 cm 薄壁囊腫＋1–3 mm mural nodule、ring enhancement、鈣化、hydrocephalus；多數單一 ASM 可控制；albendazole／praziquantel＋steroid 與感染科或神經科討論 |
| **懷孕** | 多數是原有 epilepsy；評估同一般人＋產科評估。**> 20 週＋高血壓、水腫、蛋白尿 → eclampsia → MgSO4**（比 diazepam、phenytoin 復發少 50% 以上），見 [[emergency-medicine/obgyn-emergencies/ob-5-after-20-weeks-peripartum\|婦產科急診⑤]] |
| **Alcohol** | 原因很多：漏藥、睡眠不足、頭部外傷、合併中毒、電解質、**withdrawal**（停酒後 6–48 小時）；**BZD 給到足夠控制 withdrawal 的量**，常需要很大劑量並逐步加；**第一次 seizure 的酗酒病人照一般 first seizure 檢查**（要照 CT） |

## Disposition

| 回家 | 住院 |
| --- | --- |
| 已知 epilepsy，典型發作、已恢復、誘因已處理 | SE、反覆發作 |
| 第一次 unprovoked，符合上述條件 | 意識沒有恢復 |
| | Provoked 且原因需要治療 |
| | 發燒、focal deficit、影像異常 |
| | 懷孕、沒有人照顧 |

## 相關筆記

- [[emergency-medicine/neuro-emergencies/index|神經科急診總綱]]、[[emergency-medicine/neuro-emergencies/ne-4-ams-coma|④ 意識改變與昏迷]]
- [[neurology/seizure-management|癲癇發作的臨床處置]]、[[critical-care/icu-seizures|ICU seizures]]
- [[cardiology/syncope/symptom-to-diagnosis/syncope-1-approach|暈厥：syncope vs seizure]]
- [[emergency-medicine/poisoning-general-management|中毒的一般處置（toxin-induced seizure）]]
- [[nephrology/hyponatremia|低血鈉]]

## 參考資料

- Kornegay J. Seizures and Status Epilepticus in Adults. In: *Tintinalli's Emergency Medicine*, 9th ed. McGraw-Hill; 2020. Ch 171（Young 上傳的章節 PDF）
- Kapur J, et al. Randomized trial of three anticonvulsant medications for status epilepticus (ESETT). *N Engl J Med* 2019;381:2103–2113
- Glauser T, et al. Evidence-based guideline: treatment of convulsive status epilepticus in children and adults. Report of the Guideline Committee of the American Epilepsy Society. *Epilepsy Curr* 2016;16:48–61
- Silbergleit R, et al. Intramuscular versus intravenous therapy for prehospital status epilepticus (RAMPART). *N Engl J Med* 2012;366:591–600
- 參考資料庫：`神經科/NEJM 2021 SEIZURE.pdf`、`神經科/The acute management of status epilepticus in adult patients.pdf`（已整理於 [[neurology/seizure-management|癲癇發作的臨床處置]]）
