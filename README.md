# Taishi Inaba — Portfolio

Frontend Engineer — with a background in design.
転職活動用のポートフォリオサイトのソースコードです。

## 技術スタック

- Next.js（App Router）+ TypeScript
- CSS Modules + CSS 変数（`styles/tokens.css`）。Tailwind は不使用
- `next/font`（Inter / JetBrains Mono）＋ 使っている文字だけに絞った Noto Sans JP
- Shiki（コードの色付けはビルド時に済ませる）
- Vercel

## 見どころ

- **サインの手書きアニメーション**（`components/Signature/`）
  手書き画像から線の骨格と書き順を求め、インクを「書かれる時刻」ごとに約100ピースに分けて SVG マスクで描画。交差部分で後の線が先に見えないように調整しています
- **Case study パネル**（`app/(home)/@modal/(.)works/[slug]`）
  Intercepting / Parallel Routes で、トップページからはパネル、直接アクセスでは単独ページとして表示。ネイティブの `<dialog>` でフォーカス管理
- **Inspect mode**（`components/inspect/`）
  ヘッダーの Grid スイッチで、グリッド線や余白・文字の指定を重ねて表示。数値は表示中の CSS から計算
- **コンテンツの取り出し口**（`lib/content/`）
  画面側はデータの出どころを知らない作り。将来ヘッドレス CMS に移すときはここだけ差し替える

## 開発

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
```

文言を変えて和文フォントに無い文字が増えた場合は、ビルド時に警告が出ます。
`npm run fonts:subset` で作り直してください（Python の fonttools / brotli と、
`tools/fonts/src/NotoSansJP-VF.ttf` が必要）。

## フォントのライセンス

Noto Sans JP は SIL Open Font License 1.1（`app/fonts/NotoSansJP-OFL.txt`）。
