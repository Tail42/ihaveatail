---
title: "AI 時代稀缺資源：GPU 以及 GPU 架構拆解"
slug: "gpu-architecture"
excerpt: "AI 讓 GPU 一躍成為最搶手的硬體。這篇文章由大到小拆解：一張顯卡怎麼組成、GPU 晶片內部長什麼樣子，最後深入真正負責運算的 SM（Streaming Multiprocessor）。"
date: "2026-10-12"
coverImage: "/images/posts/gpu-architecture-cover.png"
tags:
  - AI tech
  - GPU
published: true
---

學校在教計算機組織的時候，有教 CPU 是如何運作的，甚至還有自己寫過組合語言（已經很久沒有看過組合語言），因此對於 CPU 的運作方式還是略懂略懂。近幾年因為 AI 的興起，GPU 受到了極大的重視，甚至造成市場上很大的波動。當初學校課程太趕，GPU 章節印象中是草草帶過，現在，我重新整理了我理解的內容，希望可以幫助到正在看文章的你！

這篇文章會從大到小，從整張顯卡、GPU 晶片，拆解到最小的運算單位 SM 內部。
## 一張顯卡怎麼來的以及主要結構
首先要區分一下顯卡的生產（Add-in-Card 廠商, AIC 廠商）以及 GPU core 的生產。

AIC 是指獲得 NVIDIA 官方授權，具備自主研發生產能力、直接向 NVIDIA 採購 GPU 晶片來生產顯示卡的合作廠商。 主要廠商包括：華碩（ASUS）、技嘉（GIGABYTE）、微星（MSI）等。
而 GPU core 主要由 Nvidia 研發生產。

顯卡大部分的體積都是散熱結構，剩下的就是 GPU 主板，這塊主板主要就是為了 GPU 服務，包括 PCIe 接口、VRAM、供電結構等。
本文的重點會放在 GPU core，這邊就不著墨太多了，更多細節有興趣的可以觀看[這部影片](https://youtu.be/vtR7cgYATdk)。
## GPU 結構
進入到最主要的部分，GPU 架構圖如下：
![GPU 晶片架構圖](/images/posts/gpu-architecture-overview.png)
從這張圖可以看到，一顆 GPU 晶片主要由這幾個部分組成：
- **多個 Streaming Multiprocessor（SM）**：真正做運算的地方，也是本文的主角。SM 通常會再被分組成 GPC（Graphics Processing Cluster）。
- **L2 Cache**：所有 SM 共用的快取，位於 SM 與顯示記憶體之間，減少對 VRAM 的存取。
- **記憶體控制器與 VRAM**：VRAM（資料中心級的卡用 HBM，消費級顯卡多用 GDDR）負責存放大量資料，記憶體控制器則負責讀寫。
- **GigaThread Engine（全域排程器）**：負責把工作（thread block）分配給各個 SM。

剛剛說到，整張顯卡中，負責運算的主要是 GPU 核心；而在這張圖當中，**SM 又是是主要在做計算的人，其他東西都是為了提供 SM 所需而存在的**。GPU 的算力有多強，很大程度上就看它有幾個 SM、每個 SM 有多強。
### SM (Streaming Multiprocessor)
當中每個運算單位在放大來看，以 NVIDIA A100（Ampere 架構，GA100）的 SM 方塊圖為例：
![A100 SM 方塊圖](/images/posts/gpu-sm-block-diagram.png)
**一個 SM 被切成 4 個一模一樣的子區塊**（processing block），每個子區塊都有自己的排程器、暫存器和運算單元。4 個子區塊之上，再共用 L1 快取 當作 Shared Memory。


每個子區塊裡有幾種不同的運算單元：
- **INT32**：整數運算，例如位址計算、迴圈計數。
- **FP32**：單精度浮點，圖形渲染與一般科學計算最常用。
- **FP64**：雙精度浮點，主要給科學模擬、高精度計算。資料中心級的 GPU 數量較多，消費級顯卡通常刻意砍掉不少。
- **Tensor Core**：專門做矩陣乘加（D = A × B + C）的硬體單元。一般的 FP32 核心一次算一個乘加，Tensor Core 一次直接算一小塊矩陣，支援 FP16、BF16、TF32、INT8 等低精度格式。神經網路的訓練與推論，本質上就是大量的矩陣乘法，所以 Tensor Core 就是 AI 時代 GPU 價值暴漲的關鍵。
- **SFU（Special Function Unit）**：負責 sin、cos、倒數、平方根倒數等較少用、較複雜的函數。

共享的部分：L1 Cache 與 Shared Memory，L1 Cache 的作用，跟 CPU 的 L1 Cache 很類似：**把最近用過的資料放在離運算單元很近的地方**，下次再用就不用跑去很遠的 L2 或 VRAM 拿，縮短資料獲取的時間。


本文先介紹了 GPU 的硬體組成。下一篇會繼續談 Warp 與 Thread 如何排程、Tensor Core 如何加速矩陣運算，以及為什麼這個架構特別適合 AI。
## 參考資料

* [SM 的架構](https://stevengong.co/notes/Streaming-Multiprocessor)
* [Nvidia 官方文件](https://images.nvidia.com/aem-dam/en-zz/Solutions/data-center/nvidia-ampere-architecture-whitepaper.pdf)
