import React from 'react';
import CourseList from './CourseList';
import CourseStats from './CourseStats';

export default function LmsPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">교육 LMS</h1>
      <CourseList />
      <CourseStats />
    </div>
  );
}
