import React from 'react';
import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';
import { useInterview } from '../../context/InterviewContext';

export const ChatPanel: React.FC = () => {
  const { messages, isAiTyping, sendMessage } = useInterview();

  return (
    <div className="flex flex-col h-full w-full bg-white border-r border-gray-200">
      {/* Header */}
      <header className="px-6 py-4 border-b border-gray-200 bg-white flex items-center shadow-sm z-10">
        <div className="w-2 h-2 rounded-full bg-green-500 mr-2 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
        <h2 className="text-lg font-semibold text-gray-800 tracking-tight">AI Interview</h2>
      </header>

      {/* Message List Area */}
      <MessageList items={messages} isAiTyping={isAiTyping} />

      {/* Input Area */}
      <ChatInput onSend={sendMessage} disabled={isAiTyping} />
    </div>
  );
};
