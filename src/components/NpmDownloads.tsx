'use client';

import { useEffect, useState } from 'react';
import { npmDownloads } from '@/lib/npm';

/** Starts from the count at build time, then swaps in today's exact count. */
export default function NpmDownloads({ initial }: { initial: number }) {
  const [count, setCount] = useState(initial);

  useEffect(() => {
    const controller = new AbortController();
    npmDownloads(controller.signal).then((total) => {
      if (!controller.signal.aborted) setCount((current) => Math.max(current, total));
    });
    return () => controller.abort();
  }, []);

  return <>{count.toLocaleString('en-US')}</>;
}
