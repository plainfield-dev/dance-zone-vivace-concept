# Dance zone VIVACE — Concept Edition (Studio AKASHI)

明石市・JR大久保駅徒歩2分の社交ダンススタジオ「Dance zone VIVACE」の、デザイン・タイポグラフィ・写真設計・静かなモーションを作り込んだコンセプト版サイトです。

- **主題（コンセプト）**：`ひと拍、生きる速度が上がる。`（*A single beat, and life moves vivace.*）
- **公開URL（GitHub Pages）**：https://plainfield-dev.github.io/dance-zone-vivace-concept/

## ファイル構成

```text
.
├── index.html          # セマンティックHTML・コンテンツ構造
├── css/
│   ├── tokens.css      # 2〜3色の色彩設計・タイポグラフィ・余白・イージング
│   ├── base.css        # ベーススタイル・縦書きユーティリティ・ボタン
│   ├── layout.css      # セクション固有の非対称レイアウト・レスポンシブ設計
│   └── motion.css      # 静かな3点セット＋α（マスク出現・パララックス・1文字出現・進捗バー）
├── js/
│   ├── reveal.js       # 1文字分割とIntersectionObserverによる出現制御
│   ├── parallax.js     # rAFパララックス・上部テンポ進捗バー
│   └── ui.js           # ヘッダー制御・モバイルドロワー・FAQアコーディオン
└── assets/images/      # 公式サイト写真の色調統一・大胆トリミング・WebP最適化素材（計12枚）
```
