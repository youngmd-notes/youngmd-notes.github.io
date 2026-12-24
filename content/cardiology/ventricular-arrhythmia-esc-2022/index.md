---
title: 心室心律不整與猝死預防 Ventricular Arrhythmias & SCD（ESC 2022 指引）
aliases:
  - Ventricular arrhythmia
  - Ventricular tachycardia
  - VT
  - VF
  - 心室心律不整
  - 心室頻脈
  - Sudden cardiac death
  - 猝死
  - ESC VA 2022
cssclasses:
  - hide-listing
tags:
  - 心臟科
  - 心律不整
  - 指引圖表
---

> [!abstract] 一句話重點
> - **寬 QRS 心搏過速先當 VT**
>   - 不穩 → ==電擊==；穩定的 SMVT 麻醉風險低也是電擊（I）
>   - 用藥：SHD → procainamide（IIa）；不明 → amiodarone（IIb）
>   - ==不明寬 QRS 不可給 verapamil==（III）
> - **Electrical storm**
>   - 判讀 ICD → 鎮靜 → ==non-selective beta-blocker＋IV amiodarone== → ablation
>   - TdP → Mg＋K；acquired LQT → isoproterenol 或 pacing
> - **Pump 怎麼選**
>   - Amiodarone 是預設；lidocaine 是 ACS 的第二線
>   - Short-run VT、很多 VPC 通常不需要 pump
> - **評估**
>   - 新發 VA：12-lead ECG（錄到 VA）＋echo → 懷疑 SHD 做 CMR
>   - SCA 存活者原因不明：coronary imaging＋CMR＋Na 阻斷劑試驗＋運動測試
> - **ICD**
>   - VF 或不穩 VT、無可逆原因 → I A
>   - CAD LVEF ≤ 35%＋NYHA II–III → I A；==DCM 降為 IIa==
>   - ==MI 40 天內不放==；預期存活 > 1 年才放
> - **Idiopathic VT 與 PVC**
>   - RVOT／fascicular → ablation 第一線（I）
>   - PVC ≥ 10%＋EF 下降 → PVC-induced CMP → ablation（I）
> - **Channelopathy**
>   - LQTS、CPVT → nadolol 或 propranolol；LQT3 → mexiletine
>   - Brugada → 避藥、退燒、CA 後 ICD

本系列依 **2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death**（*Eur Heart J* 2022，取代 2015 版）整理成 5 篇指引筆記、📋 建議總整理（Table 3–5 逐條中文）與第 6 篇內專考點；原圖含 **Table 3–10、Figure 1–37**，各放在對應段落下方，也在下方「依主題找 Table 與 Figure」集中列出。目前 ESC 還沒有更新版；心肌病變的細部規定已由 2023 ESC 心肌病變指引、HF 藥物與 ICD 由 2026 ESC 心衰竭指引更新，已在各段落用 🆕 標出。

> [!tip] 原圖
> 各篇的表格、流程圖下方都有「📷 原圖」區塊。原圖存在私人資料庫，只有設定過權杖的瀏覽器看得到。<a class="of-settings-link" href="javascript:void 0">🔑 原圖設定</a>

## 🌳 值班決策流程：監視器上出現寬 QRS 心搏過速或 VT／VF，照順序回答 7 個問題

<div class="oncall">
<div class="oc-start">監視器或 ECG：<b>寬 QRS 心搏過速、VT、VF，或 ICD 一直電</b>｜先問：<b>有沒有脈搏？血壓、意識？</b>有沒有 <b>MI、HF、心肌病變、ICD</b>？最近用了什麼藥？<b>K、Mg</b>？</div>

<div class="oc-time">
<div class="oc-tt">⏱ 先記住：眼前是哪一種？→ 先做什麼</div>
<div class="oc-tr oc-th"><div>情境</div><div>🩺 先做</div><div>💊 用藥</div></div>
<div class="oc-tr"><div class="oc-sit"><b>無脈搏 VT／VF</b></div><div class="ac-now" data-l="🩺"><b>CPR＋去顫</b>（ALS）</div><div class="yes" data-l="💊">Epinephrine、<b>amiodarone 300 mg</b>（或 lidocaine）</div></div>
<div class="oc-tr"><div class="oc-sit"><b>有脈搏但不穩定</b>的寬 QRS</div><div class="ac-now" data-l="🩺"><b>同步電擊</b>（I）</div><div class="yes" data-l="💊">電擊後找原因</div></div>
<div class="oc-tr"><div class="oc-sit"><b>穩定</b>的 SMVT</div><div class="ac-now" data-l="🩺">12-lead ECG；<b>麻醉風險低 → 電擊（I）</b></div><div class="yes" data-l="💊"><b>SHD → IV procainamide（IIa）</b>｜不明 → amiodarone（IIb）</div></div>
<div class="oc-tr"><div class="oc-sit">已知 <b>RVOT／fascicular VT</b></div><div class="ac-now" data-l="🩺">結構正常的年輕人</div><div class="yes" data-l="💊"><b>RVOT → IV beta-blocker</b>｜<b>fascicular → IV verapamil</b>（I）</div></div>
<div class="oc-tr"><div class="oc-sit"><b>TdP</b>（QT 長）</div><div class="ac-now" data-l="🩺">停 QT 延長藥、矯正電解質</div><div class="yes" data-l="💊"><b>IV Mg＋補 K</b>（I）｜仍反覆 → <b>isoproterenol 或 pacing</b>（I）</div></div>
<div class="oc-tr"><div class="oc-sit"><b>Electrical storm</b>（24 h ≥ 3 次）</div><div class="ac-now" data-l="🩺"><b>Interrogate ICD</b>、鎮靜（I）</div><div class="yes" data-l="💊"><b>Propranolol＋IV amiodarone</b>（I）→ ablation（I）</div></div>
<div class="oc-tf">❌ 不明寬 QRS 給 verapamil｜❌ pre-excited AF 給 adenosine、beta-blocker、amiodarone｜❌ 把 repetitive NSVT 當電擊適應症｜❌ ACS 預防性給 AAD｜❌ 先天 LQTS、CPVT 給 isoproterenol｜❌ incessant VA 還沒控制就放 ICD</div>
</div>

<div class="oc-q"><span class="oc-n">1</span><div><span class="oc-qt">是 VT 嗎？</span><small>規則的寬 QRS <b>先當 VT</b>，尤其有 <b>MI、CABG、HF</b></small></div></div>
<div class="oc-check">
<div><b>支持 VT</b><br/><b>AV dissociation</b>、<b>fusion／capture beat</b>、QRS &gt; 140（RBBB 型）或 &gt; 160 ms（LBBB 型）、<b>胸前導程 concordance</b>、極端電軸</div>
<div><b>Brugada 四步驟</b><br/>胸前導程全無 RS → RS &gt; 100 ms → AV dissociation → V1–V2、V6 形態</div>
<div><b>像 SVT？</b><br/>穩定時可試 <b>adenosine 或迷走神經刺激（IIa）</b>；但 adenosine 有效<b>不代表一定是 SVT</b></div>
</div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">有 SHD（MI、DCM）</span><br/><b>疤痕 reentry 的 SMVT</b><br/>電擊或 <b>procainamide</b><br/>之後評估 <b>ICD</b>、ablation</div>
<div class="oc-box b"><span class="oc-ans">年輕、結構正常</span><br/><b>LBBB＋inferior axis → RVOT</b><br/><b>RBBB＋superior axis → fascicular</b><br/>前者 beta-blocker、後者 verapamil</div>
<div class="oc-box a"><span class="oc-ans">多形 VT</span><br/>QT 長 → <b>TdP</b><br/>QT 正常 → <b>急性缺血</b>優先、再想 channelopathy</div>
</div>

<div class="oc-q"><span class="oc-n">2</span><div><span class="oc-qt">有沒有可逆原因？</span><small>找到了也<b>不代表一定不用 ICD</b>（急性 MI 中的 VF 除外）</small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">缺血</span><br/>多形 VT／VF 反覆 → <b>立即 CAG、再灌流</b><br/><b>IV beta-blocker（I）</b> → amiodarone（IIa）→ lidocaine（IIb）</div>
<div class="oc-box a"><span class="oc-ans">電解質、藥物</span><br/><b>低 K、低 Mg</b>、利尿劑<br/><b>延長 QT 的藥</b>（crediblemeds.org）<br/>Flecainide 等 Na 阻斷劑 QRS 變寬</div>
<div class="oc-box b"><span class="oc-ans">其他</span><br/>缺氧、發燒（<b>Brugada</b>）、bradycardia 或 pause<br/>甲狀腺、HF 惡化</div>
</div>

<div class="oc-q"><span class="oc-n">3</span><div><span class="oc-qt">ICD 一直電：是 storm 還是不當電擊？</span><small>先 <b>interrogate</b>；沒有 programmer → <b>磁鐵放上去暫停治療</b></small></div></div>
<div class="oc-rx">
<div class="oc-rxh">⚡ Electrical storm 階梯（Figure 11）</div>
<div class="oc-rr"><div class="oc-k k-b">1</div><div class="oc-if"><b>不當電擊</b>（AF、SVT、導線）或反覆 NSVT</div><div class="oc-drug"><b>調 ICD 設定</b>、磁鐵關治療、治療 AF／SVT（皆 I）</div></div>
<div class="oc-rr"><div class="oc-k k-g">2</div><div class="oc-if"><b>真的 storm</b></div><div class="oc-drug">不穩 → ALS｜<b>鎮靜（I）</b>｜<b>propranolol 等 non-selective beta-blocker＋IV amiodarone（I B）</b></div></div>
<div class="oc-rr"><div class="oc-k k-a">3</div><div class="oc-if"><b>Monomorphic</b></div><div class="oc-drug">藥物無效 → <b>catheter ablation（I B）</b>｜慢的 incessant VT → overdrive pacing</div></div>
<div class="oc-rr"><div class="oc-k k-o">4</div><div class="oc-if"><b>Polymorphic</b>，依病因</div><div class="oc-drug">Acquired LQT → <b>Mg、isoproterenol、pacing</b>｜<b>Brugada、ERS、idiopathic VF → isoproterenol、quinidine</b>｜LQTS、CPVT → <b>beta-blocker</b>｜同一 PVC 觸發 → ablation</div></div>
<div class="oc-rr"><div class="oc-k k-r">5</div><div class="oc-if"><b>還是不行</b></div><div class="oc-drug"><b>深度鎮靜／插管（IIa）</b>｜autonomic modulation（stellate ganglion block、LCSD，IIb）｜<b>MCS（IIb）</b></div></div>
<div class="oc-rf">Storm 最常見是 <b>SHD 的 SMVT</b> → 早點找 EP 討論 ablation｜高風險（PAINESD 高）<b>預防性</b> MCS 較好，ablation 中救援放 MCS 死亡率高</div>
</div>

<div class="oc-q"><span class="oc-n">4</span><div><span class="oc-qt">穩定後：病因是什麼？</span><small><b>12-lead ECG（錄到 VA）＋echo（I）</b>是起點</small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">SCA 存活者</span><br/>STEMI 或電氣不穩 → <b>緊急 CAG</b><br/><b>抽血留 toxicology、基因</b>、讀裝置紀錄<br/>不明 → <b>CT／CAG＋CMR＋Na blocker test＋運動測試（I）</b></div>
<div class="oc-box a"><span class="oc-ans">第一次 SMVT</span><br/>像 CAD → <b>CAG</b><br/>像其他 SHD → <b>CMR（IIa）</b><br/>像發炎 → <b>PET-CT</b>、切片</div>
<div class="oc-box b"><span class="oc-ans">偶然 NSVT、頻繁 PVC</span><br/><b>≥ 24 h Holter</b>（IIa）<br/>Burden &gt; 10% → 追 LVEF<br/>EF 下降 → <b>PVC-induced CMP</b></div>
</div>

<div class="oc-q"><span class="oc-n">5</span><div><span class="oc-qt">要不要放 ICD？</span><small>先問：<b>預期有良好生活品質存活 &gt; 1 年</b>？VA 控制住了沒？</small></div></div>
<div class="oc-rx">
<div class="oc-rxh">🛡 ICD 適應症（重點版）</div>
<div class="oc-rr"><div class="oc-k k-g">1</div><div class="oc-if"><b>Secondary</b></div><div class="oc-drug"><b>VF 或不耐受 VT、沒有可逆原因（I A）</b>｜CAD：<b>MI 48 h 後</b>發生｜耐受 SMVT＋LVEF ≥ 40% → ablation 可取代（IIa）</div></div>
<div class="oc-rr"><div class="oc-k k-b">2</div><div class="oc-if"><b>CAD primary</b></div><div class="oc-drug"><b>LVEF ≤ 35%＋NYHA II–III（I A）</b>｜NYHA I＋LVEF ≤ 30%（IIa）｜LVEF ≤ 40%＋NSVT＋PES 誘發 SMVT（IIa）</div></div>
<div class="oc-rr"><div class="oc-k k-a">3</div><div class="oc-if"><b>時機</b></div><div class="oc-drug"><b>MI 後 6–12 週再測 LVEF</b>｜❌ MI 40 天內｜OMT ≥ 3 個月後</div></div>
<div class="oc-rr"><div class="oc-k k-o">4</div><div class="oc-if"><b>非缺血</b></div><div class="oc-drug">DCM LVEF ≤ 35%（<b>IIa</b>）｜<b>LVEF &lt; 50%＋≥ 2 風險因子</b>（IIa）｜<b>Sarcoid LVEF ≤ 35%（I）</b>｜HCM 用 <b>Risk-SCD ≥ 6%</b>（IIa）</div></div>
<div class="oc-rr"><div class="oc-k k-r">5</div><div class="oc-if"><b>Channelopathy</b></div><div class="oc-drug"><b>CA 存活 → ICD（I）</b>｜LQTS 藥物下仍有症狀（I）｜BrS type 1＋arrhythmic syncope（IIa）｜❌ 沒症狀的單純 ERP</div></div>
<div class="oc-rf">要放時評估 <b>CRT-D</b>（I）｜不需 pacing → 可選 <b>S-ICD</b>（IIa）｜primary prevention 沒 pacing 需求 → <b>單腔</b>（I A）｜暫時不能放 → <b>WCD</b></div>
</div>

<div class="oc-q"><span class="oc-n">6</span><div><span class="oc-qt">長期怎麼壓 VA？</span><small><b>除了 beta-blocker，沒有 AAD 降總死亡</b></small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">SHD（MI、DCM）</span><br/>FMT 最佳化｜beta-blocker 下仍反覆 → <b>加 amiodarone 或換 sotalol</b><br/><b>CAD 吃 amiodarone 仍反覆 → ablation（I）</b></div>
<div class="oc-box b"><span class="oc-ans">Idiopathic</span><br/><b>RVOT／fascicular → ablation（I）</b><br/>其他起源 → <b>beta-blocker 或 non-DHP CCB（I）</b><br/>❌ amiodarone 第一線</div>
<div class="oc-box a"><span class="oc-ans">Channelopathy</span><br/>LQTS、CPVT → <b>nadolol、propranolol</b><br/>LQT3 → <b>mexiletine</b>｜CPVT 加 <b>flecainide</b><br/>BrS、ERS、SQTS → <b>quinidine</b></div>
</div>

<div class="oc-q"><span class="oc-n">7</span><div><span class="oc-qt">要上 pump 嗎？lidocaine 還是 amiodarone？</span><small><b>Amiodarone 是預設</b>；lidocaine 留給<b>缺血</b></small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">Sustained VT、storm</span><br/><b>Amiodarone</b>：150 mg／10 分鐘 → <b>1 mg/min × 6 h → 0.5 mg/min × 18 h</b><br/>搭配 beta-blocker<br/>濃度 &gt; 2 mg/mL 走中央靜脈</div>
<div class="oc-box a"><span class="oc-ans">ACS 的反覆 PVT／VF</span><br/>Beta-blocker → amiodarone → <b>lidocaine</b>（IIb）<br/>50–200 mg bolus → <b>2–4 mg/min</b><br/>休克、HF、肝差要減量；注意意識改變、抽搐</div>
<div class="oc-box b"><span class="oc-ans">Short-run VT、很多 VPC</span><br/><b>通常不需要 pump</b><br/>找缺血、矯正 K 與 Mg、調 beta-blocker<br/>❌ 為了壓 VPC 開 AAD（CAST）</div>
</div>
<div class="oc-rx"><div class="oc-rf">QT 長的多形 VT（TdP）：<b>兩個都不是答案</b>，amiodarone 還會延長 QT → 停藥、Mg、補 K、isoproterenol 或 pacing｜細節見 ② 的「lidocaine pump 還是 amiodarone pump？」</div></div>

<div class="oc-foot">❌ 不明寬 QRS 給 verapamil｜❌ 用 AAD 壓 PVC 預防猝死（CAST）｜❌ MI 40 天內放 primary ICD｜❌ 只給 amiodarone 不放 ICD（CA 存活）｜❌ 陳舊 MI 或 SHD 用 flecainide、propafenone｜❌ BrS 用 Na 通道阻斷劑、不退燒｜❌ LQTS 常規 epinephrine test、PES｜❌ 已有 type 1 再做 ajmaline test｜❌ 沒症狀 BrS 做 ablation</div>
<div class="oc-note">依 2022 ESC VA Guidelines Figure 2、4、6、9、11、14–17、Table 8、Recommendation Table 3、5、9、12、22–30、41–46 內容自製；amiodarone pump 劑量依仿單</div>
</div>

## 📌 必看表：2015 → 2022 改了什麼

| 主題 | 2015 | **2022** |
| --- | --- | --- |
| **耐受 SMVT** | 藥物或電擊 | 電擊第一線（I）；SHD → procainamide（IIa） |
| **ACS 反覆 PVT／VF 的 amiodarone** | I | IIa |
| 陳舊 STEMI＋不明暈厥 → PES | IIa | **I** |
| **CAD 吃 amiodarone 仍反覆 SMVT** | — | Ablation 優於加藥（I） |
| **DCM LVEF ≤ 35% 的 ICD** | I | IIa |
| **RVOT／fascicular idiopathic VT** | — | Ablation 第一線（I） |
| **PVC-induced CMP → ablation** | IIa | I |
| **Sarcoidosis LVEF ≤ 35%、sustained VT → ICD** | IIb | I |
| **LQTS 藥物下仍有症狀 → ICD** | IIa | I |
| **CPVT 藥物下仍有症狀 → ICD** | I | IIa（LCSD 升 IIa） |
| **新增** | — | 五大情境評估流程、激發試驗與基因檢測表、electrical storm 流程、ICD 設定（≥ 188 bpm、延長偵測）、ICD 只給存活 > 1 年者 |

## 📌 必看表：常用抗心律不整藥（Table 8 摘錄）

| 藥物 | 主要用途 | 劑量 | 最該記的禁忌 |
| --- | --- | --- | --- |
| **Amiodarone** | VT、VF、storm | IV 5 mg/kg（20 分鐘–2 h）；口服 loading 600–1200 mg/day × 8–10 天，維持 200–400 mg | 嚴重傳導疾病；甲狀腺、肺、肝毒性 |
| **Procainamide** | 耐受 SMVT（SHD） | IV 100 mg、5 分鐘可重複，最多 500–750 mg，之後 2–6 mg/min | 嚴重 LV 功能不良、BrS、低血壓 |
| **Lidocaine** | ACS 的 VT／VF | IV 50–200 mg bolus → 2–4 mg/min | 肝血流低要減量 |
| **Propranolol／nadolol** | Storm、LQTS、CPVT | 80–320／40–120 mg/day | 失代償 HF、vasospasm、BrS |
| **Verapamil** | Fascicular VT | IV 5–10 mg 緩慢推 | 不明 VT、HFrEF、ACS、WPW |
| **Flecainide** | PVC、VT、CPVT | 200–400 mg/day | 陳舊 MI、SHD、BrS；QRS 變寬 > 25% 停 |
| **Mexiletine** | LQT3 | 600–1200 mg/day | 嚴重 HF、傳導疾病 |
| **Quinidine** | BrS、ERS、IVF、SQTS | 600–1600 mg/day | 陳舊 MI、SHD、LQTS |
| **Isoproterenol** | BrS、ERS、IVF storm；acquired LQT | IV 0.5–10 µg/min | ACS、先天 LQTS |
| **Sotalol** | VT | 160–640 mg/day | HFrEF、CrCl < 30、LQTS；TdP > 2% |

## 分篇筆記

<div class="af-cards">
<a class="af-card internal" href="/cardiology/ventricular-arrhythmia-esc-2022/va22-1-evaluation">
<div class="af-num">①</div>
<div class="af-body"><div class="af-title">定義與評估</div><div class="af-desc">VA、SCD、<b>electrical storm</b> 定義、Central figure、BLS／AED、診斷工具、<b>激發試驗</b>、<b>基因檢測</b>、<b>五大情境</b>（NSVT、第一次 SMVT、<b>SCA 存活者</b>、猝死者、SADS 家屬）</div><div class="af-cover">Table 6–7｜Figure 1–8｜Rec Table 1–7</div></div>
</a>
<a class="af-card internal" href="/cardiology/ventricular-arrhythmia-esc-2022/va22-2-acute-longterm">
<div class="af-num">②</div>
<div class="af-body"><div class="af-title">急性處置、藥物與 ICD</div><div class="af-desc">可逆原因、<b>寬 QRS 處置</b>、<b>electrical storm</b>、<b>lidocaine 或 amiodarone pump 怎麼選</b>、<b>AAD 一覽</b>、Na 阻斷劑與 QT 藥物追蹤、<b>ICD、S-ICD、WCD、程式設定</b>、ablation</div><div class="af-cover">Table 8｜Figure 9–13｜Rec Table 8–21</div></div>
</a>
<a class="af-card internal" href="/cardiology/ventricular-arrhythmia-esc-2022/va22-3-cad-idiopathic">
<div class="af-num">③</div>
<div class="af-body"><div class="af-title">CAD 與 Idiopathic PVC／VT</div><div class="af-desc"><b>STEMI 的 VA</b>、vasospasm、<b>MI 後 LVEF 再評估</b>、<b>CAD primary／secondary ICD</b>、冠狀動脈異常、<b>idiopathic PVC／VT</b>、<b>PVC-induced CMP</b></div><div class="af-cover">Table 9｜Figure 14–18｜Rec Table 22–27</div></div>
</a>
<a class="af-card internal" href="/cardiology/ventricular-arrhythmia-esc-2022/va22-4-cardiomyopathies">
<div class="af-num">④</div>
<div class="af-body"><div class="af-title">心肌病變與其他 SHD</div><div class="af-desc"><b>DCM（LMNA）</b>、<b>ARVC</b>、<b>HCM Risk-SCD</b>、LVNC、amyloidosis、<b>myotonic dystrophy</b>、心肌炎、<b>sarcoidosis</b>、Chagas、瓣膜（BBR-VT、MVP）、先天性（TOF）</div><div class="af-cover">Figure 19–26｜Rec Table 28–39</div></div>
</a>
<a class="af-card internal" href="/cardiology/ventricular-arrhythmia-esc-2022/va22-5-primary-electrical">
<div class="af-num">⑤</div>
<div class="af-body"><div class="af-title">Primary electrical disease 與特殊族群</div><div class="af-desc"><b>Idiopathic VF</b>、<b>LQTS（score、LQT1–3）</b>、Andersen–Tawil、<b>Brugada</b>、<b>ERS</b>、<b>CPVT</b>、<b>SQTS</b>、懷孕、心臟移植、運動員、WPW、老人</div><div class="af-cover">Table 10｜Figure 27–37｜Rec Table 40–50</div></div>
</a>
<a class="af-card internal" href="/cardiology/ventricular-arrhythmia-esc-2022/va22-6-recommendations">
<div class="af-num">📋</div>
<div class="af-body"><div class="af-title">建議總整理（新增與修訂）</div><div class="af-desc"><b>2015→2022 升降級對照</b>（DCM ICD 降級、PVC-CMP ablation 升級、sarcoid ICD 升級）、2022 新增建議，全部逐條中文</div><div class="af-cover">Table 1–5</div></div>
</a>
<a class="af-card internal" href="/cardiology/ventricular-arrhythmia-esc-2022/va22-exam">
<div class="af-num">⑥</div>
<div class="af-body"><div class="af-title">內專考點</div><div class="af-desc">VT-SCD 標籤 17 題＋fascicular VT 1 題：<b>寬 QRS 判讀</b>、<b>ICD 時機</b>、<b>CAST</b>、<b>Brugada</b>、<b>electrical storm</b>、猝死流行病學；附 2 題模擬題</div><div class="af-cover">VT-SCD 標籤</div></div>
</a>
</div>

## 依主題找 Table 與 Figure

相關的圖表放在同一組，點圖表名稱會直接跳到該段（說明在前、📷 原圖在後）；右邊圓圈數字是所在的分篇。依臨床順序排列。

### 2022 改了什麼

- [[cardiology/ventricular-arrhythmia-esc-2022/va22-6-recommendations#建議等級怎麼讀（Table 1–2）|Table 1–2]]：建議等級與證據等級　<span class="af-where">📋</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-6-recommendations#新章節與新觀念（Table 3）|Table 3]]：新章節與新觀念　<span class="af-where">📋</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-6-recommendations#2022 新增的建議（Table 4）|Table 4]]：2022 新增建議（逐條中文）　<span class="af-where">📋</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-6-recommendations#與 2015 版相比修訂的建議（Table 5）|Table 5]]：與 2015 相比的升降級　<span class="af-where">📋</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-1-evaluation#各疾病的發病年齡與 VA 型態（Figure 1 依內容重新整理）|Figure 1]]：Central figure：各疾病的基因風險、誘因、年齡、VA 型態　<span class="af-where">①</span>

### 診斷工具與第一次 VA 的評估

Table 6 是激發試驗怎麼做，Table 7 是 channelopathy 的基因與篩檢；Figure 2–8 是五大情境的評估流程（Figure 3、5 為 ECG 範例）。

- [[cardiology/ventricular-arrhythmia-esc-2022/va22-1-evaluation#靜脈激發試驗（Table 6）|Table 6]]：Ajmaline、flecainide、epinephrine、acetylcholine、adenosine 激發試驗　<span class="af-where">①</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-1-evaluation#Primary electrical disease 的基因檢測與檢查（Table 7 依內容重新整理）|Table 7]]：Primary electrical disease 的基因檢測與家屬篩檢　<span class="af-where">①</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-1-evaluation#情境 1：偶然發現 NSVT（Figure 2 依內容重新繪製）|Figure 2]]：偶然發現 NSVT　<span class="af-where">①</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-1-evaluation#情境 2：第一次 SMVT（Figure 4 依內容重新繪製、Recommendation Table 4）|Figure 3–5]]：Idiopathic VT 形態、第一次 SMVT、BBR-VT　<span class="af-where">①</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-1-evaluation#情境 3：SCA 存活者（Figure 6 依內容重新繪製、Recommendation Table 5）|Figure 6]]：SCA 存活者　<span class="af-where">①</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-1-evaluation#情境 4：猝死者（Figure 7 依內容重新繪製、Recommendation Table 6）|Figure 7]]：猝死者　<span class="af-where">①</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-1-evaluation#情境 5：SADS 死者的家屬（Figure 8 依內容重新繪製、Recommendation Table 7）|Figure 8]]：SADS 家屬　<span class="af-where">①</span>

### 急性處置與藥物

Figure 9 是寬 QRS 的處置；Figure 10 提醒 repetitive NSVT 不是電擊適應症；Figure 11 是 electrical storm 三部曲；Table 8 是所有 AAD，開 Na 阻斷劑、QT 藥物前後看 Figure 12–13。

- [[cardiology/ventricular-arrhythmia-esc-2022/va22-2-acute-longterm#急性處置：規則的寬 QRS 心搏過速（Figure 9 依內容重新繪製、Recommendation Table 9）|Figure 9–10]]：規則寬 QRS 心搏過速、repetitive VT　<span class="af-where">②</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-2-acute-longterm#Electrical storm 與 incessant VT（Figure 11 依內容重新繪製）|Figure 11]]：Electrical storm（不當電擊、polymorphic、monomorphic）　<span class="af-where">②</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-2-acute-longterm#抗心律不整藥一覽（Table 8 依內容重新整理）|Table 8]]：抗心律不整藥一覽　<span class="af-where">②</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-2-acute-longterm#開 sodium channel blocker 之前與之後（Figure 12 依內容重新繪製）|Figure 12]]：Sodium channel blocker 的評估與追蹤　<span class="af-where">②</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-2-acute-longterm#開會延長 QT 的藥之前與之後（Figure 13 依內容重新繪製）|Figure 13]]：延長 QT 藥物的評估與追蹤　<span class="af-where">②</span>

### 冠心症與 idiopathic VA

STEMI 依 Figure 14；慢性 CAD 的 primary prevention 走 Figure 15、SMVT 走 Figure 16；idiopathic PVC／VT 走 Figure 17 與 Table 9，EF 下降走 Figure 18。

- [[cardiology/ventricular-arrhythmia-esc-2022/va22-3-cad-idiopathic#STEMI 的 VA 預防與處理（Figure 14 依內容重新繪製）|Figure 14]]：STEMI 的 VA 預防與處理　<span class="af-where">③</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-3-cad-idiopathic#慢性 CAD 的 primary prevention（Figure 15 依內容重新繪製）|Figure 15]]：慢性 CAD 的 primary prevention　<span class="af-where">③</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-3-cad-idiopathic#慢性 CAD 的 SMVT（Figure 16 依內容重新繪製）|Figure 16]]：慢性 CAD 的 SMVT　<span class="af-where">③</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-3-cad-idiopathic#Idiopathic PVC／VT 處理流程（Figure 17 依內容重新繪製）|Figure 17]]：Idiopathic PVC／VT　<span class="af-where">③</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-3-cad-idiopathic#藥物與 ablation 對照（Table 9 依內容重新整理）|Table 9]]：Ablation 與藥物等級對照　<span class="af-where">③</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-3-cad-idiopathic#PVC-induced／aggravated cardiomyopathy（Section 7.1.2.2、Recommendation Table 27）|Figure 18]]：PVC-induced／aggravated CMP　<span class="af-where">③</span>

### 心肌病變與其他結構性心臟病

Figure 20–22、25 是各心肌病變的典型 ECG 與 CMR；風險分層看 Figure 19（DCM）、23（myotonic dystrophy）、24（sarcoidosis）、26（先天性）。

- [[cardiology/ventricular-arrhythmia-esc-2022/va22-4-cardiomyopathies#心肌病變的典型 ECG 與 CMR 表現（Figure 20–22、25 依內容重新整理）|Figure 20–22、25]]：DCM（LMNA）、ARVC、HCM、sarcoidosis 的 ECG 與 CMR　<span class="af-where">④</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-4-cardiomyopathies#DCM／HNDCM 的 primary prevention（Figure 19 依內容重新繪製）|Figure 19]]：DCM／HNDCM 的 primary prevention　<span class="af-where">④</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-4-cardiomyopathies#Myotonic dystrophy 流程（Figure 23 依內容重新繪製）|Figure 23]]：Myotonic dystrophy　<span class="af-where">④</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-4-cardiomyopathies#Cardiac sarcoidosis（Recommendation Table 35、Figure 24）|Figure 24]]：Cardiac sarcoidosis　<span class="af-where">④</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-4-cardiomyopathies#先天性心臟病（Section 7.1.6、Recommendation Table 38–39）|Figure 26]]：先天性心臟病的 sustained VA　<span class="af-where">④</span>

### Primary electrical disease

LQTS 先用 Table 10 算分數，Figure 29–30 是 ECG，處理走 Figure 31；Brugada 走 Figure 32–33；ERP 走 Figure 34；CPVT 走 Figure 35–36。

- [[cardiology/ventricular-arrhythmia-esc-2022/va22-5-primary-electrical#Idiopathic VF（Section 7.2.1、Recommendation Table 40、Figure 27–28）|Figure 27–28]]：Idiopathic VF 與 short-coupled PVC　<span class="af-where">⑤</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-5-primary-electrical#Modified LQTS diagnostic score（Table 10 依內容重新整理）|Table 10]]：Modified LQTS diagnostic score　<span class="af-where">⑤</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-5-primary-electrical#三型 LQTS 的 ECG 與誘因（Figure 29–30 依內容重新整理）|Figure 29–30]]：LQT1–3 ECG、TdP、brisk standing test　<span class="af-where">⑤</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-5-primary-electrical#LQTS 處理流程（Figure 31 依內容重新繪製）|Figure 31]]：LQTS 處理流程　<span class="af-where">⑤</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-5-primary-electrical#Brugada syndrome（Section 7.2.4、Recommendation Table 43）|Figure 32–33]]：Brugada type 1 與 ERP ECG、Brugada 處理流程　<span class="af-where">⑤</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-5-primary-electrical#Early repolarization pattern／syndrome（Section 7.2.5、Recommendation Table 44）|Figure 34]]：ERP／ERS　<span class="af-where">⑤</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-5-primary-electrical#CPVT（Section 7.2.6、Recommendation Table 45）|Figure 35–36]]：CPVT 處理與運動測試　<span class="af-where">⑤</span>
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-5-primary-electrical#Short QT syndrome（Section 7.2.7、Recommendation Table 46）|Figure 37]]：Short QT syndrome　<span class="af-where">⑤</span>

## 相關筆記

- [[emergency-medicine/cardiac-rhythm/index|心律不整急診（Tintinalli Ch 18）：值班流程、AV block、AF、寬 QRS、WPW]]
- [[cardiology/resuscitation-aha-2025/index|心肺復甦與急救 CPR & ECC（2025 AHA）]]
- [[cardiology/heart-failure-esc-2026/index|心衰竭 HF（ESC 2026）]]（FMT、ICD、CRT）
- [[cardiology/acs-esc-2023/index|急性冠心症 ACS（ESC 2023）]]
- [[cardiology/atrial-fibrillation/index|心房顫動 AF（ESC 2024）]]
- [[cardiology/syncope/index|暈厥 Syncope]]
- [[critical-care/ccu-orientation/index|CCU 住院醫師 orientation]]
- [[cardiology/antiarrhythmic-drugs-ehra-2025/index|抗心律不整藥實戰 AAD（EHRA 2025）]]：選藥總綱、轉律與預防用藥、監測、交互作用、drug cards

## 參考資料

- Zeppenfeld K, Tfelt-Hansen J, de Riva M, et al. 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death. *Eur Heart J* 2022;43(40):3997–4126（參考資料庫：心臟科／2022 ESC Guidelines for the management of patients with ventricular arrhythmias.pdf）
- Arbelo E, Protonotarios A, Gimeno JR, et al. 2023 ESC Guidelines for the management of cardiomyopathies. *Eur Heart J* 2023;44(37):3503–3626
- 2026 ESC Guidelines for the management of heart failure. *Eur Heart J* 2026（參考資料庫：心臟科／2026 ESC Guidelines for the management of heart failure.pdf）
