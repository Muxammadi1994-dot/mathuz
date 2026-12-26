'use client';

import dynamic from 'next/dynamic';
import { useRef, useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardTitle } from '@/components/ui/card';
import { Select } from '@/components/ui/input';
import { mathAnswer } from '@/lib/math-answer';
import { MathText } from '@/components/math/math-text';
import type { QuickExample } from '@mathuz/ai';
import type { LiveBoardHandle } from './live-board';
import { quickExampleAction } from '@/app/[locale]/(app)/live/actions';

const LiveBoard = dynamic(() => import('./live-board').then((m) => m.LiveBoard), { ssr: false });
const VideoPanel = dynamic(() => import('./video-panel').then((m) => m.VideoPanel), { ssr: false });

export function LiveRoomClient({
  roomId,
  locale,
  isHost,
  videoEnabled,
  skills,
}: {
  roomId: string;
  locale: string;
  isHost: boolean;
  videoEnabled: boolean;
  skills: { id: string; title: string }[];
}) {
  const t = useTranslations('live');
  const board = useRef<LiveBoardHandle | null>(null);
  const [skill, setSkill] = useState(skills[0]?.id ?? '');
  const [difficulty, setDifficulty] = useState(3);
  const [example, setExample] = useState<QuickExample | null>(null);
  const [pending, start] = useTransition();
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
      <div className="space-y-3">
        <VideoPanel roomId={roomId} enabled={videoEnabled} />
        <LiveBoard handle={board} roomId={roomId} locale={locale} />
      </div>
      {isHost && (
        <Card className="h-fit space-y-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Bot className="h-4 w-4" aria-hidden /> {t('assistant')}
          </CardTitle>
          <Select value={skill} onChange={(e) => setSkill(e.target.value)} aria-label="skill">
            {skills.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </Select>
          <Select
            value={difficulty}
            onChange={(e) => setDifficulty(Number(e.target.value))}
            aria-label="difficulty"
          >
            {[2, 3, 4].map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </Select>
          <Button
            onClick={() =>
              start(async () => {
                const r = await quickExampleAction(roomId, skill, difficulty);
                if (!('error' in r)) setExample(r);
              })
            }
            disabled={pending || !skill}
            data-testid="quick-example"
          >
            {t('quickExample')}
          </Button>
          {example && (
            <div className="space-y-2 text-sm" data-testid="example">
              <MathText as="p" text={example.problem} className="font-medium" />
              <ol className="list-decimal pl-5">
                {example.steps.map((s, i) => (
                  <MathText key={i} as="li" text={s} />
                ))}
              </ol>
              <p>
                → <MathText text={mathAnswer(example.answer)} />
              </p>
              <Button
                size="sm"
                variant="outline"
                data-testid="to-board"
                onClick={() =>
                  board.current?.addText(
                    [
                      example.problem,
                      ...example.steps.map((s, i) => `${i + 1}. ${s}`),
                      `→ ${example.answer}`,
                    ]
                      .join('\n')
                      .replace(/\$/g, ''),
                  )
                }
              >
                {t('toBoard')}
              </Button>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
