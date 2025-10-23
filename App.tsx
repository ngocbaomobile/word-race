import React, { useState, useEffect } from 'react';
import { AppView } from './types';
import type { Quiz, VocabularyQuestion, QuestionResult } from './types';
import { loadQuizzes, saveQuizzes } from './services/quizService';
import HomeScreen from './components/HomeScreen';
import AddQuizScreen from './components/AddQuizScreen';
import GameScreen from './components/GameScreen';
import SummaryScreen from './components/SummaryScreen';


const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.Home);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [quizResults, setQuizResults] = useState<QuestionResult[] | null>(null);


  useEffect(() => {
    setQuizzes(loadQuizzes());
  }, []);

  const handleSaveQuiz = (name: string, questions: VocabularyQuestion[]) => {
    const newQuiz: Quiz = {
      id: `quiz-${Date.now()}`,
      name,
      questions,
    };
    const updatedQuizzes = [...quizzes, newQuiz];
    setQuizzes(updatedQuizzes);
    saveQuizzes(updatedQuizzes);
    setView(AppView.Home);
  };

  const handleStartQuiz = (quizId: string) => {
    setActiveQuizId(quizId);
    setView(AppView.Playing);
  };

  const handleFinishGame = (results: QuestionResult[]) => {
    setQuizResults(results);
    setView(AppView.Summary);
  };

  const handleDeleteQuiz = (quizId: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa bài thi này không?')) {
        setQuizzes(prevQuizzes => {
            const updatedQuizzes = prevQuizzes.filter(q => q.id !== quizId);
            saveQuizzes(updatedQuizzes);
            return updatedQuizzes;
        });
    }
  };
  
  const handleRestartQuiz = () => {
      setQuizResults(null);
      setView(AppView.Playing);
  };
  
  const handleGoHome = () => {
      setQuizResults(null);
      setActiveQuizId(null);
      setView(AppView.Home);
  };

  const renderContent = () => {
    const activeQuiz = quizzes.find(q => q.id === activeQuizId);
    switch (view) {
      case AppView.AddQuiz:
        return <AddQuizScreen onSave={handleSaveQuiz} onCancel={() => setView(AppView.Home)} />;
      case AppView.Playing:
        if (!activeQuiz) {
            setView(AppView.Home);
            return null;
        }
        return <GameScreen quiz={activeQuiz} onFinish={handleFinishGame} />;
      case AppView.Summary:
        if (!quizResults) {
            setView(AppView.Home);
            return null;
        }
        return <SummaryScreen results={quizResults} onRestart={handleRestartQuiz} onGoHome={handleGoHome} />
      case AppView.Home:
      default:
        return <HomeScreen 
                    quizzes={quizzes} 
                    onStartQuiz={handleStartQuiz} 
                    onAddNewQuiz={() => setView(AppView.AddQuiz)}
                    onDeleteQuiz={handleDeleteQuiz}
                />;
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 bg-gradient-to-br from-slate-100 to-gray-200 flex items-center justify-center p-4">
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .animate-shake { animation: shake 0.5s ease-in-out; }
        @keyframes fade-in {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
      `}</style>
      <div className="w-full">{renderContent()}</div>
    </main>
  );
};

export default App;