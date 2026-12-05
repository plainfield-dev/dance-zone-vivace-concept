# Dance zone VIVACE — Concept Edition (Studio AKASHI)

明石市・JR大久保駅徒歩2分の社交ダンススタジオ「Dance zone VIVACE」の、デザイン・タイポグラフィ・写真設計・モーションを作り込んだコンセプト版サイトです。

- **主題（コンセプト）**：`ひと拍、生きる速度が上がる。`（*A single beat, and life moves vivace.*）
- **世界観**：モールテックス（微細セメント質感のグレー）× シルバー × 白 × 植物と花（金色不使用・ボタニカルセージを単一差し色に設定）
- **公開URL（GitHub Pages）**：https://plainfield-dev.github.io/dance-zone-vivace-concept/

## ファイル構成

```text
.
├── index.html          # セマンティックHTML・コンテンツ構造
├── css/
│   ├── tokens.css      # モールテックス質感・シルバー・白・ボタニカルセージのトークン設計
│   ├── base.css        # ベーススタイル・縦書きユーティリティ・ボタン
│   ├── layout.css      # セクション固有の非対称レイアウト・レスポンシブ設計
│   └── motion.css      # ファーストビュー連続呼吸・カーテンマスク出現・シルバー線描画・揺らぎ
├── js/
│   ├── botanical.js    # 花びら・ユーカリの葉が静かに漂う軽量Canvasアニメーション
│   ├── reveal.js       # 1文字分割とIntersectionObserverによる出現制御
│   ├── parallax.js     # モバイル＆PC両対応のrAFパララックス・上部テンポ進捗バー
│   └── ui.js           # ヘッダー制御・モバイルドロワー・FAQアコーディオン
└── assets/images/      # 公式サイト写真（スタジオの花・植物・ダンサー）のクールシルバー統一＆WebP最適化素材（計14枚）
```
