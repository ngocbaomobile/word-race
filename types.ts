export interface VocabularyQuestion {
  meaning: string;
  correctAnswer: string;
  incorrectAnswers: string[];
}

export interface Quiz {
  id: string;
  name: string;
  questions: VocabularyQuestion[];
}

export interface QuestionResult {
  question: VocabularyQuestion;
  userAnswer: string;
  isCorrect: boolean;
}

export enum AppView {
  Home,
  AddQuiz,
  Playing,
  Summary,
}

export enum AnswerState {
  UNSELECTED,
  CORRECT,
  INCORRECT,
  DISABLED, // Represents other options when one is selected
}