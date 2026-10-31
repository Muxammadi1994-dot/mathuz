import 'server-only';
import { AccessToken, EgressClient, EncodedFileOutput, EncodedFileType } from 'livekit-server-sdk';
import { env } from '../env';

export function livekitConfigured(): boolean {
  const e = env();
  return !!(e.LIVEKIT_URL && e.LIVEKIT_API_KEY && e.LIVEKIT_API_SECRET);
}

/** Access token for a LiveKit room. Teachers get room admin rights; students publish camera/mic too. */
export async function livekitToken(
  roomName: string,
  identity: string,
  name: string,
  isHost: boolean,
) {
  const e = env();
  const at = new AccessToken(e.LIVEKIT_API_KEY, e.LIVEKIT_API_SECRET, {
    identity,
    name,
    ttl: '4h',
  });
  at.addGrant({
    room: roomName,
    roomJoin: true,
    canPublish: true,
    canSubscribe: true,
    canPublishData: true,
    roomAdmin: isHost,
    roomRecord: isHost,
  });
  return { url: e.LIVEKIT_URL!, token: await at.toJwt() };
}

function httpUrl() {
  return env().LIVEKIT_URL!.replace(/^wss:/, 'https:').replace(/^ws:/, 'http:');
}

/** Optional recording via LiveKit Egress (room composite → MP4; storage is configured on the LiveKit side). */
export async function startRecording(roomName: string): Promise<string> {
  const e = env();
  const client = new EgressClient(httpUrl(), e.LIVEKIT_API_KEY, e.LIVEKIT_API_SECRET);
  const info = await client.startRoomCompositeEgress(roomName, {
    file: new EncodedFileOutput({
      fileType: EncodedFileType.MP4,
      filepath: `mathuz/${roomName}-{time}.mp4`,
    }),
  });
  return info.egressId;
}

export async function stopRecording(egressId: string) {
  const e = env();
  await new EgressClient(httpUrl(), e.LIVEKIT_API_KEY, e.LIVEKIT_API_SECRET).stopEgress(egressId);
}
