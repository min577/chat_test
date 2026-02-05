'use client';

import { useState, useEffect } from 'react';
import type { RagStatus } from '@/lib/types';
import { checkHealth, getDocumentCount } from '@/lib/api';
import { RAG_POLL_INTERVAL } from '@/lib/constants';

export function useRagStatus() {
  const [ragStatus, setRagStatus] = useState<RagStatus>({
    connected: false,
    docCount: 0,
  });

  useEffect(() => {
    const check = async () => {
      try {
        const [health, docCount] = await Promise.all([
          checkHealth(),
          getDocumentCount(),
        ]);
        setRagStatus({
          connected: health.status === 'healthy',
          docCount: docCount.count || 0,
        });
      } catch {
        setRagStatus({ connected: false, docCount: 0 });
      }
    };

    check();
    const interval = setInterval(check, RAG_POLL_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  return ragStatus;
}
