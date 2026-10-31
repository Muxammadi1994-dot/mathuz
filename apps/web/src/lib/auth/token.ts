import { SignJWT, jwtVerify } from 'jose';

export interface SessionPayload {
  uid: string;
  role: string;
}

const encoder = new TextEncoder();
export const SESSION_COOKIE = 'mathuz_session';
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30;

export async function signSession(payload: SessionPayload, secret: string): Promise<string> {
  return new SignJWT({ role: payload.role })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(payload.uid)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(encoder.encode(secret));
}

export async function verifySession(
  token: string | undefined,
  secret: string,
): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, encoder.encode(secret));
    if (!payload.sub) return null;
    return { uid: payload.sub, role: String(payload.role ?? 'student') };
  } catch {
    return null;
  }
}
