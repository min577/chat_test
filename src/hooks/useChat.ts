'use client';

import { useState, useCallback } from 'react';
import type { Message, ChatMode } from '@/lib/types';
import { sendChatMessage, clearSession } from '@/lib/api';
import {
  DEFAULT_WELCOME_MESSAGE,
  SESSION_CLEARED_MESSAGE,
} from '@/lib/constants';

function createWelcomeMessage(): Message {
  return {
    id: '1',
    role: 'assistant',
    content: DEFAULT_WELCOME_MESSAGE,
    timestamp: new Date(),
  };
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([createWelcomeMessage()]);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<ChatMode>('chat');
  const [sessionId] = useState(() => `session_${Date.now()}`);

  const sendMessage = useCallback(
    async (text: string, imageBase64?: string, mimeType?: string) => {
      if ((!text.trim() && !imageBase64) || loading) return;

      const userMessage: Message = {
        id: Date.now().toString(),
        role: 'user',
        content: text.trim() || (mode === 'diagnosis' ? '병해충 진단을 요청합니다.' : '이미지 분석을 요청합니다.'),
        timestamp: new Date(),
        imageUrl: imageBase64 ? `data:${mimeType || 'image/jpeg'};base64,${imageBase64}` : undefined,
      };

      setMessages((prev) => [...prev, userMessage]);
      setLoading(true);

      try {
        const response = await sendChatMessage(
          userMessage.content,
          sessionId,
          mode,
          imageBase64,
          mimeType
        );

        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: response.response || '죄송합니다. 응답을 받지 못했습니다.',
          timestamp: new Date(),
          sources: response.sources,
          yoloResult: response.yolo_result,
          diagnosisResult: response.diagnosis_result,
          analysisType: response.analysis_type as Message['analysisType'],
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } catch {
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content:
            '죄송합니다. 서버 연결에 실패했습니다. 잠시 후 다시 시도해주세요.',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      }

      setLoading(false);
    },
    [loading, mode, sessionId]
  );

  const handleClearSession = useCallback(async () => {
    try {
      await clearSession(sessionId);
    } catch {
      // ignore
    }
    setMessages([
      {
        id: Date.now().toString(),
        role: 'assistant',
        content: SESSION_CLEARED_MESSAGE,
        timestamp: new Date(),
      },
    ]);
  }, [sessionId]);

  return {
    messages,
    loading,
    mode,
    setMode,
    sessionId,
    sendMessage,
    clearSession: handleClearSession,
  };
}
