import React from 'react';

interface SplitLayoutProps {
  leftPanel: React.ReactNode;
  rightPanel: React.ReactNode;
}

export const SplitLayout: React.FC<SplitLayoutProps> = ({ leftPanel, rightPanel }) => {
  return (
    <div className="flex flex-col md:flex-row h-screen w-full">
      {/* Left Panel: Top on mobile (50%), Left on desktop (50%) */}
      <div className="w-full h-1/2 md:w-1/2 md:h-full overflow-hidden">
        {leftPanel}
      </div>
      
      {/* Right Panel: Bottom on mobile (50%), Right on desktop (50%) */}
      <div className="w-full h-1/2 md:w-1/2 md:h-full overflow-hidden">
        {rightPanel}
      </div>
    </div>
  );
};
