import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth/guard';
import { getBoard, type BoardScene } from '@/lib/services/whiteboard';
import { loc } from '@/lib/utils';
import { BoardEditorClient } from '@/components/board/board-loader';

export default async function BoardPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const board = await getBoard(user.id, id);
  if (!board) notFound();
  const ctx = board.context as { stem?: unknown } | null;
  return (
    <div className="space-y-2">
      <h1 className="text-xl font-bold">{board.title}</h1>
      <BoardEditorClient
        id={board.id}
        initialScene={board.scene as unknown as BoardScene}
        locale={locale}
        task={ctx?.stem ? loc(ctx.stem, locale) : undefined}
      />
    </div>
  );
}
