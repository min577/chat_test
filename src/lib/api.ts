import type {
  ChatResponse,
  ChatMode,
  HealthResponse,
  DocCountResponse,
} from './types';

export async function sendChatMessage(
  message: string,
  sessionId: string,
  mode: ChatMode,
  imageBase64?: string,
  mimeType?: string
): Promise<ChatResponse> {
  const body: Record<string, unknown> = {
    message,
    session_id: sessionId,
    mode,
  };

  if (imageBase64) {
    body.image = imageBase64;
    body.mime_type = mimeType || 'image/jpeg';
  }

  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(`Chat request failed: ${res.status}`);
  }

  return res.json();
}

export async function checkHealth(): Promise<HealthResponse> {
  const res = await fetch('/api/chat?action=health');
  if (!res.ok) throw new Error('Health check failed');
  return res.json();
}

export async function getDocumentCount(): Promise<DocCountResponse> {
  const res = await fetch('/api/chat?action=doccount');
  if (!res.ok) throw new Error('Document count failed');
  return res.json();
}

export async function clearSession(sessionId: string): Promise<void> {
  const res = await fetch('/api/chat?action=clear', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ session_id: sessionId }),
  });
  if (!res.ok) throw new Error('Session clear failed');
}
