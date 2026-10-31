'use client';

import '@livekit/components-styles';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { LiveKitRoom, VideoConference } from '@livekit/components-react';
import { Button } from '@/components/ui/button';

/** LiveKit video/audio (WebRTC). Shown only when the server is configured with LIVEKIT_* keys. */
export function VideoPanel({ roomId, enabled }: { roomId: string; enabled: boolean }) {
  const t = useTranslations('live');
  const [conn, setConn] = useState<{ url: string; token: string } | null>(null);
  if (!enabled)
    return (
      <p className="rounded-lg bg-muted p-3 text-sm text-muted-foreground" data-testid="video-off">
        {t('videoOff')}
      </p>
    );
  if (!conn)
    return (
      <Button
        variant="outline"
        onClick={async () => {
          const r = await fetch(`/api/live/${roomId}/token`, { method: 'POST' });
          if (r.ok) setConn((await r.json()) as { url: string; token: string });
        }}
      >
        {t('joinVideo')}
      </Button>
    );
  return (
    <div
      className="h-[40vh] overflow-hidden rounded-xl border border-border"
      data-lk-theme="default"
    >
      <LiveKitRoom
        serverUrl={conn.url}
        token={conn.token}
        connect
        video
        audio
        onDisconnected={() => setConn(null)}
      >
        <VideoConference />
      </LiveKitRoom>
    </div>
  );
}
