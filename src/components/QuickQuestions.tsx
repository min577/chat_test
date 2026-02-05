import {
  Droplets,
  Thermometer,
  Bug,
  Leaf,
  Sprout,
  Sun,
} from 'lucide-react';
import { QUICK_QUESTIONS } from '@/lib/constants';

const ICON_MAP: Record<string, React.ReactNode> = {
  droplets: <Droplets size={14} />,
  thermometer: <Thermometer size={14} />,
  bug: <Bug size={14} />,
  leaf: <Leaf size={14} />,
  sprout: <Sprout size={14} />,
  sun: <Sun size={14} />,
};

interface QuickQuestionsProps {
  onSelect: (question: string) => void;
  variant?: 'horizontal' | 'vertical';
}

export default function QuickQuestions({
  onSelect,
  variant = 'vertical',
}: QuickQuestionsProps) {
  if (variant === 'horizontal') {
    return (
      <div className="flex gap-2 overflow-x-auto pb-2 px-4 scrollbar-hide">
        {QUICK_QUESTIONS.map((q) => (
          <button
            key={q.text}
            onClick={() => onSelect(q.text)}
            className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 bg-slate-50 hover:bg-slate-100 rounded-full text-xs text-slate-600 transition border border-slate-200"
          >
            <span className="text-slate-400">{ICON_MAP[q.icon]}</span>
            <span className="whitespace-nowrap">{q.text}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {QUICK_QUESTIONS.map((q) => (
        <button
          key={q.text}
          onClick={() => onSelect(q.text)}
          className="w-full text-left px-3 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-lg text-sm text-slate-600 transition flex items-center gap-2"
        >
          <span className="text-slate-400">{ICON_MAP[q.icon]}</span>
          <span className="line-clamp-1">{q.text}</span>
        </button>
      ))}
    </div>
  );
}
