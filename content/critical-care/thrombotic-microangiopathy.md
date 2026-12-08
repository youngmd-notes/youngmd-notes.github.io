---
title: 血栓性微血管病變 TTP、HUS and Thrombotic Microangiopathies
aliases:
  - Thrombotic microangiopathy
  - TMA
  - TTP
  - Thrombotic thrombocytopenic purpura
  - HUS
  - Hemolytic uremic syndrome
  - aHUS
  - iTTP
  - 血栓性血小板低下紫斑症
  - 溶血性尿毒症候群
tags:
  - 重症
  - 血液腫瘤
  - 腎臟
  - Hall Principles of Critical Care
---

> [!abstract] 一句話重點
> - **TMA = MAHA（schistocytes、LDH↑、haptoglobin↓、Coombs 陰性）＋血小板低＋器官傷害**，病理是小動脈與微血管的 hyaline thrombi
> - **最重要的分辨：TTP vs aHUS**，治療完全不同
>   - **TTP**：**ADAMTS13 < 10%**、**血小板 < 30k**、**Cr < 2.2**、神經症狀多 → **TPE＋caplacizumab＋類固醇＋rituximab（triple therapy）**
>   - **aHUS**：ADAMTS13 > 20%、**腎衰竭為主** → **anti-C5（eculizumab、ravulizumab）**；TPE 只用在 anti-CFH 抗體
>   - **STEC-HUS**：血便後 3–5 天、兒童多 → **支持治療**
> - **==懷疑 iTTP 就做 TPE，不要等 ADAMTS13 結果==**；但**一定在輸血漿前先抽 ADAMTS13**
> - **PLASMIC score ≥ 6**（或 French score 2 分）→ 高度懷疑 TTP；score 只能輔助，不能取代 ADAMTS13
> - **TTP 會侵犯心臟與腦**：約一半 **troponin 上升**（預後差）、stroke、seizure、NCSE → 進 ICU、心電監測、意識改變做 EEG
> - **先排除續發性 TMA**：malignant HTN、DIC、SLE、CAPS、HELLP、癌症、移植、藥物（mitomycin、clopidogrel、calcineurin inhibitor）
> - TPE 併發症：**導管**（出血、感染、血栓）、**citrate 毒性**（低 ionized Ca → 常規補 calcium gluconate）、**TRALI**、過敏

> [!info] 這篇的來源與讀法
> - **主要來源**：Zheng XL, Mustafa RA, Mangalmurti N. Chapter 94: Thrombotic Thrombocytopenic Purpura, Hemolytic Uremic Syndrome, and Other Thrombotic Microangiopathies. *Hall, Schmidt and Wood's Principles of Critical Care*, 5th ed（參考資料庫：`重症醫學/TMA重症.pdf`）
> - 原書作者 Zheng 也是 **ISTH 2020 TTP 指引**的主筆，原書的處置與該指引一致；之後的新資料已用 🆕 標出：
>   - **FDA 2023 recombinant ADAMTS13（Adzynma）**核准用於先天性 TTP（原書寫「將改變遊戲規則」）；**FDA 2025** 調查中和抗體相關死亡
>   - **不做 TPE 的 caplacizumab 方案**（2024 回溯研究、MAYARI phase 3）
> - 和 [[nephrology/therapeutic-plasma-exchange|血漿置換 TPE]] 分工：那篇是 TPE 的處方（EPV、置換液、ASFA category）與腎科 TMA 考題；這篇是 **ICU 裡 TMA 的診斷、分辨與器官支持**
> - **怎麼讀**：🔰 重症小白先讀（照著做）→ 🗺️ 總綱（值班一張圖）→ 📚 原書深入（為什麼）

## 🔰 重症小白先讀：血小板低＋溶血的病人

> [!info] 這段在做什麼
> 把原書整合成一條能照著做的路線。實際藥物與劑量依院內藥典、protocol 與血液科意見調整。

### 先建立兩個觀念

1. **TMA 是「症候群」，不是診斷**：MAHA＋血小板低的病人，要找出是 **TTP、aHUS、STEC-HUS，還是續發性 TMA**（DIC、malignant HTN、SLE、HELLP、癌症、藥物）——**治療完全不同**
2. **iTTP 不治療幾乎 100% 死亡、治療後死亡率 < 5%**：所以**懷疑就先做 TPE**，用「時間」換「診斷」；但**輸血漿前一定先抽 ADAMTS13**，不然之後的結果就不準了

> [!tip] 一句話版本
> **「看到 schistocytes＋血小板低：先抽 ADAMTS13 → 算 PLASMIC → 高度懷疑 TTP 就 TPE＋類固醇（＋caplacizumab、rituximab）；腎衰竭為主、ADAMTS13 正常 → 想 aHUS 用 anti-C5」**

### TMA 的四大類一眼看

<div class="ov">
<div class="ov-head">🧭 TMA 的四大類（依原書內容整理）</div>
<div class="ov-grid">
<div class="ov-card"><div class="ov-t">① TTP</div><ul><li><b>iTTP（99%）</b>：抗 ADAMTS13 IgG</li><li>hTTP（&lt; 1%）：ADAMTS13 突變；新生兒、懷孕誘發</li><li><b>血小板 &lt; 30k</b>、腎功能多半還好</li><li>神經、心臟侵犯多</li></ul></div>
<div class="ov-card"><div class="ov-t">② STEC-HUS</div><ul><li><b>血便後 3–5 天</b></li><li>兒童多、<b>O157:H7</b> 約 60%</li><li>腎衰竭為主</li><li>支持治療，預後通常好</li></ul></div>
<div class="ov-card"><div class="ov-t">③ aHUS（complement-mediated）</div><ul><li>補體調節蛋白突變（<b>CFH</b>、CFI、MCP、CFB、C3、TM）或 <b>anti-CFH 抗體</b></li><li><b>腎衰竭最嚴重</b></li><li>ADAMTS13 正常或輕度下降</li><li><b>Anti-C5</b></li></ul></div>
<div class="ov-card"><div class="ov-t">④ 續發性 TMA</div><ul><li><b>DIC</b>（PT、aPTT 延長、fibrinogen 低）</li><li><b>Malignant HTN</b>、SLE、CAPS</li><li><b>HELLP</b>、preeclampsia</li><li>癌症、HSCT、藥物</li></ul></div>
</div>
</div>

### 🧮 實戰演練：意識混亂、血小板 12k 的年輕女性

> [!info] 虛構病例，自行設計；原書沒有這個病例

> [!example] 情境
> 34 歲女性、**60 kg**，3 天來疲倦、頭痛，今天**講話含糊、右手無力**來急診，30 分鐘後恢復。Hb 7.8 g/dL、**血小板 12,000/µL**、LDH 1,480 U/L、indirect bilirubin 3.1 mg/dL、haptoglobin 測不到、**Cr 1.1**、PT/aPTT 正常、fibrinogen 正常、**troponin I 上升**。抹片：**schistocytes 4–5/HPF**。

**第 0 分鐘：這是 TMA 嗎？**

- **MAHA**：Hb 低、LDH↑、indirect bilirubin↑、haptoglobin 測不到、**schistocytes**
- **血小板 12k** → 符合 TMA
- **PT、aPTT、fibrinogen 正常** → 不像 **DIC**
- 先送 **Coombs test**（陰性才是 MAHA，陽性要想 Evans syndrome）

**第 10 分鐘：算 PLASMIC score**

| 項目 | 病人 | 分數 |
| --- | --- | --- |
| 血小板 < 30k | 12k | 1 |
| 溶血（indirect bil > 2、retic > 2.5% 或 haptoglobin 測不到） | 有 | 1 |
| 一年內沒有 active cancer | 沒有 | 1 |
| 沒有器官或幹細胞移植 | 沒有 | 1 |
| **INR < 1.5** | 正常 | 1 |
| **MCV < 90 fL** | 86 | 1 |
| **Cr < 2.0 mg/dL** | 1.1 | 1 |
| **合計** | | **7** → 原表：嚴重 ADAMTS13 缺乏機率 **66–82%** |

- French score：血小板 < 30k＋Cr < 2.25 → **2 分**（> 90%）

**第 20 分鐘：先抽血，再輸血漿**

- **ADAMTS13 activity＋inhibitor（anti-ADAMTS13 IgG）一定要在輸任何血漿前抽**，結果晚幾天出來沒關係
- 同時抽：**ANA**（排除 SLE）、**β-hCG**、HIV、肝功能、**troponin**、血型與交叉試驗
- **不要預防性輸血小板**（除非要放導管或有出血；原書：放導管前輸血小板不增加死亡）

**第 1 小時：治療（照會血液科、血庫、腎臟科）**

- **TPE 當天開始**：**1.0–1.5 倍 plasma volume**，置換液用 **FFP**（cryo-poor plasma、S/D plasma 效果相同）；TPE 還沒準備好 → **先輸 FFP**
- **Caplacizumab**：**11 mg IV（TPE 前至少 15 分鐘）→ TPE 後 11 mg SC**；之後每天 TPE 後 SC，停 TPE 後再打 **30 天**（依 FDA 仿單）
- **類固醇**：methylprednisolone 或 prednisone
- **Rituximab**：每週一次
- **導管**：**超音波引導**放 apheresis catheter

**第 2–5 天：監測**

- 每天 **血小板、LDH、Hb、Cr、troponin**；**ionized Ca**（citrate 毒性）
- 神經症狀通常**最先改善**，接著血小板、溶血、腎功能
- **血小板 > 150k 且 LDH < 2 倍上限持續 2 天** → 停 TPE
- 停 TPE 前後測 ADAMTS13：**仍 < 10% 或 inhibitor 高** → 繼續 caplacizumab＋每週 rituximab，直到 ADAMTS13 ≥ 20%

> [!tip] 這個病人教了我們什麼
> 1. **年輕人短暫神經症狀＋血小板極低＋溶血 → TTP**；**pentad 只有 7% 病人全部都有**，不要等發燒、腎衰竭
> 2. **PT、aPTT、fibrinogen 正常**是和 DIC 分開的第一步
> 3. **ADAMTS13 先抽、TPE 不等結果**
> 4. **Troponin 上升是死亡的預測因子** → ICU、心電監測

### 🩺 每天查房：TMA 五問

| # | 問題 | 看什麼 | 怎麼決定 |
| --- | --- | --- | --- |
| 1 | **診斷有更確定嗎？** | **ADAMTS13 activity、inhibitor**、補體（C3、C4）、ANA、stool STEC | < 10% → TTP；> 20% → 想 aHUS 或續發；10–20% → 臨床判斷 |
| 2 | **治療有反應嗎？** | **血小板、LDH**、Hb、Cr、神經學檢查 | 第 7 天血小板還沒正常、第 5 天 LDH 沒明顯下降 → **refractory**，照會血液科 |
| 3 | **器官有沒有受傷？** | **Troponin**、ECG、意識（EEG）、Cr、尿量、SpO₂ | Troponin↑ → 心電監測；意識改變 → **cEEG**；AKI → 透析評估 |
| 4 | **TPE 的併發症？** | **Ionized Ca**、代謝性鹼中毒、導管部位、發燒、呼吸 | 低 iCa → calcium gluconate；喘＋低血氧 → 想 **TRALI** |
| 5 | **藥物副作用？** | Caplacizumab：**出血**；rituximab：輸注反應、感染；類固醇：血糖 | 有出血或要做侵入性處置 → 和血液科討論是否暫停 caplacizumab |

### 🚑 出狀況怎麼辦

| 狀況 | 先想到 | 怎麼處理 |
| --- | --- | --- |
| **MAHA＋血小板 < 30k、Cr 正常、神經症狀** | **iTTP** | 抽 ADAMTS13 → **TPE＋類固醇＋caplacizumab＋rituximab** |
| **MAHA＋血小板低＋AKI 很嚴重、高血壓** | **aHUS** 或 **malignant HTN** | 控制血壓；ADAMTS13 > 20% → 補體、基因；**anti-C5**（先打腦膜炎球菌疫苗） |
| **血便後 3–5 天 AKI＋溶血（兒童多）** | **STEC-HUS** | 支持治療、透析；O104:H4 等嚴重株可考慮 TPE＋抗生素＋eculizumab |
| **PT、aPTT 延長、fibrinogen 低、sepsis** | **DIC** | 治療原因；DIC 的 FDP、D-dimer 高（TTP 也可能高） |
| **懷孕末期、RUQ 痛、肝指數很高** | **HELLP** | **盡快生產**（接近足月）；ADAMTS13 < 10% 少見；TPE 通常無效 |
| **產後才出現、腎衰竭為主** | **Pregnancy-associated aHUS** | ADAMTS13 排除 TTP；**eculizumab**（off-label） |
| **SLE 病人 TMA** | iTTP on SLE、lupus flare、aHUS、CAPS | **ADAMTS13** 分辨；有特定 CVD 就治療 CVD |
| **TTP 病人意識波動、抽搐** | **Seizure、NCSE、stroke** | **cEEG**、ASM、MRI；TPE 加 ASM 多能完全恢復（見 [[critical-care/icu-seizures|ICU 的 Seizure]]） |
| **TTP 病人胸痛、心律不整、休克** | **心肌微血栓** | ECG、troponin、echo；心電監測 |
| **TPE 中嘴巴麻、手抽筋、QT 延長** | **Citrate 毒性 → 低 ionized Ca** | **Calcium gluconate**；追 iCa |
| **TPE 中或後 6 小時內喘、低血氧** | **TRALI**（或 TACO） | **停止血漿輸注**、通知血庫做抗體檢查、支持治療 |
| **TPE 導管處出血** | 血小板極低 | 加壓；放導管前可考慮輸血小板（原書：不增加死亡） |
| **導管病人發燒** | **Catheter-related BSI** | 血液培養、經驗性抗生素；不再需要 TPE 就**盡快拔管** |
| **停 TPE 後血小板又掉** | **Exacerbation**（ADAMTS13 仍 < 10%） | 重啟 TPE；caplacizumab 延長；rituximab |

### 👥 特殊病人速查

| 病人 | 重點 |
| --- | --- |
| **懷孕** | **hTTP** 多在第一次懷孕的**第三孕期**；**iTTP** 常在 **20 週後**；HELLP 要分辨（**肝壞死明顯、無 CNS**）；hTTP → 血漿輸注、iTTP → TPE；**接近足月以生產為主** |
| **產後** | 腎衰竭為主、無神經症狀與發燒 → **pregnancy-associated aHUS**；94% 在產後診斷、70% 在剖腹產後 |
| **吃 ticlopidine** | > 2 週後、血小板嚴重低、腎功能正常、**ADAMTS13 嚴重缺乏（自體抗體）** → **TPE 反應快** |
| **吃 clopidogrel** | 很少有 ADAMTS13 嚴重缺乏或抗體 → 機轉不同（非免疫） |
| **HSCT、癌症、mitomycin** | 續發性 TMA；先排除才診斷 iTTP |
| **SLE** | 7/64（11%）原本診斷 TTP/HUS 的病人其實有 lupus；TMA on SLE 死亡率 34–62.5% |
| **兒童** | 多是 STEC-HUS；反覆發作 → 想 aHUS；新生兒溶血、反覆「ITP」合併貧血 → 想 **hTTP** |
| **aHUS 等腎移植** | **MCP 突變**復發率低（0–20%）可單獨換腎；**CFH（75–90%）、CFI、C3** 復發高 → 考慮**肝腎合併移植** |

### 💬 護理師常問

> [!question]- 「血小板只有 10k，要不要先輸血小板？」
> - **TTP 原則上不預防性輸血小板**：會加重微血栓（傳統觀念）
> - 例外：**要放 TPE 導管**或**危及生命的出血** → 原書：放導管前輸血小板，死亡率與併發症沒有差別
> - 導管用**超音波引導**

> [!question]- 「ADAMTS13 要送外院，結果 3–5 天才回來，要等嗎？」
> - **不要等**：臨床高度懷疑（PLASMIC 高分）就開始 TPE
> - 但**輸血漿前一定要先抽好**，否則之後驗到的是輸進去的 ADAMTS13

> [!question]- 「TPE 中病人說嘴巴麻麻的？」
> - **Citrate 抗凝**會結合 Ca → **低 ionized Ca**（還有代謝性鹼中毒）
> - 原書建議 TPE 中**常規給 calcium gluconate**，並追 **ionized Ca**

> [!question]- 「Eculizumab 打之前要準備什麼？」
> - **腦膜炎球菌疫苗**（FDA 仿單 boxed warning：嚴重腦膜炎球菌感染）；來不及打疫苗就要先用預防性抗生素
> - 依院內流程申請（藥物昂貴、常需事前審查）

> [!question]- 「HUS 的小孩可以給抗生素止瀉嗎？」
> - 傳統認為 **STEC 用抗生素可能增加 Shiga toxin 釋放**，多數不給；也**避免止瀉藥**（一般建議）
> - 2011 德國 O104:H4 爆發：TPE＋抗生素＋eculizumab 合併使用效果好，但這是特殊情境

### 📝 醫囑範例（依院內藥典與 protocol 調整）

> [!example] 範例 A：疑似 iTTP（60 kg）
> - **送檢（輸血漿前）**：ADAMTS13 activity、inhibitor／anti-ADAMTS13 IgG、CBC、抹片、retic、LDH、haptoglobin、indirect bilirubin、Coombs、PT/aPTT/fibrinogen/D-dimer、Cr、troponin、UA、β-hCG、ANA
> - **TPE daily**：1.0–1.5 plasma volume，置換液 **FFP**；**calcium gluconate** 依 protocol；追 **ionized Ca**
> - **Caplacizumab 11 mg IV**（第一次 TPE 前 ≥ 15 分鐘）→ **11 mg SC** TPE 後，每天；停 TPE 後再 **30 天**（依 FDA 仿單；ADAMTS13 仍低可延長）
> - **Methylprednisolone**（依院內 protocol；常見 1 mg/kg/day 或高劑量 pulse）
> - **Rituximab** 每週（劑量依血液科）
> - 停 TPE 條件：**血小板 > 150k 且 LDH < 2 倍上限，持續 2 天**

> [!example] 範例 B：aHUS（成人）
> - **Eculizumab 900 mg IV 每週 × 4 → 第 5 週 1200 mg → 之後每 14 天 1200 mg**（原書）
> - **先打腦膜炎球菌疫苗**（MenACWY＋MenB）；必要時預防性抗生素
> - 送：**C3、C4、CFH、CFI、anti-CFH 抗體**、基因檢測（CFH、CFI、MCP、CFB、C3、TM、DGKE）
> - Anti-CFH 抗體陽性 → **TPE** 也有角色

## 🗺️ 總綱：MAHA＋血小板低的病人

<div class="oncall">
<div class="oc-start">血小板 &lt; 150k（或比基準掉 ≥ 30%）＋MAHA（schistocytes、LDH↑、haptoglobin↓、Coombs 陰性）→ <b>先抽 ADAMTS13（輸血漿前）</b>、PT/aPTT/fibrinogen、Cr、troponin、ANA、β-hCG</div>

<div class="oc-q"><span class="oc-n">1</span><div><span class="oc-qt">是續發性 TMA 嗎？</span><small>原書 Table 94-2；Figure 94-5</small></div></div>
<div class="oc-split three">
<div class="oc-box b"><span class="oc-ans">DIC</span><br/><b>PT、aPTT 延長</b>、<b>fibrinogen 低</b>、FDP 高<br/>有 sepsis、外傷、產科併發症<br/>→ 治療原因</div>
<div class="oc-box a"><span class="oc-ans">懷孕相關</span><br/><b>HELLP</b>：&gt; 34 週、肝指數很高、RUQ 痛 → <b>生產</b><br/>Preeclampsia：MAHA 2–15%<br/>產後腎衰竭為主 → p-aHUS</div>
<div class="oc-box b"><span class="oc-ans">其他</span><br/><b>Malignant HTN</b>、<b>SLE</b>、CAPS、vasculitis<br/>癌症、<b>HSCT</b><br/>藥物：mitomycin、clopidogrel、calcineurin inhibitor<br/>→ 治療原病</div>
</div>

<div class="oc-q"><span class="oc-n">2</span><div><span class="oc-qt">像 TTP 還是 HUS？</span><small>原書 Table 94-1（French／PLASMIC）、Figure 94-5</small></div></div>
<div class="oc-split">
<div class="oc-box r"><span class="oc-ans">像 TTP</span><br/><b>血小板 &lt; 30k</b>＋<b>Cr &lt; 2.2</b><br/>PLASMIC <b>6–7</b>（66–82%）、French <b>2 分</b>（94%）<br/>神經症狀、troponin↑<br/>ADAMTS13 <b>&lt; 10%</b>（確診）</div>
<div class="oc-box b"><span class="oc-ans">像 HUS</span><br/>血小板 ≥ 30k＋<b>Cr ≥ 2.2</b><br/>血便前驅 → <b>STEC-HUS</b><br/>反覆、家族史、產後 → <b>aHUS</b><br/>ADAMTS13 <b>&gt; 20%</b>；ADAMTS13 10–20% → 臨床判斷</div>
</div>

<div class="oc-rx">
<div class="oc-rxh">💊 治療（依原書 Figure 94-5 與內文重新整理；caplacizumab 劑量依 FDA 仿單）</div>
<div class="oc-rr"><div class="oc-k k-r">iTTP</div><div class="oc-if"><b>Triple therapy</b><br/>高度懷疑就開始</div><div class="oc-drug"><b>TPE daily</b>（1.0–1.5 PV，FFP）｜無法 TPE → 先輸 FFP、轉院｜<b>Caplacizumab</b> 11 mg IV → 11 mg SC qd（停 TPE 後 30 天）｜<b>類固醇</b>｜<b>Rituximab</b> 每週｜停 TPE：<b>血小板 &gt; 150k＋LDH &lt; 2× ULN 持續 2 天</b>｜Refractory：MMF、cyclosporine、cyclophosphamide、eculizumab</div></div>
<div class="oc-rr"><div class="oc-k k-o">hTTP</div><div class="oc-if"><b>ADAMTS13 突變</b><br/>無 inhibitor</div><div class="oc-drug"><b>間歇性血漿輸注（FFP）</b>｜🆕 <b>Recombinant ADAMTS13（Adzynma）</b>：FDA 2023 核准預防或急性期使用</div></div>
<div class="oc-rr"><div class="oc-k k-a">aHUS</div><div class="oc-if"><b>補體</b>突變或抗體</div><div class="oc-drug"><b>Eculizumab</b> 900 mg IV qw × 4 → 1200 mg 第 5 週 → q2w（或 <b>ravulizumab</b>）｜<b>先打腦膜炎球菌疫苗</b>｜TPE 只用在 <b>anti-CFH／CFI 抗體</b></div></div>
<div class="oc-rr"><div class="oc-k k-g">STEC</div><div class="oc-if"><b>STEC-HUS</b></div><div class="oc-drug"><b>支持治療</b>（約 50% 需透析、75% 輸 RBC）｜O157:H7 預後通常好（死亡約 4%、25% 慢性腎功能不全）｜O104:H4 嚴重株：TPE＋抗生素＋eculizumab</div></div>
<div class="oc-rf"><b>不確定是哪一種、病人很重</b>：原書——重症病人不論診斷，TPE 都降低腎衰竭與死亡 → <b>可先試 TPE</b></div>
</div>

<div class="oc-q"><span class="oc-n">3</span><div><span class="oc-qt">要不要進 ICU？器官怎麼顧？</span><small>原書 Treatment、Organ failure</small></div></div>
<div class="oc-split three">
<div class="oc-box r"><span class="oc-ans">ICU 適應症</span><br/><b>Troponin↑</b>、嚴重神經症狀<br/>休克、酸中毒<br/>腎衰竭、呼吸衰竭</div>
<div class="oc-box a"><span class="oc-ans">器官</span><br/>心：約 50% troponin↑ → <b>心電監測</b><br/>腦：stroke、seizure、<b>NCSE</b> → 意識改變做 <b>cEEG</b><br/>肺：ARDS；aHUS 較多肺出血</div>
<div class="oc-box b"><span class="oc-ans">TPE 併發症（26%、死亡 2.8%）</span><br/>導管：出血、氣胸、感染、血栓 → <b>超音波引導</b>、用完就拔<br/><b>Citrate</b>：低 iCa、鹼中毒 → calcium gluconate<br/>血漿：過敏、<b>TRALI</b></div>
</div>

<div class="oc-note">依 Hall's Principles of Critical Care 5th ed, Chapter 94 整理，自製；🆕＝FDA 2023 Adzynma</div>
</div>

## 📚 原書深入

> [!info] 以下依原書 Chapter 94 的順序整理
> 上面的小白版是「怎麼做」；以下是「為什麼」：歷史、分類、機轉、診斷與鑑別、治療證據。新資料已用 🆕 標在對應段落。

## 1. 原書重點（Key points）

- **TMA**：**MAHA＋血小板低**＋不同程度的器官功能異常；來自**內皮傷害**與**廣泛微血管血栓**
- **TTP**：遺傳或後天（免疫）**ADAMTS13 缺乏**；**HUS**：**STEC** 及／或遺傳或後天的**補體活化與調節異常**
- TTP 要和 HUS 及其他 TMA 分辨：**malignant HTN、DIC、合併 vasculitis 的膠原血管疾病、CAPS、HELLP**
- **iTTP 標準治療：triple therapy**——每天 **TPE**、**caplacizumab**、**免疫抑制**（類固醇、rituximab）；**hTTP** 可能只需間歇性**血漿輸注**
- **aHUS／cHUS**：考慮 **anti-C5 單株抗體**（eculizumab、ravulizumab）

## 2. 歷史與分類

**歷史**

- **1924 Moschowitz**：16 歲女孩，蒼白、瘀點、發燒、偏癱，快速死亡；解剖見**末端小動脈與微血管 hyaline thrombi**
- **1966 Amorosi & Ultmann**：TTP **pentad**——血小板低、MAHA、神經症狀、腎衰竭、發燒
- **Schulman（1960）、Upshaw（1978）**：輸**新鮮血漿**有效 → 推測缺少某個血漿因子
- **2001**：選殖出 **ADAMTS13**（切 VWF 的 metalloprotease）
- **1955 Gasser**：描述 HUS；HUS = **MAHA＋血小板低＋腎衰竭為主**（有無腹瀉前驅）；過去用 **TPE 治療 HUS 效果有限**

**TTP 分類**

| | hTTP（Upshaw–Schulman syndrome） | iTTP |
| --- | --- | --- |
| 比例 | **< 1%** | **99%** |
| 機轉 | **ADAMTS13 基因突變**（多為 compound heterozygous）→ 蛋白錯誤折疊、留在細胞內 | **抗 ADAMTS13 IgG**（主要針對 **Cys-rich／spacer domain**） |
| 族群 | 新生兒、幼童（感染誘發）；育齡女性（**懷孕誘發**） | 成人；年發生率每百萬 3–10 人 |
| 治療 | **間歇性輸 FFP**；未來：recombinant ADAMTS13、AAV8 基因治療（原書；已更新，見下方 🆕） | Triple therapy |

- **iTTP 要先排除續發原因**：HSCT、播散性癌症、藥物（**mitomycin、ticlopidine、clopidogrel**）

> [!info] 🆕 新版核准（FDA，recombinant ADAMTS13［Adzynma］，2023）
> - **2023 年 11 月 FDA 核准** Adzynma，是第一個用於**先天性 TTP（cTTP）**的**預防性或急性期（on-demand）**酵素替代治療，成人與兒童都可用
> - 依據：46 位病人的隨機交叉試驗，和血漿治療比較 TTP 事件
> - **2025 年 11 月 FDA 發布調查**：有病人用 Adzynma 後產生 **ADAMTS13 中和抗體**而死亡
> - **iTTP 不是適應症**（iTTP 的問題是抗體抑制，不是缺酵素）

**HUS 分類**

| | STEC-HUS | aHUS（complement-mediated，cHUS） |
| --- | --- | --- |
| 比例 | HUS 的 **~90%** | ~10% |
| 時機 | 腹瀉前驅後 **4–6 天**（另一段寫 3–5 天）；**> 70% 有血便** | 常有感染等誘發；可反覆 |
| 病原 | **E. coli O157:H7（~60%）**；Shigella dysenteriae、Citrobacter freundii；O104:H4（德國爆發 845 例）、O26、O111、O145 | **~60%** 有補體調節或活化基因突變；HSCT 後補體活化 |
| 年發生率 | — | 每百萬 2–9 人 |
| 預後 | O157:H7 支持治療後通常很好；**O104:H4** 較複雜 | 過去用 TPE：血小板、LDH 改善，但 **ESRD ~50%、死亡 ~25%** 沒改變 |

## 3. 病生理

**病理**

- **Hosler 56 例解剖**：
  - **TTP**：**血小板豐富的血栓**，分布在**心臟、胰臟、腎臟、腎上腺、腦**
  - **HUS**：**fibrin／紅血球豐富的血栓**，**大多侷限在腎臟**
- → TTP 和 HUS 機轉不同，不是同一疾病的光譜（但近年研究顯示三者可能都有**補體活化**的共同路徑）

**TTP：ADAMTS13 與 VWF**

<div class="orig-fig" data-src="重症醫學/tma-originals/figure-01.png" data-label="Figure 94-1"></div>

- 內皮細胞剛釋放的 **ultra-large VWF（ULVWF）multimers** 有高度黏血小板能力
- 正常：**ADAMTS13** 在血流剪力下切開 VWF 的 **Tyr1605–Met1606** → multimer 變小 → 不會過度聚集血小板
- TTP：ADAMTS13 **突變**（hTTP）或被**自體抗體抑制**（iTTP）→ ULVWF 堆積 → **小動脈與微血管血小板血栓**
- 慢性復發 TTP 的血漿有 ULVWF，但**急性期反而沒有**（被血栓消耗掉）
- 原書 Figure 94-1：A 正常 ADAMTS13 切 ULVWF；B ADAMTS13 缺乏或被抑制 → 血小板聚集成血栓（示意圖，僅存私人原圖）

**特殊 TTP**

| 類型 | 原書重點 |
| --- | --- |
| **Thienopyridine** | 約 **1/5** TTP 和 thienopyridine 有關；**ticlopidine**（> 90 例）：多在 **> 2 週**後、血小板嚴重低、**腎功能正常**、**ADAMTS13 嚴重缺乏（自體抗體）**、**TPE 反應快**；**clopidogrel**（39 例）：很少有 ADAMTS13 嚴重缺乏或抗體 → **機轉不同**（非免疫） |
| **懷孕相關** | 可新發或誘發 hTTP、iTTP；第一到第三孕期、產後都可能；**hTTP 多在第一次懷孕的第三孕期**、**iTTP 常在 20 週後**；母親死亡、長期併發症、早產、死胎 → **hTTP 輸血漿、iTTP 做 TPE** |
| **和 HELLP 分辨** | 第三孕期或足月 → **肝損傷嚴重但沒有 CNS → HELLP**；HELLP 的 ADAMTS13 可降低，但 **< 10% 不常見**；HELLP 治療：支持、**seizure 預防**、**血壓控制**；遠離足月 → 類固醇；接近足月 → **盡快生產**；**TPE 常無效** |

**STEC-HUS 的機轉**

<div class="orig-fig" data-src="重症醫學/tma-originals/figure-02.png" data-label="Figure 94-2"></div>

<div class="ov">
<div class="ov-head">🦠 STEC-HUS 的機轉（依原圖 Figure 94-2 內容重新繪製）</div>
<div class="ov-grid">
<div class="ov-card"><div class="ov-t">① 感染</div><ul><li>腸道感染 → <b>血便</b></li><li>產生 <b>Shiga toxin（Stx1、Stx2）</b></li><li>穿過腸上皮進入血流</li></ul></div>
<div class="ov-card"><div class="ov-t">② 運送</div><ul><li>Stx 結合<b>白血球</b></li><li>經 <b>Gb3 receptor</b> 到腎、腦、肝、胰、心</li></ul></div>
<div class="ov-card"><div class="ov-t">③ 內皮傷害</div><ul><li><b>A subunit</b>：打 28S rRNA → 蛋白合成停止、凋亡</li><li><b>B subunit</b>：↑ ULVWF、tissue factor、P-selectin、cytokine；<b>↓ thrombomodulin</b></li></ul></div>
<div class="ov-card"><div class="ov-t">④ 結果</div><ul><li>↑ 血小板黏附與聚集</li><li>↑ <b>補體活化</b></li><li>↑ fibrin 形成</li><li>→ <b>腎臟</b>為主的 TMA</li></ul></div>
</div>
</div>

**aHUS 的機轉**

<div class="orig-fig" data-src="重症醫學/tma-originals/figure-03.png" data-label="Figure 94-3"></div>

- 三條補體路徑（**classical**：C1q 結合免疫複合體；**lectin**：MBL 結合甘露糖；**alternative**：C3 自發活化）→ C3 convertase → C5 convertase → **MAC（C5b-9）** → 細胞溶解
- aHUS：**補體調節蛋白失去功能**或**活化蛋白過度活化** → 補體不受控 → MAC、血小板活化 → 內皮傷害與微血栓
- 原書 Figure 94-3：三條補體路徑與各調節蛋白作用的位置；**eculizumab 作用在 C5**，阻止 MAC 形成（示意圖，僅存私人原圖）

| 基因 | 功能 | 比例與重點 |
| --- | --- | --- |
| **CFH** | 肝臟合成；幫 CFI 分解 C3b | 突變 **60–70% 集中在 C 端 CCP19–20**；也有 **anti-CFH 自體抗體** |
| **CFI** | 肝臟合成 serine protease；切 C3b、C4b | **5–12%**；都是 heterozygous；也有 anti-CFI 抗體 |
| **MCP** | 膜上調節蛋白（紅血球以外都有），**腎臟內皮表現高** | **10–13%**；**換腎後復發率低** |
| **CFB** | Alternative pathway convertase 的成分 | **Gain-of-function，1–3%** |
| **C3** | 補體核心 | Gain-of-function；**血清 C3 持續偏低** |
| **TM（thrombomodulin）** | 抗凝、抑制補體 | **3–5%**；常在感染後發病 |
| **DGKE** | 抑制血小板 DAG 訊號 | 失去功能 → 血小板活化；是否與補體有關仍有爭議 |

**Pregnancy-associated aHUS（p-aHUS）**

- 常被誤診為 TTP 或 HELLP → 延遲診斷
- 系統性回顧 60 例：**94% 在產後**診斷、**70% 在剖腹產後**、58% 是初產婦
- **臨床診斷**即可（不需基因）；但**一定要驗 ADAMTS13 排除 TTP**
- **Eculizumab**（off-label，孕婦被排除在試驗外）：17 例**沒有**持續腎衰竭、透析或死亡；未用者 **24%** 有嚴重併發症（2 位母親死亡、7 位 ESRD 或透析）

## 4. 診斷

**臨床表現**

- **高度懷疑**是早期診斷的關鍵
- 定義：**血小板 < 150 × 10⁹/L 或比基準下降 30%**＋**MAHA**（Hb < 10 g/dL、LDH↑、**Coombs 陰性**、**破碎紅血球**）± 器官傷害（神經、心肌、腎）
- **==經典 pentad 只有 7% 病人全部都有==** → 不要等
- 原因不明 iTTP 表現差異很大：可只有 MAHA＋血小板低好幾週；也可腹痛、**突然昏厥**、意識不清、發燒、低血氧、**MI**、嚴重高血壓

**PLASMIC 與 French score**

<div class="orig-fig" data-src="重症醫學/tma-originals/table-01.png" data-label="Table 94-1"></div>

| 項目 | French score | PLASMIC score |
| --- | --- | --- |
| 血小板 | **< 30 × 10⁹/L**（1） | **< 30 × 10⁹/L**（1） |
| Creatinine | **< 2.25 mg/dL**（1） | **< 2.0 mg/dL**（1） |
| 溶血（indirect bil > 2、retic > 2.5% 或 haptoglobin 測不到） | 內建前提 | 1 |
| 一年內沒有 active cancer | 內建前提 | 1 |
| 沒有器官或幹細胞移植 | 內建前提 | 1 |
| **INR < 1.5** | 內建前提 | 1 |
| **MCV < 90 fL** | 不列入 | 1 |
| **嚴重 ADAMTS13 缺乏的機率** | 0 分 2%；1 分 70%；**2 分 94%** | 0–4 分 0–4%；5 分 5–24%；**6–7 分 66–82%** |

- 依原表內容重新整理；French score 用在已排除癌症、移植、DIC 的病人
- 內文：**血小板 < 30k＋Cr < 2.25** 且無續發原因 → **> 90%** 嚴重 ADAMTS13 缺乏；**PLASMIC ≥ 5**：敏感度 0.99、特異度 0.57 → **< 5 分不太可能是 TTP**
- **==Score 不能取代 ADAMTS13 檢驗==**

**何時懷疑 hTTP**：新生兒嚴重溶血、嬰兒血小板低＋黃疸、兒童反覆「ITP」合併貧血、**ADAMTS13 持續測不到但沒有 inhibitor**、**第一孕期**的 TTP

**STEC-HUS vs aHUS（兒童）**：血便 3–5 天後的 TMA → STEC-HUS 不難診斷；**反覆發作 → aHUS**（荷比 45 例：多在 1–7 歲發病，**85%** 第一次發作前有腸胃或上呼吸道感染）；**ADAMTS13 是分辨 hTTP 與 aHUS 的關鍵**

**實驗室檢查**

| 檢查 | 原書重點 |
| --- | --- |
| **初始** | CBC、**抹片**、Cr、LDH、**troponin**、haptoglobin、indirect bilirubin、UA，必要時神經影像 |
| **ADAMTS13** | **activity、inhibitor 或 anti-ADAMTS13 IgG**——**==輸血漿或輸血前先抽==**，即使結果要幾天 |
| **貧血** | 一定有、可很嚴重；網狀紅血球明顯上升，偶見有核紅血球 |
| **抹片** | **Schistocytes、helmet cells、三角形**；**沒有明顯破碎（通常 2–3 個／HPF）不能排除** TTP／HUS |
| **血小板** | **TTP 更嚴重（通常 < 30k）**，HUS 較輕 |
| **Haptoglobin** | 明顯下降或測不到 |
| **LDH** | TTP 明顯上升（**全身器官缺血＋溶血**） |
| **Coombs** | **陰性**（除非合併 AIHA → 可能誤診為 Evans syndrome） |
| **凝血** | PT、PTT、fibrinogen 正常或輕度異常；但 TTP 的 **FDP、D-dimer 可明顯上升** |
| **腎功能** | TTP 多數 **Cr < 2.2**；HUS **一定有**腎衰竭 |

<div class="orig-fig" data-src="重症醫學/tma-originals/figure-04.png" data-label="Figure 94-4"></div>

- 原書 Figure 94-4：急性 iTTP 的周邊血抹片，箭頭指 **schistocytes**（顯微照片，僅存私人原圖）

## 5. 鑑別診斷

<div class="orig-fig" data-src="重症醫學/tma-originals/figure-05.png" data-label="Figure 94-5"></div>

**TTP vs aHUS**：最重要，治療與預後不同（原書 Figure 94-5 的流程已整理在上方總綱）

- **iTTP 不治療幾乎都會死**；hTTP 可無症狀，或在感染、懷孕後發病甚至死亡；aHUS 可全身性或只侵犯腎臟 → ESRD
- 所有**血小板低＋MAHA 或黃疸**的病人，都要驗 **ADAMTS13 activity 與 inhibitor**（必要時重複）
- **ADAMTS13 正常範圍 40–160%**

| ADAMTS13 | 解讀 |
| --- | --- |
| **< 10%＋inhibitor／抗體陽性** | **iTTP** |
| **< 10%＋沒有 inhibitor** | **hTTP**（要追蹤重複測）；但約 **20% iTTP 入院時測不到抗體**（抗體–ADAMTS13 複合體被快速清除） |
| **10–20%** | 臨床判斷 |
| **> 20%** | 在適當臨床情境下較符合 **HUS** → 補體基因（CFH、CFI、MCP、CFB、C3、TM、DGKE）：確定診斷、預測**移植後復發** |

<div class="orig-fig" data-src="重症醫學/tma-originals/table-02-1.png,重症醫學/tma-originals/table-02-2.png" data-label="Table 94-2"></div>

**TTP、aHUS 與其他 TMA 的比較**（依原表內容重新整理；+ 到 +++ 表示程度）

| 項目 | TTP | aHUS | DIC | SLE | HELLP |
| --- | --- | --- | --- | --- | --- |
| 年齡 | 任何 | 任何 | 任何 | 成人 | **> 34 週** |
| 腎衰竭 | + | **+++** | + | + | + |
| 高血壓 | + | ++ | ± | ± | ++ |
| RBC 破碎 | +++ | +++ | +++ | + | + |
| 血小板低 | **+++** | ++ | +++ | ± | ++ |
| PT／PTT | 正常 | 正常 | **延長** | 正常 | 正常 |
| Fibrinogen | 正常 | 正常 | **低** | 正常 | — |
| FDP | 低（原表） | 低 | **高** | 低 | — |
| Bilirubin | +++ | ± | ± | ± | ± |
| 肝指數 | ± | ± | ± | ± | **+++** |
| 補體 | 正常 | **異常** | 正常 | **低** | — |
| **ADAMTS13** | **< 5%（多數）** | 正常 | 正常或低 | 正常或低 | — |
| 補體基因突變 | 無 | **有** | 無 | 無 | — |
| 抗 ADAMTS13 抗體 | **陽性**（後天） | 陰性 | 陰性 | 部分陽性 | — |
| 抗 CFH／CFI 抗體 | 陰性 | 陽性（後天） | 陰性 | 陰性 | — |
| 病理 | 廣泛 **VWF-rich** 血栓 | **腎絲球** | — | — | 肝細胞壞死、sinusoid fibrin |

- 原表 FDP 一列寫 TTP「低」，但內文指出 TTP 的 **D-dimer 可因微血栓纖溶而明顯上升**

**TTP vs DIC**

- 急性 DIC 通常有明顯原因：**產科**（羊水栓塞、胎盤殘留、胎盤早期剝離）、**sepsis**、**外傷**（術中或術後不明出血）
- 慢性 DIC：代償 → 表現為**血栓**（DVT、PE、腦中風、**marantic endocarditis**）
- 支持 DIC：**fibrinogen 低、PT 與 PTT 延長、FDP 或 D-dimer 高**
- **==診斷未明的重症病人，可先試 TPE==**：重症病人不論診斷，TPE 都降低腎衰竭與死亡

**TTP vs 懷孕併發症**

- Preeclampsia／eclampsia：MAHA 2–15%、血小板低最多 18%；懷孕與 preeclampsia 時 ADAMTS13 可下降、VWF 上升
- **HELLP**：肝指數明顯上升、**RUQ 痛**（可能被誤認為膽囊炎、腹膜炎）
- TPE 對有嚴重 ADAMTS13 缺乏的部分病人有效；但**接近足月仍以盡快生產為主**
- **產後 TTP／HUS**：**腎臟為主**、通常**沒有神經症狀與發燒**；少數是 **CFH 突變**

**TTP vs SLE 合併 vasculitis**

- 原本診斷 TTP／HUS 的 64 例中 **7 例（11%）**有 lupus 證據；lupus 中 TTP／HUS 死亡率 **34–62.5%**
- **ADAMTS13 極低（< 10%）→ iTTP on lupus**；正常或中度下降 → **lupus flare（或 aHUS）**
- 其他 CVD（RA、systemic sclerosis、vasculitis、MCTD）也可合併
- **所有暫定 TTP／HUS 的病人都要做 CVD 篩檢**（ANA）；確定是特定 CVD → **治療 CVD**

## 6. 治療

### 初始 ICU 處置

- 神經症狀從輕（頭痛、頭暈、意識改變）到重（**focal deficit、seizure、昏迷**）
- 腎功能從正常到急性腎衰竭；**HUS 的腎衰竭比 TTP 常見且嚴重**
- **ICU 適應症**：**troponin 上升、嚴重神經異常、休克、酸中毒、腎衰竭、呼吸衰竭**

### TTP

- iTTP 是**血液急症**；所有 **MAHA＋嚴重血小板低、原因不明**的病人 → 住院＋**TPE、類固醇、rituximab**
- **依臨床 score 高度懷疑 iTTP → 緊急 TPE**；**沒有 TPE → 先輸 FFP 並轉院**
- **TPE vs 血漿輸注 RCT**：TPE 較好，存活 **79% vs 63%**

| 項目 | 原書重點 |
| --- | --- |
| **TPE 量** | **1.0–1.5 倍 plasma volume** |
| **置換液** | **FFP**；cryo-poor plasma、solvent/detergent FFP、24-hour plasma 效果相同 |
| **頻率與停止** | **每天**做到**血小板 > 150 × 10⁹/L 且 LDH < 2 倍上限至少 2 天**；也依神經與腎功能改善決定 |
| **出院前** | 院內能驗就測 ADAMTS13 與 inhibitor：**< 10% 或抗體高 → 停 TPE 後容易惡化** |
| **ADAMTS13 仍低** | **繼續 caplacizumab＋每週 rituximab**，直到 partial（**≥ 20%**）或 complete（≥ 正常下限）緩解 |
| **Refractory** | **Mycophenolate、cyclosporine、cyclophosphamide**；近年也有 **eculizumab** 報告 |

**各治療的角色**

| 治療 | 機轉 |
| --- | --- |
| **TPE** | **移除抗 ADAMTS13 抗體**＋**補充 ADAMTS13**（從置換液） |
| **類固醇**（methylprednisolone、prednisone） | 抑制急性發炎與抗體生成 |
| **Caplacizumab** | **Anti-VWF nanobody**（單域抗體）：阻斷 VWF–血小板結合 → **直接抑制微血栓、預防器官傷害** |
| **Rituximab** | Anti-CD20 → 成熟 B cell 凋亡 |

> [!info] 🆕 Caplacizumab 劑量（依 FDA 仿單，原書未寫）
> - **第 1 天**：TPE 前至少 15 分鐘 **11 mg IV bolus**，TPE 後再 **11 mg SC**
> - **TPE 期間**：每天 TPE 後 **11 mg SC**
> - **停 TPE 後**：每天 **11 mg SC 持續 30 天**；ADAMTS13 仍抑制可再延長最多 28 天
> - 主要副作用：**出血**；擇期手術前停藥 7 天

> [!info] 🆕 研究中：不做 TPE 的 caplacizumab 方案
> - 奧地利、德國 **42 例回溯研究（Blood 2024）**：第一劑 caplacizumab 後血小板上升就不做 TPE，和標準 triple therapy 的 59 例比較
> - **MAYARI phase 3**（NCT05468320）：caplacizumab＋免疫抑制、**第一線不做 TPE**，主要終點是不需要 TPE 而達到緩解
> - 目前 **TPE 仍是標準**；不能做 TPE（例如對血漿過敏）的病人，這個方案是選項

**預後**

- 現在 iTTP 死亡率 **0–5%**；**> 95%** 在治療 **5 天內**血小板正常
- 順序：**神經症狀最先改善** → 血小板、MAHA、腎功能、抹片；**臨床反應早於病理反應**
- **死亡預測因子**：**年齡**、**嚴重腦部侵犯**、**LDH > 10 倍正常**；**7 天內血小板沒正常**、**第 5 天 LDH 沒明顯下降**、低 total protein 或 albumin、**troponin 高**、入院時 aPTT 延長、fibrinogen、LDH、Bb、sC5b-9 高
- 新標記：S100A8/A9、histone/DNA complex、cell-free DNA、syndecan-1、soluble TM 與器官傷害、凝血異常、死亡有關

### STEC-HUS

- **O157:H7**：支持治療後預後通常很好；死亡約 **4%**、**25%** 慢性腎功能不全；約 **50% 需要透析**、**75% 輸 RBC**
- **抗生素**：過去認為會增加腸道 Shiga toxin 釋放而有害；**2011 德國 O104:H4 爆發**：**TPE＋抗生素（meropenem、ciprofloxacin、rifaximin＋azithromycin）＋eculizumab** 合併很有效
- 少數 E. coli 只是**誘發** hTTP 或補體基因突變 → 血漿或 eculizumab 有益
- 血便病人的 HUS 次級預防（抗生素、牛乳、Synsorb PK、anti-Shiga toxin 抗體）：證據不足

### aHUS

- 機轉多樣，**沒有單一治療一定有效**
- **TPE 只保留給 anti-CFH 或 anti-CFI 抗體**造成的 aHUS；對 CFH、CFI、MCP、CFB、C3 **突變**幾乎無效（暫時改善血小板、LDH，但**不能預防 ESRD**）
- **Eculizumab 是成人與兒童的首選**：阻斷 C5 → 不產生 C5a 與 **MAC（C5b-9）**；**所有 aHUS 病人都應使用**
  - **成人：900 mg IV 每週 × 4 → 第 5 週 1200 mg → 之後每 14 天**
  - 血液學異常與嚴重腎外表現（手指壞疽、腦侵犯）都快速完全改善；15 位幼童：**93%** 血小板正常、80% 無疾病

> [!danger] Anti-C5 的安全重點（依 FDA 仿單，原書未寫）
> - **Boxed warning：嚴重、可能致命的腦膜炎球菌感染**
> - 用藥前**至少 2 週**完成腦膜炎球菌疫苗；來不及打 → 先給**預防性抗生素**

**腎移植**

| 突變 | 移植後復發 | 建議 |
| --- | --- | --- |
| **MCP** | **0–20%**（低） | 單獨腎移植可能有益（MCP 在腎臟表現） |
| **CFH** | **75–90%** | **肝腎合併移植**（CFH、CFI、C3、CFB 都在肝臟合成） |
| **CFI** | 45–80% | 同上 |
| **C3** | 40–70% | 同上 |
| CFB、TM | 報告的病人都失去移植腎 | — |

## 7. 器官衰竭與治療併發症

| 器官 | 原書重點 |
| --- | --- |
| **心臟** | 臨床上常沒被認出，但小型解剖研究 **> 70%** 有心臟侵犯；MI、心衰竭、**心律不整、猝死**、心因性休克；廣泛心肌壞死與微血栓；**約 50% 急性 iTTP troponin 上升 → 死亡率高** → **==TTP 要仔細心臟監測==**（HUS 較不重要） |
| **肺** | 可以呼吸功能異常為第一表現；從輕微喘到 **ARDS**；早期 TPE 可能成功；**aHUS 較常肺出血** |
| **神經** | TTP 常見、aHUS 較少；頭痛、意識時好時壞 → **ischemic stroke、seizure、昏迷**；**SE** 也有報告；20 例中 6 例 seizure、2 例 **NCSE** → **TMA＋意識改變做 cEEG**；大小腦梗塞常見（危險因子：年紀大、慢性高血壓、抽菸、抗 ADAMTS13 IgG 高）；TPE＋ASM 多能完全恢復 |

**TPE 的併發症**

- 249 例 12 年：**26% 嚴重併發症**、**死亡 2.8%**；最常見：**導管相關**與**全身感染**
- **導管**：出血、心律不整、氣胸、空氣栓塞、血栓、感染
  - 血小板極低 → 出血風險高；**放導管前可考慮輸血小板**（有無輸血小板的死亡與併發症沒有差別）
  - **超音波引導**
  - **Catheter-related BSI**：一系列最高 12%（近十年下降）；不建議常規監測培養，但要高度懷疑隱性感染；**不再需要 TPE 就盡快拔管**
- **Citrate 毒性**：**低血鈣、代謝性鹼中毒** → **==TPE 中常規給 calcium gluconate、追 ionized Ca==**
- **血漿相關**：過敏、肺水腫、**TRALI**（TPE 中呼吸惡化要懷疑 → **停止血漿輸注**、血庫做抗體檢查）

## Pearls & Pitfalls

> [!tip] Pearls
> - **MAHA＋血小板低 → 先抽 ADAMTS13，再決定**；TTP 不等結果就 TPE
> - **血小板 < 30k＋Cr < 2.2** → 強烈指向 TTP；**腎衰竭為主** → 想 HUS
> - **PT、aPTT、fibrinogen 正常** → 不是 DIC
> - **神經症狀最先改善**；**troponin 上升預後差**
> - **aHUS 用 eculizumab**；anti-CFH 抗體才用 TPE
> - **MCP 突變**換腎復發低；**CFH** 突變考慮肝腎合併移植
> - 懷孕：**HELLP 肝損傷重、沒有 CNS**；**產後腎衰竭為主 → p-aHUS**

> [!warning] Pitfalls
> - **先輸血漿再抽 ADAMTS13**：結果失真
> - **等 pentad 全部出現**：只有 7% 有
> - **抹片 schistocytes 不多就排除 TTP**
> - **入院時抗體陰性就排除 iTTP**：約 20% 一開始測不到
> - **把 HELLP 當 TTP 做 TPE**：HELLP 以生產為主，TPE 常無效
> - **用 TPE 治療補體基因突變的 aHUS**：不能預防 ESRD
> - **Eculizumab 前沒打腦膜炎球菌疫苗**
> - **TPE 中忽略 ionized Ca**

> [!danger] 安全重點
> - **iTTP 不治療幾乎 100% 死亡** → 緊急 TPE
> - **Caplacizumab**：出血風險；侵入性處置前與血液科討論
> - **Anti-C5**：腦膜炎球菌感染（boxed warning）
> - **TPE 導管**：超音波引導、用完就拔

## 🎯 內專考點

> [!example] 出題規律
> 內專的 TMA 題分兩路：**血液科**考 TTP 的辨識與處置（**MAHA＋血小板極低＋神經症狀 → TPE＋免疫抑制，不輸血小板**）；**腎臟科**考**續發性 TMA 的病因**（calcineurin inhibitor、mTOR inhibitor、clopidogrel、口服避孕藥、scleroderma renal crisis、骨髓移植的放射線）與 ADAMTS13 的解讀。

題號格式「年份-題號」，可到 [內專刷題網站](http://imboard.dirty-wolf.com/) 用「依科目 → 血液腫瘤 → ITP-TTP-Platelet」或「腎臟 → TMA-HUS」找到該題（網站每題沒有獨立網址）。腎科的 **113-55**（malignant HTN＋TMA、ADAMTS13 正常）與 **114-55**（ADAMTS13 的解讀）已整理在 [[nephrology/therapeutic-plasma-exchange|血漿置換 TPE]]。

### TTP 的辨識與處置

> [!note]- 107-167｜意識混亂、黃疸、血小板 11k、LDH 1350：哪些處置有幫助？
> **情境**：57 歲女性，虛弱、**意識混亂**（對時地混淆、沒有局部神經學徵象），體溫 37.9°C、輕微黃疸、手腳瘀青
> - **Hb 7.5**、retic 5.4%、**血小板 11,000**、WBC 8,500、抹片有 normoblast
> - Total bilirubin 3.1（direct 0.7）、**LDH 1,350**、AST 55、ALT 23
> - **Cr 1.1**、**PT 與 aPTT 正常**；抹片（附圖）有破碎紅血球
>
> **問**：哪些處置有幫助？
> - 輸血小板濃縮液 → **錯**
> - **Plasma exchange** → **對**
> - **Immunomodulatory therapy** → **對**
>
> **答**：**Plasma exchange＋immunomodulatory therapy**
>
> **重點**：
> - **MAHA（indirect bilirubin↑、LDH↑、retic↑）＋血小板極低＋神經症狀＋PT/aPTT 正常 → TTP**
> - **TPE＋免疫抑制**（類固醇、rituximab；現在加 caplacizumab）
> - **不預防性輸血小板**：可能加重微血栓；只有放導管或嚴重出血才考慮
> - 對照 PLASMIC：血小板 < 30k、溶血、Cr < 2.0、INR 正常 → 高分

> [!note]- 114-71｜病因與檢驗特徵的配對（TMA 那句錯在哪）
> **情境**：五個病因與實驗室特徵的配對
>
> **問**：哪些配對正確？
> - Prerenal azotemia → BUN/Cr > 20、FeNa < 1% → **對**
> - TTP/HUS → **低 LDH**、貧血、血小板低 → **錯**（溶血與器官缺血 → **LDH 上升**）
> - TLS → 高 P、高尿酸、低 Ca → **對**
> - Contrast nephropathy → 3–5 天上升、FeNa > 2%、24 小時恢復 → **錯**
> - AIN → 尿 eosinophil、sterile pyuria、需腎切片 → **對**
>
> **答**：**(1)＋(3)＋(5)**
>
> **重點**：**TMA 的 LDH 一定上升**（原書：TTP 的 LDH 明顯上升，> 10 倍正常是死亡預測因子）

### 續發性 TMA：藥物、移植、膠原血管疾病

> [!note]- 104-72｜腎移植＋tacrolimus＋sirolimus＋避孕藥＋clopidogrel：容易得哪種腎病？
> **情境**：45 歲女性，**腎移植**後用 **tacrolimus＋sirolimus**，另有**口服避孕藥**、冠狀動脈支架後用 **clopidogrel**
>
> **問**：容易罹患哪些腎臟病？（TTP／HUS／Goodpasture／HSP／MPA）
>
> **答**：**TTP＋HUS**
>
> **重點**：
> - 這些藥都和**藥物相關 TMA** 有關：**calcineurin inhibitor**、**mTOR inhibitor**、口服避孕藥、**thienopyridine**
> - 原書：**clopidogrel** 相關 TTP 很少有 ADAMTS13 嚴重缺乏（非免疫機轉），**ticlopidine** 則多有自體抗體
> - Goodpasture、HSP、MPA 是免疫性腎絲球腎炎或血管炎，和藥物毒性無關

> [!note]- 106-85｜哪個免疫抑制劑會同時造成高血壓、糖尿病、TMA？
> **情境**：選一個免疫抑制劑，可能引起**高血壓、糖尿病、TMA** 三種疾病
>
> **問**：prednisolone／cyclosporine／**tacrolimus**／sirolimus／MMF
>
> **答**：**Tacrolimus**
>
> **重點**：
> - **Calcineurin inhibitor** 三者都可能；**新發移植後糖尿病（NODAT）tacrolimus 比 cyclosporine 多** → 官方選 tacrolimus
> - 網站詳解提醒：cyclosporine 也會造成這三種，並非 tacrolimus 專屬

> [!note]- 106-84｜骨髓移植腎病變的敘述何者正確？
> **情境**：關於 bone marrow transplant nephropathy
>
> **問**：
> - 常在移植後百日內發生 → **錯**
> - 與 cyclosporine 有關 → **錯**
> - 與 sirolimus 有關 → **錯**
> - **與 radiation 有關** → **對**
> - 須積極做血漿置換 → **錯**
>
> **答**：**與 radiation 有關**
>
> **重點**：BMT nephropathy 本質是**全身放射線（TBI）造成的 radiation nephropathy**（一種 TMA）；不要和藥物性 TMA 混淆；原書把 **HSCT** 列為 iTTP 前要先排除的續發原因

> [!note]- 105-70｜Raynaud、皮膚變硬、吞嚥困難、新發高血壓＋AKI＋MAHA：何者正確？
> **情境**：62 歲女性，原本沒有高血壓或糖尿病
> - 5 年 **Raynaud**；4 個月來臉與手指浮腫、**吞嚥不順**、下肢腫、**血壓變高**、喘、端坐呼吸
> - **BP 160/83**、尿蛋白 3+、RBC 40–50/HPF、**Hb 7.4**、Alb 2.8、**Cr 2.8**（半年前 1.2）
>
> **問**：哪個敘述正確？
> - 馬上住院開始類固醇 → **錯**（高劑量類固醇反而是 SRC 的危險因子）
> - 發病前給 ACEI 可有效預防 → **錯**
> - 沒有高血壓（normotensive）預後較好 → **錯**
> - Anti-Scl70 陽性預後較好 → **錯**
> - **兩年後仍無法脫離透析 → 可腎移植，存活還好、很少復發** → **對**
>
> **答**：**最後一項（腎移植）**
>
> **重點**：
> - 診斷 **scleroderma renal crisis（SRC）**：續發性 TMA
> - 治療：**ACEI（captopril）積極控制血壓**；透析後**仍持續 ACEI**，等待腎功能恢復；長期依賴透析才考慮移植
> - 和這篇的連結：原書提醒 TMA 要排除**膠原血管疾病**（systemic sclerosis 也在其中）

### 模擬題

> [!question]- 模擬題 1｜TTP 的初始處置
> 29 歲女性，頭痛與短暫失語後就醫。Hb 7.2 g/dL、血小板 9,000/µL、LDH 1,620 U/L、haptoglobin 測不到、抹片 schistocytes 多、Coombs 陰性、Cr 1.0 mg/dL、PT 與 aPTT 正常、troponin 上升。下列處置何者**最不適當**？
> (A) 開始 TPE 前先抽 ADAMTS13 activity 與 inhibitor
> (B) 等 ADAMTS13 結果確認 < 10% 再開始 TPE
> (C) TPE 使用 FFP 當置換液
> (D) 合併類固醇、caplacizumab 與 rituximab
> (E) 收住 ICU，心電監測
>
> > [!success]- 答案與詳解
> > **答案：(B)**
> >
> > - 臨床高度懷疑 iTTP（PLASMIC 高分）→ **緊急 TPE，不等 ADAMTS13 結果**；不治療幾乎 100% 死亡
> > - (A) 對：**輸血漿前**先抽，否則結果不準
> > - (C) 對：FFP 補充 ADAMTS13（cryo-poor plasma、S/D plasma 效果相同）
> > - (D) 對：**triple therapy** 是 iTTP 標準治療
> > - (E) 對：**troponin 上升**是死亡預測因子 → ICU

> [!question]- 模擬題 2｜TTP 與 aHUS 的分辨
> 下列關於 TTP 與 aHUS 的敘述，何者**錯誤**？
> (A) TTP 的血小板通常比 aHUS 低
> (B) aHUS 的腎衰竭通常比 TTP 嚴重
> (C) ADAMTS13 activity < 10% 支持 TTP
> (D) 補體基因突變造成的 aHUS，TPE 可預防 ESRD，是首選治療
> (E) 使用 eculizumab 前應接種腦膜炎球菌疫苗
>
> > [!success]- 答案與詳解
> > **答案：(D)**
> >
> > - 補體**突變**造成的 aHUS，TPE 只能暫時改善血小板與 LDH，**不能預防 ESRD**；首選 **eculizumab**（anti-C5）；TPE 只保留給 **anti-CFH／CFI 抗體**
> > - (A) 對：TTP 多 < 30k
> > - (B) 對：HUS 一定有腎衰竭；TTP 多數 Cr < 2.2
> > - (C) 對：嚴重缺乏（< 10%）是 TTP 的診斷依據
> > - (E) 對：anti-C5 的 boxed warning 是腦膜炎球菌感染

## 相關筆記

- [[critical-care/bleeding-disorders/index|ICU 出血疾病與凝血檢查]]（HIT、DIC、抗凝劑反轉、massive transfusion、TEG）
- [[nephrology/therapeutic-plasma-exchange|血漿置換 TPE]]（TPE 處方、ASFA category、腎科 TMA 考題）
- [[nephrology/nephrotic-syndrome|腎病症候群]]（腎臟 TMA 與 secondary FSGS）
- [[critical-care/icu-seizures|ICU 的 Seizure 與 SE]]（TTP 的 seizure、NCSE、cEEG）
- [[critical-care/oncologic-emergencies|腫瘤急症]]（癌症相關 TMA、HLH 的鑑別）
- [[critical-care/ards|ARDS]]（TTP 的肺侵犯、TRALI）

## 參考資料

- Zheng XL, Mustafa RA, Mangalmurti N. Chapter 94: Thrombotic Thrombocytopenic Purpura, Hemolytic Uremic Syndrome, and Other Thrombotic Microangiopathies. In: Schmidt GA, Kress JP, Douglas IS, eds. *Hall, Schmidt and Wood's Principles of Critical Care*. 5th ed. McGraw Hill; 2024.（Table 94-1、94-2、Figure 94-1～94-5；參考資料庫：`重症醫學/TMA重症.pdf`）
- Zheng XL, Vesely SK, Cataland SR, et al. ISTH guidelines for treatment of thrombotic thrombocytopenic purpura. *J Thromb Haemost*. 2020;18(10):2496–2502.
- Hosler GA, Cusumano AM, Hutchins GM. Thrombotic thrombocytopenic purpura and hemolytic uremic syndrome are distinct pathologic entities. *Arch Pathol Lab Med*. 2003;127(7):834–839.
- Paydary K, Banwell E, Tong J, Chen Y, Cuker A. Diagnostic accuracy of the PLASMIC score in patients with suspected thrombotic thrombocytopenic purpura: a systematic review and meta-analysis. *Transfusion*. 2020;60(9):2047–2057.
- Gupta M, Govindappagari S, Burwick RM. Pregnancy-associated atypical hemolytic uremic syndrome: a systematic review. *Obstet Gynecol*. 2020;135(1):46–58.
- Nürnberger J, Philipp T, Witzke O, et al. Eculizumab for atypical hemolytic-uremic syndrome. *N Engl J Med*. 2009;360(5):542–544.
- Levy GG, Nichols WC, Lian EC, et al. Mutations in a member of the ADAMTS gene family cause thrombotic thrombocytopenic purpura. *Nature*. 2001;413(6855):488–494.
- 🆕 U.S. Food and Drug Administration. FDA approves first treatment for patients with rare inherited blood clotting disorder（Adzynma, ADAMTS13 recombinant-krhn）. November 2023；FDA investigating death due to neutralizing antibodies to ADAMTS13 following Adzynma treatment. November 2025.
- 🆕 CABLIVI (caplacizumab-yhdp) prescribing information. U.S. FDA; revised 2025.
- 🆕 Management of immune thrombotic thrombocytopenic purpura without therapeutic plasma exchange. *Blood*. 2024;144(14):1486–1495.
- 🆕 MAYARI: caplacizumab and immunosuppressive therapy without first-line therapeutic plasma exchange in adults with iTTP（NCT05468320）.
- Soliris (eculizumab) prescribing information. U.S. FDA（meningococcal infection boxed warning）.
