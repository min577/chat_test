'use client';

import { useChat } from '@/hooks/useChat';
import { useRagStatus } from '@/hooks/useRagStatus';
import { useImageUpload } from '@/hooks/useImageUpload';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import ChatInput from './ChatInput';
import QuickQuestions from './QuickQuestions';
import Sidebar from './Sidebar';

export default function ChatContainer() {
  const {
    messages,
    loading,
    mode,
    setMode,
    sendMessage,
    clearSession,
  } = useChat();
  const ragStatus = useRagStatus();
  const {
    imageBase64,
    imagePreview,
    imageMimeType,
    fileInputRef,
    handleImageSelect,
    removeImage,
    openFilePicker,
  } = useImageUpload();

  const handleSend = (
    text: string,
    imgBase64?: string,
    mimeType?: string
  ) => {
    sendMessage(text, imgBase64, mimeType);
    removeImage();
  };

  const handleQuickQuestion = (question: string) => {
    sendMessage(question);
  };

  const showMobileQuickQuestions = messages.length <= 1 && !loading;

  return (
    <div className="h-screen flex flex-col bg-slate-50">
      <ChatHeader
        mode={mode}
        onModeChange={setMode}
        ragStatus={ragStatus}
        onClear={clearSession}
      />

      <div className="flex-1 flex gap-6 min-h-0 px-0 lg:px-6 pb-0 lg:pb-6">
        {/* Main Chat */}
        <div className="flex-1 bg-white lg:rounded-xl lg:border lg:border-slate-200 flex flex-col overflow-hidden">
          <MessageList messages={messages} loading={loading} />

          {/* Mobile quick questions */}
          {showMobileQuickQuestions && (
            <div className="lg:hidden">
              <QuickQuestions
                onSelect={handleQuickQuestion}
                variant="horizontal"
              />
            </div>
          )}

          <ChatInput
            onSend={handleSend}
            loading={loading}
            mode={mode}
            imageBase64={imageBase64}
            imagePreview={imagePreview}
            imageMimeType={imageMimeType}
            fileInputRef={fileInputRef}
            onImageSelect={handleImageSelect}
            onImageRemove={removeImage}
            onOpenFilePicker={openFilePicker}
          />
        </div>

        {/* Desktop Sidebar */}
        <Sidebar ragStatus={ragStatus} onQuickQuestion={handleQuickQuestion} />
      </div>
    </div>
  );
}
