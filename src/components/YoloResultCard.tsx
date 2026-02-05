import type { YoloResult } from '@/lib/types';

interface YoloResultCardProps {
  result: YoloResult;
}

export default function YoloResultCard({ result }: YoloResultCardProps) {
  const total = result.ready + result.not_ready + result.disease;

  return (
    <div className="mt-3 p-3 bg-white/60 rounded-lg border border-slate-200">
      <div className="font-medium text-slate-700 text-xs mb-2">
        🍅 YOLO 분석 결과
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-green-500 rounded-full" />
          <span className="text-slate-600">수확 가능: {result.ready}개</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-yellow-500 rounded-full" />
          <span className="text-slate-600">미성숙: {result.not_ready}개</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-red-500 rounded-full" />
          <span className="text-slate-600">병해: {result.disease}개</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-pink-400 rounded-full" />
          <span className="text-slate-600">꽃송이: {result.truss}개</span>
        </div>
      </div>
      {total > 0 && (
        <div className="mt-2 h-2 bg-slate-200 rounded-full overflow-hidden flex">
          <div
            className="bg-green-500 transition-all"
            style={{ width: `${(result.ready / total) * 100}%` }}
          />
          <div
            className="bg-yellow-500 transition-all"
            style={{ width: `${(result.not_ready / total) * 100}%` }}
          />
          <div
            className="bg-red-500 transition-all"
            style={{ width: `${(result.disease / total) * 100}%` }}
          />
        </div>
      )}
    </div>
  );
}
