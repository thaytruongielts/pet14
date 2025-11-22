export interface Option {
  id: string; // 'A' | 'B' | 'C' | 'D'
  text: string;
}

export interface Question {
  id: number;
  options: Option[];
  correctAnswerId: string;
}

export interface TestData {
  id: string;
  title: string;
  topic: string;
  passage: string; // HTML string to allow styling within passage if needed
  questions: Question[];
}

export interface UserAnswers {
  [questionId: number]: string; // questionId -> optionId
}

export interface QuizState {
  answers: UserAnswers;
  isSubmitted: boolean;
  score: number | null;
}