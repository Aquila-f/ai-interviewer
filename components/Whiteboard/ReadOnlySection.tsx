import React from 'react';
import { splitIntoLines } from '../../types/whiteboard';

interface ReadOnlySectionProps {
  content: string;
}

export const ReadOnlySection: React.FC<ReadOnlySectionProps> = ({ 
  content, 
}) => {
  const lines = splitIntoLines(content);

  return (
    <div className="font-mono text-sm w-full bg-white select-none cursor-default py-4 px-6">
      {lines.map((line, index) => (
        <div key={index} className="flex w-full leading-relaxed">
          {/* Content */}
          <div className="flex-1 text-gray-800 whitespace-pre-wrap break-all">
            {line.content || '\u00A0'}
          </div>
        </div>
      ))}
    </div>
  );
};