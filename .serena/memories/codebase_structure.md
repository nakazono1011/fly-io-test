# コードベース構造

## ルートディレクトリ
- `package.json` - プロジェクトの依存関係と実行スクリプト
- `tsconfig.json` - TypeScript設定 (strict mode有効)
- `drizzle.config.ts` - Drizzle ORM設定
- `tailwind.config.ts` - Tailwind CSS設定
- `next.config.mjs` - Next.js設定
- `config.toml` - アプリケーション設定 (APIキーなど)
- `CLAUDE.md` - プロジェクトガイドライン
- `docker-compose.yaml` - Docker設定
- `.eslintrc.json` - ESLint設定
- `.prettierrc.js` - Prettier設定

## srcディレクトリ構造

### /src/app/ - Next.js App Router
- `/src/app/api/` - APIルート
  - `/api/search` - 検索クエリ処理
  - `/api/images` - 画像検索
  - `/api/videos` - 動画検索
  - `/api/config` - 設定管理
  - `/api/history` - チャット履歴
  - `/api/discover` - トレンディングトピック
- `/src/app/c/` - チャットページ
- `/src/app/library/` - ライブラリページ
- `/src/app/settings/` - 設定ページ
- `page.tsx` - ホームページ
- `layout.tsx` - ルートレイアウト
- `globals.css` - グローバルスタイル

### /src/components/ - Reactコンポーネント
- MessageInput、MessageBox、SearchImagesなど

### /src/lib/ - コアロジック
- `/src/lib/db/` - データベース層
  - `schema.ts` - Drizzleスキーマ定義 (chats, messages, File)
- `/src/lib/providers/` - LLMプロバイダー実装
- `/src/lib/search/` - 検索バックエンド統合
- `/src/lib/chains/` - LangChainチェーン
- `/src/lib/prompts/` - プロンプトテンプレート
- `/src/lib/utils/` - ユーティリティ関数
- `/src/lib/types/` - TypeScript型定義
- `/src/lib/outputParsers/` - 出力パーサー
- `config.ts` - 設定管理
- `searxng.ts` - SearxNG統合
- `utils.ts` - 汎用ユーティリティ

## インポートパス
- `@/*` は `./src/*` にマップされる (tsconfig.jsonで設定)