# 更新履歴

- アプリを更新したら、同じPRで `updates.json` の `updates` 配列に日付と変更内容を追記する。
- JSONのキーと文字列は半角の二重引用符で囲む。項目の区切りにカンマを入れ、末尾にカンマを残さない。
- コミット前にリポジトリ直下で `node -e "JSON.parse(require('node:fs').readFileSync('updates.json', 'utf8'))"` を実行し、構文を確認する。
