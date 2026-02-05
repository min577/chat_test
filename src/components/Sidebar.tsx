import { Database } from 'lucide-react';
import type { RagStatus } from '@/lib/types';
import QuickQuestions from './QuickQuestions';

interface SidebarProps {
  ragStatus: RagStatus;
  onQuickQuestion: (question: string) => void;
}

export default function Sidebar({ ragStatus, onQuickQuestion }: SidebarProps) {
  return (
    <div className="hidden lg:flex w-72 flex-shrink-0 flex-col gap-4">
      {/* Quick Questions */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h3 className="font-medium text-slate-900 mb-4">자주 묻는 질문</h3>
        <QuickQuestions onSelect={onQuickQuestion} variant="vertical" />
      </div>

      {/* RAG Status */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Database size={16} className="text-slate-400" />
          <h3 className="font-medium text-slate-900">RAG 상태</h3>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between py-1">
            <span className="text-slate-500">서버 상태</span>
            <span
              className={
                ragStatus.connected ? 'text-emerald-600' : 'text-red-500'
              }
            >
              {ragStatus.connected ? '연결됨' : '오프라인'}
            </span>
          </div>
          <div className="flex justify-between py-1">
            <span className="text-slate-500">학습 문서</span>
            <span className="text-slate-700">
              {ragStatus.docCount.toLocaleString()} 청크
            </span>
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-400 text-center px-4">
        RAG 시스템은 농진청 자료를 기반으로 답변합니다.
      </p>
    </div>
  );
}
