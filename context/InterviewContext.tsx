import React, { createContext, useContext, useState, useCallback } from 'react';
import { InterviewContextType, InterviewPhase, AIResponse } from '../types/interview';
import { ChatItem, Message } from '../types/chat';
import { MOCK_PROBLEM } from '../data/mockProblem';
import { FullProblemData } from '../types/problem';

const InterviewContext = createContext<InterviewContextType | null>(null);

// Helper function to format the initial problem description
function formatInitialProblem(problem: FullProblemData): string {
  const example = problem.examples[0];
  const explanation = example.explanation ? `\nExplanation: ${example.explanation}` : '';
  return `${problem.description}\n\nExample:\nInput: ${example.input}\nOutput: ${example.output}${explanation}`;
}

// Mock AI Response Logic
function mockAIResponse(
  userMessage: string, 
  currentPhase: InterviewPhase,
  problem: FullProblemData,
  usedHintIndex: number,
  visibleProblem: string,
  userCode: string | null
): { response: AIResponse; nextPhase?: InterviewPhase; nextHintIndex?: number } {
  
  // Handle code submission
  if (userMessage === '[submit]' && userCode) {
     return {
       response: {
         message: `好的，我來看看你的代碼。

看起來你的思路是正確的方向。我有幾個問題想和你討論：

1. 你能解釋一下這個解法的時間複雜度嗎？
2. 空間複雜度呢？有沒有辦法優化？
3. 如果輸入是空陣列，你的代碼會怎麼處理？

想好了可以回答我，或者你想修改代碼再提交也可以。`
       }
     };
  }

  // Phase: Greeting -> Coding
  if (currentPhase === 'greeting') {
    return {
      response: {
        message: "很高興認識你！那我們開始今天的技術題目。我已經把題目放在右邊的白板上了，請先花點時間看一下題目，有任何問題都可以問我。",
        problemUpdate: formatInitialProblem(problem)
      },
      nextPhase: 'coding'
    };
  }

  // Phase: Coding
  if (currentPhase === 'coding') {
    const lowerMsg = userMessage.toLowerCase();
    
    // Hint Request
    if (lowerMsg.includes('hint') || lowerMsg.includes('提示') || lowerMsg.includes('幫助') || lowerMsg.includes('help')) {
      if (usedHintIndex < problem.hints.length) {
        const hint = problem.hints[usedHintIndex];
        return {
          response: {
            message: `好的，給你一個提示：\n${hint}`,
          },
          nextHintIndex: usedHintIndex + 1
        };
      } else {
        return {
          response: {
            message: "已經沒有更多提示了，試著自己思考一下解決方案。",
          }
        };
      }
    }

    // Example Request
    if (lowerMsg.includes('example') || lowerMsg.includes('例子') || lowerMsg.includes('範例')) {
      // Try to find an example that isn't shown yet (assuming example 2 corresponds to index 1)
      const nextExample = problem.examples[1];
      if (nextExample) {
        const explanation = nextExample.explanation ? `\nExplanation: ${nextExample.explanation}` : '';
        const exText = `\n\nExample 2:\nInput: ${nextExample.input}\nOutput: ${nextExample.output}${explanation}`;
        
        // Check if already visible to avoid duplicates
        if (!visibleProblem.includes(nextExample.input)) {
           return {
            response: {
              message: "這裡有另一個範例供你參考。",
              problemUpdate: visibleProblem + exText
            }
          };
        } else {
           return {
            response: {
              message: "目前已經展示了所有範例。",
            }
          };
        }
      }
    }

    // Default Coding Response
    return {
      response: {
        message: "好的，請繼續思考。如果需要提示可以跟我說。",
      }
    };
  }

  // Default Fallback
  return {
    response: {
      message: "收到。",
    }
  };
}

export const InterviewProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [fullProblem] = useState<FullProblemData>(MOCK_PROBLEM);
  const [visibleProblem, setVisibleProblem] = useState<string>("");
  const [userCode, setUserCodeState] = useState<string>("");
  const [phase, setPhase] = useState<InterviewPhase>('greeting');
  const [isAiTyping, setIsAiTyping] = useState<boolean>(false);
  const [usedHintIndex, setUsedHintIndex] = useState<number>(0);
  
  const [messages, setMessages] = useState<ChatItem[]>([
    { 
      id: 'sys-1', 
      type: 'interview_start', 
      label: '面試開始', 
      timestamp: new Date() 
    },
    { 
      id: 'ai-1', 
      sender: 'ai', 
      content: '你好！我是今天的面試官。在開始技術題之前，請先簡單自我介紹一下。', 
      timestamp: new Date() 
    }
  ]);

  const setUserCode = useCallback((code: string) => {
    setUserCodeState(code);
  }, []);

  const updateVisibleProblem = useCallback((problem: string) => {
    setVisibleProblem(problem);
  }, []);

  const sendMessage = useCallback((content: string) => {
    // Create user message
    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsAiTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const { response, nextPhase, nextHintIndex } = mockAIResponse(
        content, 
        phase, 
        fullProblem, 
        usedHintIndex, 
        visibleProblem,
        null
      );
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        content: response.message,
        timestamp: new Date(),
      };
      
      setMessages((prev) => [...prev, aiMessage]);
      
      if (response.problemUpdate) {
        setVisibleProblem(response.problemUpdate);
      }
      
      if (nextPhase) {
        setPhase(nextPhase);
      }

      if (nextHintIndex !== undefined) {
        setUsedHintIndex(nextHintIndex);
      }
      
      setIsAiTyping(false);
    }, 1500);
  }, [phase, fullProblem, usedHintIndex, visibleProblem]);

  const submitCode = useCallback(() => {
    // Don't allow submit while AI is typing
    if (isAiTyping) return;
    
    // Don't allow submit if no code
    if (!userCode.trim()) return;
    
    // Create submit message (displayed in chat)
    const submitMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      content: '[submit]',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, submitMessage]);
    setIsAiTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const { response, nextPhase, nextHintIndex } = mockAIResponse(
        '[submit]', 
        phase, 
        fullProblem, 
        usedHintIndex, 
        visibleProblem,
        userCode
      );
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        content: response.message,
        timestamp: new Date(),
      };
      
      setMessages((prev) => [...prev, aiMessage]);
      
      if (response.problemUpdate) {
        setVisibleProblem(response.problemUpdate);
      }
      
      if (nextPhase) {
        setPhase(nextPhase);
      }

      if (nextHintIndex !== undefined) {
        setUsedHintIndex(nextHintIndex);
      }
      
      setIsAiTyping(false);
    }, 1500);
  }, [isAiTyping, userCode, phase, fullProblem, usedHintIndex, visibleProblem]);

  const value: InterviewContextType = {
    fullProblem,
    visibleProblem,
    userCode,
    messages,
    isAiTyping,
    phase,
    sendMessage,
    setUserCode,
    updateVisibleProblem,
    submitCode
  };

  return (
    <InterviewContext.Provider value={value}>
      {children}
    </InterviewContext.Provider>
  );
};

export function useInterview() {
  const context = useContext(InterviewContext);
  if (!context) {
    throw new Error('useInterview must be used within InterviewProvider');
  }
  return context;
}
