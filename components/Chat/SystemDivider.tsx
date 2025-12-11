import React from 'react';
import { SystemEvent } from '../../types/chat';

interface SystemDividerProps {
  event: SystemEvent;
}

export const SystemDivider: React.FC<SystemDividerProps> = ({ event }) => {
  const formattedTime = new Intl.DateTimeFormat('default', {
    hour: 'numeric',
    minute: 'numeric',
  }).format(event.timestamp);

  let label = event.label;
  let icon = '';

  switch (event.type) {
    case 'interview_start':
      label = 'start';
      icon = '🎯';
      break;
    case 'interview_end':
      label = 'end';
      icon = '🏁';
      break;
    case 'section_change':
      // Keep original label for section changes
      icon = '📝';
      break;
  }

  return (
    <div className="flex items-center w-full py-5 my-2">
      <div className="flex-grow h-px bg-gray-200"></div>
      <div className="flex flex-col items-center mx-4">
        <span className="text-xs font-medium text-gray-500 flex items-center gap-1.5">
          {icon && <span className="text-sm">{icon}</span>}
          {label}
        </span>
        <span className="text-[10px] text-gray-400 mt-0.5 select-none">
          {formattedTime}
        </span>
      </div>
      <div className="flex-grow h-px bg-gray-200"></div>
    </div>
  );
};
