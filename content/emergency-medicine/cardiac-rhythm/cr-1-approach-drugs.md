---
title: 心律不整①初步評估、藥物與電
aliases:
  - 心律不整初步評估
  - Tintinalli Table 18-2
  - Vagal maneuvers
  - Modified Valsalva
tags:
  - 急診
  - 心臟科
  - 心律不整
  - Tintinalli
---

> [!abstract] 一句話重點
> - 每個病人先做同一套：**病史、用藥、身體檢查、monitor、12-lead ECG**
> - **不穩定**的定義只有兩種情況：心律正在**傷害灌流**，或它**即將惡化成 cardiac arrest**
> - 治療的大原則：**穩定用藥、不穩定用電**；有時候該治的是背後的病，不是心律
> - **QRS 的寬度**告訴你問題在心臟的哪一層，也決定選什麼藥
> - 慢的：**atropine** 只對 sinus、junctional、AV node 層級有效；其他靠 **pacing**
> - 快的窄 QRS：**vagal maneuver → adenosine**；modified Valsalva 比傳統做法有效
> - 快的寬 QRS：**procainamide 是原書的首選**，amiodarone、lidocaine 效果較差

名詞（AV node blocker、aberrancy、capture 等）見 [[emergency-medicine/cardiac-rhythm/index#📖 先認識這些名詞|專區首頁的名詞表]]。

## 穩定的病人：先把這些事做完

1. **主訴**：palpitations、lightheadedness、fatigue、weakness
2. **缺血症狀**：chest pain、nausea、dyspnea。心律不整本身可以造成缺血
3. **用藥史**要問到這些：
   - 處方藥，尤其是**最近新開的或剛加量的**
   - 草藥、毒品
   - 含咖啡因的飲料
4. **Hyperthyroidism** 的症狀
5. **家族史**：猝死、syncope；本人有沒有器質性心臟病。這兩類人發生心律不整與併發症的風險比較高
6. **Monitor＋12-lead ECG**，在 monitor、列印的 rhythm strip 或 ECG 上判讀節律

> [!warning] Pitfall
> 心跳快的急診病人，==panic 或 anxiety 是排除診斷==。先把器質性原因找過一遍。

## 不穩定的病人：定義與第一步

「不穩定」指的是下面兩件事之一：

1. 心律不整正在**影響灌流、威脅器官功能**
2. 這個心律**有可能惡化成 cardiac arrest**

| 不穩定的指標（Table 18-1） | 說明 |
| --- | --- |
| **Hypotension** | 例如 SBP < 90 mm Hg |
| 全身灌流不足 | 四肢冰冷、尿少 |
| **意識改變** | |
| **Chest pain** | 冠狀動脈灌流不足造成；通常有 ST 變化當證據 |
| **Dyspnea** | Pulmonary edema 造成；通常有 rales 或 SpO2 下降 |
| **心室率極快** | 成人 > 220–240/min：常造成嚴重低灌流，也容易變成惡性心室心律不整 |

第一步：**IV、monitor、ECG**，同時準備藥物或電擊。

> [!tip] Pearl：relative bradycardia
> 休克的病人心跳應該很快。如果一個休克病人的心跳只有 65/min 這種「正常偏低」的數字，那就是**相對性的 bradycardia**，有些病人需要針對心律治療。

## Bradydysrhythmia 的處置原則

細節與各種 block 的 ECG 見 [[emergency-medicine/cardiac-rhythm/cr-2-brady-av-block|② Bradydysrhythmia 與 AV block]]。這裡只講通則。

**什麼時候需要緊急處理**，只有兩種情況：

1. 心跳 < 50–60/min，**而且**有低血壓或低灌流 → 邊急救邊找原因
2. Bradycardia 來自 **AV node 以下**傳導系統的結構性疾病 → 不一定要馬上治療，但要密切監測、**pacing 隨時可用**，同時安排後續

**三類藥的機轉**，知道機轉就知道什麼時候沒用：

| 藥 | 怎麼作用 | 所以 |
| --- | --- | --- |
| **Atropine** | 阻斷迷走神經 → SA node 放電變快、AV node 傳導變好 | 對 sinus bradycardia、junctional rhythm 有效；對 idioventricular rhythm、Mobitz II、complete block **沒什麼用**（也沒什麼害處） |
| **β-agonist**（dopamine、epinephrine） | 加快心跳、加強收縮、也改善 AV node 與以下的傳導 | 有效，但可能誘發缺血與 ectopy |
| **Glucagon** | 不經過 β-receptor 就能加快心跳、加強收縮 | 主要用在 **β-blocker 或 CCB 過量** |

藥物的效果不穩定。除非反應完整而且病因是暫時的，否則==藥物只是接到 pacing 之前的橋==。

### Pacing 的四個步驟

有症狀的急性病人用 **transcutaneous pacing** 最快。Transvenous pacing 需要經驗、時間與設備。

不管哪一種 pacing，都照這四步：

1. **確認 electrical capture**：每個 pacer spike 後面都跟著 QRS
2. **確認 mechanical capture**：摸得到和 paced beat 同步的 **pulse**，而且灌流持續改善
3. **調整 pacing rate**
4. **找出能持續 capture 的輸出能量**

如果 bradycardia 是毒物造成的，針對病因的治療也有效：hyperkalemia、CCB、β-blocker、digitalis 中毒各有解法。

## Tachydysrhythmia 的處置原則

### 分類：四格

<div class="orig-fig" data-src="急診醫學/rhythm-originals/figure-18-01.png" data-label="Figure 18-1（tachycardia 分類）"></div>

| | 規則 | 不規則 |
| --- | --- | --- |
| **窄 QRS** | Sinus tachycardia、atrial tachycardia、**AVNRT**、**AVRT**、junctional tachycardia、**atrial flutter** | **Atrial fibrillation**、**MAT**、atrial flutter with variable block |
| **寬 QRS** | **Ventricular tachycardia**、antidromic AVRT、任何 SVT with aberrancy | **Polymorphic VT**、任何不規則的 SVT with aberrancy |

表格依原書 Figure 18-1 的內容重新整理。

**窄 QRS** 代表衝動從 AV node 或以上來。**寬 QRS** 通常代表起源在心室，但 SVT 也可以變寬，原因有四個：

1. 本來就有的 bundle branch block
2. 心跳快才出現的 rate-related block
3. Pre-excitation（WPW）
4. Toxic-metabolic（hyperkalemia、sodium channel blocker）

### 治療的大方向

- **穩定 → IV 藥物；不穩定 → 電擊**
- 有些情況該治的是背後的病，而不是心律本身：**sinus tachycardia 與 MAT 都是治療病因**
- 多數病人的基本支持：IV fluid bolus 補充血管內容積，需要時給氧

## Vagal maneuver：怎麼做才有效

原理：提高迷走神經張力 → AV node 傳導變慢 → 打斷經過 AV node 的 reentry。**越早做越容易成功**，適用於 PSVT 與 WPW 的窄 QRS tachycardia。讓病人在 release phase 躺平，效果更好。

| 做法（Table 18-3） | 步驟 |
| --- | --- |
| **Carotid sinus massage** | 先聽有沒有 bruit，**有 bruit 的那一側不能按**｜一次只按一邊｜按 **20 秒以內** |
| **Valsalva maneuver** | 病人平躺，或頭胸抬高 45°｜閉氣、對著關閉的聲門用力，同時縮緊腹肌｜盡量撐久，最好 **> 10–20 秒**｜迷走張力上升發生在**放鬆的那一刻** |
| **Modified Valsalva maneuver** | ① 病人半坐，頭胸抬高 45°｜② 對著 **10 mL 空針**吹氣，用力到能推動活塞，持續 **15 秒**｜③ 馬上**放平**，同時由別人把**雙腿被動抬高 45°**，維持 **15 秒**｜④ 腿放下，再平躺 **45 秒** |
| **Diving reflex** | 嬰兒比成人有效｜把裝了冰塊和水的袋子放在臉上 **15–30 秒** |

> [!tip] Pearl
> ==Modified Valsalva 轉律的成功率比傳統 Valsalva 高==，而且不需要任何藥。對穩定的 PSVT，這是第一步。

## AV node blocker：adenosine、β-blocker、CCB

### Adenosine

- 作用極短但很強，能暫時完全擋住 AV node。只要 AV node 是迴路的一部分，就能打斷 reentry
- 給法：**6 mg rapid IV push**；1–2 分鐘後還在 → **12 mg**；仍在 → 可再給一次 12 mg

> [!warning] Pitfall
> 給完 adenosine 之後 AV node 短暫被擋住、**幾秒後 SVT 又回來**，這==不算治療失敗==，只是藥效太短。處理方式是再給一次較高劑量（12 mg）。

### β-blocker 與 CCB 怎麼選

兩類藥都減慢 AV node 傳導：可以讓一部分 reentrant SVT 轉律，也可以讓 AF、flutter 的心室率慢下來。

| 藥 | 特性 | 適合的情境 |
| --- | --- | --- |
| **Esmolol** | IV、作用時間短 | 只需要短暫擋住 AV node（例如幫 PSVT 轉律），或病人不太穩、想要**隨時可以調整或停掉** |
| **Metoprolol** | 作用較長 | 比較穩定的病人，典型用途是 AF 的 rate control |
| **Verapamil** | CCB | 讓 reentrant SVT 轉律；也能控制心室率，但**比較容易低血壓** |
| **Diltiazem** | CCB，較不會低血壓 | 原書建議的 **rate control 用 CCB** |

藥物無效，或病人不穩定 → **synchronized cardioversion**。

## Wide-complex tachycardia 的用藥原則

- 穩定的病人可用：**procainamide、amiodarone、lidocaine、magnesium**
- **==Procainamide 是原書認為穩定病人的首選==**；amiodarone 與 lidocaine 效果較差
- **Magnesium** 用在 QT 延長相關的 tachycardia，例如 torsades de pointes
- 有血行動力不穩、myocardial ischemia，或藥物失敗 → **電擊**

細節見 [[emergency-medicine/cardiac-rhythm/cr-4-wide-tachy|④ Wide-complex tachycardia]]。

> [!info] 🆕 新版指引（ESC 2022 心室心律不整；AHA 2025）
> - 穩定的 sustained monomorphic VT：**麻醉風險低時，電擊是 Class I**；用藥的話有結構性心臟病 → **procainamide（IIa）**，不明 → amiodarone（IIb）
> - **不明的寬 QRS 不可以給 verapamil**（Class III）
> - Adenosine 只能用在**規則且 monomorphic** 的寬 QRS
> - 許多醫院沒有 IV procainamide：實務上就是 **amiodarone 或直接電擊**
> - 出處與細節見 [[cardiology/ventricular-arrhythmia-esc-2022/index|ESC 2022 VA]]、[[cardiology/resuscitation-aha-2025/cpr25-2-adult-als|AHA 2025 成人 ALS]]

## Table 18-2：成人心律不整用藥

<div class="orig-fig" data-src="急診醫學/rhythm-originals/table-18-02.png" data-label="Table 18-2（Drug Treatment for Cardiac Dysrhythmias in Adults）"></div>

### 讓心跳變快的藥（bradydysrhythmia）

| 藥 | 劑量 | 注意 |
| --- | --- | --- |
| **Atropine** | **0.5–1 mg IV push**，每 3–5 分鐘可重複，直到心率達標或總量 **3 mg**（原書；已更新，見下方 🆕） | 對 sinus 與較高位的 AV node 疾病最有效 |
| **Dopamine** | IV 滴注 **2–20 µg/kg/min**，依心率調整（原書；已更新，見下方 🆕） | 可能誘發 myocardial ischemia 與 ectopy |
| **Epinephrine** | IV 滴注 **2–10 µg/min**，依心率調整 | 可能誘發 myocardial ischemia 與 ectopy |
| **Glucagon** | **3–10 mg IV**（1–2 分鐘給完）→ 持續滴注 **1–5 mg/h** | 用在 β-blocker、CCB 過量的心毒性｜人體證據有限｜常因 nausea、vomiting 受限｜滴注中可能 tachyphylaxis |

> [!info] 🆕 新版指引（AHA 2025 Adult Bradyarrhythmia With a Pulse Algorithm）
> - **Atropine 每次 1 mg IV**，每 3–5 分鐘重複，**最多 3 mg**
> - Atropine 無效 → transcutaneous pacing，和／或 **dopamine 5–20 µg/kg/min** 或 **epinephrine 2–10 µg/min**
> - 持續不穩定、藥物無效 → **temporary transvenous pacing** 合理（2025 新增）

### 擋住 AV node 的藥

| 藥 | 劑量 | 用途 |
| --- | --- | --- |
| **Adenosine** | **6 mg rapid IV push**；1–2 分鐘後仍在 → **12 mg**；可再重複一次 | 終止經過 AV node 的窄 QRS reentrant tachycardia |
| **Verapamil** | **5–10 mg IV**（2–3 分鐘）；15 分鐘後仍在 → 可再給 **10 mg** | 終止窄 QRS reentrant tachycardia；降低 AF、flutter 的心室率 |
| **Diltiazem** | **15–20 mg IV**（2 分鐘）→ 滴注 **5–10 mg/h**；15 分鐘後反應不足可再 **20–30 mg** | 同上 |
| **Esmolol** | **500 µg/kg IV**（1 分鐘）→ 滴注 **50 µg/kg/min** 起，依心率調整 | 同上 |
| **Metoprolol** | **2.5–5 mg IV**，每 2–5 分鐘一次；10–15 分鐘內總量**最多 15 mg** | 同上 |
| **Propranolol** | **1–3 mg IV**（1 分鐘）；每 2–5 分鐘可重複，總量最多 **5 mg** | 同上 |

### 終止 tachydysrhythmia 的藥

| 藥 | 劑量 | 注意 |
| --- | --- | --- |
| **Procainamide** | 起始 **20–50 mg/min**，或每 5 分鐘 100 mg，給到下列任一項：心律被壓住、**低血壓**、**QRS 比原來寬 50%**、總量 **17 mg/kg**｜維持 **1–4 mg/min** | 用在寬 QRS tachycardia 與新發 AF｜新發 AF 轉律的中位時間約 1 小時｜AMI、LV 功能差要小心｜起始用 **20 mg/min** 可減少副作用 |
| **Amiodarone** | 穩定病人：**150 mg 加入 D5W 100 mL，10 分鐘**給完 → **1 mg/min × 6 小時**｜復發可再給 150 mg（10 分鐘）｜**一天最多 2.2 g**｜VF 或 pulseless VT：**300 mg IV bolus**，可再給 150 mg | 用在寬 QRS tachycardia 與新發 AF｜**AMI 或 LV 功能差時優先**｜**懷孕禁用** |
| **Lidocaine** | Loading **50–100 mg**（2–3 分鐘）；5 分鐘後可重複，1 小時內最多 **300 mg**｜維持 **1–4 mg/min**（肝功能差或 CHF 從低劑量開始） | VT、VF 的第三線 |
| **Magnesium sulfate** | **2 g IV**（2 分鐘）→ 滴注 **1–2 g/h** | QT 延長的 torsades de pointes |
| **Ibutilide** | < 60 kg：**10 µg/kg IV**（10 分鐘）｜> 60 kg：**1 mg IV**（10 分鐘） | 新發 AF、flutter 轉律｜中位時間 20–30 分鐘 |
| **Flecainide** | < 70 kg：**200 mg PO**｜> 70 kg：**300 mg PO**｜或 2 mg/kg IV（10 分鐘） | 新發 AF、flutter 轉律｜中位時間最長到 4 小時｜**ACS、cardiomyopathy 避免** |
| **Propafenone** | < 70 kg：**450 mg PO**｜> 70 kg：**600 mg PO**｜或 2 mg/kg IV（10 分鐘） | 新發 AF、flutter 轉律｜中位時間 2 小時｜**ACS、cardiomyopathy、嚴重 COPD 避免** |
| **Vernakalant** | **3 mg/kg IV**（10 分鐘）；15 分鐘後仍在 → 可再給 **2 mg/kg**（10 分鐘） | 新發 AF、flutter 轉律｜中位時間 8–11 分鐘｜**低血壓、30 天內 ACS、嚴重 aortic stenosis、QT 延長避免** |

原書註：flecainide、propafenone、vernakalant 的 IV 劑型在美國沒有上市。各藥更完整的禁忌與交互作用見 [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-6-drug-cards|抗心律不整藥 drug cards]]。

## 電擊能量

| 節律 | 原書 | 🆕 AHA 2025 |
| --- | --- | --- |
| **Atrial fibrillation** | 150–200 J（原書；已更新） | Biphasic **起始至少 200 J**，失敗再加 |
| **Atrial flutter** | 可低到 25–50 J（原書；已更新） | 起始 200 J 可能合理 |
| VF、pulseless VT | 不同步電擊（defibrillation） | 依機型建議，不知道就用最大值 |

其他節律的能量與鎮靜，見 [[cardiology/resuscitation-aha-2025/cpr25-2-adult-als|AHA 2025 成人 ALS]]。

## 相關筆記

- [[emergency-medicine/cardiac-rhythm/index|心律不整急診（專區首頁）]]
- [[emergency-medicine/cardiac-rhythm/cr-2-brady-av-block|② Bradydysrhythmia 與 AV block]]
- [[emergency-medicine/cardiac-rhythm/cr-3-narrow-tachy|③ Ectopic beats 與 narrow-complex tachycardia]]
- [[emergency-medicine/cardiac-rhythm/cr-4-wide-tachy|④ Wide-complex tachycardia、VT、VF]]
- [[cardiology/antiarrhythmic-drugs-ehra-2025/index|抗心律不整藥 EHRA 2025]]
- [[emergency-medicine/cardiac-rhythm/cr-exam|🎯 心律不整急診考點]]

## 參考資料

- Brady WJ, Glass GF III. Cardiac Rhythm Disturbances. In: *Tintinalli's Emergency Medicine: A Comprehensive Study Guide*. 9th ed. McGraw-Hill; 2020: Chapter 18（General Considerations；Table 18-1、18-2、18-3；Figure 18-1）.
- 🆕 American Heart Association. 2025 Adult Bradyarrhythmia With a Pulse Algorithm；Adult Tachyarrhythmia With a Pulse Algorithm（見 [[cardiology/resuscitation-aha-2025/cpr25-2-adult-als|站上整理]]）.
- 🆕 Zeppenfeld K, et al. 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death. *Eur Heart J*. 2022（見 [[cardiology/ventricular-arrhythmia-esc-2022/index|站上整理]]）.
