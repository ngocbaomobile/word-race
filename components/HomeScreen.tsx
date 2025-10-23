import React from 'react';
import type { Quiz } from '../types';

interface HomeScreenProps {
  quizzes: Quiz[];
  onStartQuiz: (quizId: string) => void;
  onAddNewQuiz: () => void;
  onDeleteQuiz: (quizId: string) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ quizzes, onStartQuiz, onAddNewQuiz, onDeleteQuiz }) => {
  return (
    <div className="w-full max-w-2xl mx-auto text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-2">
        Japanese Vocabulary Race
      </h1>
      <p className="text-lg text-slate-600 mb-8">
        Chọn một bài thi để bắt đầu hoặc tạo bài thi của riêng bạn!
      </p>

      <div className="space-y-4 mb-8">
        {quizzes.length > 0 ? (
          quizzes.map((quiz) => (
            <div
              key={quiz.id}
              className="bg-white p-4 rounded-xl shadow-md border border-slate-200 flex items-center justify-between transition-transform transform hover:scale-105"
            >
              <div className="text-left">
                <h2 className="text-xl font-bold text-slate-700">{quiz.name}</h2>
                <p className="text-sm text-slate-500">{quiz.questions.length} câu hỏi</p>
              </div>
              <div className="flex items-center gap-2">
                 <button
                    onClick={() => onStartQuiz(quiz.id)}
                    className="bg-teal-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-teal-600 transition"
                  >
                    Bắt đầu
                  </button>
                  <button
                    onClick={() => onDeleteQuiz(quiz.id)}
                    className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition"
                  >
                    Xóa
                  </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-slate-500 py-8">Chưa có bài thi nào. Hãy tạo một bài thi mới!</p>
        )}
      </div>

      <button
        onClick={onAddNewQuiz}
        className="w-full bg-indigo-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:bg-indigo-700 transition"
      >
        + Thêm bài thi mới
      </button>
    </div>
  );
};

export default HomeScreen;
