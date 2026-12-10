# Agentation（開発用の UI 注釈ツール）

[Agentation](https://www.agentation.com/) は、ブラウザ上の UI 要素に注釈を付けて、Claude Code などの AI エージェントへ渡すためのツールです。注釈には要素のセレクタ、React のコンポーネントツリー、計算済みスタイルなどが含まれます。

## 表示される条件

`app/layout.tsx` で `NODE_ENV === 'development'` のときだけ描画しています。`yarn dev` で起動すると画面にツールバーが出ます。本番ビルド（`yarn build`）には含まれません。

## 使い方

### コピーして渡す

ツールバーで要素を選んで注釈を書き、出力された Markdown をエージェントへ貼り付けます。追加の設定は要りません。

### MCP でエージェントに直接読ませる

ツールバーは `http://localhost:4747` の MCP サーバーへ注釈を送るよう設定してあります。Claude Code に MCP サーバーを登録すると、エージェントが注釈を直接読み、対応後に解決済みにできます。

1. Claude Code に登録します（各自の環境で一度だけ）。

   ```sh
   claude mcp add -s user agentation -- npx -y agentation-mcp server --host 127.0.0.1
   ```

   `-s user` で、ほかの案件でも同じ MCP サーバーを使えるようにします。`--host 127.0.0.1` を付けないと全ネットワークインターフェースで待ち受け、同じ LAN の端末から注釈を読み書きできてしまうので、必ず付けてください。

2. Claude Code を再起動します。Claude Code が MCP サーバーを起動し、ポート 4747 で待ち受けます。
3. 接続を確認します。

   ```sh
   npx agentation-mcp doctor
   ```

MCP サーバーが動いていなくても、ツールバーはそのまま使えます（コピーして渡す方法になります）。
