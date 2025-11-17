import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { StarIcon, ChartBarIcon, UserGroupIcon } from '@heroicons/react/24/solid';

// 프리미엄 폰트 적용 (Tailwind에서 font-sans, font-inter, font-pretendard 등)
// 샘플 통계 데이터
const stats = {
  surveys: 8,
  courses: 5,
  jobs: 2,
  users: 24,
};

const chartData = [
  { name: '설문', value: stats.surveys },
  { name: '교육', value: stats.courses },
  { name: '채용', value: stats.jobs },
];

export default function HomeDashboard() {
  return (
    <div className="bg-gradient-to-br from-gray-50 via-blue-50 to-purple-100 dark:from-gray-900 dark:via-blue-950 dark:to-purple-900 rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 font-inter">
      <h2 className="text-2xl sm:text-3xl font-extrabold mb-6 sm:mb-8 text-gray-900 dark:text-white tracking-tight font-pretendard flex items-center gap-2">
        <StarIcon className="w-7 h-7 sm:w-8 sm:h-8 text-yellow-400 drop-shadow" />
        프리미엄 홈 대시보드
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-10">
        <div className="bg-gradient-to-tr from-blue-400 via-blue-500 to-blue-600 dark:from-blue-700 dark:via-blue-800 dark:to-blue-900 p-4 sm:p-6 rounded-xl flex flex-col items-center shadow-lg text-white">
          <ChartBarIcon className="w-6 h-6 sm:w-7 sm:h-7 mb-1 sm:mb-2 text-white drop-shadow" />
          <span className="text-2xl sm:text-3xl font-extrabold font-pretendard tracking-tight">{stats.surveys}</span>
          <span className="text-sm sm:text-base font-medium mt-1">설문 수</span>
        </div>
        <div className="bg-gradient-to-tr from-green-400 via-green-500 to-green-600 dark:from-green-700 dark:via-green-800 dark:to-green-900 p-4 sm:p-6 rounded-xl flex flex-col items-center shadow-lg text-white">
          <ChartBarIcon className="w-6 h-6 sm:w-7 sm:h-7 mb-1 sm:mb-2 text-white drop-shadow" />
          <span className="text-2xl sm:text-3xl font-extrabold font-pretendard tracking-tight">{stats.courses}</span>
          <span className="text-sm sm:text-base font-medium mt-1">교육 과정</span>
        </div>
        <div className="bg-gradient-to-tr from-yellow-400 via-yellow-500 to-yellow-600 dark:from-yellow-700 dark:via-yellow-800 dark:to-yellow-900 p-4 sm:p-6 rounded-xl flex flex-col items-center shadow-lg text-white">
          <ChartBarIcon className="w-6 h-6 sm:w-7 sm:h-7 mb-1 sm:mb-2 text-white drop-shadow" />
          <span className="text-2xl sm:text-3xl font-extrabold font-pretendard tracking-tight">{stats.jobs}</span>
          <span className="text-sm sm:text-base font-medium mt-1">채용공고</span>
        </div>
        <div className="bg-gradient-to-tr from-purple-400 via-purple-500 to-purple-600 dark:from-purple-700 dark:via-purple-800 dark:to-purple-900 p-4 sm:p-6 rounded-xl flex flex-col items-center shadow-lg text-white">
          <UserGroupIcon className="w-6 h-6 sm:w-7 sm:h-7 mb-1 sm:mb-2 text-white drop-shadow" />
          <span className="text-2xl sm:text-3xl font-extrabold font-pretendard tracking-tight">{stats.users}</span>
          <span className="text-sm sm:text-base font-medium mt-1">전체 사용자</span>
        </div>
      </div>
      <div className="w-full h-56 sm:h-72 bg-white dark:bg-gray-900 rounded-xl shadow-lg p-3 sm:p-6 flex flex-col justify-center">
        <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-4 text-gray-800 dark:text-gray-100 font-pretendard flex items-center gap-2">
          <ChartBarIcon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />
          서비스 현황 차트
        </h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 14, fontWeight: 600, fontFamily: 'Pretendard, Inter, sans-serif' }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 14, fontWeight: 600, fontFamily: 'Pretendard, Inter, sans-serif' }} />
            <Tooltip wrapperStyle={{ fontSize: 14, fontFamily: 'Pretendard, Inter, sans-serif' }} />
            <Bar dataKey="value" fill="#6366f1" radius={[10, 10, 0, 0]} barSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
