'use client';

import dynamic from 'next/dynamic';

// 開発時だけ、UI に注釈を付けて AI エージェントへ渡すツールバーを出す（docs/agentation.md）。
// 本番ビルドでは条件が false に置き換わって import() ごと消えるので、agentation はバンドルに入らない。
// endpoint は agentation-mcp サーバーの待ち受け先
const Agentation =
  process.env.NODE_ENV === 'development'
    ? dynamic(() => import('agentation').then((mod) => mod.Agentation), {
        ssr: false,
      })
    : null;

export function AgentationToolbar() {
  return Agentation ? <Agentation endpoint='http://localhost:4747' /> : null;
}
