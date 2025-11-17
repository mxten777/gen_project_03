import React from 'react';
import JobList from './JobList';
import RecruitStats from './RecruitStats';

export default function RecruitPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">채용 관리</h1>
      <JobList />
      <RecruitStats />
    </div>
  );
}
