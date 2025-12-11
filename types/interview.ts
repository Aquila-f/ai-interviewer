import { ChatItem } from './chat';
import { FullProblemData } from './problem';

// AI Response format
export interface AIResponse {
  message: string;              // Chat message to display
  problemUpdate?: string;       // If present, update the whiteboard problem
}

// Interview phase
export type InterviewPhase = 'greeting' | 'intro' | 'coding' | 'review' | 'ended';

// Interview state
export interface InterviewState {
  // Problem data
  fullProblem: FullProblemData;      // Complete problem (AI reference)
  visibleProblem: string;            // What's shown on whiteboard
  userCode: string;                  // User's code in editor
  
  // Chat data
  messages: ChatItem[];
  isAiTyping: boolean;
  
  // Interview status
  phase: InterviewPhase;
}

// Context type (state + actions)
export interface InterviewContextType extends InterviewState {
  // Actions
  sendMessage: (content: string) => void;
  setUserCode: (code: string) => void;
  updateVisibleProblem: (problem: string) => void;
  submitCode: () => void;
}
