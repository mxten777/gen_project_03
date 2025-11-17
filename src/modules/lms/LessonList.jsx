import React, { useState } from 'react';

// 샘플 강의 데이터
const sampleLessons = [
  {
    id: 'l1',
    courseId: 'c1',
    order: 1,
    title: 'React 컴포넌트 구조',
    duration: 30,
  },
  {
    id: 'l2',
    courseId: 'c1',
    order: 2,
    title: '상태관리와 Hooks',
    duration: 40,
  },
];

export default function LessonList({ course }) {
  const [lessons, setLessons] = useState(sampleLessons.filter(l => l.courseId === course.id));
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    title: '',
    duration: 30,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLessons([
      ...lessons,
      {
        id: `l${lessons.length + 1}`,
        courseId: course.id,
        order: lessons.length + 1,
        ...form,
        duration: Number(form.duration),
      },
    ]);
    setShowModal(false);
    setForm({ title: '', duration: 30 });
  };

  if (!course) return null;
  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded shadow p-4 mt-4">
      <div className="flex justify-between items-center mb-2">
        <h4 className="text-lg font-bold">강의 목록</h4>
        <button
          className="px-3 py-1 bg-blue-500 text-white rounded"
          onClick={() => setShowModal(true)}
        >
          + 강의 추가
        </button>
      </div>
      <ul>
        {lessons.map(lesson => (
          <li key={lesson.id} className="py-2 border-b">
            {lesson.order}. {lesson.title} ({lesson.duration}분)
          </li>
        ))}
      </ul>
      {/* 강의 추가 모달 */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50" role="dialog" aria-modal="true">
          <div className="bg-white dark:bg-gray-900 p-6 rounded shadow w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">강의 추가</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                name="title"
                type="text"
                placeholder="강의 제목"
                value={form.title}
                onChange={handleChange}
                className="border rounded px-3 py-2"
                required
              />
              <input
                name="duration"
                type="number"
                min="1"
                placeholder="강의 시간(분)"
                value={form.duration}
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
