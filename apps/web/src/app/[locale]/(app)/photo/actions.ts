'use server';

import { getLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import {
  checkWorkPhoto,
  type PhotoMedia,
  type PhotoRef,
  type PhotoResult,
} from '@/lib/services/photo-check';

const MEDIA: PhotoMedia[] = ['image/png', 'image/jpeg', 'image/webp'];

export async function checkPhotoAction(
  ref: PhotoRef,
  imageBase64: string,
  mediaType: string,
): Promise<PhotoResult> {
  const user = await requireUser();
  const kind = ref?.kind === 'book' ? 'book' : 'question';
  const media = MEDIA.includes(mediaType as PhotoMedia) ? (mediaType as PhotoMedia) : 'image/jpeg';
  return checkWorkPhoto(
    user.id,
    { kind, id: String(ref?.id ?? '').slice(0, 100) },
    String(imageBase64),
    media,
    (await getLocale()) as 'uz' | 'ru' | 'en',
  );
}
