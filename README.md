# MUSCLE英単語帳（マス単）

静的サイトです。ビルド不要で、そのままVercelに配置できます。

- Framework Preset: Other
- Build Command: 空欄
- Output Directory: 空欄（リポジトリ直下に index.html があるため）

## 構成
- index.html … ページ本体
- css/base.css, css/style.css … スタイル
- js/data.js … 単語データ（DATA）
- js/app.js … アプリ本体
- js/settings.js … 設定パネル・トップへ戻るボタン
- images/ … 画像（emb.png, mchr.png）

ローカル確認: `python3 -m http.server` → http://localhost:8000
