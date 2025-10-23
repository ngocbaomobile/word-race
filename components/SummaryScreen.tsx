import React from 'react';
import type { QuestionResult } from '../types';
import CheckIcon from './icons/CheckIcon';
import XIcon from './icons/XIcon';

interface SummaryScreenProps {
  results: QuestionResult[];
  onRestart: () => void;
  onGoHome: () => void;
}

const SummaryScreen: React.FC<SummaryScreenProps> = ({ results, onRestart, onGoHome }) => {
  const correctCount = results.filter(r => r.isCorrect).length;
  const totalCount = results.length;
  const incorrectResults = results.filter(r => !r.isCorrect);

  return (
    <div className="w-full max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-slate-200 animate-fade-in">
      <h1 className="text-4xl font-bold text-slate-800 mb-4 text-center">Hoàn thành!</h1>
      <div className="bg-indigo-100 text-indigo-800 text-2xl font-bold text-center py-4 px-6 rounded-lg mb-8">
        Kết quả: {correctCount} / {totalCount} câu đúng
      </div>
      
      {incorrectResults.length > 0 && (
        <>
            <h2 className="text-2xl font-semibold text-slate-700 mb-4">Xem lại các câu sai:</h2>
            <div className="space-y-6 max-h-80 overflow-y-auto pr-4">
            {incorrectResults.map((result, index) => (
                <div key={index} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <p className="text-lg font-semibold text-slate-800 mb-2">
                    {result.question.meaning}
                </p>
                <div className="flex items-center space-x-2 text-red-600">
                    <XIcon className="w-5 h-5 flex-shrink-0" />
                    <span>Câu trả lời của bạn: <span className="font-bold">{result.userAnswer}</span></span>
                </div>
                 <div className="flex items-center space-x-2 text-green-600 mt-1">
                    <CheckIcon className="w-5 h-5 flex-shrink-0" />
                    <span>Đáp án đúng: <span className="font-bold">{result.question.correctAnswer}</span></span>
                </div>
                </div>
            ))}
            </div>
        </>
      )}

      {incorrectResults.length === 0 && (
         <div className="text-center py-10">
            <p className="text-2xl text-green-600 font-bold">🎉 Chúc mừng! Bạn đã trả lời đúng tất cả các câu hỏi! 🎉</p>
         </div>
      )}

      <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
        <button
          onClick={onRestart}
          className="bg-teal-500 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:bg-teal-600 transition-transform transform hover:scale-105"
        >
          Chơi lại
        </button>
        <button
          onClick={onGoHome}
          className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:bg-indigo-700 transition-transform transform hover:scale-105"
        >
          Về trang chủ
        </button>
      </div>
    </div>
  );
};

export default SummaryScreen;
