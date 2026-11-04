'use server';

import { getLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { proofHint, submitProof, type ProofResult } from '@/lib/services/proofs';

const MEDIA = ['image/jpeg', 'image/png', 'image/webp'] as const;

export async function submitProofAction(
  taskId: string,
  input: { text?: string; imageBase64?: string; mediaType?: string },
): Promise<ProofResult> {
  const user = await requireUser();
  const media = (MEDIA as readonly string[]).includes(input.mediaType ?? '')
    ? (input.mediaType as (typeof MEDIA)[number])
    : 'image/jpeg';
  return submitProof(
    user.id,
    String(taskId).slice(0, 120),
    (await getLocale()) as 'uz' | 'ru' | 'en',
    {
      text: typeof input.text === 'string' ? input.text : undefined,
      image: input.imageBase64
        ? { mediaType: media, dataBase64: String(input.imageBase64) }
        : undefined,
    },
  );
}

export async function proofHintAction(taskId: string, index: number) {
  await requireUser();
  const task = await db.proofTask.findUnique({ where: { id: String(taskId).slice(0, 120) } });
  return task ? proofHint(task, index, await getLocale()) : '';
}
