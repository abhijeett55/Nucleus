export interface TopicDto {
  id: number;
  name: string;
  slug: string;
  displayOrder: number;
}

export interface ProblemListDto {
  id: number;
  title: string;
  slug: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  topicName: string;
  topicSlug: string;
  status: 'TODO' | 'ATTEMPTED' | 'SOLVED';
}

export interface TestCaseDto {
  input: string;
  expectedOutput: string;
}

export interface ProblemDetailDto {
  id: number;
  title: string;
  slug: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  description: string; // Markdown string
  starterCode: string; // JSON string of boilerplate code
  videoUrl?: string;
  topicName: string;
  status: 'TODO' | 'ATTEMPTED' | 'SOLVED';
  publicTestCases: TestCaseDto[];
}

export interface SubmitCodeRequest {
  code: string;
  languageId: string;
}

export interface TestCaseResultDto {
  passed: boolean;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  errorMessage?: string;
}

export interface SubmissionResultDto {
  accepted: boolean;
  status: string; // "ACCEPTED" or "WRONG_ANSWER"
  passedTestCases: number;
  totalTestCases: number;
  executionTimeMs?: number;
  memoryUsedKb?: number;
  results: TestCaseResultDto[];
}


export interface SubmitCodeRequest {
  code: string;
  languageId: string;
}

export interface RunCodeRequest extends SubmitCodeRequest {
  /** Test cases to run the code against. Mirrors backend `RunCodeRequest.testCases`. */
  testCases: TestCaseDto[];
}