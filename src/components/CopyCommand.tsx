'use client';

import { useEffect, useState } from 'react';

export default function CopyCommand({ command }: { command: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (state === 'idle') return;
    const timer = setTimeout(() => setState('idle'), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setState('copied');
    } catch {
      setState('failed');
    }
  };

  return (
    <div className="command">
      <code>{command}</code>
      <button type="button" onClick={copy}>
        {state === 'copied' ? 'Copied' : state === 'failed' ? 'Select it' : 'Copy'}
        <span className="hidden"> the install command</span>
      </button>
      <span className="hidden" role="status">
        {state === 'copied' && 'Copied to the clipboard'}
        {state === 'failed' && 'Copying failed. Select the command instead.'}
      </span>
    </div>
  );
}
