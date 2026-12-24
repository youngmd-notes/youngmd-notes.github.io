---
title: 心律不整急診 Cardiac Rhythm Disturbances
aliases:
  - 心律不整急診
  - 急診心律不整
  - Cardiac rhythm disturbances
  - Dysrhythmia
  - Tintinalli Ch 18
tags:
  - 急診
  - 心臟科
  - 心律不整
  - 值班
  - Tintinalli
cssclasses:
  - hide-listing
---

> [!abstract] 今晚上線前記住 8 句話
> 1. 看到心律不整先問一件事：**==病人穩不穩定==**。不穩定（SBP < 90、意識改變、缺血性 chest pain、pulmonary edema、灌流差）的 tachycardia 就**電**，不穩定的 bradycardia 就 **atropine → pacing**
> 2. Tachycardia 只看兩件事就能分成四格：**QRS 窄或寬**、**規則或不規則**
> 3. **窄＋規則** → vagal maneuver → **adenosine 6 mg → 12 mg → 12 mg**；心室率剛好 150 先想 atrial flutter 2:1
> 4. **窄＋不規則** → 幾乎都是 AF → **rate control（diltiazem 或 β-blocker）**；sepsis、PE、低血容這類病人的快 AF 是「complex AF」，==先治病因，不要急著壓心跳==
> 5. **寬＋規則 ＝ VT，直到證明不是**；給藥前先想兩個不是心律不整藥能治的原因：**==hyperkalemia、sodium channel blocker 中毒==**
> 6. **寬＋不規則＋非常快** → pre-excited AF（WPW＋AF）：**==adenosine、CCB、β-blocker、digoxin 全部不能給==** → procainamide 或電擊
> 7. Bradycardia 要不要急救看兩點：**有沒有低灌流**、**block 在不在 AV node 以下**（Mobitz II、寬 QRS 的 complete block）→ 後者即使現在穩定也要**先貼好 pacing pads**
> 8. Syncope 或 palpitations 的年輕人，ECG 一定要找四樣：**delta wave、Brugada pattern、QTc、epsilon wave**

> [!info] 這個專區怎麼用
> - **值班時只看這一頁**：先看下面的名詞表，再照「🚪 第一步」的流程走
> - 想知道為什麼、查完整劑量、看 ECG 長相 → 點最下面的分篇（Tintinalli 9th ed Ch 18 整章整理）
> - 每篇的 ECG 都有兩種圖：**自製示意圖**（公開）與**原書 ECG**（私人原圖，只有登入後看得到）
> - 🆕＝原書（2020）之後已被新版指引更新的地方，更新內容取自站上已整理的 [[cardiology/resuscitation-aha-2025/index|AHA 2025]]、[[cardiology/atrial-fibrillation/index|ESC 2024 AF]]、[[cardiology/ventricular-arrhythmia-esc-2022/index|ESC 2022 VA]]、[[cardiology/antiarrhythmic-drugs-ehra-2025/index|EHRA 2025 抗心律不整藥]]
> - 抗心律不整藥的禁忌、交互作用與給藥後監測，以 [[cardiology/antiarrhythmic-drugs-ehra-2025/index|抗心律不整藥專區]]為準

## 📖 先認識這些名詞

這個專區反覆出現下面的詞，先在這裡一次講清楚。

### 節律的分類

| 名詞 | 全名 | 白話 |
| --- | --- | --- |
| **Dysrhythmia** | 與 arrhythmia 同義 | 心律不整。原書用 dysrhythmia，這裡兩個詞混用 |
| **Bradydysrhythmia** | | 心室率 **< 60/min**。再分成「心房心室一起慢」的 bradycardia，和「心室比心房慢」的 AV block |
| **Tachydysrhythmia** | | 心室率 **> 100/min** |
| **Narrow-complex** | Narrow QRS complex tachycardia | QRS 窄，代表衝動從 AV node 以上來、走正常傳導系統下去 |
| **Wide-complex**（**WCT**） | Wide QRS complex tachycardia | QRS 寬。原書用 **> 100 ms**，AHA 流程用 ≥ 120 ms（3 小格） |
| **SVT** | Supraventricular tachycardia | 起源在 AV node 或以上的 tachycardia 總稱 |
| **PSVT** | Paroxysmal supraventricular tachycardia | 突然開始、突然結束的規則窄 QRS tachycardia；八成以上是 AVNRT |
| **AVNRT** | AV nodal reentrant tachycardia | 迴路整個在 **AV node 裡面**打轉 |
| **AVRT** | AV reentrant（reciprocating）tachycardia | 迴路經過 **AV node＋一條旁路**（accessory pathway）；WPW 病人的 PSVT |
| **MAT** | Multifocal atrial tachycardia | 心房至少 3 個點輪流發號施令，P 有 3 種以上長相、不規則 |
| **VT** | Ventricular tachycardia | 連續 3 跳以上、> 100/min、起源在心室 |
| **NSVT** | Nonsustained VT | 短短幾跳就自己停的 VT |
| **Monomorphic／polymorphic** | | 每一跳 QRS 長得一樣／每一跳都不一樣 |
| **TdP** | Torsades de pointes | Polymorphic VT 的一種，發生在 **QT 延長**的背景上 |
| **VF** | Ventricular fibrillation | 心室亂顫，沒有 cardiac output |

### 傳導與 ECG 用語

| 名詞 | 白話 |
| --- | --- |
| **Aberrancy**（aberrant conduction） | 衝動是從上面來的，但往下傳時遇到 bundle branch block，所以 QRS 變寬。「SVT with aberrancy」看起來像 VT |
| **Pre-excitation** | 心房的衝動經過旁路**提早**激動一部分心室，ECG 上出現 **delta wave** |
| **WPW** | Wolff-Parkinson-White syndrome：pre-excitation＋發作過 tachycardia |
| **Accessory pathway**（**AP**，旁路） | AV node 以外，另一條連接心房和心室的電路。它**沒有 AV node 的煞車功能** |
| **Orthodromic／antidromic** | AVRT 的兩種方向。Orthodromic：從 AV node 下去、旁路上來，QRS **窄**。Antidromic：旁路下去、AV node 上來，QRS **寬** |
| **AV node blocker** | 會減慢 AV node 傳導的藥：adenosine、verapamil、diltiazem、β-blocker、digoxin |
| **Nodal／infranodal block** | AV block 發生在 AV node 裡面（多半可逆、escape rhythm 穩定），或 AV node 以下的 His-Purkinje（多半是結構損壞、會突然惡化） |
| **Escape rhythm** | 上面的節律點沒訊號下來時，下面自己接手跳。Junctional escape 40–60/min、QRS 窄；ventricular escape < 40/min、QRS 寬 |
| **AV dissociation** | 心房和心室各跳各的，P 和 QRS 沒有固定關係 |
| **Capture beat／fusion beat** | VT 進行中，剛好有一個 sinus 衝動傳下來抓住心室（窄的 capture beat），或和 VT 的那一跳撞在一起（半寬的 fusion beat）。看到就支持 VT |
| **Concordance** | V1 到 V6 的 QRS 全部朝上或全部朝下 |
| **R-on-T** | PVC 剛好落在前一跳的 T wave 上，可能誘發 VT |
| **Compensatory pause** | PVC 之後比較長的停頓：前後兩個正常 P 的距離剛好是平常的 2 倍 |

### 治療用語

| 名詞 | 白話 |
| --- | --- |
| **Rate control** | 不管是什麼節律，先把**心室率**壓下來（用 AV node blocker） |
| **Rhythm control**（conversion） | 把節律**轉回 sinus**，用藥物或電擊 |
| **Synchronized cardioversion** | 同步電擊：機器對準 R wave 放電，用在**有 pulse** 的 tachycardia |
| **Defibrillation** | 不同步電擊，用在 VF 與 pulseless VT |
| **Vagal maneuver** | 刺激迷走神經來減慢 AV node：Valsalva、modified Valsalva、carotid sinus massage |
| **TCP／TVP** | Transcutaneous pacing（貼片經皮）／transvenous pacing（導線經靜脈） |
| **Electrical／mechanical capture** | Pacing 時，pacer spike 後面有跟 QRS 叫 electrical capture；同時**摸得到 pulse** 才是 mechanical capture |
| **Complex AF** | 原書用語：快 AF 合併一個正在進行的嚴重內科問題（sepsis、低血容、PE、alcohol withdrawal） |

## 🚪 第一步：每個心律不整病人都先過這一關

<div class="oncall">
<div class="oc-start">Monitor 上心跳太快或太慢、palpitations、syncope、頭暈、chest pain｜先做：<b>摸 pulse、量 BP、SpO2、IV、monitor、12-lead ECG</b>｜電擊器推到床邊</div>

<div class="oc-check">
<div><b>🚨 不穩定的指標（Table 18-1）</b><br/><b>SBP &lt; 90</b>｜全身灌流差｜<b>意識改變</b>｜缺血性 <b>chest pain</b>｜pulmonary edema 造成的 <b>dyspnea</b>｜心室率極快（<b>&gt; 220–240</b>）</div>
<div><b>🔎 一定要問的病史</b><br/>最近<b>新加的藥或加量</b>｜草藥、毒品、咖啡因｜hyperthyroidism 症狀｜<b>家族猝死或 syncope</b>｜已知心臟病｜洗腎、腎功能（<b>K</b>）</div>
<div><b>📋 12-lead 要回答的 4 題</b><br/>① 快還是慢｜② QRS <b>窄還是寬</b>｜③ <b>規則還是不規則</b>｜④ <b>P 在哪裡</b>、和 QRS 有沒有固定關係</div>
</div>

<div class="oc-q"><span class="oc-n">1</span><div><span class="oc-qt">穩不穩定？不穩定就用電</span><small>症狀要確定是「心律造成的」：sinus tachycardia 的休克病人要治的是休克，不是心跳</small></div></div>
<div class="oc-split">
<div class="oc-box r"><span class="oc-ans">不穩定的 tachycardia</span><br/><b>Synchronized cardioversion</b>，情況允許先給鎮靜止痛<br/>寬 QRS 不穩定 → <b>一律當 VT</b><br/>沒有 pulse → 走 <b>defibrillation＋CPR</b><br/>🆕 AHA 2025：AF 起始 <b>≥ 200 J</b>（biphasic）</div>
<div class="oc-box a"><span class="oc-ans">不穩定的 bradycardia</span><br/><b>Atropine</b>（原書 0.5–1 mg；🆕 AHA 2025：<b>1 mg IV q3–5 min，最多 3 mg</b>）<br/>無效 → <b>transcutaneous pacing</b>，或 <b>dopamine／epinephrine</b> 滴注<br/>同時找病因：<b>ACS、藥物、hyperkalemia、hypoxia</b></div>
</div>

<div class="oc-q"><span class="oc-n">2</span><div><span class="oc-qt">穩定的 tachycardia：QRS 寬度 × 規則性，分成四格</span><small>先當最危險的那個處理；每一格的細節在對應分篇</small></div></div>
<div class="oc-time">
<div class="oc-tt">🧭 四格：ECG 長相 → 最可能是什麼 → 第一步</div>
<div class="oc-tr oc-th"><div>ECG</div><div>🧠 最可能</div><div>✋ 第一步</div></div>
<div class="oc-tr"><div class="oc-sit"><b>窄＋規則</b></div><div class="ac-now" data-l="🧠">Sinus tachycardia｜<b>PSVT</b>（AVNRT、AVRT）｜<b>atrial flutter</b>（剛好 150）｜atrial tachycardia、junctional tachycardia</div><div class="yes" data-l="✋">Sinus → 治病因｜其他 → <b>vagal maneuver → adenosine 6 → 12 → 12 mg</b>｜沒轉回來 → 當 flutter 等，<b>rate control</b></div></div>
<div class="oc-tr"><div class="oc-sit"><b>窄＋不規則</b></div><div class="ac-now" data-l="🧠"><b>AF</b>｜MAT（≥ 3 種 P）｜flutter 合併 variable block</div><div class="yes" data-l="✋"><b>Rate control</b>：diltiazem 或 β-blocker｜治病因｜MAT 不用抗心律不整藥、電擊無效</div></div>
<div class="oc-tr"><div class="oc-sit"><b>寬＋規則</b></div><div class="ac-now" data-l="🧠"><b>VT</b>（到證明不是為止）｜SVT with aberrancy｜antidromic AVRT｜<b>hyperkalemia、Na channel blocker</b></div><div class="wait" data-l="✋"><b>Procainamide</b>（原書首選）或 <b>amiodarone</b>，備好電擊｜沒有 IV procainamide → amiodarone 或直接電擊｜❌ verapamil、diltiazem</div></div>
<div class="oc-tr"><div class="oc-sit"><b>寬＋不規則</b></div><div class="ac-now" data-l="🧠"><b>Pre-excited AF</b>（很快、QRS 寬度一直變）｜<b>TdP</b>（QT 長、扭轉）｜polymorphic VT｜AF with aberrancy</div><div class="wait" data-l="✋">Pre-excited AF → ❌ <b>所有 AV node blocker</b>，procainamide 或電擊｜TdP → <b>MgSO4 2 g IV</b>｜polymorphic VT → 準備電擊｜AF with aberrancy → 照窄＋不規則</div></div>
<div class="oc-tf">給藥前停 5 秒：寬 QRS 的病人是不是<b>洗腎、腎衰竭</b>（hyperkalemia → calcium）？是不是吃了 <b>TCA 等 sodium channel blocker</b>（→ sodium bicarbonate）？這兩種用抗心律不整藥沒用</div>
</div>

<div class="oc-q"><span class="oc-n">3</span><div><span class="oc-qt">穩定的 bradycardia：要不要處理看兩件事</span><small>80% 的 bradydysrhythmia 原因在傳導系統之外：ACS、藥物或過量、hypoxia</small></div></div>
<div class="oc-split three">
<div class="oc-box g"><span class="oc-ans">可以觀察</span><br/>Sinus bradycardia、junctional rhythm、<b>first-degree</b>、<b>Mobitz I</b><br/>沒有低灌流就不用急救<br/>但在 ACS 或藥物中毒時<b>新出現</b>，要當成惡化的前兆</div>
<div class="oc-box a"><span class="oc-ans">現在穩定也要準備</span><br/><b>Mobitz II</b>、2:1 block（分不出型別就當 type II）、<b>complete AV block</b><br/>→ <b>先貼 pacing pads</b>、monitor、收住院<br/>Atropine 對 infranodal block 多半無效</div>
<div class="oc-box r"><span class="oc-ans">有低灌流</span><br/>HR &lt; 50–60＋低血壓或灌流差<br/>→ atropine → TCP → dopamine／epinephrine<br/>β-blocker、CCB 過量 → <b>glucagon</b><br/>多數最後需要 transvenous pacing</div>
</div>

<div class="oc-q"><span class="oc-n">4</span><div><span class="oc-qt">常用藥一行版（原書 Table 18-2）</span><small>完整劑量、注意事項與 🆕 更新見分篇①</small></div></div>
<div class="oc-rx">
<div class="oc-rxh">💊 藥 → 用在哪 → 劑量</div>
<div class="oc-rr"><div class="oc-k k-b">Ado</div><div class="oc-if"><b>Adenosine</b>｜窄＋規則</div><div class="oc-drug"><b>6 mg rapid IV push</b> → 1–2 分鐘後 <b>12 mg</b> → 可再一次 12 mg</div></div>
<div class="oc-rr"><div class="oc-k k-g">CCB</div><div class="oc-if"><b>Diltiazem</b>｜AF／flutter rate control</div><div class="oc-drug"><b>15–20 mg IV</b>（2 分鐘）→ 5–10 mg/h｜15 分鐘後可再 20–30 mg｜HFrEF 避免</div></div>
<div class="oc-rr"><div class="oc-k k-g">BB</div><div class="oc-if"><b>Metoprolol／esmolol</b></div><div class="oc-drug">Metoprolol <b>2.5–5 mg IV</b> q2–5 min，最多 15 mg｜Esmolol <b>500 µg/kg</b>（1 分鐘）→ 50 µg/kg/min 起</div></div>
<div class="oc-rr"><div class="oc-k k-o">Amio</div><div class="oc-if"><b>Amiodarone</b>｜寬 QRS、AMI 或 LV 功能差時優先</div><div class="oc-drug"><b>150 mg in D5W 100 mL，10 分鐘</b> → 1 mg/min × 6 h｜一天最多 2.2 g｜懷孕禁用</div></div>
<div class="oc-rr"><div class="oc-k k-o">PA</div><div class="oc-if"><b>Procainamide</b>｜穩定 VT、pre-excited AF</div><div class="oc-drug"><b>20–50 mg/min</b> 到轉律、低血壓、QRS 變寬 50% 或總量 <b>17 mg/kg</b> → 1–4 mg/min</div></div>
<div class="oc-rr"><div class="oc-k k-a">Mg</div><div class="oc-if"><b>Magnesium sulfate</b>｜TdP</div><div class="oc-drug"><b>2 g IV（2 分鐘）</b> → 1–2 g/h</div></div>
<div class="oc-rr"><div class="oc-k k-r">Atr</div><div class="oc-if"><b>Atropine</b>｜sinus、junctional、nodal block</div><div class="oc-drug">原書 0.5–1 mg q3–5 min，最多 3 mg｜🆕 AHA 2025：每次 <b>1 mg</b></div></div>
<div class="oc-rf">絕對不要做：❌ 不明的寬 QRS 給 verapamil 或 diltiazem｜❌ pre-excited AF 給 AV node blocker｜❌ 用抗心律不整藥壓掉 accelerated idioventricular rhythm（可能變 asystole）｜❌ 急性期用藥壓 PVC</div>
</div>

<div class="oc-foot">一句話帶走：<b>先看穩不穩定</b>（不穩定：快的電、慢的 atropine 加 pacing）→ 快的分<b>窄寬 × 規則不規則</b>四格 → 慢的看<b>有沒有低灌流、block 在不在 AV node 以下</b> → 寬 QRS 給藥前先想 <b>K 和 sodium channel blocker</b></div>
<div class="oc-note">依 Tintinalli 9th ed Ch 18 的 Table 18-1、18-2 與 Figure 18-1、18-2、18-3 內容重新繪製；「12-lead 要回答的 4 題」與「給藥前停 5 秒」是為值班整理的版面，內容出自同章內文。🆕 部分取自站上已整理的 AHA 2025 流程</div>
</div>

<div class="orig-fig" data-src="急診醫學/rhythm-originals/figure-18-01.png,急診醫學/rhythm-originals/figure-18-02.png,急診醫學/rhythm-originals/figure-18-03.png" data-label="Figure 18-1、18-2、18-3（tachycardia 分類與處置流程）"></div>

## 🆕 這一章哪些地方已經被新版指引更新

原書是 2020 年版。下面是和現行指引不同、會影響值班決定的地方，各分篇的對應段落都有 🆕 框。

| 主題 | 原書（2020） | 🆕 現行 | 依據 |
| --- | --- | --- | --- |
| Atropine 劑量 | 0.5–1 mg，最多 3 mg | **1 mg** q3–5 min，最多 3 mg | AHA 2025 |
| Dopamine 滴注 | 2–20 µg/kg/min | **5–20 µg/kg/min** | AHA 2025 |
| AF 電擊能量 | 150–200 J | 起始**至少 200 J**（biphasic） | AHA 2025 |
| Atrial flutter 電擊能量 | 可低到 25–50 J | 起始 200 J 可能合理 | AHA 2025 |
| AF 可直接整流的時間 | < 48 小時 | **< 24 小時**；≥ 24 小時或不確定要先抗凝 3 週或 TEE | ESC 2024 |
| 整流後抗凝 | 依分數 | **所有人至少 4 週** | ESC 2024 |
| 中風風險分數 | CHADS₂、CHA₂DS₂-VASc | **CHA₂DS₂-VA**（不算性別）：≥ 2 分給 OAC、1 分考慮 | ESC 2024 |
| Pre-excited AF | 流程圖寫可考慮 amiodarone 或 procainamide | **IV amiodarone 也不能給**；用 procainamide 或 ibutilide，否則電擊 | ESC 2024、EHRA 2025 |
| 穩定的 monomorphic VT | 藥物第一線，procainamide 首選 | 麻醉風險低時**電擊是 Class I**；藥物 procainamide（IIa）、amiodarone（IIb） | ESC 2022 |
| 寬 QRS 用 adenosine | 已知 SVT with aberrancy 才給 | **規則且 monomorphic** 才可以用 | AHA 2025 |

## 分篇

<div class="af-cards">
<a class="af-card internal" href="/emergency-medicine/cardiac-rhythm/cr-1-approach-drugs">
<div class="af-num">①</div>
<div class="af-body"><div class="af-title">初步評估、藥物與電</div><div class="af-desc">穩定與不穩定的判斷、<b>Table 18-2 全部藥物劑量</b>、vagal maneuver 與 <b>modified Valsalva 怎麼做</b>、adenosine 的給法、β-blocker 與 CCB 怎麼選、pacing 四步驟</div><div class="af-cover">General considerations</div></div>
</a>
<a class="af-card internal" href="/emergency-medicine/cardiac-rhythm/cr-2-brady-av-block">
<div class="af-num">②</div>
<div class="af-body"><div class="af-title">Bradydysrhythmia 與 AV block</div><div class="af-desc">什麼時候要急救、junctional 與 idioventricular rhythm、<b>四種 AV block 的 ECG 與處置</b>、nodal 與 infranodal 的差別、誰要先貼 pacing pads</div><div class="af-cover">Bradydysrhythmias、AV blocks</div></div>
</a>
<a class="af-card internal" href="/emergency-medicine/cardiac-rhythm/cr-3-narrow-tachy">
<div class="af-num">③</div>
<div class="af-body"><div class="af-title">Ectopic beats 與 narrow-complex tachycardia</div><div class="af-desc">PAC、PVC、<b>AF 與 flutter 的急診處置</b>（rate control、整流、抗凝、誰可以回家）、complex AF、MAT、<b>PSVT</b></div><div class="af-cover">Ectopic beats、SVT</div></div>
</a>
<a class="af-card internal" href="/emergency-medicine/cardiac-rhythm/cr-4-wide-tachy">
<div class="af-num">④</div>
<div class="af-body"><div class="af-title">Wide-complex tachycardia、VT、VF</div><div class="af-desc">急診的寬 QRS 不只有 VT、<b>VT 對 SVT with aberrancy 的 ECG 線索</b>、Brugada／Vereckei／Pava 判讀法、穩定 VT 用藥、<b>torsades</b>、VF</div><div class="af-cover">Wide-complex tachycardias</div></div>
</a>
<a class="af-card internal" href="/emergency-medicine/cardiac-rhythm/cr-5-wpw-channelopathy">
<div class="af-num">⑤</div>
<div class="af-body"><div class="af-title">WPW 與會猝死的 ECG</div><div class="af-desc"><b>WPW 的三種 tachycardia 與禁忌用藥</b>、Brugada type 1 與 2、<b>long QT</b>（診斷分數、誘發因子）、short QT、ARVC 的 epsilon wave</div><div class="af-cover">Conduction and repolarization abnormalities</div></div>
</a>
<a class="af-card internal" href="/emergency-medicine/cardiac-rhythm/cr-exam">
<div class="af-num">🎯</div>
<div class="af-body"><div class="af-title">考點：急專與內專</div><div class="af-desc">急專 14 題重點卡：AF rate control、<b>WPW 的 AVRT</b>、VT 對 SVT、ICD 反覆電擊、digoxin 中毒、amiodarone、long QT、ARVC；內專相關考點的連結</div><div class="af-cover">考古題</div></div>
</a>
</div>

## 相關筆記

- [[cardiology/resuscitation-aha-2025/cpr25-2-adult-als|AHA 2025 成人 ALS]]（cardiac arrest、bradycardia、tachyarrhythmia algorithm）
- [[cardiology/antiarrhythmic-drugs-ehra-2025/index|抗心律不整藥 EHRA 2025]]（給藥前檢查、禁忌、交互作用、drug cards）
- [[cardiology/atrial-fibrillation/index|AF（ESC 2024）]]、[[cardiology/ventricular-arrhythmia-esc-2022/index|心室心律不整（ESC 2022）]]
- [[cardiology/syncope/index|暈厥 Syncope]]、[[approach/palpitations|心悸 Approach to Palpitations]]、[[approach/dizziness|頭暈 Approach to Dizziness]]
- [[emergency-medicine/ed-survival/index|急診生存]]

## 參考資料

- Brady WJ, Glass GF III. Cardiac Rhythm Disturbances. In: Tintinalli JE, Ma OJ, Yealy DM, et al, eds. *Tintinalli's Emergency Medicine: A Comprehensive Study Guide*. 9th ed. McGraw-Hill; 2020: Chapter 18.（Young 在對話中上傳的章節 PDF；原圖裁切存於私人參考資料庫 `急診醫學/rhythm-originals/`）
- 🆕 更新內容取自站上已整理並查證過的筆記：American Heart Association 2025 Adult Bradyarrhythmia／Tachyarrhythmia With a Pulse Algorithm；2024 ESC Guidelines for the management of atrial fibrillation；2022 ESC Guidelines for the management of patients with ventricular arrhythmias；EHRA 2025 Practical Compendium of Antiarrhythmic Drugs。
