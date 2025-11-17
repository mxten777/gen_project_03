import React from 'react';
import LessonList from './LessonList';
import QuizList from './QuizList';
import EnrollmentBtn from './EnrollmentBtn';

export default function CourseDetail({ course, onClose }) {
  if (!course) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50" role="dialog" aria-modal="true">
      <div className="bg-white dark:bg-gray-900 p-6 rounded shadow w-full max-w-lg">
        <h3 className="text-lg font-bold mb-4">과정 상세 관리</h3>
        <div className="mb-2"><b>제목:</b> {course.title}</div>
        <div className="mb-2"><b>태그:</b> {course.tags.join(', ')}</div>
        <div className="mb-2"><b>레벨:</b> {course.level}</div>
        <div className="mb-2"><b>상태:</b> {course.status}</div>
        <LessonList course={course} />
        <QuizList course={course} />
        <EnrollmentBtn course={course} />
        <div className="mt-4 flex gap-2 justify-end">
          <button className="px-4 py-2 bg-gray-300 rounded" onClick={onClose}>닫기</button>
        </div>
      </div>
    </div>
  );
}
