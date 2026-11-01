'use client';

import { Printer } from 'lucide-react';
import { Button } from './button';

export function PrintButton({ label }: { label: string }) {
  return (
    <Button onClick={() => window.print()} className="print:hidden" data-testid="print-btn">
      <Printer className="h-4 w-4" aria-hidden /> {label}
    </Button>
  );
}
