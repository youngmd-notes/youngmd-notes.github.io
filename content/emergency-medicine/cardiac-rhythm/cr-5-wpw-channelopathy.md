---
title: 心律不整⑤WPW 與會猝死的 ECG
aliases:
  - WPW
  - Wolff-Parkinson-White syndrome
  - Pre-excited AF
  - Brugada syndrome
  - Long QT syndrome
  - Short QT syndrome
  - ARVC
tags:
  - 急診
  - 心臟科
  - 心律不整
  - Tintinalli
---

> [!abstract] 一句話重點
> - 這一篇的五個病有共同點：**心臟結構多半正常、病人年輕、第一次表現可能就是 syncope 或猝死**，而線索都在 sinus rhythm 的 ECG 上
> - **WPW**：短 PR＋delta wave＋略寬的 QRS。會發作三種 tachycardia：
>   - **Orthodromic AVRT**（65%）：窄、規則 → vagal maneuver、adenosine
>   - **Antidromic AVRT**（5–10%）：寬、規則，像 VT → procainamide 或電擊
>   - **AF**（最多 25%）：寬、不規則、非常快 → ==AV node blocker 全部禁用==，procainamide 或電擊
> - **Brugada**：V1–V2 coved 型 ST 上升（type 1）；==不要給 sodium channel blocker、要積極退燒==；唯一證實有效的是 ICD
> - **Long QT**：QTc > 500 ms 風險明顯上升；停掉延長 QT 的藥、補 K 與 Mg；先天性的第一線是 **β-blocker**
> - **Short QT**：QT < 360 ms；**ARVC**：epsilon wave＋V1–V3 的 T 波倒置
> - 急診醫師的角色：**認出 ECG、不要用錯藥、安排追蹤或住院**

名詞（pre-excitation、accessory pathway、orthodromic、antidromic）見 [[emergency-medicine/cardiac-rhythm/index#📖 先認識這些名詞|專區首頁的名詞表]]。

## Wolff-Parkinson-White syndrome

### 發生了什麼事

正常心臟裡，心房和心室之間只有 AV node 一條電路，它有「煞車」功能，會讓衝動慢一下再往下。WPW 的病人多了一條**旁路**（accessory pathway），直接把心房和心室接起來，而且**沒有煞車**。

這條旁路帶來兩個問題：

1. 它和 AV node 可以組成一個迴路，讓衝動繞圈 → **AVRT**
2. 心房一旦變成 AF，每分鐘幾百次的衝動可以不經煞車直接衝進心室 → 心室率極快，可能變成 **VF**

WPW 病人的 VF 很少見，而且==常常是治療用錯藥造成的==。

<svg viewBox="0 0 440 512" width="100%" style="max-width:600px;font-size:12px" role="img" aria-label="WPW 的 ECG 特徵與四種傳導路徑">
<defs><marker id="wB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#3d7cc9"/></marker><marker id="wR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#d64b4b"/></marker><marker id="wG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2e9e6b"/></marker><marker id="wK" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#555"/></marker></defs>
<text x="220.0" y="15.0" text-anchor="middle" style="fill:var(--darkgray);font-size:11px">示意圖（非真實 ECG）｜sinus rhythm 時才看得到的 WPW 三個特徵</text>
<text x="8.0" y="34.0" text-anchor="start" style="fill:var(--darkgray);font-size:11.5px;font-weight:700">正常</text>
<rect x="8" y="40" width="200" height="120" fill="#fff8f6" stroke="#e8b9b0"/><polyline points="8.0,114.4 9.0,114.4 10.0,114.4 11.0,114.4 12.0,114.4 13.0,114.4 14.0,114.4 15.0,114.3 16.0,114.3 17.0,114.3 18.0,114.2 19.0,114.1 20.0,114.0 21.0,113.8 22.0,113.6 23.0,113.3 24.0,112.9 25.0,112.5 26.0,112.0 27.0,111.5 28.0,110.8 29.0,110.2 30.0,109.5 31.0,108.7 32.0,108.0 33.0,107.4 34.0,106.8 35.0,106.3 36.0,106.0 37.0,105.8 38.0,105.7 39.0,105.9 40.0,106.1 41.0,106.6 42.0,107.1 43.0,107.8 44.0,108.4 45.0,109.2 46.0,109.9 47.0,110.6 48.0,111.2 49.0,111.8 50.0,112.3 51.0,112.8 52.0,113.2 53.0,113.5 54.0,113.7 55.0,113.9 56.0,114.0 57.0,114.1 58.0,114.2 59.0,114.3 60.0,114.3 61.0,114.3 62.0,114.4 63.0,114.4 64.0,114.4 65.0,114.4 66.0,114.4 67.0,114.4 68.0,114.4 69.0,114.4 70.0,114.4 71.0,114.4 72.0,114.4 73.0,114.4 74.0,114.4 75.0,114.4 76.0,114.4 77.0,114.4 78.0,114.4 79.0,114.5 80.0,114.6 81.0,115.0 82.0,115.5 83.0,116.2 84.0,116.7 85.0,116.3 86.0,114.3 87.0,109.8 88.0,102.4 89.0,92.6 90.0,81.2 91.0,69.9 92.0,60.5 93.0,54.6 94.0,53.5 95.0,57.4 96.0,65.8 97.0,77.3 98.0,89.9 99.0,101.9 100.0,111.9 101.0,119.0 102.0,123.2 103.0,124.6 104.0,123.9 105.0,122.2 106.0,120.1 107.0,118.1 108.0,116.6 109.0,115.6 110.0,115.0 111.0,114.7 112.0,114.5 113.0,114.4 114.0,114.4 115.0,114.4 116.0,114.4 117.0,114.4 118.0,114.4 119.0,114.4 120.0,114.4 121.0,114.3 122.0,114.3 123.0,114.3 124.0,114.3 125.0,114.3 126.0,114.3 127.0,114.2 128.0,114.2 129.0,114.1 130.0,114.1 131.0,114.0 132.0,114.0 133.0,113.9 134.0,113.8 135.0,113.7 136.0,113.6 137.0,113.5 138.0,113.4 139.0,113.2 140.0,113.0 141.0,112.8 142.0,112.6 143.0,112.4 144.0,112.1 145.0,111.8 146.0,111.5 147.0,111.2 148.0,110.8 149.0,110.5 150.0,110.0 151.0,109.6 152.0,109.2 153.0,108.7 154.0,108.2 155.0,107.7 156.0,107.1 157.0,106.6 158.0,106.0 159.0,105.5 160.0,104.9 161.0,104.3 162.0,103.8 163.0,103.2 164.0,102.7 165.0,102.1 166.0,101.6 167.0,101.2 168.0,100.7 169.0,100.3 170.0,100.0 171.0,99.7 172.0,99.4 173.0,99.2 174.0,99.0 175.0,98.9 176.0,98.9 177.0,98.9 178.0,99.0 179.0,99.1 180.0,99.3 181.0,99.5 182.0,99.8 183.0,100.1 184.0,100.5 185.0,100.9 186.0,101.4 187.0,101.8 188.0,102.3 189.0,102.9 190.0,103.4 191.0,104.0 192.0,104.5 193.0,105.1 194.0,105.7 195.0,106.2 196.0,106.8 197.0,107.3 198.0,107.9 199.0,108.4 200.0,108.9 201.0,109.3 202.0,109.8 203.0,110.2 204.0,110.6 205.0,111.0 206.0,111.3 207.0,111.7 208.0,112.0" fill="none" stroke="#1f2937" stroke-width="1.8" stroke-linejoin="round"/>
<text x="232.0" y="34.0" text-anchor="start" style="fill:#d64b4b;font-size:11.5px;font-weight:700">WPW（pre-excitation）</text>
<rect x="232" y="40" width="200" height="120" fill="#fff8f6" stroke="#e8b9b0"/><polyline points="232.0,114.4 233.0,114.4 234.0,114.4 235.0,114.4 236.0,114.4 237.0,114.4 238.0,114.4 239.0,114.4 240.0,114.4 241.0,114.4 242.0,114.4 243.0,114.4 244.0,114.4 245.0,114.4 246.0,114.4 247.0,114.4 248.0,114.4 249.0,114.4 250.0,114.4 251.0,114.4 252.0,114.4 253.0,114.4 254.0,114.4 255.0,114.4 256.0,114.4 257.0,114.4 258.0,114.4 259.0,114.4 260.0,114.3 261.0,114.3 262.0,114.3 263.0,114.2 264.0,114.1 265.0,114.0 266.0,113.9 267.0,113.7 268.0,113.4 269.0,113.1 270.0,112.7 271.0,112.3 272.0,111.7 273.0,111.1 274.0,110.5 275.0,109.8 276.0,109.0 277.0,108.3 278.0,107.6 279.0,107.0 280.0,106.4 281.0,106.0 282.0,105.7 283.0,105.5 284.0,105.4 285.0,105.5 286.0,105.7 287.0,105.9 288.0,106.1 289.0,106.3 290.0,106.4 291.0,106.3 292.0,106.1 293.0,105.8 294.0,105.2 295.0,104.3 296.0,103.4 297.0,102.2 298.0,101.0 299.0,99.8 300.0,98.6 301.0,97.5 302.0,96.5 303.0,95.7 304.0,95.1 305.0,94.6 306.0,94.1 307.0,93.3 308.0,92.2 309.0,90.3 310.0,87.6 311.0,83.9 312.0,79.4 313.0,74.2 314.0,68.8 315.0,64.0 316.0,60.3 317.0,58.5 318.0,59.0 319.0,61.9 320.0,67.0 321.0,73.9 322.0,82.0 323.0,90.5 324.0,98.8 325.0,106.4 326.0,112.8 327.0,117.9 328.0,121.6 329.0,123.9 330.0,125.0 331.0,125.1 332.0,124.4 333.0,123.2 334.0,121.8 335.0,120.2 336.0,118.8 337.0,117.5 338.0,116.6 339.0,115.8 340.0,115.3 341.0,114.9 342.0,114.7 343.0,114.6 344.0,114.5 345.0,114.5 346.0,114.5 347.0,114.5 348.0,114.5 349.0,114.5 350.0,114.5 351.0,114.5 352.0,114.5 353.0,114.5 354.0,114.5 355.0,114.6 356.0,114.6 357.0,114.6 358.0,114.7 359.0,114.7 360.0,114.8 361.0,114.8 362.0,114.9 363.0,114.9 364.0,115.0 365.0,115.1 366.0,115.2 367.0,115.3 368.0,115.4 369.0,115.5 370.0,115.7 371.0,115.8 372.0,116.0 373.0,116.1 374.0,116.3 375.0,116.5 376.0,116.7 377.0,117.0 378.0,117.2 379.0,117.4 380.0,117.7 381.0,118.0 382.0,118.3 383.0,118.6 384.0,118.9 385.0,119.2 386.0,119.5 387.0,119.8 388.0,120.2 389.0,120.5 390.0,120.8 391.0,121.2 392.0,121.5 393.0,121.8 394.0,122.1 395.0,122.4 396.0,122.7 397.0,122.9 398.0,123.2 399.0,123.4 400.0,123.6 401.0,123.8 402.0,124.0 403.0,124.1 404.0,124.2 405.0,124.3 406.0,124.3 407.0,124.3 408.0,124.3 409.0,124.3 410.0,124.2 411.0,124.1 412.0,123.9 413.0,123.8 414.0,123.6 415.0,123.4 416.0,123.1 417.0,122.9 418.0,122.6 419.0,122.3 420.0,122.0 421.0,121.7 422.0,121.4 423.0,121.1 424.0,120.8 425.0,120.4 426.0,120.1 427.0,119.8 428.0,119.4 429.0,119.1 430.0,118.8 431.0,118.5 432.0,118.2" fill="none" stroke="#1f2937" stroke-width="1.8" stroke-linejoin="round"/>
<line x1="28" y1="148" x2="86" y2="148" stroke="#3d7cc9" stroke-width="2"/>
<text x="56.7" y="144.0" text-anchor="middle" style="fill:#3d7cc9;font-size:10px">PR 120–200 ms</text>
<line x1="273" y1="148" x2="296" y2="148" stroke="#d64b4b" stroke-width="2"/>
<text x="269.2" y="151.0" text-anchor="end" style="fill:#d64b4b;font-size:10px;font-weight:700">① PR 短</text>
<line x1="259" y1="67" x2="298" y2="98" stroke="#d64b4b" stroke-width="2" marker-end="url(#wR)"/>
<text x="256.9" y="62.8" text-anchor="middle" style="fill:#d64b4b;font-size:10px;font-weight:700">② delta wave</text>
<text x="256.9" y="74.8" text-anchor="middle" style="fill:#d64b4b;font-size:9.5px">起始變鈍</text>
<text x="426.0" y="56.0" text-anchor="end" style="fill:#d64b4b;font-size:10px;font-weight:700">③ QRS 略寬</text>
<text x="426.0" y="152.0" text-anchor="end" style="fill:#d64b4b;font-size:9.5px">ST-T 方向相反</text>
<text x="110.0" y="190.0" text-anchor="middle" style="fill:#3d7cc9;font-size:11.5px;font-weight:700">Sinus rhythm</text><rect x="45" y="198" width="130" height="26" rx="8" fill="#eaf1fb" stroke="#7a9cc9"/><text x="110.0" y="215.0" text-anchor="middle" style="fill:var(--darkgray);font-size:10.5px">心房 A</text><rect x="45" y="270" width="130" height="26" rx="8" fill="#fdeeee" stroke="#d09a9a"/><text x="110.0" y="287.0" text-anchor="middle" style="fill:var(--darkgray);font-size:10.5px">心室 V</text><text x="75.0" y="251.0" text-anchor="end" style="fill:var(--darkgray);font-size:9.5px">AV node</text><text x="157.0" y="251.0" text-anchor="start" style="fill:var(--darkgray);font-size:9.5px">旁路 AP</text><line x1="83" y1="227" x2="83" y2="267" stroke="#3d7cc9" stroke-width="2.2" marker-end="url(#wB)"/><line x1="149" y1="227" x2="149" y2="267" stroke="#d64b4b" stroke-width="2.2" marker-end="url(#wR)"/><text x="110.0" y="310.0" text-anchor="middle" style="fill:#3d7cc9;font-size:10.2px;font-weight:700">短 PR＋delta wave</text><text x="110.0" y="323.0" text-anchor="middle" style="fill:var(--darkgray);font-size:10.2px">兩條路一起往下，旁路先到</text>
<text x="330.0" y="190.0" text-anchor="middle" style="fill:#2e9e6b;font-size:11.5px;font-weight:700">Orthodromic AVRT（最常見）</text><rect x="265" y="198" width="130" height="26" rx="8" fill="#eaf1fb" stroke="#7a9cc9"/><text x="330.0" y="215.0" text-anchor="middle" style="fill:var(--darkgray);font-size:10.5px">心房 A</text><rect x="265" y="270" width="130" height="26" rx="8" fill="#fdeeee" stroke="#d09a9a"/><text x="330.0" y="287.0" text-anchor="middle" style="fill:var(--darkgray);font-size:10.5px">心室 V</text><text x="295.0" y="251.0" text-anchor="end" style="fill:var(--darkgray);font-size:9.5px">AV node</text><text x="377.0" y="251.0" text-anchor="start" style="fill:var(--darkgray);font-size:9.5px">旁路 AP</text><line x1="303" y1="227" x2="303" y2="267" stroke="#2e9e6b" stroke-width="2.4" marker-end="url(#wG)"/><line x1="369" y1="267" x2="369" y2="227" stroke="#2e9e6b" stroke-width="2.4" marker-end="url(#wG)"/><text x="330.0" y="310.0" text-anchor="middle" style="fill:#2e9e6b;font-size:10.2px;font-weight:700">窄、規則、沒有 delta wave</text><text x="330.0" y="323.0" text-anchor="middle" style="fill:var(--darkgray);font-size:10.2px">AV node 下、旁路上 → 像 PSVT</text>
<text x="110.0" y="360.0" text-anchor="middle" style="fill:#d64b4b;font-size:11.5px;font-weight:700">Antidromic AVRT</text><rect x="45" y="368" width="130" height="26" rx="8" fill="#eaf1fb" stroke="#7a9cc9"/><text x="110.0" y="385.0" text-anchor="middle" style="fill:var(--darkgray);font-size:10.5px">心房 A</text><rect x="45" y="440" width="130" height="26" rx="8" fill="#fdeeee" stroke="#d09a9a"/><text x="110.0" y="457.0" text-anchor="middle" style="fill:var(--darkgray);font-size:10.5px">心室 V</text><text x="75.0" y="421.0" text-anchor="end" style="fill:var(--darkgray);font-size:9.5px">AV node</text><text x="157.0" y="421.0" text-anchor="start" style="fill:var(--darkgray);font-size:9.5px">旁路 AP</text><line x1="149" y1="397" x2="149" y2="437" stroke="#d64b4b" stroke-width="2.4" marker-end="url(#wR)"/><line x1="83" y1="437" x2="83" y2="397" stroke="#d64b4b" stroke-width="2.4" marker-end="url(#wR)"/><text x="110.0" y="480.0" text-anchor="middle" style="fill:#d64b4b;font-size:10.2px;font-weight:700">寬、規則 → 像 VT</text><text x="110.0" y="493.0" text-anchor="middle" style="fill:var(--darkgray);font-size:10.2px">旁路下、AV node 上</text>
<text x="330.0" y="360.0" text-anchor="middle" style="fill:#d64b4b;font-size:11.5px;font-weight:700">AF＋WPW（pre-excited AF）</text><rect x="265" y="368" width="130" height="26" rx="8" fill="#eaf1fb" stroke="#7a9cc9"/><text x="330.0" y="385.0" text-anchor="middle" style="fill:var(--darkgray);font-size:10.5px">心房 A</text><rect x="265" y="440" width="130" height="26" rx="8" fill="#fdeeee" stroke="#d09a9a"/><text x="330.0" y="457.0" text-anchor="middle" style="fill:var(--darkgray);font-size:10.5px">心室 V</text><text x="295.0" y="421.0" text-anchor="end" style="fill:var(--darkgray);font-size:9.5px">AV node</text><text x="377.0" y="421.0" text-anchor="start" style="fill:var(--darkgray);font-size:9.5px">旁路 AP</text><line x1="303" y1="397" x2="303" y2="437" stroke="#555" stroke-width="1.2" marker-end="url(#wK)"/><line x1="369" y1="397" x2="369" y2="437" stroke="#d64b4b" stroke-width="4.2" marker-end="url(#wR)"/><text x="330.0" y="480.0" text-anchor="middle" style="fill:#d64b4b;font-size:10.2px;font-weight:700">寬、不規則、非常快</text><text x="330.0" y="493.0" text-anchor="middle" style="fill:var(--darkgray);font-size:10.2px">擋住 AV node → 全走旁路 → VF</text>
</svg>

示意圖由 Claude 依原書的 ECG 特徵自行繪製，不是真實 ECG。

### Sinus rhythm 時的 ECG 三徵（Table 18-24）

| 發現 | 為什麼 |
| --- | --- |
| **PR < 120 ms** | 走旁路的衝動不經過 AV node 的延遲，提早到達心室 |
| **Delta wave**（QRS 起始變鈍） | QRS 最前面那一段是旁路激動的心室，靠心肌細胞一個傳一個，所以爬得慢 |
| **QRS 略寬** | 心室被兩條路同時激動，是兩者的融合 |

另外兩點：

- 因為去極化順序改變，**ST 與 T wave 的方向常和 delta wave、QRS 相反**
- Delta wave 可以造成假的 **Q wave**，看起來像陳舊性心肌梗塞

> [!warning] Pitfall
> ==這三個特徵只在 sinus rhythm 時看得到，tachycardia 發作當下通常看不到==。所以每個 PSVT 病人轉回 sinus 之後都要再做一張 12-lead ECG。

<div class="orig-fig" data-src="急診醫學/rhythm-originals/figure-18-24.png" data-label="Figure 18-24（WPW 的 sinus rhythm 12-lead、delta wave 特寫、傳導示意）"></div>

### 三種 tachycardia（Table 18-23）

| | Orthodromic AVRT | Antidromic AVRT | AF |
| --- | --- | --- | --- |
| 佔有症狀 WPW 的比例 | **約 65%** | **5–10%** | **最多 25%** |
| 迴路方向 | AV node **下**、旁路**上** | 旁路**下**、AV node **上** | 心房亂放電，主要經旁路下去 |
| QRS | **窄**，沒有 delta wave | **寬**，每一跳形狀一致 | **寬**，每一跳形狀都不同、很怪異，有 delta wave |
| 節律 | 快而規則 | 快而規則 | 快而**不規則** |
| 心室率 | 160–220/min | 160–220/min | 通常 **> 200/min** |
| 看起來像 | **PSVT**（很難和 AVNRT 區分） | **VT** | 可能被誤認成 VT |

AF＋WPW 的 QRS 為什麼每一跳都不一樣：每一跳都是「經旁路」和「經 AV node」兩個衝動在心室融合的結果，兩邊的比例每一跳都不同。這種節律有時看起來相對規則，所以會被誤診成 VT。

<div class="orig-fig" data-src="急診醫學/rhythm-originals/figure-18-25.png,急診醫學/rhythm-originals/figure-18-26.png,急診醫學/rhythm-originals/figure-18-27.png" data-label="Figure 18-25、18-26、18-27（orthodromic AVRT、antidromic AVRT、AF＋WPW）"></div>

### 治療：看穩定度、QRS 寬度、規則性

**不穩定 → 電擊。**

穩定的病人：

| ECG | 是什麼 | 處置順序 |
| --- | --- | --- |
| **窄＋規則** | Orthodromic AVRT | ① **Vagal maneuver** → ② **IV adenosine** → ③ 作用較長的 AV node blocker（β-blocker、CCB）→ ④ 頑固的用 **procainamide**（它擋的是旁路）→ ⑤ 都無效就鎮靜後電擊 |
| **寬＋規則** | Antidromic AVRT | **Procainamide** → 無效就鎮靜後**電擊** |
| **寬＋不規則** | AF＋WPW | **Procainamide** → 無效就鎮靜後**電擊** |

原書內文在「寬 QRS、規則」後面的括號寫成 orthodromic，依前後文與同章 Table 18-23 應為 antidromic，這裡照文意呈現。

> [!danger] WPW 的寬 QRS tachycardia 要避免的藥
> ==Adenosine、amiodarone、β-blocker、calcium channel blocker==（不論規則或不規則）。
>
> 為什麼：
> 1. 有些抗心律不整藥會反過來**加快旁路的傳導**，讓極快的心房活動衝進心室，誘發 VF
> 2. AF＋WPW 時把 **AV node 擋住**，等於拿掉和旁路競爭的那條路，更多心房衝動改走旁路
>
> 原書也註明：擋住 AV node 會造成不良結果的臨床證據其實不強。但因為後果是 VF，原則仍然是避開。

> [!info] 🆕 新版指引（2024 ESC AF；EHRA 2025 抗心律不整藥）
> - **Pre-excited AF：所有 AV node blocker（adenosine、verapamil、diltiazem、β-blocker、digoxin）與 IV amiodarone 都不能給**
> - 用 **ibutilide 或 IV procainamide**；不穩定就**電擊**
> - 原書 Figure 18-3 寫的「考慮 amiodarone 或 procainamide」已不適用，amiodarone 要拿掉
> - 沒有 IV procainamide 或 ibutilide 的醫院：穩定也**直接安排電擊**
> - 出處見 [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-2-atrial#Pre-excitation（WPW）|抗心律不整藥② pre-excitation]]、[[cardiology/atrial-fibrillation/af-esc-2024-3-rate-rhythm|AF 指引③]]

### 轉律之後

1. **持續 monitor＋再做一張 ECG**
2. 發作很少、轉律後穩定 → 可以出院，一般門診追蹤
3. **發作頻繁**，或這次是**心室率極快的 AF** → 盡快轉介做旁路 **ablation**
4. 已知或懷疑 tachycardia 發作時**失去意識** → 留觀：可能再發作，也可能 cardiac arrest
5. 沒有症狀、ECG 意外發現 WPW → 轉介心臟科

多數意外發現的人一輩子不會發作 tachycardia，但少數人會，極少數會 VF 與 cardiac arrest。Electrophysiology study 可以找出高風險的人：**有多條旁路**，或**旁路的不反應期很短**。

## Brugada syndrome

**是什麼**：遺傳性的心肌去極化異常，讓年輕人容易發生惡性心室心律不整與猝死。原因是心臟鈉、鈣或鉀離子通道的基因突變。**男性為主**；盛行率在**東亞與東南亞最高**，西歐較低，美洲更少。

**表現**：多數人沒有症狀，是意外做 ECG 發現的。有症狀的人表現為 palpitations、near-syncope 或 syncope，或因腦部缺血而 **seizure**。

### ECG（Table 18-25）：看 V1 到 V3

| 型別 | 特徵 | 意義 |
| --- | --- | --- |
| **Type 1** | **Coved** 型 ST 上升 **> 2 mm**，後面接**倒置的 T** | 加上相符的病史或家族史就**可以診斷** |
| **Type 2** | ST 上升 > 2 mm，ST 中間凹下去（凹處仍至少 1 mm），後面接**直立或雙相的 T**，形成 **saddleback** | 只是**提示**，不能診斷；可能自己或在誘發試驗下變成 type 1 |

<svg viewBox="0 0 440 348" width="100%" style="max-width:600px;font-size:12px" role="img" aria-label="Brugada type 1、type 2 與 long QT 的示意圖">
<text x="220.0" y="15.0" text-anchor="middle" style="fill:var(--darkgray);font-size:11px">示意圖（非真實 ECG）｜看 V1–V2</text>
<text x="73.0" y="34.0" text-anchor="middle" style="fill:var(--darkgray);font-size:11.5px;font-weight:700">正常的 V1</text><rect x="8" y="40" width="130" height="110" fill="#fff8f6" stroke="#e8b9b0"/><line x1="8" y1="112" x2="138" y2="112" stroke="#d9a79e" stroke-dasharray="3 3"/><path d="M14,112 L38,112 L44,106 L50,146 L58,112 L70,112 Q92,110 100,98 Q108,110 118,112 L132,112" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><text x="73.0" y="165.0" text-anchor="middle" style="fill:var(--darkgray);font-size:10.3px;font-weight:700">rS，ST 在基線上</text><text x="73.0" y="178.0" text-anchor="middle" style="fill:var(--darkgray);font-size:10.3px">T 可以倒或直</text>
<text x="220.0" y="34.0" text-anchor="middle" style="fill:#d64b4b;font-size:11.5px;font-weight:700">Brugada type 1</text><rect x="155" y="40" width="130" height="110" fill="#fff8f6" stroke="#e8b9b0"/><line x1="155" y1="112" x2="285" y2="112" stroke="#d9a79e" stroke-dasharray="3 3"/><path d="M161,112 L183,112 L189,104 L195,132 L205,78 Q221,82 235,108 Q247,130 257,124 Q267,116 279,112" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><text x="220.0" y="165.0" text-anchor="middle" style="fill:#d64b4b;font-size:10.3px;font-weight:700">Coved：ST 抬高 &gt; 2 mm</text><text x="220.0" y="178.0" text-anchor="middle" style="fill:var(--darkgray);font-size:10.3px">斜降接倒置 T｜可診斷</text>
<text x="367.0" y="34.0" text-anchor="middle" style="fill:#c98a00;font-size:11.5px;font-weight:700">Brugada type 2</text><rect x="302" y="40" width="130" height="110" fill="#fff8f6" stroke="#e8b9b0"/><line x1="302" y1="112" x2="432" y2="112" stroke="#d9a79e" stroke-dasharray="3 3"/><path d="M308,112 L330,112 L336,104 L342,132 L352,80 Q360,78 368,94 Q378,102 388,86 Q398,72 408,98 Q416,110 426,112" fill="none" stroke="#1f2937" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><text x="367.0" y="165.0" text-anchor="middle" style="fill:#c98a00;font-size:10.3px;font-weight:700">Saddleback：馬鞍形</text><text x="367.0" y="178.0" text-anchor="middle" style="fill:var(--darkgray);font-size:10.3px">凹下後 T 直立｜僅提示</text>
<text x="8.0" y="212.0" text-anchor="start" style="fill:var(--darkgray);font-size:11.5px;font-weight:700">QT interval：從 QRS 起點量到 T 結束</text>
<rect x="8" y="236" width="208" height="84" fill="#fff8f6" stroke="#e8b9b0"/><polyline points="8.0,287.7 9.0,287.5 10.0,287.2 11.0,286.8 12.0,286.4 13.0,285.8 14.0,285.2 15.0,284.6 16.0,283.9 17.0,283.3 18.0,282.9 19.0,282.6 20.0,282.5 21.0,282.6 22.0,282.9 23.0,283.3 24.0,283.9 25.0,284.6 26.0,285.2 27.0,285.8 28.0,286.4 29.0,286.8 30.0,287.2 31.0,287.5 32.0,287.7 33.0,287.8 34.0,287.9 35.0,288.0 36.0,288.0 37.0,288.1 38.0,288.1 39.0,288.1 40.0,288.1 41.0,288.1 42.0,288.1 43.0,288.1 44.0,288.3 45.0,288.9 46.0,289.5 47.0,288.8 48.0,284.3 49.0,275.0 50.0,262.9 51.0,252.6 52.0,248.7 53.0,253.5 54.0,264.9 55.0,278.2 56.0,288.5 57.0,293.8 58.0,294.5 59.0,292.6 60.0,290.5 61.0,289.0 62.0,288.4 63.0,288.2 64.0,288.1 65.0,288.1 66.0,288.1 67.0,288.1 68.0,288.1 69.0,288.1 70.0,288.1 71.0,288.1 72.0,288.1 73.0,288.0 74.0,288.0 75.0,288.0 76.0,288.0 77.0,288.0 78.0,287.9 79.0,287.9 80.0,287.9 81.0,287.8 82.0,287.7 83.0,287.7 84.0,287.6 85.0,287.4 86.0,287.3 87.0,287.1 88.0,286.9 89.0,286.7 90.0,286.5 91.0,286.2 92.0,285.8 93.0,285.5 94.0,285.1 95.0,284.7 96.0,284.2 97.0,283.7 98.0,283.1 99.0,282.6 100.0,282.0 101.0,281.4 102.0,280.8 103.0,280.2 104.0,279.6 105.0,279.0 106.0,278.5 107.0,278.0 108.0,277.5 109.0,277.1 110.0,276.7 111.0,276.4 112.0,276.2 113.0,276.1 114.0,276.1 115.0,276.1 116.0,276.2 117.0,276.4 118.0,276.7 119.0,277.1 120.0,277.5 121.0,278.0 122.0,278.5 123.0,279.0 124.0,279.6 125.0,280.2 126.0,280.8 127.0,281.4 128.0,282.0 129.0,282.6 130.0,283.1 131.0,283.7 132.0,284.2 133.0,284.7 134.0,285.1 135.0,285.5 136.0,285.8 137.0,286.2 138.0,286.5 139.0,286.7 140.0,286.9 141.0,287.1 142.0,287.3 143.0,287.4 144.0,287.6 145.0,287.7 146.0,287.7 147.0,287.8 148.0,287.9 149.0,287.9 150.0,287.9 151.0,288.0 152.0,288.0 153.0,288.0 154.0,288.0 155.0,288.0 156.0,288.1 157.0,288.1 158.0,288.1 159.0,288.1 160.0,288.1 161.0,288.1 162.0,288.1 163.0,288.1 164.0,288.1 165.0,288.1 166.0,288.1 167.0,288.1 168.0,288.1 169.0,288.1 170.0,288.1 171.0,288.1 172.0,288.1 173.0,288.1 174.0,288.1 175.0,288.1 176.0,288.1 177.0,288.1 178.0,288.1 179.0,288.1 180.0,288.1 181.0,288.1 182.0,288.1 183.0,288.1 184.0,288.1 185.0,288.1 186.0,288.1 187.0,288.1 188.0,288.1 189.0,288.1 190.0,288.1 191.0,288.1 192.0,288.1 193.0,288.1 194.0,288.1 195.0,288.1 196.0,288.1 197.0,288.1 198.0,288.1 199.0,288.1 200.0,288.1 201.0,288.1 202.0,288.1 203.0,288.1 204.0,288.1 205.0,288.1 206.0,288.1 207.0,288.1 208.0,288.1 209.0,288.1 210.0,288.1 211.0,288.1 212.0,288.1 213.0,288.1 214.0,288.1 215.0,288.1 216.0,288.1" fill="none" stroke="#1f2937" stroke-width="1.8" stroke-linejoin="round"/><text x="112.0" y="232.0" text-anchor="middle" style="fill:#2e9e6b;font-size:11px;font-weight:700">正常</text><line x1="46" y1="312" x2="128" y2="312" stroke="#2e9e6b" stroke-width="2.5"/><line x1="46" y1="307" x2="46" y2="317" stroke="#2e9e6b" stroke-width="2"/><line x1="128" y1="307" x2="128" y2="317" stroke="#2e9e6b" stroke-width="2"/><text x="87.0" y="307.0" text-anchor="middle" style="fill:#2e9e6b;font-size:10px;font-weight:700">QT</text>
<rect x="224" y="236" width="208" height="84" fill="#fff8f6" stroke="#e8b9b0"/><polyline points="224.0,287.7 225.0,287.5 226.0,287.2 227.0,286.8 228.0,286.4 229.0,285.8 230.0,285.2 231.0,284.6 232.0,283.9 233.0,283.3 234.0,282.9 235.0,282.6 236.0,282.5 237.0,282.6 238.0,282.9 239.0,283.3 240.0,283.9 241.0,284.6 242.0,285.2 243.0,285.8 244.0,286.4 245.0,286.8 246.0,287.2 247.0,287.5 248.0,287.7 249.0,287.8 250.0,287.9 251.0,288.0 252.0,288.0 253.0,288.1 254.0,288.1 255.0,288.1 256.0,288.1 257.0,288.1 258.0,288.1 259.0,288.1 260.0,288.3 261.0,288.9 262.0,289.5 263.0,288.8 264.0,284.3 265.0,275.0 266.0,262.9 267.0,252.6 268.0,248.7 269.0,253.5 270.0,264.9 271.0,278.2 272.0,288.5 273.0,293.8 274.0,294.5 275.0,292.6 276.0,290.5 277.0,289.0 278.0,288.4 279.0,288.2 280.0,288.1 281.0,288.1 282.0,288.1 283.0,288.1 284.0,288.1 285.0,288.1 286.0,288.1 287.0,288.1 288.0,288.1 289.0,288.1 290.0,288.1 291.0,288.1 292.0,288.1 293.0,288.1 294.0,288.1 295.0,288.1 296.0,288.1 297.0,288.1 298.0,288.1 299.0,288.1 300.0,288.1 301.0,288.1 302.0,288.1 303.0,288.1 304.0,288.1 305.0,288.1 306.0,288.1 307.0,288.1 308.0,288.1 309.0,288.1 310.0,288.1 311.0,288.1 312.0,288.1 313.0,288.1 314.0,288.1 315.0,288.1 316.0,288.1 317.0,288.1 318.0,288.1 319.0,288.1 320.0,288.1 321.0,288.1 322.0,288.1 323.0,288.1 324.0,288.1 325.0,288.1 326.0,288.1 327.0,288.1 328.0,288.1 329.0,288.1 330.0,288.1 331.0,288.1 332.0,288.1 333.0,288.0 334.0,288.0 335.0,288.0 336.0,288.0 337.0,288.0 338.0,287.9 339.0,287.9 340.0,287.9 341.0,287.8 342.0,287.7 343.0,287.7 344.0,287.6 345.0,287.4 346.0,287.3 347.0,287.1 348.0,286.9 349.0,286.7 350.0,286.5 351.0,286.2 352.0,285.8 353.0,285.5 354.0,285.1 355.0,284.7 356.0,284.2 357.0,283.7 358.0,283.1 359.0,282.6 360.0,282.0 361.0,281.4 362.0,280.8 363.0,280.2 364.0,279.6 365.0,279.0 366.0,278.5 367.0,278.0 368.0,277.5 369.0,277.1 370.0,276.7 371.0,276.4 372.0,276.2 373.0,276.1 374.0,276.1 375.0,276.1 376.0,276.2 377.0,276.4 378.0,276.7 379.0,277.1 380.0,277.5 381.0,278.0 382.0,278.5 383.0,279.0 384.0,279.6 385.0,280.2 386.0,280.8 387.0,281.4 388.0,282.0 389.0,282.6 390.0,283.1 391.0,283.7 392.0,284.2 393.0,284.7 394.0,285.1 395.0,285.5 396.0,285.8 397.0,286.2 398.0,286.5 399.0,286.7 400.0,286.9 401.0,287.1 402.0,287.3 403.0,287.4 404.0,287.6 405.0,287.7 406.0,287.7 407.0,287.8 408.0,287.9 409.0,287.9 410.0,287.9 411.0,288.0 412.0,288.0 413.0,288.0 414.0,288.0 415.0,288.0 416.0,288.1 417.0,288.1 418.0,288.1 419.0,288.1 420.0,288.1 421.0,288.1 422.0,288.1 423.0,288.1 424.0,288.1 425.0,288.1 426.0,288.1 427.0,288.1 428.0,288.1 429.0,288.1 430.0,288.1 431.0,288.1 432.0,288.1" fill="none" stroke="#1f2937" stroke-width="1.8" stroke-linejoin="round"/><text x="328.0" y="232.0" text-anchor="middle" style="fill:#d64b4b;font-size:11px;font-weight:700">Long QT</text><line x1="262" y1="312" x2="388" y2="312" stroke="#d64b4b" stroke-width="2.5"/><line x1="262" y1="307" x2="262" y2="317" stroke="#d64b4b" stroke-width="2"/><line x1="388" y1="307" x2="388" y2="317" stroke="#d64b4b" stroke-width="2"/><text x="325.0" y="307.0" text-anchor="middle" style="fill:#d64b4b;font-size:10px;font-weight:700">QT 拉長</text>
<text x="220.0" y="338.0" text-anchor="middle" style="fill:var(--darkgray);font-size:10.5px">QTc 正常上限：男 440、女 460 ms｜480–499 中度風險｜> 500 明顯增加 torsades</text>
</svg>

示意圖由 Claude 依原書的 ECG 特徵自行繪製，不是真實 ECG。

<div class="orig-fig" data-src="急診醫學/rhythm-originals/figure-18-28.png" data-label="Figure 18-28（Brugada type 1 與 type 2）"></div>

- ECG 變化**時有時無**，不一定每次都看得到
- **發燒**和 **sodium channel blocker**（例如 flecainide 誘發試驗）會讓 ECG 異常現形

### 風險分層（Table 18-26）

| 面向 | 高風險的線索 |
| --- | --- |
| **個人病史** | Near-syncope 或 syncope、seizure、**夜間瀕死式呼吸**（nocturnal agonal respiration）、polymorphic VT、VF、aborted sudden cardiac death |
| **家族史** | 不明原因的猝死；家人有 type 1 ECG |
| **Electrophysiology study** | 程式刺激可以誘發 VT 或 VF |

曾經 aborted sudden cardiac death 的人，**5 年內再發 VF 的風險超過 50%**。

### 急診要做的事

1. **認出這個 ECG**，尤其在有症狀的病人，並安排追蹤
2. ==不要用有 sodium channel 阻斷作用的藥==（可查 brugadadrugs.org）
3. 衛教病人**積極退燒**，即使是小感染
4. 唯一證實能終止惡性心律不整、預防猝死的是 **ICD**
5. Quinidine（class Ia）有時搭配 ICD 使用，減少發作；但副作用（hepatitis、thrombocytopenia、diarrhea）與誘發 torsades 的可能限制了它的常規使用

## Long QT syndrome

**是什麼**：QT 延長，容易發生心室心律不整，包括 **torsades de pointes** 與猝死。

| | 先天性 | 後天性 |
| --- | --- | --- |
| 原因 | 陽離子通道基因突變（channelopathy）。已知 13 型，**最常見的 3 型佔約 90%**：type 1、2 是鉀離子通道，type 3 是鈉離子通道 | **Hypokalemia、hypomagnesemia**、**藥物**、ACS、嚴重左心室功能不全 |
| 盛行率 | 約每 2000 個活產 1 人 | |

### 多長算長

| QTc | 意義 |
| --- | --- |
| 男 ≤ 440 ms、女 ≤ 460 ms | 正常上限 |
| **480–499 ms** | 中度風險 |
| **> 500 ms** | ==風險明顯上升== |

有症狀的病人，最常見的表現是 **syncope**，最常見的心律不整是 **torsades de pointes**。

<div class="orig-fig" data-src="急診醫學/rhythm-originals/figure-18-29.png" data-label="Figure 18-29（long QT，QTc 550 ms）"></div>

### 先天性 long QT 的診斷分數（Table 18-27）

| 類別 | 項目 | 分數 |
| --- | --- | --- |
| **ECG** | QTc ≥ 480 ms | 3 |
| | QTc 460–479 ms | 2 |
| | QTc 450–459 ms（男性） | 1 |
| | 運動測試恢復期第 4 分鐘 QTc ≥ 480 ms | 1 |
| | T-wave alternans | 1 |
| | 3 個 lead 有 notched T wave | 1 |
| | 心跳低於該年齡的第 2 百分位（20–60 歲成人 < 50/min） | 0.5 |
| **病史** | Torsades de pointes | 2 |
| | Stress 誘發的 syncope | 2 |
| | 非 stress 誘發的 syncope | 1 |
| | 先天性耳聾 | 0.5 |
| **家族史** | 家人確診 long QT syndrome | 1 |
| | 直系親屬 < 30 歲不明原因猝死 | 0.5 |

- 總分 0–10；**1.5–3 分**：中等可能；**≥ 3.5 分**：高度可能
- ECG 項目要在沒有使用會影響 QT 或 T wave 的藥物、也沒有相關疾病的情況下計分
- Torsades 和 syncope 兩項不重複計分

### 急診要做的事

1. **認出這個 ECG**，尤其是 syncope 的病人，並安排追蹤
2. ==不要用會阻斷離子通道、影響再極化、延長 QT 的藥==（可查 crediblemeds.org）
3. **矯正電解質**，尤其是 **K 與 Mg**
4. 有症狀的先天性 long QT，第一線是 **β-blocker**；**propranolol 與 nadolol** 最有效，type 1 的反應最好
5. 發作 torsades 時的處置見 [[emergency-medicine/cardiac-rhythm/cr-4-wide-tachy#治療：看穩定度|④ torsades 的治療順序]]

**生活上的誘發因子**：

| 型別 | 誘發因子 |
| --- | --- |
| **Type 1** | **運動**，尤其**游泳**特別危險 |
| **Type 2** | 對**低血鉀**敏感；**情緒或驚嚇**誘發，例如睡夢中或休息時被粗魯地叫醒 |

## Short QT syndrome

**是什麼**：少見但非常致命。和 long QT 一樣是遺傳性疾病，autosomal dominant。心臟的結構與功能正常。特徵是 QT 很短，而且**不需要用心率校正**就看得出來。

**表現**：可以沒症狀，也可以是 palpitations、lightheadedness、syncope，或心室心律不整造成的 cardiac arrest。

**ECG**：

- **QT < 360 ms**；**< 340 ms** 的猝死風險更高
- 高而尖的 T wave
- J point 到 T wave 頂點 **< 120 ms**

風險分層會看：QT、J point 到 T 頂點的時間、個人病史（AF、不明原因 syncope、polymorphic VT 或 VF、猝死）、家族史（近親猝死、確診本病、嬰兒猝死症），以及 8 個已知基因的突變。

**處置**：

- 無症狀、意外發現 → 轉介心臟科
- 有症狀且有令人擔心的發現 → 心臟科評估和／或住院
- 發生過 VT 或 VF → **ICD**；家族猝死史很強的人也考慮
- 藥物：**quinidine**，用於有症狀的人，以及無症狀但家族猝死史很強的人

## Arrhythmogenic right ventricular cardiomyopathy（ARVC）

**是什麼**：遺傳性心肌病，右心室的心肌被**纖維與脂肪組織取代**，和猝死有關。也叫 arrhythmogenic right ventricular dysplasia。盛行率每 5000–10,000 人 1 人；男性較多（3:1）；地中海血統較多。常有家族猝死史。病人也可能出現右心衰竭，最後進展到雙心室衰竭。

**表現**：典型是 VT 造成的 **palpitations 與 syncope**，VT 可以短暫也可以持續。其他表現有休克、cardiac arrest、右心衰竭。

### ECG 線索

| 發現 | 出現比例 | 說明 |
| --- | --- | --- |
| **Epsilon wave** | 30% | QRS 終末、J point 處的小突起；**最有特異性**，但只有三成的人有 |
| **V1–V3 的 T 波倒置** | 85% | |
| **V1–V3 的 S 波上升段延長**（55 ms） | 95% | |
| V1–V3 的 QRS 變寬（110 ms） | | |
| 發作時的 VT 呈 **LBBB 形態** | | 因為起源在右心室 |

正式診斷要綜合臨床、ECG、切片與 echocardiography，在急診用不太上。對急診醫師來說：==palpitations、syncope、家族猝死史或 cardiac arrest 救回來的病人，ECG 同時有 epsilon wave 與前胸導程的變化（S 波上升慢、T 波倒置）時，要想到 ARVC==。

**處置**：

- 無症狀、意外看到 epsilon wave → 轉介心臟科
- 有症狀且臨床相符 → **住院**做心臟科評估
- 正在發作的心律不整（多半是惡性心室心律不整）→ 照一般方式處理
- 高風險（cardiac arrest 過、心室心律不整、家族猝死史很強）→ 多半需要 **ICD**
- 沒有高風險特徵 → β-blocker（例如 sotalol）或 amiodarone，由心臟科開立
- 頑固的惡性心律不整 → ablation
- 心衰竭照一般方式治療

## 年輕人 syncope 或 palpitations：ECG 檢查清單

| 要找的 | 看哪裡 | 想到 |
| --- | --- | --- |
| **短 PR＋delta wave** | 所有 lead | WPW |
| **Coved 型 ST 上升** | V1–V3 | Brugada type 1 |
| **QTc > 460–480 ms** | 自己量，不要只看機器判讀 | Long QT |
| **QT < 360 ms＋尖 T** | | Short QT |
| **Epsilon wave＋T 波倒置** | V1–V3 | ARVC |
| LVH 電壓＋深而窄的 Q 或深倒 T | | Hypertrophic cardiomyopathy（本章沒有涵蓋，見 [[cardiology/syncope/index|暈厥]]） |

## 相關筆記

- [[emergency-medicine/cardiac-rhythm/index|心律不整急診（專區首頁）]]
- [[emergency-medicine/cardiac-rhythm/cr-3-narrow-tachy|③ Ectopic beats 與 narrow-complex tachycardia]]（PSVT）
- [[emergency-medicine/cardiac-rhythm/cr-4-wide-tachy|④ Wide-complex tachycardia、VT、VF]]（torsades）
- [[cardiology/ventricular-arrhythmia-esc-2022/va22-5-primary-electrical|心室心律不整⑤ primary electrical disease]]（Brugada、LQTS 的現行建議）
- [[cardiology/antiarrhythmic-drugs-ehra-2025/aad25-2-atrial|抗心律不整藥② pre-excitation]]
- [[cardiology/syncope/index|暈厥 Syncope]]
- [[emergency-medicine/cardiac-rhythm/cr-exam|🎯 心律不整急診考點]]

## 參考資料

- Brady WJ, Glass GF III. Cardiac Rhythm Disturbances. In: *Tintinalli's Emergency Medicine: A Comprehensive Study Guide*. 9th ed. McGraw-Hill; 2020: Chapter 18（Conduction and Repolarization Abnormalities；Table 18-23 至 18-27；Figure 18-24 至 18-29）.
- 🆕 Van Gelder IC, et al. 2024 ESC Guidelines for the management of atrial fibrillation；EHRA 2025 Practical Compendium of Antiarrhythmic Drugs（見站上整理）.
- 兩張示意圖為 Claude 依原書的 ECG 特徵自行繪製，不是真實 ECG，也不是原書的圖。「ECG 檢查清單」是依本章內容整理的版面，最後一列（hypertrophic cardiomyopathy）是補充，不在本章範圍。
