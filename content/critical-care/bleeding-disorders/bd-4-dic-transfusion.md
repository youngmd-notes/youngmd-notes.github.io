---
title: ④DIC、大量輸血與血品 DIC, Massive Transfusion and Blood Products
aliases:
  - DIC
  - Disseminated intravascular coagulation
  - Massive transfusion
  - 血小板輸注
  - Cryoprecipitate
  - HELLP
tags:
  - 重症
  - 血液腫瘤
  - Hall Principles of Critical Care
---

> [!abstract] 一句話重點
> - **DIC 是症候群不是診斷**：**治療原因**；出血或高風險才補——血小板 > 50k、**INR ≤ 1.5**（FFP）、**fibrinogen > 100**（cryo）；有血栓才 heparin
> - **ISTH overt DIC ≥ 5 分**；🆕 2025 版 D-dimer 用倍數計分；sepsis 用 **SIC score** 抓早期
> - **Massive transfusion**：**1:1:1**、血品加溫、追 **iCa、K**；外傷 **3 小時內 TXA**
> - **血小板輸注**：出血 < 50k、ICH／神經手術 > 100k、血液腫瘤預防 10k；🆕 可壓迫部位放 CVC **< 10k** 才輸
> - **床邊處置**（CVC、thoracentesis、paracentesis）在輕度凝血異常時**不需要反射性輸 FFP、血小板**

> [!info] 這篇在回答什麼
> 1. 血小板和凝血因子**同時**異常時，是哪一種？（DIC、外傷與大量輸血、肝病、ECMO、HELLP）
> 2. **DIC** 怎麼診斷、什麼時候補什麼？
> 3. 每一種**血品**裡有什麼、什麼時候給、給多少？

> [!tip] 💡 先抓主線：兩者都異常，通常是「全身性」的事
> - **DIC**：sepsis、外傷、癌症讓凝血系統**全身打開** → 微血管到處形成血栓 → 血小板和因子被**用掉** → 最後反而出血。所以重點是**關掉原因**，補零件只是在出血時撐住
> - **大量輸血**：失血＋只補紅血球和輸液 → 剩下的零件被**稀釋**，加上冷、酸、低血鈣 → 所以要**按比例補（1:1:1）＋修環境**
> - **肝病**：做不出因子，但**也做不出抗凝蛋白**，PT 長不代表一定出血 → 用 TEG 決定
> - **血品就是「零件包」**：血小板補 ①、FFP 補全部因子（稀）、cryo 補 fibrinogen（＋VIII、vWF、XIII）、PCC 補 II／VII／IX／X（濃縮）、TXA 擋 ④

## 怎麼分辨各種「兩者都異常」

**分辨各種凝血病（原書 Table 93-11）**

| | PT、aPTT | 血小板 | Fibrinogen | D-dimer | 其他 |
| --- | --- | --- | --- | --- | --- |
| **ITP** | 正常 | ↓ | 正常 | 正常 | RBC 正常 |
| **TTP-HUS** | 正常 | ↓ | 正常 | 正常 | **Schistocytes** |
| **DIC** | **延長** | ↓ | **↓** | **↑** | Schistocytes |
| **HELLP** | 正常 | ↓ | 正常到 ↑ | 正常 | 懷孕、**肝指數 ↑** |
| **Massive transfusion／外傷** | 延長 | ↓ | ↓ | ↑ | **低體溫、酸中毒、低血鈣**、纖溶亢進 |
| **末期肝病** | **PT 延長、aPTT 正常** | ↓ | ↓ | ↑ | 纖溶亢進 |
| **ECMO** | PT 正常；抗凝時 aPTT 延長 | ↓ | **先 ↑ 後 ↓**（出血時） | ↑ | **後天 vWS** |
| **APS** | PT 正常、**aPTT 延長** | 正常 | 正常到 ↑ | ↑ | Schistocytes |

<div class="orig-fig" data-src="重症醫學/bleeding-disorders-originals/table-11.png" data-label="Table 93-11"></div>

*依原表內容重新整理*

### DIC

> [!tip] 💡 白話
> DIC 不是一個病，而是 sepsis、外傷、癌症、產科急症「走到全身凝血」的共同終點。實驗室會同時看到：血小板掉（被用掉）、PT／aPTT 長（因子被用掉）、fibrinogen 掉（原料被用掉）、D-dimer 很高（一直在拆）。**分數只是幫你確認，治療的核心是原本的病。**

- **後天症候群**：凝血系統全身活化 → 微血管血栓、器官衰竭 → 同時**消耗**血小板與凝血因子 → 出血
- 誘因：**sepsis**、外傷、癌症（尤其 **APL**）、產科（胎盤早期剝離、羊水栓塞）、嚴重胰臟炎、輸血反應
- 死亡率 **45–78%**
- 實驗室：血小板 ↓、**PT／aPTT 延長**、**fibrinogen ↓**（但它是 acute phase reactant，可能「正常」）、**FDP／D-dimer ↑**、antithrombin ↓、各凝血因子 ↓（**但 FVIII 常正常或升高**：主要由內皮、單核球、巨噬細胞製造，不只靠肝）

**ISTH overt DIC score（原書 Table 93-10）**

1. **先問：有沒有已知會造成 overt DIC 的疾病？** 沒有就不要用這個分數
2. 計分：

| 項目 | 0 分 | 1 分 | 2 分 |
| --- | --- | --- | --- |
| 血小板（×10⁹/L） | > 100 | 50–99 | < 50 |
| Fibrin 相關指標（D-dimer、FDP） | 沒升高 | 中度升高 | 高度升高 |
| PT 延長 | < 3 秒 | 3–6 秒 | > 6 秒 |
| Fibrinogen | > 1.0 g/L | < 1.0 g/L | — |

3. **≥ 5 分：符合 overt DIC**（每天重算）；**< 5 分：疑似但不確定**

- 和專家判斷比較：**敏感度 91%、特異度 97%**（單一中心前瞻性研究）

<div class="orig-fig" data-src="重症醫學/bleeding-disorders-originals/table-10.png" data-label="Table 93-10"></div>

*依原表內容重新整理*

> [!info] 🆕 新版指引（ISTH SSC 2025 DIC 定義與評分；Iba et al., J Thromb Haemost 2025）
> - **分期**：**pre-DIC → early-phase DIC → overt DIC**；依原病（sepsis、外傷、癌症）調整判讀；並分**血栓型**與**出血型**
> - **Overt DIC score 的 D-dimer 改成明確倍數**：**> 3 倍上限 → 2 分**、**> 7 倍上限 → 3 分**（原書表中為中度 1 分、高度 2 分；已更新）；血小板、PT、fibrinogen 的計分不變，**≥ 5 分**為 overt DIC
> - **Sepsis 用 SIC score 抓早期 DIC**（sepsis-induced coagulopathy，ISTH 2019 採用、2025 再確認）：
>
> | 項目 | 1 分 | 2 分 |
> | --- | --- | --- |
> | 血小板（×10⁹/L） | 100–149 | < 100 |
> | PT-INR | 1.3–1.4 | > 1.4 |
> | SOFA（呼吸、心血管、肝、腎四項總和） | 1 | ≥ 2 |
>
> - **總分 ≥ 4**，且**血小板＋INR 兩項合計 > 2** → SIC

**治療（原書）**

- **==治療原因==**
- 沒在出血或低出血風險 → **預防性輸血效益未被證實**
- 高風險或正在出血：
  - **血小板 ≥ 50,000**；沒出血者可接受較低（**> 10–20k**）
  - **FFP、cryo**：維持 **INR ≤ 1.5**、**fibrinogen > 100 mg/dL**
- **出現臨床血栓 → heparin**
- DIC 是**光譜**：從血栓、輕度凝血異常到大量出血 → **逐案判斷**

### HELLP syndrome

- 懷孕相關、**生產後緩解**；機轉不完全清楚（胎盤因子造成肝竇內皮細胞死亡）；和 preeclampsia、肝發炎、**補體活化**（對 **eculizumab** 有反應的報告）相關
- 少見：**< 1% 懷孕**；表現：**高血壓、腹痛、嘔吐、頭痛**
- 診斷：**MAHA**、**血小板 < 100,000**、**LDH > 600 IU/L**、**總膽紅素 ≥ 1.2 mg/dL**、**AST ≥ 70 IU/L**
- 治療：**控制血壓**、**儘快生產**、血小板 **< 20,000** 才支持性輸注

### 外傷凝血病與 massive transfusion

> [!tip] 💡 白話
> 大量出血的病人，失去的是「全血」，如果只補紅血球和輸液，剩下的血小板和因子就被稀釋；再加上冷、酸、低血鈣（citrate），凝血的每一步都壞。所以 massive transfusion 的原則是**按比例補（1:1:1）、加溫、補 Ca、早期 TXA**，而且要**一直追數字**。

- **約三分之一**外傷病人入院時就有凝血異常；無法控制的出血是主要死因；原則也適用於內科大出血、動脈瘤破裂
- 機轉：損傷相關發炎、凝血與纖溶全身活化、**稀釋**、**低血鈣**、**酸中毒**、**低體溫**
- 凝血病讓輸液復甦效果變差 → 需求更多、休克更久、器官衰竭與死亡更多
- 原則：**早點找到所有出血點**、**能物理止血就止血**、**維持體溫**、**監測矯正電解質**、**密切監測凝血**、**早期給血品**

**定義**

- **24 小時內換掉 > 50% 血量**；其他定義：12 小時內 100% 血量、**24 小時 > 10 單位 RBC**

**監測**

- 一到院就測 **INR、aPTT、fibrinogen、血小板**，之後整個復甦期間定期追
- **Ionized Ca 維持正常**；腎病病人特別追 **K**

**輸什麼**

| 血品 | 原書適應症 |
| --- | --- |
| **FFP** | 臨床顯著出血＋**INR 或 aPTT > 1.5 倍** |
| **血小板** | 出血＋**血小板功能差（如 clopidogrel）**或 **< 50,000** |
| **Cryo 或 fibrinogen concentrate** | **Fibrinogen < 1.5–2.0 g/L** |
| **RBC** | 休克＋明顯大出血 → **立即輸**，並考慮**比例式 protocol** |

- **==外傷大出血：RBC:plasma:platelet ≈ 1:1:1==** 減少短期失血死亡與後續輸血；protocol 讓血品快速到床邊，但可能浪費
- **所有血品都要加溫**

**TXA**

- **CRASH-2**：受傷 **3 小時內**給 TXA（**1 g IV 10 分鐘 → 1 g 輸注 8 小時**）→ **死亡率下降**，血栓或其他併發症沒有增加 → 已納入外傷大量輸血指引

## 血小板輸注、血品與促凝藥物

> [!tip] 💡 白話：每種血品是哪一步的零件
> | 血品 | 補哪一步 | 一句話 |
> | --- | --- | --- |
> | **血小板** | ① | 破壞性血小板低（ITP、DITP）輸了也升不起來 |
> | **FFP** | ② 全部因子 | 什麼都有但很稀，10–15 mL/kg 常不夠 |
> | **Cryo** | ② 最後的 fibrinogen＋③ FXIII（＋VIII、vWF） | 小體積補 fibrinogen |
> | **PCC** | ② 的 II、VII、IX、X | warfarin 出血首選 |
> | **TXA** | ④ | 擋住 plasmin，外傷 3 小時內 |

### 血小板輸注

- 兩大適應症：**出血**（血小板低或功能差）、**預防**（極低血小板）
- 原書門檻：

| 情境 | 維持血小板 |
| --- | --- |
| **危及生命出血、顱內出血、神經或血管手術** | **> 100,000** |
| 多數出血、一般手術、內視鏡切片 | **> 50,000** |
| **床邊針刺處置**（**CVC**、**LP**） | **> 20,000**（原書；CVC 已更新，見下方 🆕） |
| **血液惡性腫瘤預防** | **10,000** 似乎有好處 |

- 劑量：**random-donor 每單位升 5–10k**（常 pooled **6 單位**）；**一袋 apheresis 升 30–60k**
- **輸完追血小板**；不升 → 破壞或消耗：**ITP、抗血小板抗體、DIC、DITP、sepsis**；**破壞性的血小板低，輸了也會用同樣機轉被破壞**

> [!info] 🆕 新版指引（Platelet Transfusion: 2025 AABB and ICTMG International Clinical Practice Guidelines, JAMA 2025）
> 整體方向：**偏向限制性輸注**（21 個 RCT、13 個觀察研究；限制性策略多數族群沒有增加死亡或出血）
>
> | 情境（成人） | 建議 | 強度 |
> | --- | --- | --- |
> | 化療或 allo-HSCT、沒出血 | **< 10k** 才輸 | 強 |
> | **LP** | **< 20k** | 強 |
> | **可壓迫部位放 CVC** | **< 10k**（原書 20k） | 條件式 |
> | 消耗性血小板低、沒有大出血 | **< 10k** | 條件式 |
> | **介入放射處置** | 低風險 < 20k、**高風險 < 50k** | 條件式 |
> | **非 neuraxial 大手術** | **< 50k** | 條件式 |
> | auto-HSCT、再生不良性貧血、沒出血 | **不建議預防性輸** | 條件式 |
> | 非手術 ICH、**血小板 > 100k（含吃抗血小板藥）** | **不建議輸** | 條件式 |
> | 心血管手術（含 bypass）、沒大出血、沒血小板低 | 不建議輸 | 條件式 |
> | Dengue、消耗性血小板低、沒大出血 | 不建議輸 | 強 |
>
> - **PACER trial（NEJM 2023）**：血小板 **10–50k**、超音波引導放 CVC，**不預防性輸血小板**的 grade 3–4 導管出血 **4.9% vs 2.1%**，**未達不劣性**；出血多在血液科、血小板 < 30k → 2025 指引仍定 < 10k（可壓迫部位、條件式），實務上個別判斷

### FFP

- 含所有凝血因子與抑制因子；**1 mL ≈ 1 單位因子活性**
- 常用 **10–15 mL/kg**（預期回到 25–30%）；有人認為不足，**30 mL/kg** 才能矯正所有因子；觀察研究中 INR 有矯正者中位劑量 **17 mL/kg**、沒矯正者 **10 mL/kg**
- 適應症：**出血病人 INR > 1.5–2 倍**；高風險處置前可預防性給
- **不要**用 FFP 矯正**單一先天因子缺乏**或後天 inhibitor
- 系統性回顧（80 個試驗）：預防或治療性使用**都看不到好處**；**急性肺損傷**在所有血品中 **FFP 風險最高**

### Cryoprecipitate

- 含 **fibrinogen、fibronectin、vWF、FXIII、FVIII**；**每單位 10–15 mL**，適合容積過多的病人
- 主要適應症：**稀釋、大量輸血、消耗**造成的低 fibrinogen
- 目標 **fibrinogen > 100 mg/dL**；起始通常 **5–10 單位**，之後頻繁追蹤

### Fibrinogen concentrate

- 歐洲因 cryo 病原體減活不足而改用；標準濃度、重組（或血漿來源）、**病原體減活**
- 外傷早期 fibrinogen 是**最早被耗盡**的凝血蛋白之一 → 多個早期 RCT；原書：**等更大試驗**才建議常規使用

> [!info] 🆕 新版證據（CRYOSTAT-2, JAMA 2023）
> - 1,604 位啟動 major hemorrhage protocol 的外傷病人，標準治療 **vs 加上早期、經驗性、大劑量 cryo（3 pools）**
> - **28 天死亡率沒有差別（25.3% vs 26.1%）**，血栓事件也相近
> - 意義：**不需要對所有外傷大出血經驗性早給 cryo**；仍依 fibrinogen 濃度或 viscoelastic 檢查補

### rFVIIa

- 開發給**有 inhibitor 的血友病**出血
- 仿單外（外傷、ICH、肝病、warfarin）**沒有臨床效益**；系統性回顧**沒有降低死亡**，**==還增加血栓==**

### TXA 與 aminocaproic acid

- **TXA**：可逆地阻斷 plasminogen 的結合位 → 不變成 plasmin → 凝塊不被分解
- 美國仿單：血友病、月經過多；常見仿單外：手術失血（子宮、心臟）、產後與外傷出血
- 大型 RCT：外傷、**GI 出血**、產後出血、SAH、TBI、ICH → **只有外傷出血有說服力的好處**；最新的試驗（**HALT-IT**，GI 出血）看到 **VTE 增加**的訊號
- **Aminocaproic acid**：同機轉、親和力較低，主要用在心臟手術

## 床邊處置前要不要矯正？

- 輕度 PT、aPTT、血小板異常時**常規預防性輸血的證據有限**：
  - **1,825 位放 CVC**：未矯正凝血異常（血小板 12–46k、INR 1.1–1.5）的 88 人中 **3 人**出血，**沒有嚴重併發症**
  - **76 位**凝血異常或血小板低者放 CVC：只有 **1 次**需要輸血的出血
  - **40 位**肝移植病人（PT 29%、aPTT 92 秒、血小板 47k）**259 次**導管放置，未矯正，**沒有嚴重出血**
  - **608 位 thoracentesis／paracentesis**：整體出血 **0.2%**；輕度異常組（PT、aPTT < 2 倍、血小板 50–100k）**沒有增加**
- 原書結論：**床邊放管、thoracentesis、paracentesis 在凝血異常病人是安全的**（CVC 的血小板門檻 🆕 見上方 2025 指引與 PACER）

> [!tip] 這一章的分篇
> [[critical-care/bleeding-disorders/index|總覽]]｜[[critical-care/bleeding-disorders/bd-1-mechanism-tests|①機轉與檢查]]｜[[critical-care/bleeding-disorders/bd-2-platelets|②血小板]]｜[[critical-care/bleeding-disorders/bd-3-factors-anticoagulants|③凝血因子與反轉]]｜[[critical-care/bleeding-disorders/bd-4-dic-transfusion|④DIC 與血品]]｜[[critical-care/bleeding-disorders/bd-5-icu-practice|⑤值班實戰]]｜[[critical-care/bleeding-disorders/bd-exam|⑥內專考點]]

## 相關筆記

- [[critical-care/thrombotic-microangiopathy|TMA（TTP、HUS）]]
- [[critical-care/oncologic-emergencies|腫瘤急症]]（APL 的 DIC）
- [[critical-care/massive-hemoptysis|大量咳血]]
- [[nephrology/therapeutic-plasma-exchange|血漿置換 TPE]]（citrate 低血鈣）
- [[critical-care/ards|ARDS]]（TRALI 的鑑別）

## 參考資料

- Kress JP, Drumheller B. Chapter 93: Bleeding Disorders and Tests for Assessing Coagulation. In: Schmidt GA, Kress JP, Douglas IS, eds. *Hall, Schmidt and Wood's Principles of Critical Care*. 5th ed. McGraw Hill; 2024.（Table 93-1～93-11、Figure 93-1～93-3；參考資料庫：`重症醫學/Bleeding disorders重症.pdf`）
- CRASH-2 collaborators, Shakur H, Roberts I, et al. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2). *Lancet*. 2010;376:23–32.
- HALT-IT Trial Collaborators. Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in patients with acute gastrointestinal bleeding (HALT-IT). *Lancet*. 2020;395:1927–1936.
- 🆕 Metcalf RA, Nahirniak S, Guyatt G, et al. Platelet transfusion: 2025 AABB and ICTMG international clinical practice guidelines. *JAMA*. 2025;334(7):606–617.
- 🆕 van Baarle FLF, van de Weerdt EK, van der Velden WJFM, et al. Platelet transfusion before CVC placement in patients with thrombocytopenia (PACER). *N Engl J Med*. 2023;388(21):1956–1965.
- 🆕 Iba T, Levy JH, Maier CL, et al. Updated definition and scoring of disseminated intravascular coagulation in 2025: communication from the ISTH SSC Subcommittee on Disseminated Intravascular Coagulation. *J Thromb Haemost*. 2025;23(7):2356–2362.
- 🆕 Davenport R, Curry N, Fox EE, et al. Early and empirical high-dose cryoprecipitate for hemorrhage after traumatic injury (CRYOSTAT-2). *JAMA*. 2023;330(19):1882–1891.
