'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth/guard';
import { enqueue } from '@/lib/jobs/queue';
import {
  CycleError,
  addItem,
  addPrerequisite,
  deleteItem,
  linkToTopic,
  promoteItem,
  removePrerequisite,
  updateConcept,
} from '@/lib/services/kb';

const page = async (id: string) => `/${await getLocale()}/admin/kb/${encodeURIComponent(id)}`;

export async function updateConceptAction(id: string, form: FormData) {
  await requireUser(['admin']);
  const num = (k: string) => (form.get(k) ? Number(form.get(k)) : undefined);
  await updateConcept(id, {
    title: {
      uz: String(form.get('title_uz') ?? ''),
      ru: String(form.get('title_ru') ?? ''),
      en: String(form.get('title_en') ?? ''),
    },
    aliases: String(form.get('aliases') ?? '')
      .split(',')
      .map((a) => a.trim())
      .filter(Boolean),
    area: String(form.get('area') ?? '') || undefined,
    gradeFrom: num('gradeFrom'),
    gradeTo: num('gradeTo'),
    status: z.enum(['draft', 'review', 'published']).parse(form.get('status')),
  });
  revalidatePath(await page(id));
}

export async function addPrereqAction(id: string, form: FormData) {
  await requireUser(['admin']);
  const fromId = String(form.get('fromId') ?? '').trim();
  try {
    if (fromId) await addPrerequisite(fromId, id);
  } catch (e) {
    if (e instanceof CycleError) redirect(`${await page(id)}?error=cycle`);
    throw e;
  }
  revalidatePath(await page(id));
}

export async function removePrereqAction(id: string, fromId: string) {
  await requireUser(['admin']);
  await removePrerequisite(fromId, id);
  revalidatePath(await page(id));
}

export async function addItemAction(id: string, form: FormData) {
  await requireUser(['admin']);
  await addItem(id, {
    type: z.enum(['theory', 'example', 'method', 'strategy', 'note']).parse(form.get('type')),
    content: {
      uz: String(form.get('uz') ?? ''),
      ru: String(form.get('ru') ?? ''),
      en: String(form.get('en') ?? ''),
    },
    trackId: String(form.get('trackId') ?? '') || undefined,
  });
  revalidatePath(await page(id));
}

export async function promoteItemAction(id: string, itemId: string) {
  await requireUser(['admin']);
  await promoteItem(itemId);
  revalidatePath(await page(id));
}

export async function deleteItemAction(id: string, itemId: string) {
  await requireUser(['admin']);
  await deleteItem(itemId);
  revalidatePath(await page(id));
}

export async function linkTopicAction(id: string, form: FormData) {
  await requireUser(['admin']);
  const topicId = String(form.get('topicId') ?? '').trim();
  if (topicId) await linkToTopic(id, topicId);
  revalidatePath(await page(id));
}

export async function aiFillAction(id: string) {
  const admin = await requireUser(['admin']);
  await enqueue('kb.generate_content', { skillId: id }, { createdBy: admin.id });
  redirect(`/${await getLocale()}/admin/jobs?queued=1`);
}

export async function aiExpandAction(topicId: string) {
  const admin = await requireUser(['admin']);
  await enqueue('kb.expand_topic', { topicId }, { createdBy: admin.id });
  redirect(`/${await getLocale()}/admin/jobs?queued=1`);
}

export async function fillTrackAction(form: FormData) {
  const admin = await requireUser(['admin']);
  await enqueue(
    'kb.fill_track',
    { trackSlug: String(form.get('trackSlug')) },
    { createdBy: admin.id },
  );
  redirect(`/${await getLocale()}/admin/jobs?queued=1`);
}
