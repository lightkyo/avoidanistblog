# Avoidanistの備忘録

ガジェット、ゲーム、ソフトウェアなどについて書いている個人ブログのリポジトリです。

🌐 **https://www.avoidanist.com**

## 技術構成

- [Astro](https://astro.build) 5 / [Svelte](https://svelte.dev) 5 / [Tailwind CSS](https://tailwindcss.com) 3
- テーマ: [Fuwari](https://github.com/saicaca/fuwari)
- 全文検索: [Pagefind](https://pagefind.app/)
- リンクカード: remark-link-card-plus
- アクセス解析: Google Analytics（Partytown経由、本番ビルドのみ）

## セットアップ

Node.js 22以上と [pnpm](https://pnpm.io) 9が必要です。

```sh
pnpm install
pnpm dev
```

http://localhost:4321 で確認できます。

## コマンド

| コマンド | 内容 |
|:--|:--|
| `pnpm dev` | 開発サーバーを起動 |
| `pnpm build` | `dist/` に本番ビルドを出力し、検索インデックスを作成 |
| `pnpm preview` | ビルド結果をローカルで確認 |
| `pnpm check` | Astroの型チェック |
| `pnpm format` | Biomeで `src/` を整形 |
| `pnpm lint` | Biomeで `src/` を検査し、自動修正 |
| `pnpm new-post <名前>` | 記事のひな形を作成 |

## 記事の書き方

### 1. ひな形を作る

```sh
pnpm new-post 名前
```

今日の日付を付けた `src/content/posts/YYYYMMDD_名前/index.md` と `item/` が作成され、VS Codeで開きます。VS Codeでは、本文にスクリーンショットを貼り付ける（`Ctrl+V`）か、画像をドラッグ（エクスプローラーから `Shift` を押しながらドロップ）すると、`item/` に保存されてリンクが挿入されます。

### 2. frontmatterを埋める

`title` には引数がそのまま入るので、記事のタイトルに書き換えます。

```yaml
---
title: 記事のタイトル
published: 2026-01-01
updated: 2026-01-02 # 省略可
description: '記事の説明'
image: './item/thumbnail.webp'
tags: [タグ1, タグ2]
category: 'カテゴリ'
draft: false
lang: 'ja'
---
```

`draft: true` の記事は開発サーバーでは表示され、本番ビルドには含まれません。

### 3. 本文を書く

通常のMarkdownに加えて、次の記法が使えます。

```markdown
<!-- 注釈: note / tip / important / warning / caution -->
:::note
補足の内容
:::

<!-- GitHubリポジトリのカード -->
::github{repo="saicaca/fuwari"}

<!-- リンクカード: 前後を空行にしてURLだけを書く -->

https://example.com/
```

リンクカードの画像は `public/remark-link-card-plus/` にキャッシュされます。新しく増えたファイルも記事と一緒にコミットします。

記法の見本は [markdown-extended.md](src/content/posts/markdown-extended.md) と [expressive-code.md](src/content/posts/expressive-code.md) にあります。

## ディレクトリ構成

| 場所 | 内容 |
|:--|:--|
| [src/config.ts](src/config.ts) | サイト名、テーマ色、ナビゲーション、プロフィール |
| [astro.config.mjs](astro.config.mjs) | サイトURL、Astroとプラグインの設定 |
| [src/content/posts/](src/content/posts/) | 記事 |
| [src/content/spec/about.md](src/content/spec/about.md) | Aboutページの本文 |
| [src/content/config.ts](src/content/config.ts) | frontmatterの定義 |
| [src/components/](src/components/) / [src/layouts/](src/layouts/) | 画面の部品とレイアウト |
| [src/plugins/](src/plugins/) | Markdown拡張 |
| [public/](public/) | ファビコン、リンクカードの画像 |

## デプロイ

`main` にpushすると、[deploy.yml](.github/workflows/deploy.yml) がビルドしてGitHub Pagesに公開します。
同時に [build.yml](.github/workflows/build.yml) が型チェックとビルドを、[biome.yml](.github/workflows/biome.yml) がコードの検査を行います。これらは公開とは独立しているため、失敗しても公開は止まりません。

## クレジットとライセンス

- **テーマ**: [saicaca/fuwari](https://github.com/saicaca/fuwari)（[MIT License](LICENSE)）
- **記事**: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
