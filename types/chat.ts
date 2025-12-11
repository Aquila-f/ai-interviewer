export type MessageSender = 'user' | 'ai';

export interface Message {
  id: string;
  sender: MessageSender;
  content: string;
  timestamp: Date;
}

export interface SystemEvent {
  id: string;
  type: 'interview_start' | 'interview_end' | 'section_change';
  label: string;
  timestamp: Date;
}

export type ChatItem = Message | SystemEvent;

export function isMessage(item: ChatItem): item is Message {
  return 'sender' in item;
}

export function isSystemEvent(item: ChatItem): item is SystemEvent {
  return 'type' in item;
}
