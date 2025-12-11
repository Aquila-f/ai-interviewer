export type SectionType = 'problem' | 'solution';

export interface WhiteboardContent {
  problem: string;
  userCode: string;
}

export interface LineInfo {
  lineNumber: number;
  content: string;
}

export function splitIntoLines(text: string): LineInfo[] {
  return text.split('\n').map((content, index) => ({
    lineNumber: index + 1,
    content,
  }));
}
