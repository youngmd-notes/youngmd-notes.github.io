---
title: 肺炎 Pneumonia（台灣肺炎診治指引 2018）
aliases:
  - 台灣肺炎指引
  - 台灣肺炎診治指引
  - Pneumonia
  - 社區型肺炎
  - CAP
  - Community-acquired pneumonia
  - 院內型肺炎
tags:
  - 感染科
  - 胸腔科
  - 肺炎
  - 指引圖表
cssclasses:
  - hide-listing
---

> [!abstract] 一句話重點
> - 先**分類**（CAP、HCAP、HAP、VAP），再**評估嚴重度**（CURB-65）與**抗藥風險**，最後看**免疫狀態**
> - CAP：
>   - 門診 β-lactam 或 doxycycline／macrolide，**==CURB-65 ≥ 2 用 β-lactam＋macrolide==**，ICU 用 β-lactam＋macrolide 或 FQ，**懷疑 TB 別用 FQ**
>   - 療程 5–7 天、穩定後 IV 2–4 天改口服
> - HAP／VAP：台灣以 ***P. aeruginosa*、*K. pneumoniae*、*A. baumannii*** 為主，**MDR 風險低單一 anti-pseudomonal、高風險或休克用兩類**，**==不例行 cover MRSA==**，療程 7 天
> - 🆕 2018 年後的重要更新：**HCAP 已被美國指引廢除**、**ATS 2025 嚴重 CAP 給類固醇且非嚴重 CAP 療程可縮到 3–5 天**、**IDSA 2024 抗藥 GNB 改用新一代 β-lactam 組合**、**台灣 2026 成人公費肺炎鏈球菌疫苗改 PCV20／PCV21 一劑**

本系列依 **台灣肺炎診治指引 2018**（台灣感染症醫學會＋台灣胸腔暨重症加護醫學會）成人部分，整理成 5 篇指引筆記，加上第 6 篇內專考點；兒童肺炎章節未收錄。2018 年之後被新指引取代的地方，都用 🆕 框標出新版建議。

> [!tip] 原圖
> 各篇的表格、流程圖下方都有「📷 原圖」區塊。原圖存在私人資料庫，只有設定過權杖的瀏覽器看得到。<a class="of-settings-link" href="javascript:void 0">🔑 原圖設定</a>

## 🌳 值班決策流程：照順序回答 5 個問題

<div class="oncall">
<div class="oc-start">懷疑肺炎：cough、purulent sputum、dyspnea、fever＋CXR 新的 infiltrate（沒有其他更好的解釋：pulmonary edema、PE）</div>

<div class="oc-time">
<div class="oc-tt">⏱ 先記住：抽什麼？抗生素什麼時候給？</div>
<div class="oc-tr oc-th"><div>情境</div><div>🧪 給藥前要送</div><div>💊 抗生素</div></div>
<div class="oc-tr"><div class="oc-sit">門診 CAP（CRB-65 0–1）</div><div class="wait" data-l="🧪">不常規抽血液培養（1C）</div><div class="ac-now" data-l="💊">當天口服開始</div></div>
<div class="oc-tr"><div class="oc-sit">住院 CAP（一般病房）</div><div class="ac-now" data-l="🧪"><b>2 套血液培養</b>（不同部位、每套 <b>10 mL</b>，1B）＋<b>痰 Gram stain／culture</b>（1B）</div><div class="yes" data-l="💊"><b>抽完就給</b>，不等報告</div></div>
<div class="oc-tr"><div class="oc-sit"><b>嚴重 CAP、ICU</b></div><div class="ac-now" data-l="🧪">上述＋<b>pneumococcal 與 Legionella 尿液抗原</b>（1B）；插管者送 <b>ETA</b>；流感季驗<b>流感</b></div><div class="yes" data-l="💊"><b>抽完立刻給</b>，盡量不延遲</div></div>
<div class="oc-tr"><div class="oc-sit">懷疑<b>流感</b>，有危險徵兆或高風險</div><div class="ac-now" data-l="🧪">快篩或 PCR（<b>快篩陰性不能排除</b>）</div><div class="yes" data-l="💊"><b>Oseltamivir 75 mg bid × 5 天，不等結果</b></div></div>
<div class="oc-tr"><div class="oc-sit"><b>HAP／VAP</b></div><div class="ac-now" data-l="🧪"><b>血液培養（1C）</b>＋插管者 <b>ETA 半定量培養</b>（2C）</div><div class="yes" data-l="💊">送完立刻經驗性治療</div></div>
<div class="oc-tr"><div class="oc-sit">CAP <b>72 h</b>、HAP <b>48–96 h</b> 沒改善</div><div class="wait" data-l="🧪">重送痰、CT、支氣管鏡；想 empyema、PE、HF、TB、黴菌</div><div class="wait" data-l="💊"><b>先檢討診斷</b>，再決定換藥；前 72 h 可能只是自然病程</div></div>
<div class="oc-tf">❌ PCT 正常不代表不用給（不用 PCT 決定是否開始）｜懷疑 <b>TB</b>（上肺 cavity、咳 &gt; 2 週、體重減輕）→ <b>先送 AFB × 3＋NAAT，避開 levofloxacin、moxifloxacin</b>｜嚴重 IPD、PCP、cryptococcus → 篩 <b>HIV</b></div>
</div>

<div class="oc-q"><span class="oc-n">1</span><div><span class="oc-qt">在哪裡得到的？</span><small>決定是 CAP 還是 HAP／VAP，菌種完全不同</small></div></div>
<div class="oc-split three">
<div class="oc-box g"><span class="oc-ans">社區 → CAP</span><br/>台灣前五：<b>S. pneumoniae、Mycoplasma、C. pneumoniae、K. pneumoniae、H. influenzae</b><br/>→ 往下 <b>②③</b></div>
<div class="oc-box a"><span class="oc-ans">HCAP（台灣保留）</span><br/>90 天內住院 &gt; 2 天、安養／長照、洗腎、30 天內 IV 抗生素或化療<br/>→ <b>不要自動升級</b>：依 ④ 的個別風險決定（🆕 美國已廢除 HCAP）</div>
<div class="oc-box r"><span class="oc-ans">HAP／VAP</span><br/><b>住院 ≥ 48 h</b> 或出院 <b>14 天內</b>；<b>插管 ≥ 48 h</b><br/>台灣 ICU：<b>P. aeruginosa、K. pneumoniae、A. baumannii</b>（S. aureus 只約 1 成）<br/>→ 跳到 ④⑤</div>
</div>

<div class="oc-q"><span class="oc-n">2</span><div><span class="oc-qt">有沒有免疫不全或特殊線索？</span><small>有的話，經驗性治療之外要「多想一個病原」並多送檢查</small></div></div>
<div class="oc-split">
<div class="oc-box o"><span class="oc-ans">免疫不全</span>
<ul>
<li><b>Neutropenia</b>：GNB（<b>P. aeruginosa</b>）；ANC &lt; 100 &gt; 10 天 → 黴菌（CT 看 halo sign）</li>
<li><b>PCP</b>：HIV CD4 &lt; 200，或 <b>prednisolone ≥ 20 mg/day &gt; 4 週</b>、移植、化療 → LDH、GGO、BAL；<b>TMP-SMX</b>（TMP 15–20 mg/kg/day），<b>PaO₂ &lt; 70 或 A-a &gt; 35 加 prednisone 40 mg bid</b></li>
<li><b>Anti-TNF、移植</b>：TB、Nocardia、CMV、黴菌</li>
<li><b>Asplenia</b>：莢膜菌（S. pneumoniae）</li>
</ul>
</div>
<div class="oc-box b"><span class="oc-ans">特殊暴露或病史</span>
<ul>
<li><b>颱風、豪雨後＋DM</b>（南台灣）→ <b>Melioidosis</b>：ceftazidime 50 mg/kg q6h 或 meropenem，<b>≥ 14 天＋TMP-SMX 3–6 個月</b></li>
<li><b>流感後</b>又燒、<b>cavitation</b> → <b>S. aureus（MRSA）</b></li>
<li><b>Hyponatremia、diarrhea、高燒</b>、水塔群聚 → <b>Legionella</b>（β-lactam 無效）</li>
<li>鳥 → C. psittaci；牛羊分娩物 → Q fever；酒癮 → Klebsiella；bronchiectasis → Pseudomonas</li>
</ul>
</div>
</div>

<div class="oc-q"><span class="oc-n">3</span><div><span class="oc-qt">CAP 多嚴重？算 CURB-65</span><small>每項 1 分；門診沒抽血用 CRB-65（≥ 1 分建議住院）</small></div></div>
<div class="oc-check">
<div><b>C</b>onfusion</div>
<div><b>U</b>：BUN &gt; 20 mg/dL</div>
<div><b>R</b>：RR ≥ 30</div>
<div><b>B</b>：SBP &lt; 90 或 DBP ≤ 60</div>
<div><b>65</b>：年齡 ≥ 65</div>
<div><b>Severe CAP</b>（直接進 ICU）：插管、休克需升壓劑；或 ≥ 3 項 minor（RR ≥ 30、P/F ≤ 250、multilobar、confusion、BUN ≥ 20、WBC &lt; 4k、PLT &lt; 100k、T &lt; 36、需積極輸液）</div>
</div>
<div class="oc-split three">
<div class="oc-box g"><span class="oc-ans">0–1 → 門診</span><br/>獨居、無法回診、共病不穩 → 可住院（用藥同門診）</div>
<div class="oc-box a"><span class="oc-ans">2–3 → 一般病房</span><br/><b>β-lactam＋macrolide</b> 優於單用 β-lactam（1B）</div>
<div class="oc-box r"><span class="oc-ans">4–5 或 severe CAP → ICU</span><br/><b>β-lactam＋macrolide 或＋FQ</b><br/>🆕 ATS 2025：<b>建議 corticosteroid</b>（流感除外）</div>
</div>

<div class="oc-q"><span class="oc-n">4</span><div><span class="oc-qt">要不要擴大 coverage？</span><small>有勾才加；沒勾就用 ⑤ 的基本處方。HAP／VAP 只看「休克或 MDR 風險」這一格</small></div></div>
<div class="oc-check">
<div><b>Pseudomonas</b><br/>Bronchiectasis、<b>FEV₁ &lt; 30%</b>、近期住院＋3 個月內抗生素、<b>prednisolone &gt; 10 mg/day 近 2 週</b>、<b>曾培養出 PA</b></div>
<div><b>MRSA</b><br/><b>Cavitation、necrotizing</b>、流感後、病情很重（休克、插管）、<b>曾培養出 MRSA</b>、近期接觸皮膚感染</div>
<div><b>Anaerobe</b><br/>Lung abscess、empyema、口腔衛生差的吸入（🆕 單純吸入性肺炎不必常規 cover）</div>
<div><b>HAP／VAP 的 MDR 風險</b><br/><b>Septic shock</b>、ARDS、發病前 AKI 洗腎、<b>90 天內 IV 抗生素</b>、MDR colonization、結構性肺病</div>
<div><b>ESBL</b><br/>近期抗生素、長照機構、氣切 → ertapenem（但不 cover PA）</div>
<div><b>CRAB／CRE 病史</b><br/>之前培養出 carbapenem 抗藥菌 → colistin（🆕 新藥見 ⑤ 篇）</div>
</div>

<div class="oc-q"><span class="oc-n">5</span><div><span class="oc-qt">開什麼？</span><small>由上往下問，<b>第一個符合就用那一列</b>；腎功能不好記得調整劑量</small></div></div>
<div class="oc-rx">
<div class="oc-rxh">💊 經驗性抗生素：由上往下，第一個符合就停</div>
<div class="oc-rr"><div class="oc-k k-r">1</div><div class="oc-if"><b>HAP／VAP</b>＋休克或 MDR 風險</div><div class="oc-drug"><b>兩種不同類別 anti-pseudomonal</b>：pip/tazo 4.5 g q6h、cefepime 2 g q8h 或 meropenem 1 g q8h ＋ <b>amikacin 15–20 mg/kg qd</b> 或 levofloxacin 750 mg qd<br/>曾有 MRSA 或單位比例高 → 加 <b>vancomycin 25–30 mg/kg 負荷後 15 mg/kg q8–12h</b> 或 linezolid 600 mg q12h<br/>曾有 CRAB、CR 菌 → colistin 5 mg/kg 負荷後 2.5 mg × (1.5 × CrCl＋30) q12h</div></div>
<div class="oc-rr"><div class="oc-k k-o">2</div><div class="oc-if"><b>HAP／VAP</b>，穩定、MDR 風險低</div><div class="oc-drug"><b>單一 anti-pseudomonal</b>：pip/tazo 4.5 g q6h、cefepime 2 g q8h、ceftazidime 2 g q8h、meropenem 1 g q8h 或 levofloxacin 750 mg qd<br/><b>台灣不例行 cover MRSA</b></div></div>
<div class="oc-rr"><div class="oc-k k-o">3</div><div class="oc-if">CAP＋<b>Pseudomonas</b> 風險</div><div class="oc-drug"><b>Anti-pseudomonal β-lactam</b>（同上）<b>± ciprofloxacin 400 mg q8–12h、levofloxacin 750 mg qd 或 amikacin</b>；藥敏出來降成單一</div></div>
<div class="oc-rr"><div class="oc-k k-a">4</div><div class="oc-if">CAP＋<b>MRSA</b> 風險</div><div class="oc-drug">基本處方＋<b>vancomycin 15–20 mg/kg q8–12h</b> 或 <b>linezolid 600 mg q12h</b>（vanco MIC ≥ 2 選 linezolid）</div></div>
<div class="oc-rr"><div class="oc-k k-a">5</div><div class="oc-if"><b>Lung abscess、empyema</b>、明顯吸入</div><div class="oc-drug"><b>Ampicillin/sulbactam 1.5–3 g q6h</b> 或 amox/clav 1.2 g q8h；或 ceftriaxone＋<b>metronidazole 500 mg q8h</b>；moxifloxacin 400 mg qd</div></div>
<div class="oc-rr"><div class="oc-k k-r">6</div><div class="oc-if"><b>ICU</b>（CURB-65 4–5、severe CAP）</div><div class="oc-drug"><b>Ceftriaxone 2 g qd</b>（或 amox/clav 1.2 g q8h、ampicillin/sulbactam）<br/>＋ <b>azithromycin 500 mg qd</b>／clarithromycin 500 mg q12h <b>或＋ levofloxacin 750 mg／moxifloxacin 400 mg qd</b><br/>🆕 Hydrocortisone 200 mg/day（CAPE COD），符合嚴重度 24 h 內開始</div></div>
<div class="oc-rr"><div class="oc-k k-b">7</div><div class="oc-if"><b>一般病房</b>（CURB-65 2–3）</div><div class="oc-drug"><b>Ceftriaxone 2 g qd</b>（或 amox/clav 1.2 g q8h、ampicillin/sulbactam 1.5–3 g q6h、cefuroxime 1.5 g q8h）<br/>＋ <b>azithromycin 500 mg qd</b> 或 clarithromycin 500 mg q12h<br/>另選：levofloxacin 750 mg qd 或 moxifloxacin 400 mg qd 單用（先排除 TB）</div></div>
<div class="oc-rr"><div class="oc-k k-g">8</div><div class="oc-if"><b>門診</b>（CRB-65 0–1）</div><div class="oc-drug">無共病：<b>amoxicillin 1 g q8h</b>、amox/clav 1–2 g q12h、cefuroxime 500 mg q12h；像非典型 → <b>doxycycline 100 mg q12h</b><br/>有共病或 3 個月內用過抗生素：β-lactam <b>± macrolide</b>，或 levofloxacin 750 mg／moxifloxacin 400 mg qd</div></div>
<div class="oc-rf"><b>台灣特有</b>：肺炎鏈球菌對 <b>azithromycin 已不可靠</b>（門診別單用 macrolide）｜<b>Mycoplasma</b> macrolide 抗藥高 → doxycycline、minocycline｜<b>H. influenzae</b> ampicillin 抗藥約 6 成｜<b>Legionella</b>：levofloxacin 750 mg 或 azithromycin，<b>β-lactam 無效</b>｜培養出來就<b>降階</b></div>
</div>
<div class="oc-dose">
<div><div class="oc-ct">改口服、出院（CAP）</div>T ≤ 37.8、HR ≤ 100、RR ≤ 24、SBP ≥ 90、SpO₂ ≥ 90%、<b>能吃、意識正常</b> → <b>IV 2–4 天改口服</b>（1B），不需觀察 24 h、不需重疊</div>
<div><div class="oc-ct">療程</div>CAP 穩定後 <b>5–7 天</b>、重度 <b>7 天</b>（🆕 ATS 2025：非嚴重 <b>3–5 天</b>、嚴重 ≥ 5 天）｜<b>HAP／VAP 7 天</b>｜肺炎鏈球菌菌血症 10–14 天｜Legionella 7–10 天（重症 21 天）</div>
<div><div class="oc-ct">要延長的</div>S. aureus 7–14 天（菌血症 4 週）｜Melioidosis ≥ 14 天＋口服 3–6 個月｜PCP：HIV 21、非 HIV 14 天｜empyema、abscess、necrotizing、neutropenia、非發酵 GNB</div>
</div>

<div class="oc-split" style="margin-top:0.9rem">
<div class="oc-card"><div class="oc-ct">治療失敗：先問這 4 件事</div>① <b>診斷錯</b>？PE、HF、肺癌、vasculitis、organizing pneumonia、藥物熱<br/>② <b>併發症</b>？Parapneumonic effusion、<b>empyema</b>、abscess、轉移性感染（IE、meningitis）<br/>③ <b>沒 cover 到</b>？抗藥菌、TB、黴菌、病毒、PCP<br/>④ <b>藥量不足</b>？Vancomycin、aminoglycoside 驗濃度</div>
<div class="oc-card"><div class="oc-ct">HAP／VAP 預防（VAP bundle）</div><b>每日評估拔管</b>（SBT）｜<b>床頭抬高 30–45°</b>｜<b>每日口腔照護</b>｜<b>每日中斷鎮靜</b>（SAT）｜手部衛生｜管路冷凝水倒掉、管路不定期換｜預期插管 &gt; 48–72 h 用聲門下抽吸</div>
</div>

<div class="oc-foot">❌ Legionella 用 ceftriaxone｜❌ 門診單用 azithromycin｜❌ 懷疑 TB 還用 levofloxacin、moxifloxacin｜❌ 用 PCT 決定要不要開始抗生素｜❌ HAP／VAP 例行 cover MRSA（台灣）｜❌ Colistin 當常規經驗用藥｜❌ 用 ertapenem 治 Pseudomonas｜❌ 為了「預防 VAP」常規用 PPI、H2RA｜❌ ETA 培養陽性的 VAT 給全身抗生素｜❌ 單看 CRP、PCT 追療效</div>
<div class="oc-note">依台灣肺炎診治指引 2018（表 2.3.1、2.7.1、2.7.2、2.7.3.1、2.7.3.2、3.6.1.1、3.6.1.2；圖 2.5.1、2.5.2、3.4.1）內容自製；🆕 標示 ATS/IDSA 2019、ATS 2025 CAP 指引的更新</div>
</div>

## 📌 必看表：CAP vs HAP／VAP 對照

| | CAP | HAP／VAP |
| --- | --- | --- |
| **定義** | 社區發生 | **HAP**：住院 ≥ 48 h 或出院 14 天內；**VAP**：插管 ≥ 48 h 後 |
| **台灣常見菌** | *S. pneumoniae* 23%、*Mycoplasma* 14%、*C. pneumoniae* 8%、*K. pneumoniae* 7%、*H. influenzae* 5% | ***P. aeruginosa*、*K. pneumoniae*、*A. baumannii***；*S. aureus* 約 10%（歐美 20–30%） |
| **台灣特殊** | **Melioidosis**（颱風後）、Q fever、scrub typhus；**macrolide 抗藥**（肺炎鏈球菌、*Mycoplasma*） | **CRKP 約 30%、CRAB 約 70%**（醫學中心 ICU 2017） |
| **嚴重度工具** | **CURB-65**（2B）；**CPIS 不適用** | CPIS **不當常規診斷**；可輔助監測與停藥（2C） |
| **血液培養** | 門診不常規（1C）；住院做（1C）；2 套各 10 mL（1B） | **例行做**（1C） |
| **呼吸道檢體** | 痰 Gram stain＋培養（1B）；嚴重 CAP 加**尿液抗原**（1B） | **ETA 半定量培養優先**（2C）；Gram stain 對 *S. aureus* NPV 高（2B） |
| **生物標記** | PCT 可輔助抗生素管理（1B）；🆕 不用 PCT 決定是否開始 | **PCT、CRP 都不用來決定開始**；**VAE 不用來診斷 VAP**（1A） |
| **經驗性治療** | 依 CURB-65：門診單方 → 中度 BL＋macrolide → ICU BL＋macrolide 或 FQ | MDR 風險低：單一 anti-pseudomonal；高或休克：兩類合併 |
| **MRSA** | 有風險才加（嚴重、cavitation、MRSA 病史等） | **==台灣不例行 cover==**；曾培養出或單位比例高才加 |
| **療程** | 達穩定後 **5–7 天**（1B）、重度 **7 天**（2C）；🆕 ATS 2025 非嚴重 **3–5 天** | **7 天**；非發酵菌可能較易復發 |
| **改口服** | 穩定後 **IV 2–4 天改口服**（1B） | 依藥敏降階 |
| **治療失敗判定** | **72 h** 分早期與晚期 | 治療 **48–96 h** 後惡化 |
| **預防** | **疫苗**：流感每年；🆕 2026 公費 **PCV20／PCV21 一劑** | **VAP bundle**：每日評估拔管、床頭 30–45°、口腔照護、每日中斷鎮靜；**不常規用制酸劑** |

## 分篇筆記

<div class="af-cards">
<a class="af-card internal" href="/infectious-disease/pneumonia/pna-1-definition-prevention">
<div class="af-num">①</div>
<div class="af-body"><div class="af-title">定義、分類與預防</div><div class="af-desc">CAP、HCAP（HDAP、NHAP）、HAP、VAP、RCW 肺炎的定義；一般預防；流感與肺炎鏈球菌疫苗（🆕 2026 PCV20／PCV21、RSV）</div><div class="af-cover">第一章｜圖二｜2-6 預防</div></div>
</a>
<a class="af-card internal" href="/infectious-disease/pneumonia/pna-2-cap-diagnosis">
<div class="af-num">②</div>
<div class="af-body"><div class="af-title">CAP 病原、診斷與嚴重度</div><div class="af-desc">台灣 CAP 病原與 MDR 危險因子、CURB-65、影像、血液與尿液檢查、痰與支氣管鏡、<b>治療失敗流程</b>、<b>病史與病原對應表</b></div><div class="af-cover">表 2.1、2.3.1、2.3.2、2.5.1、2.5.2｜圖 2.5.1、2.5.2</div></div>
</a>
<a class="af-card internal" href="/infectious-disease/pneumonia/pna-3-cap-treatment">
<div class="af-num">③</div>
<div class="af-body"><div class="af-title">CAP 與 HCAP 治療</div><div class="af-desc"><b>依 CURB-65 的經驗性用藥</b>、已知病原用藥與療程、改口服、FQ 與 TB、HCAP 分類用藥；🆕 ATS/IDSA 2019、ATS 2025（療程、類固醇）</div><div class="af-cover">表 2.7.1、2.7.2、2.7.4.1、2.7.4.2</div></div>
</a>
<a class="af-card internal" href="/infectious-disease/pneumonia/pna-4-special-pathogens">
<div class="af-num">④</div>
<div class="af-body"><div class="af-title">特殊病原與免疫不全</div><div class="af-desc">免疫不全宿主的病原、流感、隱球菌、麴菌、<b>PCP</b>、CMV、<b>類鼻疽</b>、TB、NTM 的診斷與治療</div><div class="af-cover">表 2.2.1–2.2.4、2.7.3.1–2.7.3.3｜圖 2.7.3</div></div>
</a>
<a class="af-card internal" href="/infectious-disease/pneumonia/pna-5-hap-vap">
<div class="af-num">⑤</div>
<div class="af-body"><div class="af-title">HAP／VAP</div><div class="af-desc">台灣 ICU 菌種與抗藥趨勢、MDR 危險因子、CPIS、VAE、呼吸道檢體、<b>VAP bundle</b>、經驗與針對性治療（colistin）；🆕 IDSA 2024 抗藥 GNB</div><div class="af-cover">表 3.1.1–3.1.3、3.2.1、3.2.2、3.6.1.1、3.6.1.2、3.6.2.1｜圖 3.4.1</div></div>
</a>
<a class="af-card internal" href="/infectious-disease/pneumonia/pna-exam">
<div class="af-num">⑥</div>
<div class="af-body"><div class="af-title">內專考點</div><div class="af-desc">104–114 年肺炎相關考古題 38 題（病原與宿主配對、Legionella、CURB-65、VAP bundle、melioidosis），附 2 題模擬題</div><div class="af-cover">CAP、HAP-VAP、Pneumonia-Chest 標籤</div></div>
</a>
</div>

## 依臨床情境找重點

### 急診遇到疑似 CAP

- <a class="internal" href="/infectious-disease/pneumonia/pna-2-cap-diagnosis#curb-65">CURB-65 分層</a>、<a class="internal" href="/infectious-disease/pneumonia/pna-2-cap-diagnosis#-cap-診斷流程">CAP 診斷流程</a>　<span class="af-where">②</span>
- <a class="internal" href="/infectious-disease/pneumonia/pna-3-cap-treatment#table-271cap-經驗性抗生素重新整理">經驗性抗生素表</a>　<span class="af-where">③</span>
- 該抽什麼：<a class="internal" href="/infectious-disease/pneumonia/pna-2-cap-diagnosis#血液培養">血液培養</a>、<a class="internal" href="/infectious-disease/pneumonia/pna-2-cap-diagnosis#尿液抗原">尿液抗原</a>　<span class="af-where">②</span>

### 住院後沒有改善

- <a class="internal" href="/infectious-disease/pneumonia/pna-2-cap-diagnosis#治療評估與治療失敗">CAP 治療失敗的原因與檢查</a>　<span class="af-where">②</span>
- 想想特殊病原：<a class="internal" href="/infectious-disease/pneumonia/pna-4-special-pathogens#免疫不全宿主要想的病原">免疫不全宿主</a>、<a class="internal" href="/infectious-disease/pneumonia/pna-4-special-pathogens#肺結核tb">TB</a>　<span class="af-where">④</span>

### 從安養院、洗腎室來的肺炎

- <a class="internal" href="/infectious-disease/pneumonia/pna-3-cap-treatment#健康照護相關肺炎hcap">HCAP 分類用藥</a>（與 🆕 美國的作法）　<span class="af-where">③</span>

### ICU 的 HAP／VAP

- <a class="internal" href="/infectious-disease/pneumonia/pna-5-hap-vap#經驗性治療">經驗性治療</a>、<a class="internal" href="/infectious-disease/pneumonia/pna-5-hap-vap#已知病原的治療">CRAB、CRE 用藥</a>　<span class="af-where">⑤</span>
- <a class="internal" href="/infectious-disease/pneumonia/pna-5-hap-vap#vap-bundle">VAP bundle</a>　<span class="af-where">⑤</span>

## 相關筆記

- [[pulmonology/emergent-airway-management|緊急呼吸道處置]]
- [[gastroenterology/acute-biliary-infection/index|急性膽道感染 TG18]]（另一個感染症指引系列）
- [[infectious-disease/covid-19-idsa/index|新冠肺炎 COVID-19（IDSA 指引）]]
- [[infectious-disease/influenza-idsa/index|流感 Seasonal Influenza（IDSA 2018 指引）]]
- [[infectious-disease/infectious-diarrhea-idsa/index|感染性腹瀉 Infectious Diarrhea（IDSA 2017 指引）]]
- [[infectious-disease/c-difficile-idsa/index|*C. difficile* 感染（IDSA/SHEA 2017＋2021）]]
- [[critical-care/severe-community-acquired-pneumonia|重症社區型肺炎 Severe CAP]]（Hall 重症醫學：ICU 層級的 CAP）

## 參考資料

- 台灣感染症醫學會、台灣胸腔暨重症加護醫學會。台灣肺炎診治指引 2018（主編：吳杰亮、李欣蓉、曾健華）。（參考資料庫：感染科／台灣肺炎指引.pdf）
- Metlay JP, et al. Diagnosis and Treatment of Adults with Community-acquired Pneumonia. *Am J Respir Crit Care Med* 2019;200:e45-e67.
- Jones BE, et al. Diagnosis and Management of Community-acquired Pneumonia. An Official ATS Clinical Practice Guideline. *Am J Respir Crit Care Med* 2025. doi:10.1164/rccm.202507-1692ST
- Kalil AC, et al. Management of Adults With HAP and VAP: 2016 Clinical Practice Guidelines by the IDSA and ATS. *Clin Infect Dis* 2016;63:e61-e111.
- Tamma PD, et al. IDSA 2024 Guidance on the Treatment of Antimicrobial-Resistant Gram-Negative Infections. *Clin Infect Dis* 2024.
- 衛生福利部疾病管制署。成人公費肺炎鏈球菌疫苗政策（2026）。
