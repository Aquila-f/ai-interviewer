import React, { useRef, useEffect } from 'react';

interface EditableSectionProps {
  content: string;
  onChange: (newContent: string) => void;
  startLineNumber?: number;
  language?: string;
  className?: string;
  layoutMode?: 'fixed' | 'auto'; // 'fixed' = h-full with internal scroll, 'auto' = expands with content
}

export const EditableSection: React.FC<EditableSectionProps> = ({
  content,
  onChange,
  startLineNumber = 1,
  className = '',
  layoutMode = 'fixed',
  // language prop reserved for future syntax highlighting extension
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);

  // Auto-resize logic for 'auto' mode
  useEffect(() => {
    if (layoutMode === 'auto' && textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [content, layoutMode]);

  const handleScroll = () => {
    // Only sync scroll in fixed mode
    if (layoutMode === 'fixed' && textareaRef.current && lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      
      const textarea = e.currentTarget;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const value = textarea.value;
      
      // Insert 2 spaces
      const newValue = value.substring(0, start) + '  ' + value.substring(end);
      
      // Call onChange with new value
      onChange(newValue);
      
      // Restore cursor position (need to defer slightly for React render cycle)
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
        }
      });
    }
  };

  const lineCount = content.split('\n').length;
  // Ensure at least one line number is shown even if empty
  const lines = Array.from({ length: Math.max(1, lineCount) }, (_, i) => i + startLineNumber);

  const containerBaseClass = "flex w-full font-mono text-sm bg-white focus-within:ring-1 focus-within:ring-blue-200 transition-shadow";
  const containerLayoutClass = layoutMode === 'fixed' 
    ? "h-full border border-gray-200 rounded-sm" 
    : "min-h-[200px]"; // In auto mode, we might remove border or keep it, let's keep it minimal or rely on parent

  return (
    <div className={`${containerBaseClass} ${containerLayoutClass} ${className}`}>
      {/* Line Numbers Column */}
      <div 
        ref={lineNumbersRef}
        className={`w-12 flex-shrink-0 text-right text-gray-400 bg-gray-50 pr-4 py-4 select-none border-r border-gray-100 ${layoutMode === 'fixed' ? 'overflow-hidden' : ''}`}
      >
        {lines.map((num) => (
          <div key={num} className="leading-relaxed">
            {num}
          </div>
        ))}
      </div>

      {/* Editable Textarea */}
      <textarea
        ref={textareaRef}
        value={content}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onScroll={handleScroll}
        className={`flex-1 w-full pl-4 py-4 bg-transparent border-0 resize-none focus:outline-none text-gray-800 leading-relaxed whitespace-pre font-mono ${
          layoutMode === 'fixed' ? 'h-full' : 'overflow-hidden'
        }`}
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
      />
    </div>
  );
};