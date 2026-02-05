import type { DiagnosisResult } from '@/lib/types';

interface DiagnosisResultCardProps {
  result: DiagnosisResult;
}

export default function DiagnosisResultCard({ result }: DiagnosisResultCardProps) {
  return (
    <div className="mt-3 p-3 bg-white/60 rounded-lg border border-slate-200">
      <div className="font-medium text-slate-700 text-xs mb-2">
        🔬 병해충 진단 결과
      </div>
      <div className="space-y-2 text-xs text-slate-600">
        {result.disease_name && (
          <div>
            <span className="font-medium text-slate-700">진단명: </span>
            <span>{result.disease_name}</span>
            {result.confidence != null && (
              <span className="ml-1 text-slate-400">
                ({Math.round(result.confidence * 100)}%)
              </span>
            )}
          </div>
        )}
        {result.description && (
          <div>
            <span className="font-medium text-slate-700">설명: </span>
            <span>{result.description}</span>
          </div>
        )}
        {result.treatment && (
          <div>
            <span className="font-medium text-slate-700">치료법: </span>
            <span>{result.treatment}</span>
          </div>
        )}
        {result.prevention && (
          <div>
            <span className="font-medium text-slate-700">예방법: </span>
            <span>{result.prevention}</span>
          </div>
        )}
      </div>
    </div>
  );
}
