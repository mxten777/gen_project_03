import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

// 샘플 응답 데이터
const sampleStats = [
  { label: '업무 이해도', avg: 4.2 },
  { label: '협업 능력', avg: 3.8 },
  { label: '자기 개발', avg: 4.5 },
];

export default function SurveyStats() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded shadow p-6 mt-6">
      <h2 className="text-xl font-bold mb-4">평균점수 통계</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={sampleStats}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" />
          <YAxis domain={[0, 5]} />
          <Tooltip />
          <Bar dataKey="avg" fill="#2563eb" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
