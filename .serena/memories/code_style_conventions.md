# コードスタイルと規約

## TypeScript設定
- **strict mode有効** - すべての型を適切に定義すること
- **Target**: ES2017
- **Module**: ESNext
- **JSX**: preserve

## Prettier設定
- **行幅**: 80文字
- **引用符**: シングルクォート (')
- **末尾カンマ**: すべて (all)
- **タブ幅**: 2スペース
- **セミコロン**: あり (デフォルト)
- **プラグイン**: prettier-plugin-tailwindcss (Tailwindクラスの自動ソート)

## ESLint
- Next.js Core Web Vitalsルールを使用
- `next/core-web-vitals` を継承

## スタイリング
- **Tailwind CSS**を使用
- カスタムダーク/ライトテーマ対応
- `@tailwindcss/typography` プラグイン使用
- `tailwind-merge` でクラス名マージ
- `clsx` でクラス名条件分岐

## 命名規約
- **コンポーネント**: PascalCase (例: MessageBox)
- **関数・変数**: camelCase (例: getUserData)
- **定数**: UPPER_SNAKE_CASE (オプション)
- **ファイル名**: 
  - コンポーネント: PascalCase.tsx
  - その他: camelCase.ts

## ディレクトリ構造
- Next.js App Router規約に従う
- API Routes: `/src/app/api/[endpoint]/route.ts`
- コンポーネント: `/src/components/`
- ビジネスロジック: `/src/lib/`

## インポート
- 絶対パス使用: `@/` プレフィックス (src/へのエイリアス)
- 例: `import { Component } from '@/components/Component'`

## 状態管理
- React Hooks (useState, useEffect等) を使用
- Context APIを必要に応じて使用