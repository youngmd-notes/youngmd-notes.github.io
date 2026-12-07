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

## 🌳 值班決策流程：開 AAD 之前，照順序回答 5 個問題

<div class="oncall">
<div class="oc-start">眼前有一個 <b>tachyarrhythmia</b> 想用藥處理｜先問：<b>血壓、意識、灌流？</b>有沒有 <b>MI、HF、LVEF 多少</b>？<b>QTc、QRS、K、Mg、腎功能</b>？現在吃什麼藥？</div>

<div class="oc-time">
<div class="oc-tt">⏱ 先記住：哪一種心律不整 → 第一個想到什麼</div>
<div class="oc-tr oc-th"><div>情境</div><div>🩺 先做</div><div>💊 用藥</div></div>
<div class="oc-tr"><div class="oc-sit"><b>任何不穩定</b>的 tachyarrhythmia</div><div class="ac-now" data-l="🩺"><b>同步電擊</b>（VF、無脈搏 VT → CPR＋去顫）</div><div class="yes" data-l="💊">電擊後再找原因、決定用藥</div></div>
<div class="oc-tr"><div class="oc-sit">規則 <b>narrow QRS</b> tachycardia</div><div class="ac-now" data-l="🩺">Vagal maneuver</div><div class="yes" data-l="💊"><b>Adenosine 6 → 12 → 18 mg</b>｜失敗 → IV verapamil、diltiazem 或 beta-blocker</div></div>
<div class="oc-tr"><div class="oc-sit"><b>AF／AFL</b> 心跳快</div><div class="ac-now" data-l="🩺">找誘因；評估抗凝</div><div class="yes" data-l="💊">Rate control：<b>beta-blocker</b>｜LVEF ≤ 40% → beta-blocker、digoxin，<b>不給 IV CCB</b>｜不穩或 acute HF → IV amiodarone</div></div>
<div class="oc-tr"><div class="oc-sit"><b>AF 想轉律</b>（≤ 7 天）</div><div class="ac-now" data-l="🩺">先處理抗凝或排除 LA thrombus</div><div class="yes" data-l="💊">心臟好 → <b>vernakalant</b> 或 <b>flecainide／propafenone</b>｜HF → <b>IV amiodarone</b>（慢）</div></div>
<div class="oc-tr"><div class="oc-sit">穩定的 <b>monomorphic VT</b></div><div class="ac-now" data-l="🩺">12-lead ECG；電擊是第一線</div><div class="yes" data-l="💊"><b>Procainamide</b>｜嚴重 HF、急性 MI、ESRD、storm → <b>amiodarone</b>｜次選 lidocaine</div></div>
<div class="oc-tr"><div class="oc-sit"><b>Polymorphic VT</b>，QT 正常</div><div class="ac-now" data-l="🩺">先想<b>缺血</b> → 再灌流</div><div class="yes" data-l="💊">IV beta-blocker、<b>amiodarone</b>｜add-on lidocaine｜補 K、Mg</div></div>
<div class="oc-tr"><div class="oc-sit"><b>TdP</b>（QT 長）</div><div class="ac-now" data-l="🩺">停掉延長 QT 的藥</div><div class="yes" data-l="💊"><b>IV Mg 1–2 g</b>＋矯正 K、Mg、Ca｜仍反覆 → <b>isoprenaline 或 pacing</b></div></div>
<div class="oc-tf">❌ 不明寬 QRS 給 verapamil｜❌ pre-excited AF 給 adenosine、CCB、beta-blocker、digoxin、IV amiodarone｜❌ TdP 給 amiodarone、procainamide、sotalol｜❌ 有 SHD 給 flecainide、propafenone｜❌ HFrEF 給 IV verapamil、diltiazem</div>
</div>

<div class="oc-q"><span class="oc-n">1</span><div><span class="oc-qt">要打 node 還是打心肌？</span><small>Rate control、AV node 依賴的 SVT → <b>node</b>｜Rhythm control、VT → <b>心肌</b></small></div></div>
<div class="oc-split">
<div class="oc-box b"><span class="oc-ans">打 SA／AV node</span><br/><b>Class 0、II、IV、digoxin</b><br/>Ivabradine、beta-blocker、verapamil、diltiazem、digoxin、adenosine<br/>有心室 dysfunction → <b>拿掉 CCB</b></div>
<div class="oc-box r"><span class="oc-ans">打心房、心室肌</span><br/><b>Class I、III</b><br/>Flecainide、propafenone、procainamide、lidocaine<br/>Amiodarone、dronedarone、sotalol、dofetilide、vernakalant</div>
</div>

<div class="oc-q"><span class="oc-n">2</span><div><span class="oc-qt">心臟的基質如何？</span><small>決定<b>哪些藥被排除</b>：scar、LVEF、HF 分級</small></div></div>
<div class="oc-split three">
<div class="oc-box b"><span class="oc-ans">沒有 SHD</span><br/>Class Ic、Class III 都可<br/><b>Flecainide、propafenone</b>（搭配 AV node blocker）<br/>Dronedarone</div>
<div class="oc-box a"><span class="oc-ans">SHD、LVEF &gt; 40%</span><br/><b>不用 Class I</b>（CAST）<br/>Dronedarone、sotalol、amiodarone<br/>Vernakalant 可（NYHA I–II、非 severe AS、非近期 ACS）</div>
<div class="oc-box r"><span class="oc-ans">LVEF ≤ 40% 或 NYHA III–IV</span><br/><b>Amiodarone</b>（美國另有 dofetilide）<br/>Beta-blocker、digoxin<br/>❌ Class Ic、dronedarone、IV CCB、vernakalant、sotalol（LVEF 很低時）</div>
</div>

<div class="oc-q"><span class="oc-n">3</span><div><span class="oc-qt">這個藥在這個病人安全嗎？</span><small>開之前看 <b>QRS、QTc、K、Mg、腎肝功能、心跳</b></small></div></div>
<div class="oc-check">
<div><b>Class Ic</b><br/>Baseline QRS &gt; 120 ms、Brugada、SND 或 2 度以上 AV block → 不用｜Flecainide：GFR &lt; 35 減量或不用</div>
<div><b>Sotalol、dofetilide</b><br/>QTc 延長、<b>K &lt; 4.0</b>、<b>CrCl &lt; 50</b>、bradycardia → 不用｜女性、LVH 更小心</div>
<div><b>Amiodarone</b><br/>Sick sinus、2–3 度 AV block、甲亢、碘過敏 → 不用｜Baseline TSH、肝功能、CXR、PFT</div>
</div>

<div class="oc-q"><span class="oc-n">4</span><div><span class="oc-qt">會不會撞到現在吃的藥？</span><small>Amiodarone、dronedarone、verapamil、diltiazem 都是 <b>CYP3A4／P-gp 抑制劑</b></small></div></div>
<div class="oc-rx">
<div class="oc-rxh">💊 開 amiodarone 或 dronedarone 當天要檢查的藥</div>
<div class="oc-rr"><div class="oc-k k-r">1</div><div class="oc-if"><b>Warfarin</b></div><div class="oc-drug">Amiodarone：依劑量<b>減 25–40%</b>、追 INR</div></div>
<div class="oc-rr"><div class="oc-k k-o">2</div><div class="oc-if"><b>Digoxin</b></div><div class="oc-drug">Amiodarone：<b>減半</b>或避免、追濃度｜Dronedarone：<b>不可併用</b></div></div>
<div class="oc-rr"><div class="oc-k k-a">3</div><div class="oc-if"><b>DOAC</b></div><div class="oc-drug">Dronedarone：<b>dabigatran、rivaroxaban 避免</b>，edoxaban 減半｜Amiodarone：腎功能差時小心</div></div>
<div class="oc-rr"><div class="oc-k k-g">4</div><div class="oc-if"><b>Statin</b></div><div class="oc-drug">Simvastatin、lovastatin、atorvastatin 減量，或換 <b>rosuvastatin、pravastatin</b></div></div>
<div class="oc-rr"><div class="oc-k k-b">5</div><div class="oc-if"><b>會慢心跳、延長 QT 的藥</b></div><div class="oc-drug">Beta-blocker、CCB 調降｜延長 QT 的藥避免併用（crediblemeds.org）</div></div>
<div class="oc-rf">Lidocaine：併用 beta-blocker、amiodarone 要減量｜Flecainide、propafenone：避開 fluoxetine、paroxetine｜Dofetilide：不可併用 verapamil、trimethoprim、cimetidine、HCTZ</div>
</div>

<div class="oc-q"><span class="oc-n">5</span><div><span class="oc-qt">開了之後盯什麼？</span><small>Pro-arrhythmia <b>多半發生在剛開始用藥時</b></small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">IV 輸注中</span><br/>連續 ECG、血壓<br/><b>QRS 變寬</b>（Class Ic、procainamide）<br/><b>QT 變長</b>（Class Ia、III）<br/>1:1 傳導、轉律瞬間的長 pause</div>
<div class="oc-box a"><span class="oc-ans">口服開始後</span><br/>Class Ia、sotalol、dofetilide → <b>2 天內 ECG</b><br/>其他 → 約 1 週內<br/>Amiodarone → 1–3 個月（steady state）</div>
<div class="oc-box b"><span class="oc-ans">長期</span><br/>每 6–12 個月：ECG、K、Mg、腎肝功能<br/>Amiodarone：<b>TSH 每 6 個月</b>、CXR＋PFT 每年、眼科每年</div>
</div>

<div class="oc-foot">停藥或減量的訊號：Class Ic 的 <b>QRS 比 baseline 寬 &gt; 25%</b>｜<b>QTc &gt; 500 ms</b>（amiodarone 可容許到 550 ms）｜肝指數 &gt; 3 倍｜新出現的 sustained VT、incessant VT｜Brugada pattern｜吃 dronedarone 變成 permanent AF</div>
<div class="oc-note">依 EHRA 2025 Practical Compendium of AADs Figure 10、11、14、Table 3、6、8、15、20、Box 9、12、13 與 Section 4.3、5.2、5.8 內容自製</div>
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

- [[cardiology/atrial-fibrillation/index|心房顫動 AF（ESC 2024）]]
- [[cardiology/ventricular-arrhythmia-esc-2022/index|心室心律不整與猝死預防（ESC 2022）]]
- [[cardiology/resuscitation-aha-2025/index|心肺復甦與急救 CPR & ECC（2025 AHA）]]
- [[cardiology/heart-failure-esc-2026/index|心衰竭 HF（ESC 2026）]]
- [[critical-care/ccu-orientation/ccu-6-arrhythmia|CCU orientation：心律不整]]

## 參考資料

- Merino JL, Tamargo J, Blomström-Lundqvist C, Boriani G, Crijns HJGM, Dobrev D, et al. Practical compendium of antiarrhythmic drugs: a clinical consensus statement of the European Heart Rhythm Association of the European Society of Cardiology. *Europace* 2025;27:euaf076. doi:10.1093/europace/euaf076（Young 上傳的 PDF）
