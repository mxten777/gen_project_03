import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

// 샘플 통계 데이터
const stats = {
  jobs: 2,
  applicants: 12,
  interviews: 5,
  hired: 3,
};

const chartData = [
  { name: '공고', value: stats.jobs },
  { name: '지원자', value: stats.applicants },
  { name: '면접', value: stats.interviews },
  { name: '채용', value: stats.hired },
];

export default function RecruitStats() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded shadow p-6">
      <h2 className="text-xl font-bold mb-4">채용 통계 대시보드</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded flex flex-col items-center">
          <span className="text-2xl font-bold text-blue-700 dark:text-blue-200">{stats.jobs}</span>
          <span className="text-sm text-blue-600 dark:text-blue-300">공고 수</span>
        </div>
        <div className="bg-green-100 dark:bg-green-900 p-4 rounded flex flex-col items-center">
          <span className="text-2xl font-bold text-green-700 dark:text-green-200">{stats.applicants}</span>
          <span className="text-sm text-green-600 dark:text-green-300">지원자 수</span>
        </div>
        <div className="bg-yellow-100 dark:bg-yellow-900 p-4 rounded flex flex-col items-center">
          <span className="text-2xl font-bold text-yellow-700 dark:text-yellow-200">{stats.interviews}</span>
          <span className="text-sm text-yellow-600 dark:text-yellow-300">면접 수</span>
        </div>
        <div className="bg-purple-100 dark:bg-purple-900 p-4 rounded flex flex-col items-center">
          <span className="text-2xl font-bold text-purple-700 dark:text-purple-200">{stats.hired}</span>
          <span className="text-sm text-purple-600 dark:text-purple-300">채용 완료</span>
        </div>
      </div>
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="value" fill="#2563eb" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
