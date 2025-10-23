import React, { useState } from 'react';
import type { VocabularyQuestion } from '../types';

interface AddQuizScreenProps {
  onSave: (name: string, questions: VocabularyQuestion[]) => void;
  onCancel: () => void;
}

const AddQuizScreen: React.FC<AddQuizScreenProps> = ({ onSave, onCancel }) => {
  const [name, setName] = useState('');
  const [jsonContent, setJsonContent] = useState('');
  const [error, setError] = useState<string | null>(null);

  const placeholderJson = `[
  {
    "meaning": "con mèo",
    "correctAnswer": "ねこ",
    "incorrectAnswers": ["いぬ", "とり", "うし"]
  },
  {
    "meaning": "quả táo",
    "correctAnswer": "りんご",
    "incorrectAnswers": ["みかん", "バナナ", "いちご"]
  }
]`;

  const handleSave = () => {
    if (!name.trim()) {
      setError('Tên bài thi không được để trống.');
      return;
    }

    try {
      const questions = JSON.parse(jsonContent);
      
      // Validation
      if (!Array.isArray(questions) || questions.length === 0 || questions.some(q => 
          typeof q.meaning !== 'string' || 
          typeof q.correctAnswer !== 'string' || 
          !Array.isArray(q.incorrectAnswers) || 
          q.incorrectAnswers.length !== 3
      )) {
        throw new Error('Cấu trúc JSON không hợp lệ hoặc rỗng.');
      }

      onSave(name, questions);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'JSON không hợp lệ. Vui lòng kiểm tra lại.');
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-slate-200">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">Thêm bài thi mới</h1>
      {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">{error}</p>}
      <div className="space-y-6">
        <div>
          <label htmlFor="quiz-name" className="block text-lg font-semibold text-slate-700 mb-2">Tên bài thi</label>
          <input
            id="quiz-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ví dụ: Bài 3: Động vật"
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          />
        </div>
        <div>
          <label htmlFor="quiz-json" className="block text-lg font-semibold text-slate-700 mb-2">Nội dung câu hỏi (JSON)</label>
          <textarea
            id="quiz-json"
            value={jsonContent}
            onChange={(e) => setJsonContent(e.target.value)}
            placeholder={placeholderJson}
            rows={15}
            className="w-full px-4 py-3 border border-slate-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          />
        </div>
      </div>
      <div className="mt-8 flex justify-end gap-4">
        <button
          onClick={onCancel}
          className="bg-slate-200 text-slate-700 font-bold py-3 px-8 rounded-xl hover:bg-slate-300 transition"
        >
          Hủy
        </button>
        <button
          onClick={handleSave}
          className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:bg-indigo-700 transition"
        >
          Lưu bài thi
        </button>
      </div>
    </div>
  );
};

export default AddQuizScreen;
