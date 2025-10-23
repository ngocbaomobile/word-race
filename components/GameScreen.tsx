import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { AnswerState } from '../types';
import type { Quiz, VocabularyQuestion, QuestionResult } from '../types';
import CheckIcon from './icons/CheckIcon';
import XIcon from './icons/XIcon';

interface GameScreenProps {
  quiz: Quiz;
  onFinish: (results: QuestionResult[]) => void;
}

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const GameScreen: React.FC<GameScreenProps> = ({ quiz, onFinish }) => {
  const [questions, setQuestions] = useState<VocabularyQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [shuffledAnswers, setShuffledAnswers] = useState<string[]>([]);
  const [results, setResults] = useState<QuestionResult[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  
  const currentQuestion = useMemo(() => questions[currentQuestionIndex], [questions, currentQuestionIndex]);

  useEffect(() => {
    const shuffledQuestions = shuffleArray(quiz.questions);
    setQuestions(shuffledQuestions);
    setResults([]);
    setCurrentQuestionIndex(0);
  }, [quiz]);

  useEffect(() => {
    if (currentQuestion) {
        setShuffledAnswers(shuffleArray([currentQuestion.correctAnswer, ...currentQuestion.incorrectAnswers]));
        setSelectedAnswer(null);
        setIsAnswered(false);
    }
  }, [currentQuestion]);
  
  const handleAnswerSelect = (answer: string) => {
    if (isAnswered) return;

    setIsAnswered(true);
    setSelectedAnswer(answer);
    
    const isCorrect = answer === currentQuestion.correctAnswer;
    const newResult: QuestionResult = { question: currentQuestion, userAnswer: answer, isCorrect };
    const updatedResults = [...results, newResult];
    setResults(updatedResults);

    setTimeout(() => {
      const nextIndex = currentQuestionIndex + 1;
      if (nextIndex >= questions.length) {
        onFinish(updatedResults);
      } else {
        setCurrentQuestionIndex(nextIndex);
      }
    }, 1200);
  };
  
  const getButtonState = (answer: string): AnswerState => {
    if (!isAnswered) {
        return AnswerState.UNSELECTED;
    }
    const isCorrectAnswer = answer === currentQuestion.correctAnswer;
    if (isCorrectAnswer) {
        return AnswerState.CORRECT;
    }
    if (answer === selectedAnswer) {
        return AnswerState.INCORRECT;
    }
    return AnswerState.DISABLED;
  };
  
  const buttonClasses = (state: AnswerState): string => {
    const base = "w-full text-center text-xl md:text-2xl font-bold py-4 px-6 rounded-xl shadow-md transition-all duration-300 ease-in-out flex items-center justify-center relative";
    switch (state) {
      case AnswerState.CORRECT:
        return `${base} bg-green-500 text-white border-2 border-green-600 scale-105`;
      case AnswerState.INCORRECT:
        return `${base} bg-red-500 text-white border-2 border-red-600 animate-shake`;
      case AnswerState.DISABLED:
        return `${base} bg-slate-200 text-slate-500 border-2 border-slate-300 opacity-70`;
      case AnswerState.UNSELECTED:
      default:
        return `${base} bg-white text-slate-700 border-2 border-slate-200 transform hover:scale-105 hover:bg-indigo-50 hover:border-indigo-400`;
    }
  };
  
  const AnswerButton: React.FC<{ answer: string }> = ({ answer }) => {
    const state = getButtonState(answer);
    return (
        <button
            onClick={() => handleAnswerSelect(answer)}
            disabled={isAnswered}
            className={buttonClasses(state)}
        >
            <span className="truncate">{answer}</span>
             {state === AnswerState.CORRECT && <CheckIcon className="w-6 h-6 ml-3" />}
             {state === AnswerState.INCORRECT && <XIcon className="w-6 h-6 ml-3" />}
        </button>
    );
  };
  
  if (!currentQuestion) {
    return <div className="text-center text-xl">Đang tải bài thi...</div>;
  }
  
  const score = results.filter(r => r.isCorrect).length * 10;

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-4 px-2">
         <h2 className="text-2xl font-bold text-slate-700">{quiz.name}</h2>
         <h2 className="text-xl font-bold text-slate-600">Câu: <span className="text-teal-600 text-2xl">{currentQuestionIndex + 1} / {questions.length}</span></h2>
      </div>

       <div className="w-full text-center mb-8">
            <h2 className="text-xl font-bold text-slate-600">Điểm: <span className="text-indigo-600 text-2xl">{score}</span></h2>
       </div>
      
      <div className="w-full bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-slate-200 mb-8">
        <p className="text-slate-500 text-center text-lg mb-2">Nghĩa của từ:</p>
        <h3 className="text-4xl md:text-5xl font-bold text-slate-800 text-center">
          {currentQuestion.meaning}
        </h3>
      </div>
      
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
        {shuffledAnswers.map((answer) => (
          <AnswerButton key={answer} answer={answer}/>
        ))}
      </div>
    </div>
  );
};

export default GameScreen;