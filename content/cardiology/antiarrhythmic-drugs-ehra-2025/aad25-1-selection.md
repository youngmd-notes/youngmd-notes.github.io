---
title: ①AAD 選藥總綱：分類、基質與作用位置 Choosing an AAD by Substrate
aliases:
  - AAD 選藥總綱
  - Vaughan Williams classification
  - Oxford AAD classification
  - Use dependence
  - Reverse use dependence
  - AAD selection by substrate
tags:
  - 心臟科
  - 心律不整
  - 藥物
  - 指引圖表
---

> [!abstract] 一句話重點
> - **選藥只問三件事**
>   1. 我要打的是 ==node（SA／AV node）還是 working myocardium（心房、心室肌）==？
>   2. 心室有沒有 ==dysfunction 或 scar==（SHD）？
>   3. 有沒有 ==HF NYHA III–IV==？
> - **打 node（rate control、AV node 依賴的 SVT）** → Class 0、II、IV、digoxin
>   - 有心室 dysfunction → 拿掉 CCB，剩 beta-blocker、digoxin、ivabradine
> - **打 myocardium（rhythm control、VT）** → Class I、III
>   - 沒有 SHD → flecainide、propafenone 可用
>   - ==有 SHD → 不用 Class I==，改 Class III（amiodarone、dronedarone、sotalol、dofetilide）
>   - ==NYHA III–IV → 只剩 amiodarone==（美國另有 dofetilide）
> - **兩個 use dependence**
>   - Class Ic：心跳越快效果越強 → 運動、tachycardia 時 QRS 變寬
>   - Class III（sotalol、dofetilide）：心跳越慢 QT 越長 → ==轉律後變慢時最危險==
> - **除了 beta-blocker，沒有 AAD 證明降低 VT 病人的總死亡** → 安全永遠排在效果前面

> [!info] 系列導覽
> ↑ 回到 [[cardiology/antiarrhythmic-drugs-ehra-2025/index|抗心律不整藥實戰（EHRA 2025）總覽]]
>
> **第一層 核心決策**：① 選藥總綱（本篇）｜② [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-2-atrial|AF、AFL、SVT]]｜③ [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-3-ventricular|VT、PVC、PVT／VF]]
> **第二層 安全使用**：④ [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-4-safety|起始、監測、pro-arrhythmia 與毒性]]｜⑤ [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-5-interactions|交互作用與併用]]
> **第三層 查詢卡**：⑥ [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-6-drug-cards|Drug cards]]｜⑦ [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-7-special-populations|特殊族群]]｜⑧ [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-exam|內專考點]]
>
> 本篇來源：EHRA 2025 Practical Compendium of AADs Section 3、4.1、Box 1–2、Table 1、3、4、Figure 1–3、10

## 這份文件在講什麼

- 這是 EHRA（ESC 旗下）2025 年的 **clinical consensus statement**，不是有 Class I／IIa 等級的 guideline；建議強度用「advised／may be appropriate／not advised」表達
- 它的選藥建議大多引用既有的 ESC 指引（2019 SVT、2022 VA、2024 AF），再加上專家對「實際怎麼用」的共識
- Ablation 越來越普遍，但 AAD 仍然必要，文件用 **ABC** 描述 AAD 的三種角色：

| 角色 | 意思 | 例子 |
| --- | --- | --- |
| **A**ppropriate | AAD 本身就是最適合的治療 | 急性發作的終止、channelopathy、不適合 ablation 的病人 |
| **B**ackup | 侵入性治療的後援 | Ablation 前後、等待 ablation 期間 |
| **C**omplementary | 和其他治療合併 | ICD 病人減少電擊、ablation 後仍復發 |

## 先把藥分對類（Table 1 依內容重新整理）

這份文件用簡化的 2018 Oxford 分類（在 Vaughan Williams 的 I–IV 之外加了 Class 0 與 II 的細分）。臨床上不用背編號，只要記得「這個藥主要打哪裡」。

| Class | 機轉 | 藥物 | 主要作用位置 |
| --- | --- | --- | --- |
| **0** | 抑制 If（HCN） | Ivabradine | SA node |
| **Ia** | Na 通道阻斷（中等解離）＋延長 APD | Quinidine、procainamide、disopyramide、ajmaline | 心房、心室肌 |
| **Ib** | Na 通道阻斷（快速解離） | Lidocaine、mexiletine、phenytoin | 心室肌（尤其缺血、去極化的組織） |
| **Ic** | Na 通道阻斷（慢解離） | Flecainide、propafenone（另有 pilsicainide、cibenzoline、antazoline） | 心房、心室肌、His-Purkinje |
| **Id** | 抑制 late Na current | Ranolazine | 心房為主 |
| **IIa** | Beta-blocker | Bisoprolol、metoprolol、carvedilol、nadolol、propranolol、esmolol、landiolol | SA／AV node、降低交感張力 |
| **IIb** | Beta agonist | Isoprenaline（isoproterenol） | 拉快心跳、縮短 QT |
| **IIc** | Muscarinic 拮抗 | Atropine | SA／AV node |
| **IId** | 增加迷走張力 | Digoxin | AV node |
| **IIe** | Adenosine A1 活化 | Adenosine | AV node（10–30 秒） |
| **III** | K 通道阻斷，延長 APD | Amiodarone、dronedarone、sotalol、dofetilide、ibutilide、vernakalant | 心房、心室肌 |
| **IV** | L-type Ca 通道阻斷 | Verapamil、diltiazem | SA／AV node |

> [!tip] Pearl：幾個「跨類」的藥
> - **Amiodarone**：四類作用都有（K、Na、Ca 通道＋alpha／beta 阻斷）。IV 和長期口服的電生理效果不同：==IV 主要是抗交感與減慢 AV 傳導，QT 延長較少==；口服長期才出現明顯的 Class III 效果
> - **Sotalol**：≤ 160 mg/day 時幾乎只是 beta-blocker；劑量往上才有 Class III 效果
> - **Vernakalant**：對心房有選擇性，心跳快（AF 中）效果最強，轉回 SR 後很快解離
> - **Lidocaine**：唯一不影響心臟 K 通道的 AAD；在缺血組織效果好，==低血鉀時效果變差==

<div class="orig-fig" data-src="心臟科/aad-ehra-2025-originals/table-01.png" data-label="Table 1"></div>

## 兩個一定要懂的觀念：use dependence 與 reverse use dependence

| | Use dependence | Reverse use dependence |
| --- | --- | --- |
| 代表藥物 | Class Ic（flecainide、propafenone） | Class III（sotalol、dofetilide、ibutilide）；amiodarone 較不明顯 |
| 何時效果最強 | ==心跳越快==，Na 通道被阻斷越多 | 心跳越慢，APD 延長越多 |
| ECG 表現 | 運動或 tachycardia 時 QRS 變寬 | Bradycardia、pause 後 QT 拉長 |
| 危險的時刻 | 運動中、AF 轉成 1:1 傳導的 AFL | ==轉律成功後心跳變慢==、低血鉀、pause |
| 該怎麼監測 | 輸注中或運動時看 QRS | 轉律後、心跳慢的時候量 QTc |

> [!warning] Pitfall
> Class III 的安全性要在「風險最大的時候」量，也就是相對 bradycardia 時。AF 心跳快的時候 QT 看起來還好，電擊成功變成 sinus 50–60 bpm 後才是 QT 最長的時候。

<div class="orig-fig" data-src="心臟科/aad-ehra-2025-originals/figure-01.png" data-label="Figure 1（離子通道三種狀態）"></div>

<div class="orig-fig" data-src="心臟科/aad-ehra-2025-originals/figure-02.png" data-label="Figure 2（use dependence 與 reverse use dependence）"></div>

## 藥物動力學：只記臨床會用到的（Figure 3 依內容重新整理）

| 觀念 | 藥物 | 臨床意義 |
| --- | --- | --- |
| **親脂、會在組織堆積** | Amiodarone、dronedarone（脂肪、器官）；flecainide、CCB（心肌） | 起效慢、半衰期長；amiodarone 停藥後數週到數月仍有作用 |
| **親水、不堆積** | Atenolol、sotalol、dofetilide；digoxin（肌肉） | 血中濃度隨腎功能直接變動 |
| **主要由腎排除** | Nadolol、atenolol、sotalol、dofetilide、procainamide（80–100%）；digoxin | 腎功能變差 → 濃度上升 → bradycardia、TdP |
| **主要由肝排除** | Dronedarone、amiodarone、mexiletine、propafenone、quinidine、CCB；flecainide 約一半 | 肝血流下降（HF、shock、老人、併用 beta-blocker）時濃度上升 |
| **P-gp 抑制劑** | Verapamil、dronedarone、diltiazem、amiodarone、ranolazine、quinidine | Digoxin、DOAC 濃度上升 |
| **食物影響吸收** | Amiodarone、==dronedarone==（空腹吸收只有約 4%） | Dronedarone 一定要隨餐服用 |
| **CYP2D6 基因多型** | Flecainide、propafenone | 約 7% 白人是 poor metabolizer，濃度偏高、副作用風險上升 |

<div class="orig-fig" data-src="心臟科/aad-ehra-2025-originals/figure-03.png" data-label="Figure 3"></div>

## 選藥總綱：先看基質與作用位置（Figure 10 依內容重新繪製）

```mermaid
flowchart TD
    T["要治療的目標是哪裡？"]
    T --> N["SA／AV node<br/>rate control、AV node 依賴的 SVT"]
    T --> M["心房或心室的 working myocardium<br/>rhythm control、VT"]

    N --> N1{"心室 dysfunction<br/>或 scar？"}
    N1 -->|"沒有"| N2["Class 0、II、IV<br/>ivabradine、beta-blocker、<br/>CCB、digoxin"]
    N1 -->|"有"| N3{"HF NYHA III–IV？"}
    N3 -->|"沒有"| N4["Class 0、II<br/>ivabradine、beta-blocker、digoxin<br/>不用 CCB"]
    N3 -->|"有"| N5["Class 0、II<br/>ivabradine、beta-blocker、digoxin"]

    M --> M1{"心室 dysfunction<br/>或 scar？"}
    M1 -->|"沒有"| M2["Class I 與 III 都可<br/>flecainide、propafenone、<br/>amiodarone、dronedarone、<br/>sotalol、dofetilide"]
    M1 -->|"有"| M3{"HF NYHA III–IV？"}
    M3 -->|"沒有"| M4["只用 Class III<br/>amiodarone、dronedarone、<br/>dofetilide、sotalol"]
    M3 -->|"有"| M5["amiodarone<br/>（美國另有 dofetilide）"]

    style N2 fill:#e3f2e6,stroke:#3a8a4a
    style M2 fill:#e3f2e6,stroke:#3a8a4a
    style N4 fill:#fff3d6,stroke:#c98a00
    style M4 fill:#fff3d6,stroke:#c98a00
    style N5 fill:#fde3e3,stroke:#c0392b
    style M5 fill:#fde3e3,stroke:#c0392b
```

圖的讀法（依原圖註解整理）：

- **Ivabradine** 主要減慢 sinus rate，對 AV node 可能也有一點作用
- **Beta-blocker 與 CCB** 也會影響 node 以外的組織，所以是某些 ectopic AT、idiopathic fascicular VT 的首選
- **Digoxin** 在 sinus tachycardia 效果比 beta-blocker、CCB 差；中毒時會造成嚴重 bradycardia、sinus arrest、junctional escape
- **Class I 與 III** 也會影響 sinus node 與 AV 傳導，但不是拿來做這個用途的首選
- **Dronedarone** 不建議用在有症狀的 HF 或 LVEF < 40%
- **Dofetilide** 在 HFrEF 不會增加死亡，但會延長 QT、造成 TdP
- **Sotalol** 不建議用在 advanced HF 或 ==LVEF < 35%==

> [!danger] 這張圖背後的三條安全線
> 1. **有 scar 或心室 dysfunction → 不用 Class I**（尤其 Ic）：傳導變慢會促成 reentry，CAST 試驗顯示 MI 後病人用 Class Ic 壓 PVC 死亡率上升
> 2. **會壓抑收縮力的藥**：Class Ic 與 Class IV 最明顯；quinidine、amiodarone 影響較小
> 3. **HF 病人**：amiodarone 是首選，其他 AAD 多半要避免

<div class="orig-fig" data-src="心臟科/aad-ehra-2025-originals/figure-10.png" data-label="Figure 10"></div>

## 一張表看完：各種心律不整的首選藥（Table 3 依內容重新整理）

### 預防復發

| 心律不整 | 首選 | 第二線 | 依據指引 |
| --- | --- | --- | --- |
| Sinus tachycardia（先治療可逆原因） | Ivabradine 或 beta-blocker | 換另一個或合併 | 2019 SVT |
| Focal AT | Beta-blocker、CCB 或 Class Ic | 換另一個 | 2019 SVT |
| AFL | Beta-blocker 或 CCB（只是 rate control，預防效果有限） | Amiodarone | 2019 SVT |
| **AF，沒有 SHD 或 HF** | Class Ic 或 dronedarone | 換另一個 | 2024 AF |
| **AF，SHD 或 HFpEF／HFmrEF** | ==Dronedarone== | 其他 | 2024 AF |
| **AF，HFrEF** | Amiodarone | — | 2024 AF |
| PSVT（非 pre-excited） | Beta-blocker 或 CCB（ablation 才是第一線） | 換另一個 | 2019 SVT |
| PVT／VF，SHD 或缺血 | Beta-blocker＋補 K、Mg | Amiodarone | 2022 VA |
| Idiopathic PVC／VT（outflow tract、fascicular） | Beta-blocker、CCB 或 Class Ic（ablation 第一線） | 換另一個 | 2022 VA |
| Idiopathic PVC／VT（其他起源） | Beta-blocker 或 CCB | 換另一個或 ablation | 2022 VA |
| **VT，SHD** | Beta-blocker（治療 HF 的基礎，但預防 sustained VT 效果有限） | Amiodarone 或 sotalol | 2022 VA |
| TdP／VF，沒有 SHD | Nadolol、propranolol（LQT1、LQT2、CPVT）｜mexiletine（LQT3）｜quinidine（SQTS、idiopathic VF、ERS、Brugada） | Flecainide（CPVT） | 2022 VA |

### 終止發作

| 心律不整 | 首選 | 第二線 | 依據指引 |
| --- | --- | --- | --- |
| Focal AT | IV adenosine | IV CCB、IV beta-blocker | 2019 SVT |
| AFL（轉律） | IV ibutilide、dofetilide | Amiodarone | 2019 SVT |
| AFL（rate control） | Beta-blocker 或 CCB | Amiodarone | 2019 SVT |
| **AF，沒有 SHD／HF** | IV vernakalant，或 IV flecainide／propafenone，或 PITP | Ibutilide（沒有前述藥物的地區） | 2024 AF |
| **AF，SHD／HF** | IV vernakalant（限制見 ②）或 ==IV amiodarone== | 另一個 | 2024 AF |
| AF rate control，沒有 SHD 或 HF | Beta-blocker、CCB 或 digoxin（交感張力高時 digoxin 效果差） | 另一個 | 2024 AF |
| AF rate control，SHD 或 HF | Beta-blocker 或 digoxin | 另一個 | 2024 AF |
| **Narrow QRS tachycardia** | 先 vagal maneuver → ==IV adenosine== | IV CCB、IV beta-blocker | 2019 SVT |
| **Wide QRS tachycardia**（穩定、機轉不明） | 先 vagal maneuver → IV adenosine | IV procainamide | 2019 SVT |
| Pre-excited SVT | Class Ic、ibutilide 或 IV procainamide | 另一個 | 2019 SVT |
| **Pre-excited AF** | Ibutilide 或 IV procainamide | Class Ic | 2019 SVT |
| Idiopathic VT | IV beta-blocker（outflow tract）或 IV CCB（fascicular） | 另一個 | 2022 VA |
| **VT，SHD 或原因不明**（電擊是第一線） | ==IV procainamide== | Amiodarone | 2022 VA |
| TdP／VF，沒有 SHD（電擊是第一線） | Mg、K、beta-blocker（先天 LQTS）｜isoprenaline（acquired LQTS、idiopathic VF、ERS、Brugada）｜verapamil、quinidine（idiopathic VF） | — | 2022 VA |
| PVT／VF，SHD 或缺血（電擊是第一線） | Beta-blocker＋補 K、Mg | Amiodarone | 2022 VA |

<div class="orig-fig" data-src="心臟科/aad-ehra-2025-originals/table-03-1.png,心臟科/aad-ehra-2025-originals/table-03-2.png" data-label="Table 3"></div>

## 每個藥「最典型的用途」與「最該記的禁忌」（Table 4 依內容重新整理）

| 藥物 | 最典型的用途 | 不要用在 |
| --- | --- | --- |
| Ivabradine | Inappropriate sinus tachycardia | 想終止 AF |
| Ajmaline | Pre-excited AF 終止、沒有明顯 SHD 的 MVT 終止 | Brugada、HFrEF |
| Quinidine | Channelopathy 的 PVT 預防 | Long QT |
| **Procainamide** | SHD 的 MVT 終止 | HFrEF |
| Disopyramide | Vagotonic AF 預防 | HFrEF |
| **Lidocaine** | ==缺血相關的 PVT／VF== | Bradycardia |
| Mexiletine | LQT3 的 TdP 預防 | Bradycardia |
| Phenytoin | Digitalis 中毒的 junctional ectopic tachycardia | Bradycardia |
| **Flecainide／propafenone** | 沒有 SHD 的 AF 預防與終止、WPW | Brugada、SHD |
| Ranolazine | AF 預防與終止（off-label） | Long QT（LQT3 除外） |
| Beta-1 blocker | AF／AFL rate control、idiopathic VT／PVC | Bradycardia |
| Nadolol、propranolol | LQT1、LQT2、CPVT | Bradycardia |
| Isoprenaline | Acquired LQTS 的 TdP、Brugada 的 PVT | ==CPVT== |
| Atropine | Sinus bradycardia | — |
| Digoxin | AF／AFL rate control | Amyloidosis |
| **Adenosine** | PSVT 終止 | Asthma／COPD |
| **Amiodarone** | HFrEF 的 AF／AFL 預防與終止、SHD 的 MVT 預防與終止 | Bradycardia |
| Dronedarone | SHD 的 AF／AFL 預防 | Permanent AF、HFrEF |
| Dofetilide | HFrEF 的 AF／AFL 預防 | Long QT |
| Ibutilide | AFL 終止 | Long QT |
| Sotalol | SHD 的 MVT 預防 | ==CKD、低血鉀、低血鎂、bradycardia== |
| Vernakalant | ≤ 7 天的 AF 終止 | Aortic stenosis、NYHA III／IV |
| **Verapamil／diltiazem** | AF／AFL rate control、fascicular VT | SHD 的 MVT、HFrEF |

<div class="orig-fig" data-src="心臟科/aad-ehra-2025-originals/table-04.png" data-label="Table 4"></div>

## 使用 AAD 的通則（Box 2 依內容整理）

- **讓病人參與**：教病人認得警訊（越來越厲害的心悸、突然頭暈或暈厥、胸痛、喘、運動耐受變差），以及危險情境（併用會延長 QT 的藥、新開任何藥要告知、腹瀉嘔吐或發燒大量流汗造成低血鉀、新加利尿劑、成藥與草藥）；每次回診都要再講一次
- **Class Ic**
  - 有疑慮時做 exercise test，排除運動時 QRS 過度變寬或 VT
  - 偶然發現的 Agatston score < 400、沒有 angina，或單純輕度 LVH，只要沒有 LV scar 與 dysfunction，==不算禁忌==
  - CNS 副作用（頭暈、視力模糊）可以改用 extended-release 劑型
- **Dronedarone**：一定隨餐吃；用對病人時有額外好處（ATHENA：降低心血管住院、中風）
- **觀察時機**：Class Ic 看 tachycardia 或運動時；Class III 看轉律之後

## 相關筆記

- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-2-atrial|② AF、AFL、SVT 怎麼用藥]]
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-3-ventricular|③ VT、PVC、PVT／VF 怎麼用藥]]
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-6-drug-cards|⑥ Drug cards]]
- [[cardiology/atrial-fibrillation/index|心房顫動 AF（ESC 2024）]]
- [[cardiology/ventricular-arrhythmia-esc-2022/index|心室心律不整（ESC 2022）]]

## 參考資料

- Merino JL, Tamargo J, Blomström-Lundqvist C, et al. Practical compendium of antiarrhythmic drugs: a clinical consensus statement of the European Heart Rhythm Association of the European Society of Cardiology. *Europace* 2025;27:euaf076. doi:10.1093/europace/euaf076（Young 上傳的 PDF；Section 3、4.1、Table 1、3、4、Figure 3、10）
