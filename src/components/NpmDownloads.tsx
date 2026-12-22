'use client';

import { useEffect, useState } from 'react';
import { NPM_FALLBACK, NPM_PACKAGE } from '@/lib/content';

/** Shows a real recent total at once, then the live count if npm answers. */
export default function NpmDownloads() {
  const [count, setCount] = useState(NPM_FALLBACK);

  useEffect(() => {
    const controller = new AbortController();
    // The end date follows today, so the count never stops at a fixed year.
    const today = new Date().toISOString().slice(0, 10);
    fetch(`https://api.npmjs.org/downloads/point/2026-01-01:${today}/${NPM_PACKAGE}`, {
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        const total = data?.downloads;
        const floor = Number(NPM_FALLBACK.replace(/\D/g, ''));
        if (typeof total === 'number' && total >= floor) setCount(total.toLocaleString('en-US'));
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return <>{count}</>;
}
