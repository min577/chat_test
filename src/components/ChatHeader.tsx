import { Trash2 } from 'lucide-react';
import type { ChatMode, RagStatus } from '@/lib/types';
import RagStatusBadge from './RagStatusBadge';
import ModeSelector from './ModeSelector';

interface ChatHeaderProps {
  mode: ChatMode;
  onModeChange: (mode: ChatMode) => void;
  ragStatus: RagStatus;
  onClear: () => void;
}

export default function ChatHeader({
  mode,
  onModeChange,
  ragStatus,
  onClear,
}: ChatHeaderProps) {
  return (
    <div className="flex items-center justify-between px-4 lg:px-0 py-4 lg:py-0 lg:mb-6">
      <div className="flex items-center gap-3">
        <div>
          <h1 className="text-lg lg:text-2xl font-semibold text-slate-900">
            AI 어시스턴트
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 mt-0.5">
            시설원예 재배 전문 상담
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 lg:gap-3">
        <ModeSelector mode={mode} onChange={onModeChange} />
        <RagStatusBadge status={ragStatus} />
        <button
          onClick={onClear}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition"
          title="대화 초기화"
        >
          <Trash2 size={14} />
          <span className="hidden sm:inline">초기화</span>
        </button>
      </div>
    </div>
  );
}
