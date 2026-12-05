# Dance zone VIVACE — Concept Edition v4 (Studio AKASHI)

明石市・JR大久保駅徒歩2分の社交ダンススタジオ「Dance zone VIVACE」の、**全部盛り・300万円級・現代技術最高峰・Apple級スクロール連動体験**を目指したコンセプト版サイトです。

- **主題（コンセプト）**：`ひと拍、生きる速度が上がる。`（*A single beat, and life moves vivace.*）
- **世界観**：モールテックス（微細セメント質感のグレー）× シルバー × 白 × 植物と花（金色不使用・ボタニカルセージ単一差し色）
- **公開URL（GitHub Pages）**：https://plainfield-dev.github.io/dance-zone-vivace-concept/

## ファイル構成

```text
.
├── index.html          # セマンティックHTML・4幕シネマ＆横連動フィルムストリップ構造
├── css/
│   ├── tokens.css      # モールテックス質感・シルバー・白・ボタニカルセージのトークン設計
│   ├── base.css        # ベーススタイル・縦書きユーティリティ・ボタン
│   ├── layout.css      # セクション固有の非対称レイアウト・レスポンシブ設計
│   ├── motion.css      # ファーストビュー連続呼吸・カーテンマスク出現・シルバー線描画
│   └── cinema.css      # WebGL・オープニング幕・4幕スティッキーシネマ・3Dチルト・音声UI
├── js/
│   ├── webgl-stage.js  # カスタムGLSL WebGLシェーダ（モールテックス銀光コースティクス）
│   ├── botanical.js    # 花びら・ユーカリの葉が漂う軽量60fps Canvas
│   ├── cinema-scroll.js# Apple級4幕スティッキースクロールシネマ＆横スクロールギャラリー
│   ├── spatial3d.js    # 3D空間チルトカード・マグネットボタン・リップル・シルバーカーソル
│   ├── sound.js        # Web Audio API 繊細なクリスタル操作音（1タップON/OFF）
│   ├── reveal.js       # 1文字分割とIntersectionObserverによる出現制御
│   ├── parallax.js     # モバイル＆PC両対応のrAFパララックス・上部テンポ進捗バー
│   └── ui.js           # オープニング幕・ページ遷移ベール・モバイルドロワー・FAQ
└── assets/images/      # 公式サイト写真（スタジオの花・植物・ダンサー）最適化WebP（14枚）
```
