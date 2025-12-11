import React from 'react';
import { ReadOnlySection } from './ReadOnlySection';
import { EditableSection } from './EditableSection';
import { useInterview } from '../../context/InterviewContext';

export const WhiteboardPanel: React.FC = () => {
  const { visibleProblem, userCode, setUserCode, submitCode, isAiTyping } = useInterview();

  return (
    <div className="flex flex-col h-full w-full bg-white border-l border-gray-200">
      {/* Header */}
      <header className="px-6 py-4 border-b border-gray-200 bg-white flex items-center justify-between shadow-sm z-10 min-h-[60px]">
        <h2 className="text-lg font-semibold text-gray-800 tracking-tight">Whiteboard</h2>
        <button
          onClick={submitCode}
          disabled={isAiTyping || !userCode.trim()}
          className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            isAiTyping || !userCode.trim()
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-blue-500 text-white hover:bg-blue-600 shadow-sm'
          }`}
        >
          {isAiTyping ? 'Reviewing...' : 'Submit'}
        </button>
      </header>

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="w-full">
            {visibleProblem ? (
              <ReadOnlySection content={visibleProblem} />
            ) : (
              <div className="w-full h-40 flex items-center justify-center text-gray-400 italic">
                等待面試官出題...
              </div>
            )}
            
            {/* Divider */}
            <div className="relative py-4 bg-white">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="w-full border-t border-gray-200 border-dashed mx-4"></div>
                </div>
            </div>

            <EditableSection 
                content={userCode} 
                onChange={setUserCode} 
                startLineNumber={1}
                layoutMode="auto"
                className="border-none"
            />
            
            {/* Bottom padding for scrolling comfort */}
            <div className="h-20 bg-white"></div>
        </div>
      </div>
    </div>
  );
};
