import React, { useEffect, useRef } from 'react';
import { ChatItem, isMessage, isSystemEvent } from '../../types/chat';
import { MessageBubble } from './MessageBubble';
import { SystemDivider } from './SystemDivider';
import { TypingIndicator } from './TypingIndicator';

interface MessageListProps {
  items: ChatItem[];
  isAiTyping: boolean;
}

export const MessageList: React.FC<MessageListProps> = ({ items, isAiTyping }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when items change or AI typing status changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [items, isAiTyping]);

  return (
    <div className="flex-1 overflow-y-auto p-4 w-full">
      <div className="flex flex-col">
        {items.map((item) => {
          if (isMessage(item)) {
            return <MessageBubble key={item.id} message={item} />;
          }
          if (isSystemEvent(item)) {
            return <SystemDivider key={item.id} event={item} />;
          }
          return null;
        })}
        
        <TypingIndicator isVisible={isAiTyping} />
        
        {/* Invisible anchor element for auto-scrolling */}
        <div ref={bottomRef} className="h-px" />
      </div>
    </div>
  );
};
