import { NextRequest, NextResponse } from 'next/server';

const N8N_WEBHOOK_URL =
  process.env.N8N_WEBHOOK_URL || 'https://n8n.seedfarm.co.kr/webhook';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');

  try {
    if (action === 'health') {
      const res = await fetch(`${N8N_WEBHOOK_URL}/rag-server/health`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();
      return NextResponse.json(data);
    }

    if (action === 'doccount') {
      const res = await fetch(
        `${N8N_WEBHOOK_URL}/rag-server/documents/count`,
        {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        }
      );
      const data = await res.json();
      return NextResponse.json(data);
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('API proxy GET error:', error);
    return NextResponse.json(
      { error: 'Upstream server error' },
      { status: 502 }
    );
  }
}

export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');

  try {
    if (action === 'clear') {
      const body = await request.json();
      const res = await fetch(
        `${N8N_WEBHOOK_URL}/rag-server/sessions/clear`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        }
      );
      const data = await res.json();
      return NextResponse.json(data);
    }

    // Default: chat message
    const body = await request.json();
    const res = await fetch(`${N8N_WEBHOOK_URL}/chat-message`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('API proxy POST error:', error);
    return NextResponse.json(
      { error: 'Upstream server error' },
      { status: 502 }
    );
  }
}
