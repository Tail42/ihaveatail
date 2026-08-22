我看完目前首頁、文章列表頁，以及兩篇文章後，會把 **I have a Tail** 定位成「個人品牌 × AI / 開發 / 研究知識型內容站」。以現在只有少量文章的階段來說，**內容本身其實比 SEO 架構成熟**；現在最值得做的不是大量塞關鍵字，而是趁文章還少，把分類、URL、內部連結與搜尋引擎基礎一次設計好。

### 整體評估

| 面向                           | 目前狀態                             |   建議優先度 |
| ---------------------------- | -------------------------------- | ------: |
| 文章內容品質                       | 🟢 不錯                            |       中 |
| H1 / H2 文章結構                 | 🟢 不錯                            |       低 |
| 網站主題定位                       | 🟡 有方向但偏模糊                       |       高 |
| Category / Topic 架構          | 🔴 尚未建立完整                        |  **最高** |
| Internal Linking             | 🔴 很少                            |  **最高** |
| 搜尋關鍵字設計                      | 🟡 偏文章標題導向                       |       高 |
| Author / 個人品牌頁               | 🟡 內容有，但沒有獨立架構                   |      中高 |
| Sitemap / robots / canonical | ⚪ 這次無法完整驗證                       | **需確認** |
| Structured Data              | ⚪ 需從 HTML / Rich Results Test 確認 |      中高 |
| Search Console / Indexing    | ⚪ 建議立即確認                         |  **最高** |

---

## 1. 現在最大的問題：Google 還不知道你「主要是什麼網站」

首頁目前的 H1 是：

> **Problem solving and research serve life better.**

下面才說明這裡會記錄「開發經驗、學術研究、生活想法」。品牌感是有的，但從 SEO 角度，首頁最重要的位置沒有非常明確告訴搜尋引擎「這是一個 AI / 開發 / 研究相關的網站」。 ([我有一條尾巴][1])

這不代表一定要把 slogan 拿掉。比較好的方式是保留品牌語氣，但補一個描述性副標，例如：

**Problem solving and research serve life better.**
*AI、軟體開發、研究工具與學習方法的實作筆記。*

甚至網站 `<title>` 可以設成：

**I have a Tail｜AI、軟體開發與研究筆記**

這樣品牌名稱跟網站主題就同時存在。Google 官方也建議每個頁面使用清楚、精簡且能準確描述內容的 `<title>`；meta description 則應該針對每一頁寫獨特摘要。 ([Google for Developers][2])

---

## 2. Content Architecture 是目前最值得先改的部分

現在大致是：

```text
Home
└── Articles
    ├── Obsidian x VS code x AI tools
    └── Hello World
```

導覽列雖然出現 **Articles / AI tech**，但目前 `AI tech` 沒有形成真正不同的主題頁；文章下面出現的 `AI tools / Obsidian / Codex / About` 也沒有形成明顯可瀏覽的 topic/tag 架構。 ([ihaveatail.com][3])

我會建議長期改成：

```text
Home
│
├── Articles
│   ├── AI
│   ├── Development
│   ├── Research
│   └── Life / Thoughts
│
├── Projects
│
└── About Tail
```

文章則像：

```text
AI
└── AI 工作流
    └── Obsidian + VS Code + Codex
```

這種做法會比建立大量 tags 更適合你現在的網站。

**現在不要建立 20 個 tag 頁面。**

因為只有一篇文章的 `/tag/codex`、`/tag/obsidian`、`/tag/vscode` 很容易變成內容極薄的頁面。先建立 **3–4 個大的 Topic Hub**，等每個主題累積很多文章，再考慮 tags。

Google 也明確建議以合理的方式整理網站，讓使用者和搜尋引擎理解各頁面之間的關係，並將相似主題組織在一起。 ([Google for Developers][4])

---

## 3. 第一篇 AI 文章，其實很有 SEO 潛力

目前文章標題：

**Obsidian x VS code x AI tools：整理資料的好幫手！**

內容本身有很多具體實體：

Obsidian、VS Code、Notion、Codex、Claude Code、AI Agent、研究生、文獻整理。

而且內文已經使用 H2：

「Notion：一開始上手的筆記軟體」
「痛處出現，加上誘惑橫空出世」
「果斷跳槽，擁抱 Obsidian」

所以從文章語意結構來說，其實基礎非常好。 ([我有一條尾巴][5])

問題比較在於：**標題偏「給既有讀者看的文章標題」，還不是非常像使用者會搜尋的字串。**

例如搜尋者更有可能打：

「Obsidian AI 整理筆記」
「Codex Obsidian」
「VSCode Obsidian 工作流」
「AI 整理研究文獻」
「研究生 AI 工具」
「Obsidian Claude Code」

因此可以把 SEO Title 稍微改成：

**Obsidian + VS Code + AI 工作流：用 Codex 整理研究資料與筆記｜I have a Tail**

而文章頁面看到的 H1 仍然可以比較有創作感：

**Obsidian × VS Code × AI tools：整理資料的好幫手！**

也就是 **SEO title 不一定要跟文章 H1 完全相同**。

---

## 4. URL 也可以更語意化

現在第一篇 URL 是：

`/article/obsidian_plus_aiagent`

它沒有什麼嚴重問題，但如果網站才剛開始，我會偏向：

`/articles/obsidian-vscode-ai-workflow`

或者：

`/articles/obsidian-codex-research-workflow`

第二篇：

`/article/hello-world`

就非常自然。

Google 官方建議 URL 使用對使用者有意義、具有描述性的文字；搜尋結果中的 breadcrumb 也可能利用 URL 結構幫助使用者判斷頁面內容。 ([Google for Developers][6])

不過如果你已經提交、被索引了，**不要為了 SEO 每隔幾個月改 URL**。真的要改就做永久 redirect。

---

## 5. Internal Linking 現在非常少

這是我認為僅次於分類架構的第二大問題。

目前第一篇文章寫到了：

Notion → Obsidian → VS Code → Codex → Claude Code → AI Agent → Survey paper

但幾乎沒有站內延伸閱讀。 ([我有一條尾巴][5])

未來例如你寫：

**「我是怎麼用 Codex 做研究的」**

那現在的 Obsidian 文章裡「Codex」第一次出現的位置，就可以連到那一篇。

再寫：

**「研究生如何用 AI 做 Literature Review」**

同樣從這篇文章連過去。

久了就會形成：

```text
Obsidian AI 工作流
      ↓
Codex 使用心得
      ↓
AI Literature Review
      ↓
研究資料管理
```

這才會逐漸建立 **Topical Authority（主題權威性）**。

Google 本身也說明，連結是 Google 發現新頁面的重要方式，而具有意義的 anchor text 可以幫助使用者與搜尋引擎理解連結目的。 ([Google for Developers][7])

所以我甚至會在每篇文章底部加入：

**延伸閱讀 / Related articles**

但不要隨機推薦，盡量依主題推薦。

---

## 6. 「About Tail」最好從文章變成真正的 Author Page

你的 Hello World 其實已經有非常好的素材。

裡面講了：

資工背景、AI / 科技興趣、自學經驗、網站成立目的、希望透過網站讓別人認識你甚至合作。 ([我有一條尾巴][8])

SEO / 個人品牌角度來看，非常適合整理成：

`/about`

內容包括：

**Tail 是誰 → Expertise → Research interests → Development → Projects → Writing → Contact / Collaboration**

然後每篇文章作者顯示：

**Tail · Published Aug 22, 2026 · Updated Aug XX, 2026**

並連到 `/about`。

這不只是 SEO。

因為你自己在文章裡說這個網站某種程度也是你的「履歷」。 ([我有一條尾巴][8])

那 `/about` + `/projects` 其實會讓整個網站目的突然非常完整：

**搜尋文章進來 → 發現你的專業 → 看你的 Project → 找你合作。**

這個 funnel 很適合這個網站。

---

## 7. 建議補 Article Structured Data

如果目前還沒有，可以在每篇文章加入 `BlogPosting` / `Article` JSON-LD，例如包含：

```text
headline
description
image
datePublished
dateModified
author
publisher
mainEntityOfPage
```

Google 官方說，Article / BlogPosting structured data 能幫助 Google 更清楚理解文章的標題、圖片、日期和作者等資訊。 ([Google for Developers][9])

首頁則可以考慮：

`WebSite`
`Person`

文章：

`BlogPosting`

Breadcrumb：

`BreadcrumbList`

這樣網站的語意會完整很多。

---

## 8. Sitemap / robots.txt 是我會立刻確認的地方

我這次可以正常抓到首頁與文章頁，但透過目前的網頁檢索環境沒有成功直接驗證你網站的 `robots.txt` 與 `sitemap.xml`，所以我不會假裝它們不存在。

但如果這是你的網站，我會**今天就確認**：

```text
https://ihaveatail.com/robots.txt
https://ihaveatail.com/sitemap.xml
```

Sitemap 至少應包含：

```text
/
 /article
 /article/hello-world
 /article/obsidian_plus_aiagent
```

未來再加入 `/about`、topic pages 與新文章。

Google 官方也建議建立 sitemap，尤其是新網站，並可透過 Search Console 提交；sitemap 應列出希望 Google 收錄的 canonical URLs。 ([Google for Developers][2])

---

## 9. 最值得立刻做的是 Search Console

我也用網站名稱、文章標題與 URL 做了幾次公開搜尋測試，目前沒有看到搜尋結果被回傳。

**但這不能直接等同「Google 沒有收錄你」。**

尤其網站在 **2026 年 8 月才開始有內容**，現在還非常新，而且第三方搜尋結果本身也不等於 Google Search Console 的 index database。

Google 自己也建議網站擁有者使用 Search Console，並透過 URL Inspection 確認 Google 實際看到與索引的內容。 ([Google for Developers][10])

我會先在 Search Console 檢查：

```text
首頁
/article
/article/hello-world
/article/obsidian_plus_aiagent
```

看每個 URL 是否為：

**URL is on Google**

以及：

Crawled / Discovered
Canonical
Last crawl
Mobile usability
Rich results

這一步甚至比現在改文章關鍵字還重要。

---

# 我會怎麼排優先順序

如果這是我自己的網站，我現在只做 6 件事：

1. **接 Google Search Console + 提交 sitemap**
2. **建立 AI / Development / Research 三個主要 content pillar**
3. **新增真正的 `/about` 頁**
4. **首頁 Title / H1 / description 明確寫出 AI、開發、研究**
5. **每篇文章加入 author、related articles、topic breadcrumbs**
6. **BlogPosting + Person + Breadcrumb structured data**

之後才開始大量寫文章。

因為你現在網站才兩篇，這其實是**最容易整理架構的時候**。等到 50 篇文章以後才改 category、URL、breadcrumb 和 internal linking，工作量會大非常多。

整體來說，我會給目前：

**內容：7.5 / 10**
**網站架構：6 / 10**
**SEO foundation：目前約 5–6 / 10，主要是還有幾個技術項目沒確認**
**長期潛力：很高，因為 AI + 開發 + research workflow 本身就很適合做 topic cluster。**

而且比起把網站做成泛泛的「科技部落格」，我更建議你把核心定位收斂成：

> **「一個資工 / AI 背景的人，如何用工具解決研究、開發與學習問題。」**

這樣 **AI、Obsidian、Codex、研究方法、開發經驗甚至生活想法** 都能放進同一個品牌邏輯，而不是看起來像幾個不相關的分類。([我有一條尾巴][1])

[1]: https://ihaveatail.com/ "I have a Tail"
[2]: https://developers.google.com/search/docs/fundamentals/get-started-developers?utm_source=chatgpt.com "SEO Guide for Web Developers | Google Search Central  |  Documentation  |  Google for Developers"
[3]: https://ihaveatail.com/article "Articles | I have a Tail"
[4]: https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=zh-tw&utm_source=chatgpt.com "搜尋引擎最佳化 (SEO) 入門指南：基本概念 | Google 搜尋中心  |  Documentation  |  Google for Developers"
[5]: https://ihaveatail.com/article/obsidian_plus_aiagent "Obsidian x VS code x AI tools：整理資料的好幫手！ | I have a Tail"
[6]: https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=zh-CN&utm_source=chatgpt.com "SEO 新手指南：基础知识 | Google 搜索中心  |  Documentation  |  Google for Developers"
[7]: https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=zh-cn&utm_source=chatgpt.com "SEO 新手指南：基础知识 | Google 搜索中心  |  Documentation  |  Google for Developers"
[8]: https://ihaveatail.com/article/hello-world "Hello World，初次見面！ | I have a Tail"
[9]: https://developers.google.com/search/docs/appearance/structured-data/article?hl=zh-cn&utm_source=chatgpt.com "了解文章架构标记 | Google 搜索中心  |  Documentation  |  Google for Developers"
[10]: https://developers.google.com/search/docs?utm_source=chatgpt.com "Documentation to Improve SEO | Google Search Central  |  Google for Developers"
