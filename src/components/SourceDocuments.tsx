'use client';

import { useState } from 'react';
import { FileText, ChevronDown, ChevronUp } from 'lucide-react';
import type { Source } from '@/lib/types';

interface SourceDocumentsProps {
  sources: Source[];
}

export default function SourceDocuments({ sources }: SourceDocumentsProps) {
  const [open, setOpen] = useState(false);

  if (!sources.length) return null;

  return (
    <div className="mt-2">
      <button
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 transition"
      >
        <FileText size={12} />
        참조 문서 {sources.length}개
        {open ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      </button>

      {open && (
        <div className="mt-2 space-y-2">
          {sources.map((source, idx) => (
            <div
              key={idx}
              className="text-xs bg-slate-50 border border-slate-200 p-3 rounded-lg"
            >
              <p className="font-medium text-slate-700 mb-1">
                {source.metadata.title ||
                  source.metadata.filename ||
                  `문서 ${idx + 1}`}
              </p>
              <p className="text-slate-500 line-clamp-2">{source.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
