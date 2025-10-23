import type { Quiz } from '../types';

const LOCAL_STORAGE_KEY = 'japaneseWordRaceQuizzes';

const SAMPLE_QUIZZES: Quiz[] = [
  {
    id: 'sample-1',
    name: 'Bài 1: Chữ cái Hiragana cơ bản',
    questions: [
      {
        meaning: 'con mèo',
        correctAnswer: 'ねこ',
        incorrectAnswers: ['いぬ', 'さかな', 'くるま'],
      },
      {
        meaning: 'cái ô',
        correctAnswer: 'かさ',
        incorrectAnswers: ['いえ', 'そら', 'やま'],
      },
      {
        meaning: 'quả táo',
        correctAnswer: 'りんご',
        incorrectAnswers: ['みかん', 'バナナ', 'いちご'],
      },
       {
        meaning: 'núi',
        correctAnswer: 'やま',
        incorrectAnswers: ['かわ', 'うみ', 'そら'],
      },
    ],
  },
   {
    id: 'sample-2',
    name: 'Bài 2: Số đếm',
    questions: [
      {
        meaning: 'một',
        correctAnswer: 'いち',
        incorrectAnswers: ['に', 'さん', 'よん'],
      },
      {
        meaning: 'năm',
        correctAnswer: 'ご',
        incorrectAnswers: ['ろく', 'なな', 'はち'],
      },
      {
        meaning: 'mười',
        correctAnswer: 'じゅう',
        incorrectAnswers: ['ひゃく', 'せん', 'まん'],
      },
    ],
  }
];

export const loadQuizzes = (): Quiz[] => {
  try {
    const quizzesJson = localStorage.getItem(LOCAL_STORAGE_KEY);
    // If a stored value exists, parse and return it, even if it's an empty array.
    if (quizzesJson !== null) {
      const parsedQuizzes = JSON.parse(quizzesJson);
      if (Array.isArray(parsedQuizzes)) {
          return parsedQuizzes;
      }
    }
    // If no quizzes in storage (first time load), load sample data and save it.
    saveQuizzes(SAMPLE_QUIZZES);
    return SAMPLE_QUIZZES;
  } catch (error) {
    console.error('Failed to load quizzes from localStorage, using sample data.', error);
    // On error, fall back to sample data.
    return SAMPLE_QUIZZES;
  }
};

export const saveQuizzes = (quizzes: Quiz[]): void => {
  try {
    const quizzesJson = JSON.stringify(quizzes);
    localStorage.setItem(LOCAL_STORAGE_KEY, quizzesJson);
  } catch (error) {
    console.error('Failed to save quizzes to localStorage.', error);
  }
};