import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

// 샘플 과정별 통계 데이터
const sampleStats = [
  { title: 'React 실전 마스터', students: 12, avgScore: 4.3, completion: 75 },
  { title: 'Firebase로 백엔드 구축', students: 8, avgScore: 3.9, completion: 62 },
];

export default function CourseStats() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded shadow p-6 mt-6">
      <h2 className="text-xl font-bold mb-4">과정별 대시보드</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={sampleStats}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="title" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="students" fill="#2563eb" name="수강자 수" />
          <Bar dataKey="avgScore" fill="#10b981" name="평균 점수" />
          <Bar dataKey="completion" fill="#f59e42" name="수료율" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
