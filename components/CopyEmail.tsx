'use client';

import { useState } from 'react';
import type { Dictionary } from '@/data/content';

export function CopyEmail({ email, ui }: { email: string; ui: Dictionary['contact'] }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState('copied');
    } catch {
      setState('failed');
    }
    setTimeout(() => setState('idle'), 3000);
  };

  return (
    <button type="button" onClick={copy} className="btn btn-solid">
      <span aria-live="polite">{state === 'copied' ? ui.copied : state === 'failed' ? ui.copyFailed : ui.copy}</span>
    </button>
  );
}
