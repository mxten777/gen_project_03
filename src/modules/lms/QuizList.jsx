import React, { useState } from 'react';

// 샘플 퀴즈 데이터
const sampleQuizzes = [
  {
    id: 'q1',
    courseId: 'c1',
    items: [
      { qid: 'q1-1', type: 'multiple', question: 'React에서 상태를 관리하는 Hook은?', options: ['useState', 'useEffect', 'useRef'], answer: 'useState' },
      { qid: 'q1-2', type: 'multiple', question: '컴포넌트의 생명주기 관리 Hook은?', options: ['useEffect', 'useMemo', 'useCallback'], answer: 'useEffect' },
    ],
    passScore: 2,
  },
];

export default function QuizList({ course }) {
  const [quizzes, setQuizzes] = useState(sampleQuizzes.filter(q => q.courseId === course.id));
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    question: '',
    options: '',
    answer: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setQuizzes(quizzes => {
      const updated = [...quizzes];
      if (updated.length === 0) {
        updated.push({ id: `q${course.id}-1`, courseId: course.id, items: [], passScore: 1 });
      }
      updated[0].items.push({
        qid: `q${course.id}-${updated[0].items.length + 1}`,
        type: 'multiple',
        question: form.question,
        options: form.options.split(',').map(o => o.trim()),
        answer: form.answer,
      });
      return updated;
    });
    setShowModal(false);
    setForm({ question: '', options: '', answer: '' });
  };

  if (!course) return null;
  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded shadow p-4 mt-4">
      <div className="flex justify-between items-center mb-2">
        <h4 className="text-lg font-bold">퀴즈 목록</h4>
        <button
          className="px-3 py-1 bg-blue-500 text-white rounded"
          onClick={() => setShowModal(true)}
        >
          + 퀴즈 추가
        </button>
      </div>
      <ul>
        {quizzes.length > 0 && quizzes[0].items.map(item => (
          <li key={item.qid} className="py-2 border-b">
            {item.question} <span className="text-xs text-gray-500">({item.options.join(', ')})</span>
          </li>
        ))}
        {quizzes.length === 0 && <li className="py-2 text-gray-400">퀴즈 없음</li>}
      </ul>
      {/* 퀴즈 추가 모달 */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50" role="dialog" aria-modal="true">
          <div className="bg-white dark:bg-gray-900 p-6 rounded shadow w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">퀴즈 추가</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                name="question"
                type="text"
                placeholder="문제"
                value={form.question}
                onChange={handleChange}
                className="border rounded px-3 py-2"
                required
              />
              <input
                name="options"
                type="text"
                placeholder="선택지(쉼표로 구분)"
                value={form.options}
                onChange={handleChange}
                className="border rounded px-3 py-2"
                required
              />
              <input
                name="answer"
                type="text"
                placeholder="정답"
                value={form.answer}
                onChange={handleChange}
                className="border rounded px-3 py-2"
                required
              />
              <div className="flex gap-2 mt-4 justify-end">
                <button type="button" className="px-4 py-2 bg-gray-300 rounded" onClick={() => setShowModal(false)}>
                  취소
                </button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
                  추가
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
