'use client';

import { useState, useRef } from 'react';
import { Send, Camera } from 'lucide-react';
import type { ChatMode } from '@/lib/types';
import ImagePreview from './ImagePreview';

interface ChatInputProps {
  onSend: (text: string, imageBase64?: string, mimeType?: string) => void;
  loading: boolean;
  mode: ChatMode;
  imageBase64: string | null;
  imagePreview: string | null;
  imageMimeType: string;
  fileInputRef: React.RefObject<HTMLInputElement>;
  onImageSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onImageRemove: () => void;
  onOpenFilePicker: () => void;
}

export default function ChatInput({
  onSend,
  loading,
  mode,
  imageBase64,
  imagePreview,
  imageMimeType,
  fileInputRef,
  onImageSelect,
  onImageRemove,
  onOpenFilePicker,
}: ChatInputProps) {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if ((!input.trim() && !imageBase64) || loading) return;

    onSend(input.trim(), imageBase64 || undefined, imageMimeType);
    setInput('');
    textareaRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const placeholder =
    mode === 'diagnosis'
      ? '이미지를 첨부하고 진단 요청 메시지를 입력하세요...'
      : imageBase64
        ? '이미지에 대해 질문하세요...'
        : '메시지를 입력하세요...';

  return (
    <div className="p-3 lg:p-4 border-t border-slate-100">
      {imagePreview && (
        <div className="mb-3">
          <ImagePreview src={imagePreview} onRemove={onImageRemove} />
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex gap-2 lg:gap-3">
        <input
          ref={fileInputRef as React.RefObject<HTMLInputElement>}
          type="file"
          accept="image/*"
          onChange={onImageSelect}
          className="hidden"
        />
        <button
          type="button"
          onClick={onOpenFilePicker}
          disabled={loading}
          className="flex-shrink-0 px-3 py-3 bg-slate-100 text-slate-500 rounded-xl hover:bg-slate-200 transition disabled:opacity-50"
          title="이미지 첨부"
        >
          <Camera size={18} />
        </button>

        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={loading}
          rows={1}
          className="flex-1 px-4 py-3 bg-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50 resize-none"
          style={{ minHeight: '48px', maxHeight: '120px' }}
        />

        <button
          type="submit"
          disabled={(!input.trim() && !imageBase64) || loading}
          className="flex-shrink-0 px-4 lg:px-5 py-3 bg-emerald-500 text-white rounded-xl font-medium hover:bg-emerald-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
