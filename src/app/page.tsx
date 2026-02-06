'use client';

import { Editor, Preview } from '@/components';

export default function Home() {
  return (
    <main className="flex h-screen bg-zinc-950">
      <Editor />
      <Preview />
    </main>
  );
}
