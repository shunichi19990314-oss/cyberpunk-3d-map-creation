# NEO TOKYO | 3D シティマップ — Render デプロイ

バックエンドのない静的アプリなので、Render では **Web Service ではなく Static Site**
としてデプロイします。Static Site は CDN から配信され、スリープもコールドスタートも
ありません（無料の Web Service は15分無アクセスでスリープし、復帰に約1分かかります）。

## 劣化なしのポイント

- 画像（WebP 6点）とフォントは再圧縮・リサイズせず、ソースと**バイト単位で同一**の
  ファイルとして配信されます（SHA-256 で照合済み）。
- 以前は全アセットを base64 で1つの HTML（4.23 MB / gzip 2.76 MB）に埋め込んでいました。
  Render 用ビルドでは通常のファイルとして分離し、コンテンツハッシュ付き URL +
  `Cache-Control: immutable` で配信します。初回転送量は約1.9 MB、2回目以降は
  index.html の再検証（約1 KB）だけです。
- 3D描画・シェーダー・解像度まわりのコードは一切変更していません。
- 単一HTML版も残してあります: `npm run build:singlefile`

## デプロイ手順（Blueprint・推奨）

Render は ZIP の直接アップロードには対応していないため、Git リポジトリ経由で
デプロイします。

1. このフォルダを GitHub（または GitLab / Bitbucket）のリポジトリに push する
   （`node_modules/` と `dist/` は `.gitignore` 済み）。
2. Render Dashboard → **New** → **Blueprint** → そのリポジトリを選択。
3. ルートの `render.yaml` が読み込まれ、Static Site `cyberpunk-3d-map` が
   作成されてビルド・公開されます。

## デプロイ手順（手動で Static Site を作る場合）

1. Render Dashboard → **New** → **Static Site** → リポジトリを選択。
2. 設定:
   - Build Command: `npm ci && npm run build`
   - Publish Directory: `dist`
   - Environment Variable: `NODE_VERSION` = `24.22.1`（`.node-version` でも指定済み）
3. **Create Static Site**。

任意のパスで開いても表示できるよう、Blueprint には `/*` → `/index.html` の
rewrite と、`/assets/*` の長期キャッシュ、`index.html` の `no-cache` を入れてあります。
手動作成の場合は Dashboard の Redirects/Rewrites と Headers に同じ設定を追加してください。

## ローカル確認

```sh
npm ci
npm run build     # Render と同じビルド
npm run preview   # dist をローカル配信
npm run typecheck
```

## 注意

- 無料プラン（Hobby）の帯域はワークスペース全体で月5 GB が目安です。
  アセットは長期キャッシュされるので、再訪ではほぼ消費しません。
- サービス名 `cyberpunk-3d-map` が既に使われている場合は、Render が自動で
  サフィックスを付けた URL になります。名前を変えたい場合は `render.yaml` の
  `name` を変更してください。
