export interface Example {
  input: string;
  output: string;
  explanation?: string;
}

export interface FullProblemData {
  id: string;
  title: string;
  description: string;
  examples: Example[];
  constraints: string[];
  hints: string[];
  solution?: string;
  edgeCases?: Example[];
  followUp?: string;
}
