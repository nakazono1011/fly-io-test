# 推奨開発コマンド

## 開発関連
```bash
yarn dev                 # ポート3000で開発サーバーを起動
yarn build              # アプリケーションをビルド（最初にdb:pushを実行）
yarn start              # 本番サーバーを起動
```

## データベース
```bash
yarn db:push            # PostgreSQLにデータベーススキーマ変更をプッシュ
```

## コード品質 (タスク完了時に実行すべき)
```bash
yarn lint               # ESLintを実行して型エラーやlintエラーをチェック
yarn format:write       # Prettierでコードをフォーマット
```

## システムコマンド (Darwin/macOS)
```bash
git status              # Git状態確認
git diff                # 変更差分確認
git add .               # 変更をステージング
git commit -m "message" # コミット作成
git push                # リモートにプッシュ

ls -la                  # ファイル一覧 (隠しファイル含む)
find . -name "*.ts"     # TypeScriptファイル検索
grep -r "pattern" .     # パターン検索
```

## 重要な注意点
1. **スキーマ変更後**: 必ず `yarn db:push` を実行
2. **コミット前**: `yarn lint` と `yarn format:write` を実行
3. **SearxNG**: 検索機能にはポート4000で動作するSearxNGが必要