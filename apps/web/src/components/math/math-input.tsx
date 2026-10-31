'use client';

import { useEffect, useRef, useState } from 'react';
import { Keyboard } from 'lucide-react';
import { Input } from '@/components/ui/input';

type MathFieldEl = HTMLElement & { value: string; getValue(format: string): string };

/**
 * Formula input based on MathLive's <math-field>. Emits ASCII-math (e.g. "x^2+8x+15") which both
 * the SymPy verifier and the TS checker understand. A plain text mode is available as fallback.
 */
export function MathInput({
  value,
  onChange,
  label,
  disabled,
  format = 'ascii-math',
}: {
  value: string;
  onChange: (v: string) => void;
  label: string;
  disabled?: boolean;
  /** Output format of the formula editor: ascii-math (answers) or latex (whiteboard formulas). */
  format?: 'ascii-math' | 'latex';
}) {
  const ref = useRef<MathFieldEl | null>(null);
  const [ready, setReady] = useState(false);
  const [plain, setPlain] = useState(false);

  useEffect(() => {
    let cancelled = false;
    import('mathlive')
      .then((ml) => {
        ml.MathfieldElement.fontsDirectory = '/mathlive/fonts';
        ml.MathfieldElement.soundsDirectory = null;
        if (!cancelled) setReady(true);
      })
      .catch(() => setPlain(true));
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || plain) return;
    const handler = () => onChange(el.getValue(format));
    el.addEventListener('input', handler);
    return () => el.removeEventListener('input', handler);
  }, [ready, plain, onChange, format]);

  return (
    <div className="flex items-start gap-2">
      {plain || !ready ? (
        <Input
          aria-label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="x^2 + 3x - 4"
          disabled={disabled}
          data-testid="answer-input"
          className="font-mono"
        />
      ) : (
        <math-field
          ref={ref as React.Ref<HTMLElement>}
          aria-label={label}
          class="min-h-10 w-full rounded-lg border border-border bg-card px-2 py-1 text-lg"
          math-virtual-keyboard-policy="auto"
          {...(disabled ? { 'read-only': '' } : {})}
        />
      )}
      <button
        type="button"
        onClick={() => setPlain((p) => !p)}
        className="mt-1 rounded-lg p-2 text-muted-foreground hover:bg-muted"
        aria-label="toggle keyboard input"
        title="Text / formula"
      >
        <Keyboard className="h-5 w-5" />
      </button>
    </div>
  );
}
