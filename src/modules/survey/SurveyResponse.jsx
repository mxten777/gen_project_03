import React, { useState } from 'react';

export default function SurveyResponse({ survey, onClose }) {
  const [answers, setAnswers] = useState({});
  const questions = [
    { qId: 'q1', label: '업무 이해도', scale: 5 },
    { qId: 'q2', label: '협업 능력', scale: 5 },
    { qId: 'q3', label: '자기 개발', scale: 5 },
  ];

  const handleChange = (qId, value) => {
    setAnswers({ ...answers, [qId]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // 실제로는 Firestore에 저장, 여기선 콘솔 출력
    console.log('응답 제출:', answers);
    onClose();
  };

  if (!survey) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50" role="dialog" aria-modal="true">
      <div className="bg-white dark:bg-gray-900 p-6 rounded shadow w-full max-w-lg">
        <h3 className="text-lg font-bold mb-4">설문 응답: {survey.title}</h3>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {questions.map(q => (
            <div key={q.qId} className="flex flex-col">
              <label className="mb-1 font-medium">{q.label}</label>
              <select
                value={answers[q.qId] || ''}
                onChange={e => handleChange(q.qId, e.target.value)}
                className="border rounded px-3 py-2"
                required
              >
                <option value="">선택</option>
                {[...Array(q.scale)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))}
              </select>
            </div>
          ))}
          <div className="flex gap-2 mt-4 justify-end">
            <button type="button" className="px-4 py-2 bg-gray-300 rounded" onClick={onClose}>취소</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">제출</button>
          </div>
        </form>
      </div>
    </div>
  );
}
