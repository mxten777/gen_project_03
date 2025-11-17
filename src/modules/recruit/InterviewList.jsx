import React, { useState, useMemo } from 'react';
import PremiumTable from '../../components/PremiumTable';

// 샘플 면접 데이터
const sampleInterviews = [
  {
    id: 'i1',
    applicant: '홍길동',
    job: '프론트엔드 개발자',
    date: '2025-11-10',
    time: '14:00',
    interviewer: '이매니저',
    status: '예정',
  },
  {
    id: 'i2',
    applicant: '김철수',
    job: '백엔드 엔지니어',
    date: '2025-11-12',
    time: '10:00',
    interviewer: '박팀장',
    status: '완료',
  },
];

export default function InterviewList() {
  const [interviews] = useState(sampleInterviews);
  const [selectedInterview, setSelectedInterview] = useState(null);

  const columns = useMemo(() => [
    {
      accessorKey: 'applicant',
      header: '지원자',
      cell: info => <span className="font-semibold">{info.getValue()}</span>,
    },
    {
      accessorKey: 'job',
      header: '채용공고',
    },
    {
      accessorFn: row => `${row.date} ${row.time}`,
      id: 'datetime',
      header: '면접일시',
    },
    {
      accessorKey: 'interviewer',
      header: '면접관',
    },
    {
      accessorKey: 'status',
      header: '상태',
      cell: info => (
        <span className={
          info.getValue() === '예정'
            ? 'px-2 py-1 rounded bg-yellow-100 text-yellow-700 text-xs'
            : 'px-2 py-1 rounded bg-gray-200 text-gray-700 text-xs'
        }>
          {info.getValue()}
        </span>
      ),
    },
    {
      id: 'actions',
      header: '관리',
      cell: info => (
        <button
          className="px-2 py-1 bg-blue-500 text-white rounded shadow hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
          onClick={() => setSelectedInterview(info.row.original)}
          aria-label="면접 관리"
        >
          관리
        </button>
      ),
    },
  ], []);

  return (
    <div className="bg-white dark:bg-gray-800 rounded shadow p-4 sm:p-6 md:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold">면접 리스트</h2>
      </div>
      <div className="overflow-x-auto">
        <PremiumTable columns={columns} data={interviews} />
      </div>
      {/* 면접 관리 모달 */}
      {selectedInterview && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50" role="dialog" aria-modal="true">
          <div className="bg-white dark:bg-gray-900 p-4 sm:p-6 rounded shadow w-full max-w-xs sm:max-w-md">
            <h3 className="text-base sm:text-lg font-bold mb-4">면접 상세</h3>
            <div className="mb-2 text-sm sm:text-base">지원자: {selectedInterview.applicant}</div>
            <div className="mb-2 text-sm sm:text-base">채용공고: {selectedInterview.job}</div>
            <div className="mb-2 text-sm sm:text-base">면접일시: {selectedInterview.date} {selectedInterview.time}</div>
            <div className="mb-2 text-sm sm:text-base">면접관: {selectedInterview.interviewer}</div>
            <div className="mb-2 text-sm sm:text-base">상태: {selectedInterview.status}</div>
            <div className="flex gap-2 mt-4 justify-end">
              <button type="button" className="px-3 py-2 bg-gray-300 rounded text-sm sm:text-base" onClick={() => setSelectedInterview(null)}>
                닫기
              </button>
              <button type="button" className="px-3 py-2 bg-green-600 text-white rounded text-sm sm:text-base">
                완료 처리
              </button>
              <button type="button" className="px-3 py-2 bg-yellow-600 text-white rounded text-sm sm:text-base">
                일정 변경
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
