---
title: 抗心律不整藥實戰 Antiarrhythmic Drugs（EHRA 2025 Practical Compendium）
aliases:
  - 抗心律不整藥
  - Antiarrhythmic drugs
  - AAD
  - AADs
  - EHRA AAD compendium
  - Practical compendium of antiarrhythmic drugs
  - 抗心律不整藥怎麼用
cssclasses:
  - hide-listing
tags:
  - 心臟科
  - 心律不整
  - 藥物
  - 指引圖表
---

> [!abstract] 一句話重點
> - **選藥三問**：打 node 還是打心肌？心室有沒有 dysfunction 或 scar？有沒有 NYHA III–IV？
>   - ==有 SHD → 不用 Class I==；==NYHA III–IV → 幾乎只剩 amiodarone==
> - **AF 先過抗凝門檻**：==≥ 24 h 或不確定 → 抗凝 3 週或 TEE 後才轉律==；轉律後一律 ≥ 4 週；藥物轉律（含 amiodarone）和電擊規則相同
> - **AF 轉律**
>   - ≤ 7 天、心臟好 → vernakalant 或 Class Ic；HF → IV amiodarone（慢）；不穩定 → 電擊
>   - \> 7 天 → 藥物效果差，電擊較有效
> - **AF 預防**：沒有 SHD → Class Ic 或 dronedarone；LVEF > 40% 的 SHD → dronedarone；==LVEF ≤ 40% → amiodarone==
> - **穩定 VT（SHD 或不明）**：電擊，或 ==procainamide 優於 amiodarone==；嚴重 HF、急性 MI、末期腎病 → amiodarone
> - **TdP**：停藥、Mg、補電解質、isoprenaline 或 pacing；不是 amiodarone
> - **三個招牌陷阱**
>   - Class Ic → ==1:1 傳導的 AFL==，看起來像 VT
>   - Class III（sotalol、dofetilide）→ ==轉律後心跳變慢時 QT 最長==
>   - Pre-excited AF → ==所有 AV node blocker 與 IV amiodarone 都不能給==
> - **安全數字**：Class Ic 的 QRS 變寬 > 25%、QTc > 500 ms（amiodarone 可到 550 ms）→ 減量或停藥
> - **除了 beta-blocker，沒有 AAD 降低 VT 病人的總死亡**

本系列依 **Practical compendium of antiarrhythmic drugs: a clinical consensus statement of the EHRA of the ESC**（*Europace* 2025）整理。原文 91 頁、21 個 Table、21 個 Figure，內容以「臨床怎麼用」為主。這裡沒有照原文順序逐表整理，而是分成三層：

| 層次 | 讀法 | 分篇 |
| --- | --- | --- |
| **第一層 核心決策** | 要讀熟：病人在眼前時怎麼選藥 | ① 選藥總綱｜② AF、AFL、SVT｜③ VT、PVC、PVT／VF |
| **第二層 安全使用** | 不能出錯：怎麼開始、追什麼、出事怎麼辦 | ④ 起始、監測、pro-arrhythmia 與毒性｜⑤ 交互作用與併用 |
| **第三層 查詢卡** | 不用背：要用時再查 | ⑥ Drug cards｜⑦ 特殊族群 |

> [!info] 這份文件的性質
> 它是 consensus statement，建議強度用「advised／may be appropriate／not advised」，沒有 Class I／IIa 等級。選藥建議多半引用 2019 ESC SVT、2022 ESC VA、2024 ESC AF 指引。劑量是歐洲常見的市售劑型與用法，==實際開立以院內處方集與仿單為準==；vernakalant、IV flecainide、dofetilide、quinidine 等藥各國供應不同。

> [!tip] 原圖
> 各篇的表格、流程圖下方都有「📷 原圖」區塊（Table 1–21、Figure 1–21 全部都有，含 ECG 範例圖）。原圖存在私人資料庫，只有設定過權杖的瀏覽器看得到。<a class="of-settings-link" href="javascript:void 0">🔑 原圖設定</a>

## 🌳 值班決策流程：ECG 四格 → 劃掉不能用的 → 給藥 → 盯

<div class="oncall">
<div class="oc-start">眼前是 <b>tachyarrhythmia</b>｜① <b>不穩定</b>（低血壓、意識改變、胸痛、肺水腫）→ <b>同步電擊</b>，不等藥｜② 穩定 → 印 <b>12-lead ECG</b>，只看兩件事：<b>QRS 寬或窄</b>、<b>規則或不規則</b></div>

<div class="oc-check">
<div><b>⏱ 給藥前 60 秒：可逆原因</b><br/>K、Mg、缺氧、缺血、sepsis、volume、甲狀腺、catecholamine 劑量｜很多時候心律不整是結果</div>
<div><b>💊 現在用什麼藥</b><br/>延長 QT 的藥（haloperidol、quinolone、macrolide…）、<b>Class Ic</b>、digoxin、beta-blocker、CCB｜剛給過 IV beta-blocker 就不再給 IV verapamil</div>
<div><b>🫀 心臟底子</b><br/><b>LVEF、MI 或 scar、HF 分級</b>｜baseline 的 <b>QRS、QTc</b>｜有沒有 pre-excitation、pacemaker／ICD</div>
</div>

<div class="oc-time four">
<div class="oc-tt">⏱ ECG 四格：看到什麼 → 先想到 → 不能給 → 給什麼（劑量）</div>
<div class="oc-tr oc-th"><div>ECG</div><div>🧠 先想到</div><div>❌ 不能給</div><div>💊 給什麼</div></div>
<div class="oc-tr"><div class="oc-sit"><b>窄＋規則</b></div><div class="ac-now" data-l="🧠"><b>PSVT</b>（AVNRT、AVRT）｜心室率剛好 150 → <b>AFL 2:1</b>｜focal AT</div><div class="yes" data-l="❌">Adenosine：asthma／COPD｜IV verapamil：HFrEF、低血壓、剛用過 IV beta-blocker</div><div class="hep" data-l="💊">Vagal maneuver → <b>adenosine 6 → 12 → 18 mg</b> 快推（AV block 時 flutter wave 會現形）→ <b>verapamil 2.5–5 mg／2 分</b> 或 <b>diltiazem 0.25 mg/kg／2 分</b> 或 <b>esmolol 0.5 mg/kg／1 分</b></div></div>
<div class="oc-tr"><div class="oc-sit"><b>窄＋不規則</b></div><div class="ac-now" data-l="🧠"><b>AF</b>｜AFL 傳導比例不固定｜<b>MAT</b>（肺病、≥ 3 種 P wave）</div><div class="yes" data-l="❌"><b>LVEF ≤ 40% 不給 IV verapamil、diltiazem</b>｜MAT 不給 digoxin｜SHD 不給 Class Ic</div><div class="hep" data-l="💊"><b>Rate control</b>：LVEF &gt; 40% → esmolol／landiolol 或 diltiazem｜<b>LVEF ≤ 40%</b> → landiolol <b>1–10 µg/kg/min</b>、<b>digoxin 0.25–0.5 mg IV</b>｜不穩或 acute HF → <b>amiodarone</b>｜<b>抗凝門檻與要不要轉律見 3</b></div></div>
<div class="oc-tr"><div class="oc-sit"><b>寬＋規則</b></div><div class="ac-now" data-l="🧠"><b>先當 VT</b>（尤其有 MI、HF）｜正在吃 <b>flecainide／propafenone</b> → <b>AFL 1:1 傳導</b>＋aberrancy｜年輕、心臟正常、RBBB＋superior axis → fascicular VT</div><div class="yes" data-l="❌"><b>機轉不明時不給 verapamil、diltiazem</b>｜懷疑 SHD 不給 flecainide、sotalol</div><div class="hep" data-l="💊"><b>電擊是第一線</b>｜用藥：原文首選 procainamide；院內沒有、或嚴重 HF／急性 MI／ESRD → <b>amiodarone 150 mg／10 分</b>（或 300 mg／30 分）→ 900–1200 mg／24 h｜次選 <b>lidocaine 1–1.5 mg/kg</b> → 1–4 mg/min｜Class Ic flutter → IV beta-blocker、停 Class Ic｜fascicular VT → verapamil</div></div>
<div class="oc-tr"><div class="oc-sit"><b>寬＋不規則</b>，很快、QRS 寬度逐跳變</div><div class="ac-now" data-l="🧠"><b>Pre-excited AF</b>（WPW＋AF）</div><div class="yes" data-l="❌"><b>Adenosine、verapamil、diltiazem、beta-blocker、digoxin、IV amiodarone 全部不行</b>（衝動改走 accessory pathway → VF）</div><div class="hep" data-l="💊"><b>同步電擊</b>｜原文的藥物選項是 ibutilide、IV procainamide（院內沒有就直接電擊）｜之後 ablation</div></div>
<div class="oc-tr"><div class="oc-sit"><b>寬＋不規則</b>，polymorphic，<b>QT 長</b></div><div class="ac-now" data-l="🧠"><b>TdP</b>｜pause 後發作、剛轉回 sinus、低 K、延長 QT 的藥</div><div class="yes" data-l="❌"><b>Amiodarone、sotalol、procainamide</b>（再延長 QT）</div><div class="hep" data-l="💊">停藥｜<b>Mg 1–2 g／5 分</b> → 0.5–1 g/h｜矯正 K、Mg、Ca｜仍反覆 → <b>isoproterenol 2–20 µg/min</b> 或 pacing 約 90 bpm｜sustained → 去顫</div></div>
<div class="oc-tr"><div class="oc-sit"><b>寬＋不規則</b>，polymorphic，<b>QT 正常</b></div><div class="ac-now" data-l="🧠"><b>缺血</b>到被排除為止｜Brugada、ERS、CPVT 較少見</div><div class="yes" data-l="❌">ACS、CPVT 不給 isoproterenol</div><div class="hep" data-l="💊"><b>再灌流</b>｜IV beta-blocker、<b>amiodarone</b>｜add-on lidocaine｜矯正 K、Mg｜Brugada／ERS 的 storm → isoproterenol</div></div>
<div class="oc-tf">VF、無脈搏 VT → CPR＋去顫，見 <a class="internal" href="/cardiology/resuscitation-aha-2025/cpr25-2-adult-als">2025 AHA 成人 ALS</a>｜機轉不明但穩定的規則寬 QRS，原文容許先試 vagal maneuver 與 adenosine（診斷兼治療），前提是 RR 規則</div>
</div>

<div class="oc-q"><span class="oc-n">1</span><div><span class="oc-qt">先劃掉不能用的藥</span><small>不用想「該選哪個」，先看<b>這個病人哪些藥被排除</b>，剩下的通常只有一兩個</small></div></div>
<div class="oc-rx">
<div class="oc-rxh">✂️ 排除表：有這個條件 → 劃掉這些藥</div>
<div class="oc-rr"><div class="oc-k k-r">HF</div><div class="oc-if"><b>LVEF ≤ 40%</b> 或 NYHA III–IV</div><div class="oc-drug">❌ IV verapamil、diltiazem、<b>Class Ic</b>、dronedarone、vernakalant、sotalol（LVEF 很低時）｜<b>剩 amiodarone、beta-blocker、digoxin</b></div></div>
<div class="oc-rr"><div class="oc-k k-r">MI</div><div class="oc-if">陳舊 MI、LV scar、明顯 LVH</div><div class="oc-drug">❌ <b>flecainide、propafenone</b>（CAST）</div></div>
<div class="oc-rr"><div class="oc-k k-o">QT</div><div class="oc-if"><b>QTc 延長</b>、K &lt; 4.0、bradycardia</div><div class="oc-drug">❌ <b>sotalol</b>、Class Ia、ibutilide｜amiodarone 可用但要盯（容許到 550 ms）</div></div>
<div class="oc-rr"><div class="oc-k k-o">QRS</div><div class="oc-if">Baseline QRS &gt; 120 ms、BBB、Brugada</div><div class="oc-drug">❌ <b>Class Ic</b></div></div>
<div class="oc-rr"><div class="oc-k k-a">δ</div><div class="oc-if">Pre-excitation 合併 AF</div><div class="oc-drug">❌ 所有 AV node blocker、IV amiodarone</div></div>
<div class="oc-rr"><div class="oc-k k-a">AV</div><div class="oc-if">Sick sinus、2–3 度 AV block（沒有 pacemaker）</div><div class="oc-drug">❌ beta-blocker、verapamil、diltiazem、digoxin、amiodarone、sotalol、Class Ic</div></div>
<div class="oc-rr"><div class="oc-k k-g">腎</div><div class="oc-if">CrCl &lt; 50</div><div class="oc-drug">❌ <b>sotalol</b>｜flecainide：GFR &lt; 35 減量或不用｜digoxin 減量、追濃度｜amiodarone、propafenone 不用調</div></div>
<div class="oc-rr"><div class="oc-k k-g">BP</div><div class="oc-if">SBP &lt; 90</div><div class="oc-drug">❌ verapamil、diltiazem、vernakalant｜amiodarone、procainamide 會再降血壓 → 放慢速度或直接電擊</div></div>
<div class="oc-rr"><div class="oc-k k-b">肺</div><div class="oc-if">Asthma、嚴重 COPD</div><div class="oc-drug">❌ adenosine、non-selective beta-blocker｜propafenone 相對禁忌</div></div>
</div>

<div class="oc-q"><span class="oc-n">2</span><div><span class="oc-qt">劑量與輸注時盯什麼</span><small>所有 IV AAD 都要<b>連續 ECG＋定時量血壓</b>，人留在旁邊</small></div></div>
<div class="oc-rx">
<div class="oc-rxh">💉 IV 劑量條（原文 Table 2；實際以院內處方集與仿單為準）</div>
<div class="oc-rr"><div class="oc-k k-r">Ami</div><div class="oc-if"><b>Amiodarone</b></div><div class="oc-drug"><b>150 mg／10 分</b> 或 300 mg／30 分 → <b>900–1200 mg／24 h</b>（上限 2200 mg/day）｜D5W 稀釋、≤ 2 mg/mL、走 CVC｜盯<b>血壓、心跳</b>｜轉律慢，前幾小時主要是 rate control</div></div>
<div class="oc-rr"><div class="oc-k k-o">Lid</div><div class="oc-if"><b>Lidocaine</b></div><div class="oc-drug"><b>1–1.5 mg/kg</b>（約 100 mg）；5–10 分後可再 0.5–0.75 mg/kg；總量 ≤ 3 mg/kg → <b>1–4 mg/min</b>｜盯<b>意識、顫抖、抽搐</b>｜HF、肝差、老人、併用 beta-blocker 或 amiodarone 要減量</div></div>
<div class="oc-rr"><div class="oc-k k-a">Ade</div><div class="oc-if"><b>Adenosine</b></div><div class="oc-drug"><b>6 → 12 → 18 mg</b> 快推｜一定邊推邊錄 ECG｜可能誘發 AF</div></div>
<div class="oc-rr"><div class="oc-k k-b">BB</div><div class="oc-if"><b>Esmolol／landiolol</b></div><div class="oc-drug">Esmolol <b>0.5 mg/kg／1 分</b> → 0.05–0.2 mg/kg/min｜Landiolol 0.1 mg/kg／1 分（穩定才給 bolus）→ <b>10–40 µg/kg/min</b>；<b>LV dysfunction 用 1–10</b>｜盯血壓、心跳</div></div>
<div class="oc-rr"><div class="oc-k k-b">CCB</div><div class="oc-if"><b>Verapamil／diltiazem</b></div><div class="oc-drug">Verapamil <b>2.5–5 mg／2 分</b>，15 分後可再 5–10 mg｜Diltiazem <b>0.25 mg/kg／2 分</b>，需要時再 0.35 mg/kg → 5–15 mg/h｜盯血壓</div></div>
<div class="oc-rr"><div class="oc-k k-g">Dig</div><div class="oc-if"><b>Digoxin</b></div><div class="oc-drug"><b>0.25–0.5 mg IV</b>，之後追加（≤ 1.5 mg/day）｜起效慢、交感張力高時效果差｜看 K、腎功能</div></div>
<div class="oc-rr"><div class="oc-k k-g">Mg</div><div class="oc-if"><b>Magnesium</b></div><div class="oc-drug"><b>1–2 g／5 分</b> → 0.5–1 g/h</div></div>
<div class="oc-rr"><div class="oc-k k-a">Iso</div><div class="oc-if"><b>Isoproterenol</b></div><div class="oc-drug"><b>2–20 µg/min</b>（channelopathy storm 0.5–10）｜把心跳拉快來縮短 QT｜ACS、HCM、CPVT 不用</div></div>
<div class="oc-rf">口服 pill-in-the-pocket：propafenone <b>600 mg</b>（&lt; 70 kg：450 mg）或 flecainide <b>300 mg</b>（&lt; 70 kg：200 mg）｜吃藥前 0.5–1 小時先給 beta-blocker 或 CCB｜第一次要在醫院觀察</div>
</div>

<div class="oc-q"><span class="oc-n">3</span><div><span class="oc-qt">AF：先過抗凝門檻，再決定電擊、用藥，還是只控制心跳</span><small><b>兩個時鐘</b>：<b>24 小時</b>決定能不能直接轉律（抗凝）｜<b>7 天</b>決定藥還有沒有效</small></div></div>

<div class="oc-time">
<div class="oc-tt">⏱ 轉律 × 抗凝：電擊和藥物的規則完全一樣（栓塞風險來自「轉回 sinus」本身）</div>
<div class="oc-tr oc-th"><div>情境</div><div>💓 心律處置</div><div>💉 抗凝</div></div>
<div class="oc-tr"><div class="oc-sit"><b>不穩定</b>：休克、acute HF、缺血</div><div class="ac-now" data-l="💓"><b>緊急同步電擊</b>，不等抗凝、不等 TEE</div><div class="yes" data-l="💉">盡快開始（UFH 或 DOAC）；轉律後 <b>≥ 4 週</b></div></div>
<div class="oc-tr"><div class="oc-sit">穩定、<b>確定 &lt; 24 h</b></div><div class="ac-now" data-l="💓">Rate control；可直接轉律，或<b>觀察等它自己好</b></div><div class="yes" data-l="💉">先開始抗凝；轉律後 <b>≥ 4 週</b>（低風險可省略）</div></div>
<div class="oc-tr"><div class="oc-sit">穩定、<b>≥ 24 h 或不確定</b></div><div class="wait" data-l="💓"><b>先 rate control，不要直接轉律</b></div><div class="yes" data-l="💉">規律抗凝 <b>≥ 3 週</b>，或 <b>TEE</b> 排除血栓後才轉律；轉律後 <b>≥ 4 週</b></div></div>
<div class="oc-tr"><div class="oc-sit"><b>想用 amiodarone 控制心跳</b></div><div class="wait" data-l="💓">Amiodarone、Class Ic 都<b>可能把 AF 轉回來</b> → 給藥就等於嘗試藥物轉律</div><div class="yes" data-l="💉">≥ 24 h 或不確定、又沒抗凝 → <b>優先用不會轉律的藥</b>（beta-blocker、digoxin、CCB）；非用不可就同時開始抗凝</div></div>
<div class="oc-tr"><div class="oc-sit">之後<b>長期</b></div><div class="ac-now" data-l="💓">Rate 或 rhythm control（見下）</div><div class="yes" data-l="💉">依 <b>CHA₂DS₂-VA</b>，和 AF 類型、現在是不是 sinus <b>無關</b></div></div>
<div class="oc-tf">新發 AF 多數會自行恢復（24 h 內約 55–66%）→ 觀察等待的意義是「多數人不必轉律」，不是等完再直接電｜過了 24 h 還沒恢復，就掉到「≥ 24 h」那一列｜<b>轉律後 4 週的抗凝不看分數，0 分也要</b>｜先找誘因：sepsis、hypovolemia、hyperthyroidism、電解質、酒精、術後</div>
</div>

<div class="oc-rx">
<div class="oc-rxh">🧭 要轉律：電擊還是藥物？由上往下，第一個符合就用</div>
<div class="oc-rr"><div class="oc-k k-r">1</div><div class="oc-if"><b>不穩定</b>，或 <b>pre-excited AF</b></div><div class="oc-drug"><b>電擊</b>：不穩定時藥物太慢｜pre-excited AF 絕不用 AV node blocker</div></div>
<div class="oc-rr"><div class="oc-k k-o">2</div><div class="oc-if">Sick sinus、AV block、<b>QTc &gt; 500 ms</b></div><div class="oc-drug"><b>不做藥物轉律</b>；要轉就電擊，並備好 transcutaneous pacing</div></div>
<div class="oc-rr"><div class="oc-k k-o">3</div><div class="oc-if"><b>Atrial flutter</b></div><div class="oc-drug"><b>電擊</b>（成功率很高）｜Class Ic、vernakalant 無效，還會促成 1:1 傳導</div></div>
<div class="oc-rr"><div class="oc-k k-a">4</div><div class="oc-if"><b>SHD</b>：HFrEF、嚴重 LVH、CAD</div><div class="oc-drug">藥物只剩 <b>IV amiodarone</b>（常要數小時到一天）→ 想快就<b>電擊</b>；不急可先 amiodarone，順便當電擊前的預處理</div></div>
<div class="oc-rr"><div class="oc-k k-g">5</div><div class="oc-if">心臟正常、穩定、≤ 7 天</div><div class="oc-drug">口服 <b>propafenone 450–600 mg</b> 或 <b>flecainide 200–300 mg</b>（先給 AV node blocker）｜原文首選 vernakalant IV（院內未必有）｜成功後可評估 pill-in-the-pocket</div></div>
<div class="oc-rr"><div class="oc-k k-b">6</div><div class="oc-if">藥物失敗、&gt; 7 天、persistent AF</div><div class="oc-drug"><b>擇期電擊</b>｜事先給 flecainide、propafenone 或 amiodarone 可提高成功率、減少早期復發｜電擊後心跳變慢時量 QTc</div></div>
<div class="oc-rf">記法：「不穩、預激、flutter、心臟不好又想快 → 電；心臟正常、不想鎮靜 → 藥」｜Beta-blocker、digoxin、verapamil、diltiazem、sotalol <b>不會轉律</b></div>
</div>

<div class="oc-split three">
<div class="oc-box b"><span class="oc-ans">Rate control（每個人都要）</span><br/>目標休息心率 <b>&lt; 110</b>，仍有症狀再嚴格<br/>先處理誘因，心跳常會跟著下來<br/>LVEF &gt; 40% → beta-blocker 或 diltiazem、verapamil<br/><b>LVEF ≤ 40%</b> → beta-blocker、digoxin<br/>邊緣或很差 → IV amiodarone、landiolol、digoxin</div>
<div class="oc-box r"><span class="oc-ans">長期抗凝</span><br/><b>CHA₂DS₂-VA</b>（不算性別）：<b>≥ 2 分給 OAC</b>、1 分考慮、0 分不用<br/>優先 DOAC；機械瓣、中重度 MS 用 warfarin<br/>❌ Aspirin 不能代替｜❌ 轉回 sinus 或用了 AAD 就停抗凝<br/><b>AAD 會撞 DOAC</b>：dronedarone＋dabigatran、rivaroxaban 避免，edoxaban 減半；verapamil＋dabigatran 減量；amiodarone＋warfarin 減 25–40%</div>
<div class="oc-box a"><span class="oc-ans">長期要不要加 rhythm control</span><br/><b>偏向加</b>：rate control 後仍有症狀｜LVEF 下降、懷疑 tachycardiomyopathy｜診斷 ≤ 12 個月＋心血管風險<br/><b>偏向只控速</b>：症狀少、LA 很大、AF 很久<br/>選藥：心臟正常 → Class Ic 或 dronedarone｜LVEF &gt; 40% 的 SHD → dronedarone｜<b>LVEF ≤ 40% → amiodarone</b></div>
</div>

<div class="oc-q"><span class="oc-n">4</span><div><span class="oc-qt">會不會撞到現在吃的藥？</span><small>Amiodarone、dronedarone、verapamil、diltiazem 都是 <b>CYP3A4／P-gp 抑制劑</b></small></div></div>
<div class="oc-rx">
<div class="oc-rxh">💊 開 amiodarone 或 dronedarone 當天要檢查的藥</div>
<div class="oc-rr"><div class="oc-k k-r">1</div><div class="oc-if"><b>Warfarin</b></div><div class="oc-drug">Amiodarone：依劑量<b>減 25–40%</b>、追 INR</div></div>
<div class="oc-rr"><div class="oc-k k-o">2</div><div class="oc-if"><b>Digoxin</b></div><div class="oc-drug">Amiodarone：<b>減半</b>或避免、追濃度｜Dronedarone：<b>不可併用</b></div></div>
<div class="oc-rr"><div class="oc-k k-a">3</div><div class="oc-if"><b>DOAC</b></div><div class="oc-drug">Dronedarone：<b>dabigatran、rivaroxaban 避免</b>，edoxaban 減半｜Amiodarone：腎功能差時小心</div></div>
<div class="oc-rr"><div class="oc-k k-g">4</div><div class="oc-if"><b>Statin</b></div><div class="oc-drug">Simvastatin、lovastatin、atorvastatin 減量，或換 <b>rosuvastatin、pravastatin</b></div></div>
<div class="oc-rr"><div class="oc-k k-b">5</div><div class="oc-if"><b>會慢心跳、延長 QT 的藥</b></div><div class="oc-drug">Beta-blocker、CCB 調降｜延長 QT 的藥避免併用（crediblemeds.org）</div></div>
<div class="oc-rf">Lidocaine：併用 beta-blocker、amiodarone 要減量｜Flecainide、propafenone：避開 fluoxetine、paroxetine</div>
</div>

<div class="oc-q"><span class="oc-n">5</span><div><span class="oc-qt">給藥後：盯什麼、沒效怎麼辦、什麼時候找 CV？</span><small>Pro-arrhythmia <b>多半發生在剛開始用藥時</b>；<b>轉律成功後心跳變慢</b>是 QT 最長的時候</small></div></div>
<div class="oc-split three">
<div class="oc-box b"><span class="oc-ans">第一個小時</span><br/><b>血壓</b>（amiodarone、procainamide、CCB）<br/><b>QRS 變寬</b>、VT 變形（Class Ic、procainamide）<br/>轉律瞬間的<b>長 pause</b>（藏著的 sick sinus）<br/>轉回 sinus 後量一次 <b>QTc</b></div>
<div class="oc-box a"><span class="oc-ans">沒效</span><br/>不要一個接一個疊 AAD（作用相加、pro-arrhythmia）<br/>穩定 → 再確認診斷與可逆原因<br/>變不穩定 → <b>電擊</b><br/>VT 反覆 → amiodarone＋beta-blocker（優先 propranolol）</div>
<div class="oc-box r"><span class="oc-ans">找 CV／EP</span><br/>Sustained VT、<b>electrical storm</b>、ICD 一直電<br/><b>Pre-excited AF</b>、Class Ic flutter<br/>反覆 TdP 需要 pacing<br/>用藥後變成 incessant VT、QRS 或 QT 一路變長</div>
</div>

<div class="oc-q"><span class="oc-n">6</span><div><span class="oc-qt">要長期吃：之後追什麼？</span><small>詳細見 ④；住院還是門診開始也在 ④</small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">Class Ia、sotalol、dofetilide</span><br/><b>2 天內 ECG</b>，多數要住院開始<br/>QTc 維持 &lt; 500 ms<br/>K、Mg、creatinine</div>
<div class="oc-box a"><span class="oc-ans">Class Ic、dronedarone</span><br/><b>約 1 週內 ECG</b><br/>Class Ic：QRS、Brugada pattern；搭配 AV node blocker<br/>Dronedarone：隨餐、肝功能、有沒有變 permanent AF</div>
<div class="oc-box b"><span class="oc-ans">Amiodarone</span><br/>ECG：1–3 個月（steady state）<br/><b>TSH、肝功能每 6 個月</b><br/>CXR＋PFT、眼科每年<br/>約 6 週後檢討原本的 rate control 藥</div>
</div>

<div class="oc-foot">停藥或減量的訊號：Class Ic 的 <b>QRS 比 baseline 寬 &gt; 25%</b>｜<b>QTc &gt; 500 ms</b>（amiodarone 可容許到 550 ms）｜肝指數 &gt; 3 倍｜新出現的 sustained VT、incessant VT｜Brugada pattern｜吃 dronedarone 變成 permanent AF</div>
<div class="oc-note">依 EHRA 2025 Practical Compendium of AADs Table 2、3、6、7、8、15、20、Figure 10、11、14、Box 6–9、12、13 與 Section 4.3、5.2、5.5、5.8 內容自製。ECG 四格的入口、「給藥前 60 秒」與「找 CV／EP」是為值班整理的版面，不是原文的圖。以院內常備藥為主；procainamide、vernakalant、ibutilide 是原文首選但各院不一定有，以「原文首選」標示。<b>3</b> 的抗凝門檻、CHA₂DS₂-VA、rate control 目標與「電擊還是藥物」的選擇思維出自 2024 ESC AF 指引，沿用 <a class="internal" href="/cardiology/atrial-fibrillation/">AF 筆記</a>的整理；EHRA 這篇本身沒有重述抗凝規則</div>
</div>

## 📌 必看表：每個藥一句話

| 藥物 | 最典型的用途 | 最該記的一件事 |
| --- | --- | --- |
| **Amiodarone** | HF／SHD 的 AF 與 VT | 最有效也最毒；IV 轉律慢；撞 warfarin、digoxin、statin |
| **Dronedarone** | 非 permanent AF 的維持 | 隨餐；==permanent AF、失代償 HF、併用 digoxin 或 dabigatran 都不行== |
| **Flecainide／propafenone** | 沒有 SHD 的 AF、SVT、PVC | ==SHD 禁用==；搭配 AV node blocker 防 1:1 AFL；QRS 寬 > 25% 要停 |
| **Sotalol** | SHD 的 VT 預防（LVEF > 40%） | TdP；腎排除；K < 4、CrCl < 50 不用；多數要住院開始 |
| **Procainamide** | 穩定 monomorphic VT、pre-excited AF | 優於 amiodarone；嚴重 HF、急性 MI、ESRD 不用 |
| **Lidocaine** | 缺血的 PVT／VF | CNS 毒性；肝血流差、併用 beta-blocker 或 amiodarone 要減量 |
| **Adenosine** | PSVT | ECG 監測下給；pre-excited AF、asthma 不用 |
| **Vernakalant** | ≤ 7 天的 AF 轉律 | 約 11 分鐘；severe AS、近期 ACS、NYHA III–IV 禁用 |
| **Verapamil／diltiazem** | Rate control、fascicular VT | ==HFrEF、不明寬 QRS、pre-excited AF 不用== |
| **Digoxin** | HF 的 rate control | 只在休息時有效；濃度受很多藥影響 |
| **Nadolol／propranolol** | LQTS、CPVT、electrical storm | Non-selective 比 beta-1 selective 有效 |
| **Mexiletine** | LQT3 | 不延長 QT |
| **Quinidine** | Brugada、SQTS、ERS、idiopathic VF | TdP、腹瀉；很多地方買不到 |
| **Isoprenaline** | Acquired LQT、Brugada、ERS 的 storm | ==CPVT、ACS、HCM 不用== |

## 分篇筆記

<div class="af-cards">
<a class="af-card internal" href="/cardiology/antiarrhythmic-drugs-ehra-2025/aad25-1-selection">
<div class="af-num">①</div>
<div class="af-body"><div class="af-title">選藥總綱：分類、基質與作用位置</div><div class="af-desc"><b>ABC 架構</b>、簡化 Oxford 分類、<b>use dependence 與 reverse use dependence</b>、藥物動力學重點、<b>依基質選藥總圖</b>、各心律不整的首選藥、每個藥的典型用途與禁忌</div><div class="af-cover">第一層｜Table 1、3、4｜Figure 3、10｜Box 1–2</div></div>
</a>
<a class="af-card internal" href="/cardiology/antiarrhythmic-drugs-ehra-2025/aad25-2-atrial">
<div class="af-num">②</div>
<div class="af-body"><div class="af-title">AF、AFL、SVT 怎麼用藥</div><div class="af-desc"><b>AF 轉律流程與各藥優先順序</b>、<b>pill-in-the-pocket</b>、<b>AF 預防復發</b>、<b>Class Ic 的 1:1 AFL</b>、rate control、AFL、PSVT、<b>pre-excited AF</b>、病房實戰 4 例</div><div class="af-cover">第一層｜Table 6｜Figure 6、11、14｜Box 3–7</div></div>
</a>
<a class="af-card internal" href="/cardiology/antiarrhythmic-drugs-ehra-2025/aad25-3-ventricular">
<div class="af-num">③</div>
<div class="af-body"><div class="af-title">VT、PVC、PVT／VF 怎麼用藥</div><div class="af-desc"><b>穩定 VT：procainamide 還是 amiodarone</b>、輸注時的 ECG 變化、idiopathic VT 與隱藏的 SHD、<b>polymorphic VT 分流</b>、<b>PVC／VT 預防</b>、ICD 病人、<b>channelopathy 選藥</b>、病房實戰 4 例</div><div class="af-cover">第一層｜Table 5、7｜Figure 12、15、21｜Box 5、8、18</div></div>
</a>
<a class="af-card internal" href="/cardiology/antiarrhythmic-drugs-ehra-2025/aad25-4-safety">
<div class="af-num">④</div>
<div class="af-body"><div class="af-title">起始、監測、pro-arrhythmia 與毒性</div><div class="af-desc"><b>住院還是門診開始</b>、IV 輸注盯什麼、<b>追蹤檢查與停藥門檻</b>、各藥的 pro-arrhythmia、<b>TdP 危險因子與處置</b>、<b>amiodarone 甲狀腺與肺毒性</b>、過量處置、各藥禁忌</div><div class="af-cover">第二層｜Table 8–13｜Figure 13、17、18｜Box 9–14</div></div>
</a>
<a class="af-card internal" href="/cardiology/antiarrhythmic-drugs-ehra-2025/aad25-5-interactions">
<div class="af-num">⑤</div>
<div class="af-body"><div class="af-title">交互作用、併用與換藥</div><div class="af-desc"><b>CYP 與 P-gp 重點</b>、每個 AAD 最常撞到的藥、<b>AAD 與 warfarin、DOAC</b>、食物與草藥、<b>可以併用與要避免的組合</b>、換藥原則、病房實戰 3 例</div><div class="af-cover">第二層｜Table 14–16、20｜Box 15</div></div>
</a>
<a class="af-card internal" href="/cardiology/antiarrhythmic-drugs-ehra-2025/aad25-6-drug-cards">
<div class="af-num">⑥</div>
<div class="af-body"><div class="af-title">Drug cards：常用藥速查</div><div class="af-desc"><b>急性期 IV 劑量一覽</b>；amiodarone、lidocaine、procainamide、adenosine、esmolol／landiolol、beta-blocker、CCB、digoxin、vernakalant、Class Ic、sotalol、dronedarone、mexiletine、quinidine 等；<b>腎肝調整一覽</b></div><div class="af-cover">第三層｜Table 2、4、19</div></div>
</a>
<a class="af-card internal" href="/cardiology/antiarrhythmic-drugs-ehra-2025/aad25-7-special-populations">
<div class="af-num">⑦</div>
<div class="af-body"><div class="af-title">特殊族群</div><div class="af-desc"><b>HFrEF、HFpEF</b>、<b>老人（含 Beers criteria）</b>、<b>懷孕與哺乳</b>、腎肝功能不全、兒童、先天性心臟病、運動員、<b>pacemaker／ICD、ablation 後、電擊</b></div><div class="af-cover">第三層｜Table 17–19、21｜Box 16–18</div></div>
</a>
<a class="af-card internal" href="/cardiology/antiarrhythmic-drugs-ehra-2025/aad25-exam">
<div class="af-num">⑧</div>
<div class="af-body"><div class="af-title">內專考點</div><div class="af-desc">21 題、20 張卡：<b>adenosine 與 SVT</b>、<b>pre-excited AF</b>、<b>HF 只剩 amiodarone</b>、fascicular VT、lidocaine、TdP、<b>amiodarone 甲狀腺與肺毒性</b>、<b>digoxin 實證與中毒</b>、CCB 過量；附 2 題模擬題</div><div class="af-cover">SVT-WPW、VT-SCD、HF、Cardiac-Pharmacology 等標籤</div></div>
</a>
</div>

## 依主題找 Table 與 Figure

右邊圓圈數字是所在的分篇。原文的 ECG 範例圖（Figure 4–9、13、15–20）以文字整理重點、沒有重繪，但各段下方都放了原圖。

### 分類與選藥總綱

- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-1-selection#先把藥分對類（Table 1 依內容重新整理）|Table 1]]：簡化的 Oxford 分類　<span class="af-where">①</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-1-selection#藥物動力學：只記臨床會用到的（Figure 3 依內容重新整理）|Figure 3]]：吸收、堆積、排除　<span class="af-where">①</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-1-selection#選藥總綱：先看基質與作用位置（Figure 10 依內容重新繪製）|Figure 10]]：依基質與作用位置選藥　<span class="af-where">①</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-1-selection#一張表看完：各種心律不整的首選藥（Table 3 依內容重新整理）|Table 3]]：各心律不整的首選與次選　<span class="af-where">①</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-1-selection#每個藥「最典型的用途」與「最該記的禁忌」（Table 4 依內容重新整理）|Table 4]]：典型適應症與禁忌　<span class="af-where">①</span>

### 心房心律不整

- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-2-atrial#選藥流程（Figure 14 依內容重新繪製）|Figure 14]]：AF 終止選藥　<span class="af-where">②</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-2-atrial#各藥的優先順序（Table 6 依內容重新整理）|Table 6]]：AF 終止各藥優先順序　<span class="af-where">②</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-2-atrial#Pill-in-the-pocket（PITP）|Box 6–7]]：PITP 劑量與條件　<span class="af-where">②</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-2-atrial#選藥流程（Figure 11 依內容重新繪製）|Figure 11]]：AF、AFL 預防選藥　<span class="af-where">②</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-2-atrial#Class Ic 最重要的併發症：1:1 傳導的 AFL（Figure 6 依內容整理）|Figure 6]]：Class Ic flutter 與 1:1 傳導　<span class="af-where">②</span>

### 心室心律不整

- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-3-ventricular#輸注 AAD 時 ECG 會怎麼變（Table 7 依內容重新整理）|Table 7]]：VT 終止時的 ECG 變化　<span class="af-where">③</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-3-ventricular#選藥流程（Figure 12 依內容重新繪製）|Figure 12]]：PVC／VT 預防選藥　<span class="af-where">③</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-3-ventricular#PVC 與 idiopathic VT：哪些藥有效（Table 5 依內容重新整理）|Table 5]]：PVC 與 idiopathic VT 各藥效果　<span class="af-where">③</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-3-ventricular#Channelopathy 的藥物選擇（Figure 21 依內容重新繪製）|Figure 21]]：Channelopathy 選藥　<span class="af-where">③</span>

### 起始、監測與毒性

- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-4-safety#住院還是門診開始（Table 9、Box 10–11 依內容重新整理）|Table 9]]：住院或門診開始　<span class="af-where">④</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-4-safety#追蹤檢查（Table 8 依內容重新整理）|Table 8]]：baseline 與追蹤檢查　<span class="af-where">④</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-4-safety#各藥的風險與型態（Table 10 依內容重新整理）|Table 10–11]]：pro-arrhythmia 風險、對 sinus node 的影響　<span class="af-where">④</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-4-safety#Torsades de pointes|Box 12–13]]：TdP 危險因子、ECG 警訊與處置　<span class="af-where">④</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-4-safety#各藥最有代表性的副作用（Table 12 依內容重新整理）|Table 12]]：副作用　<span class="af-where">④</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-4-safety#Amiodarone 與甲狀腺|Table 13]]：AIT 1 與 AIT 2　<span class="af-where">④</span>

### 交互作用與併用

- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-5-interactions#CYP 與 P-gp：只記會撞到的（Table 14 依內容重新整理）|Table 14]]：CYP 與 P-gp　<span class="af-where">⑤</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-5-interactions#每個 AAD 最常撞到的藥（Table 15 依內容重新整理）|Table 15]]：主要藥物交互作用　<span class="af-where">⑤</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-5-interactions#AAD 與抗凝血藥（Table 20 依內容重新整理）|Table 20]]：AAD 與抗凝血藥　<span class="af-where">⑤</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-5-interactions#AAD 併用（Table 16 依內容重新整理）|Table 16]]：AAD 併用　<span class="af-where">⑤</span>

### 劑量與特殊族群

- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-6-drug-cards#急性期 IV 劑量一覽（Table 2 摘錄）|Table 2]]：劑量　<span class="af-where">⑥</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-6-drug-cards#腎、肝功能調整一覽（Table 19 依內容重新整理）|Table 19]]：腎肝功能調整　<span class="af-where">⑥</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-7-special-populations#各藥的安全性（Table 17 依內容重新整理）|Table 17]]：懷孕與哺乳　<span class="af-where">⑦</span>
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-7-special-populations#Pacemaker 與 ICD（Table 21、Box 18 依內容重新整理）|Table 21]]：pacing threshold、DFT、電擊　<span class="af-where">⑦</span>

## 🎯 內專考點

抗心律不整藥的考古題（21 題、20 張卡）整理在 [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-exam|⑧ 內專考點]]：SVT 急性用藥、pre-excited AF、HF 選藥、VT 與 TdP、amiodarone 毒性、digoxin、CCB 與 beta-blocker 過量。

## 相關筆記

- [[emergency-medicine/cardiac-rhythm/index|心律不整急診（Tintinalli Ch 18）：值班流程、AV block、AF、寬 QRS、WPW]]
- [[cardiology/atrial-fibrillation/index|心房顫動 AF（ESC 2024）]]
- [[cardiology/ventricular-arrhythmia-esc-2022/index|心室心律不整與猝死預防（ESC 2022）]]
- [[cardiology/resuscitation-aha-2025/index|心肺復甦與急救 CPR & ECC（2025 AHA）]]
- [[cardiology/heart-failure-esc-2026/index|心衰竭 HF（ESC 2026）]]
- [[critical-care/ccu-orientation/ccu-6-arrhythmia|CCU orientation：心律不整]]

## 參考資料

- Merino JL, Tamargo J, Blomström-Lundqvist C, Boriani G, Crijns HJGM, Dobrev D, et al. Practical compendium of antiarrhythmic drugs: a clinical consensus statement of the European Heart Rhythm Association of the European Society of Cardiology. *Europace* 2025;27:euaf076. doi:10.1093/europace/euaf076（Young 上傳的 PDF）
