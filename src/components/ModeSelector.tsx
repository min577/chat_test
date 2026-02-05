import { MessageSquare, Stethoscope } from 'lucide-react';
import type { ChatMode } from '@/lib/types';

interface ModeSelectorProps {
  mode: ChatMode;
  onChange: (mode: ChatMode) => void;
}

export default function ModeSelector({ mode, onChange }: ModeSelectorProps) {
  return (
    <div className="flex bg-slate-100 rounded-lg p-0.5">
      <button
        onClick={() => onChange('chat')}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition ${
          mode === 'chat'
            ? 'bg-white text-emerald-600 shadow-sm'
            : 'text-slate-500 hover:text-slate-700'
        }`}
      >
        <MessageSquare size={14} />
        <span className="hidden sm:inline">채팅</span>
      </button>
      <button
        onClick={() => onChange('diagnosis')}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition ${
          mode === 'diagnosis'
            ? 'bg-white text-emerald-600 shadow-sm'
            : 'text-slate-500 hover:text-slate-700'
        }`}
      >
        <Stethoscope size={14} />
        <span className="hidden sm:inline">진단</span>
      </button>
    </div>
  );
}
