import React from 'react';
import { SplitLayout } from './components/Layout/SplitLayout';
import { ChatPanel } from './components/Chat/ChatPanel';
import { WhiteboardPanel } from './components/Whiteboard/WhiteboardPanel';
import { InterviewProvider } from './context/InterviewContext';

const App: React.FC = () => {
  return (
    <InterviewProvider>
      <SplitLayout
        leftPanel={<ChatPanel />}
        rightPanel={<WhiteboardPanel />}
      />
    </InterviewProvider>
  );
};

export default App;
