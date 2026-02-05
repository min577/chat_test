import type { Message } from '@/lib/types';
import { formatTime } from '@/utils/formatters';
import YoloResultCard from './YoloResultCard';
import DiagnosisResultCard from './DiagnosisResultCard';
import SourceDocuments from './SourceDocuments';

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className="max-w-[85%] lg:max-w-[75%]">
        <div
          className={`rounded-2xl px-4 py-3 ${
            isUser
              ? 'bg-emerald-500 text-white rounded-br-sm'
              : 'bg-slate-100 text-slate-900 rounded-bl-sm'
          }`}
        >
          {message.imageUrl && (
            <div className="mb-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={message.imageUrl}
                alt="업로드된 이미지"
                className="max-w-full max-h-48 rounded-lg"
              />
            </div>
          )}
          <p className="text-sm whitespace-pre-wrap leading-relaxed">
            {message.content}
          </p>

          {message.yoloResult && <YoloResultCard result={message.yoloResult} />}
          {message.diagnosisResult && (
            <DiagnosisResultCard result={message.diagnosisResult} />
          )}
        </div>

        <p
          className={`text-xs mt-1.5 px-1 ${
            isUser ? 'text-right text-slate-400' : 'text-slate-400'
          }`}
        >
          {formatTime(message.timestamp)}
        </p>

        {message.sources && message.sources.length > 0 && (
          <SourceDocuments sources={message.sources} />
        )}
      </div>
    </div>
  );
}
