import { Wifi, WifiOff } from 'lucide-react';
import type { RagStatus } from '@/lib/types';
import { formatNumber } from '@/utils/formatters';

interface RagStatusBadgeProps {
  status: RagStatus;
}

export default function RagStatusBadge({ status }: RagStatusBadgeProps) {
  return (
    <div className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg bg-slate-100">
      {status.connected ? (
        <>
          <Wifi size={14} className="text-emerald-500" />
          <span className="text-slate-600 hidden sm:inline">RAG 연결됨</span>
          <span className="text-slate-400 hidden sm:inline">·</span>
          <span className="text-slate-500 hidden sm:inline">
            {formatNumber(status.docCount)} 문서
          </span>
          <span className="text-emerald-500 sm:hidden text-xs">연결됨</span>
        </>
      ) : (
        <>
          <WifiOff size={14} className="text-red-400" />
          <span className="text-slate-500 text-xs sm:text-sm">오프라인</span>
        </>
      )}
    </div>
  );
}
