import React, { useState, useMemo } from 'react';
import PremiumTable from '../../components/PremiumTable';

// 샘플 지원자 데이터
const sampleApplicants = [
  {
    id: 'a1',
    name: '홍길동',
    email: 'hong@example.com',
    phone: '010-1234-5678',
    resume: 'resume_hong.pdf',
    status: '서류합격',
    appliedAt: '2025-11-05',
  },
  {
    id: 'a2',
    name: '김철수',
    email: 'kim@example.com',
    phone: '010-8765-4321',
    resume: 'resume_kim.pdf',
    status: '면접대기',
    appliedAt: '2025-11-07',
  },
];

export default function ApplicantList({ job }) {
  const [applicants] = useState(sampleApplicants);
    // showModal은 사용하지 않으므로 제거
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  const columns = useMemo(() => [
    {
      accessorKey: 'name',
      header: '이름',
      cell: info => <span className="font-semibold">{info.getValue()}</span>,
    },
    {
      accessorKey: 'email',
      header: '이메일',
    },
    {
      accessorKey: 'phone',
      header: '연락처',
    },
    {
      accessorKey: 'resume',
      header: '이력서',
      cell: info => (
        <a
          href={`/${info.getValue()}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
          aria-label="이력서 다운로드"
        >
          다운로드
        </a>
      ),
    },
    {
      accessorKey: 'status',
      header: '진행상태',
      cell: info => (
        <span className={
          info.getValue() === '서류합격'
            ? 'px-2 py-1 rounded bg-green-100 text-green-700 text-xs'
            : info.getValue() === '면접대기'
            ? 'px-2 py-1 rounded bg-yellow-100 text-yellow-700 text-xs'
            : 'px-2 py-1 rounded bg-gray-200 text-gray-700 text-xs'
        }>
          {info.getValue()}
        </span>
      ),
    },
    {
      accessorKey: 'appliedAt',
      header: '지원일',
    },
    {
      id: 'actions',
      header: '관리',
      cell: info => (
        <button
          className="px-2 py-1 bg-blue-500 text-white rounded shadow hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
          onClick={() => setSelectedApplicant(info.row.original)}
          aria-label="지원자 관리"
        >
          관리
        </button>
      ),
    },
  ], []);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50" role="dialog" aria-modal="true">
      <div className="bg-white dark:bg-gray-900 p-4 sm:p-6 rounded shadow w-full max-w-xs sm:max-w-2xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
          <h3 className="text-base sm:text-lg font-bold">지원자 리스트 ({job?.title})</h3>
          <button
            className="px-3 py-2 bg-gray-300 rounded text-sm sm:text-base"
            onClick={() => setSelectedApplicant(null)}
            aria-label="닫기"
          >
            닫기
          </button>
        </div>
        <div className="overflow-x-auto">
          <PremiumTable columns={columns} data={applicants} />
        </div>
        {/* 지원자 관리 모달 */}
        {selectedApplicant && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50" role="dialog" aria-modal="true">
            <div className="bg-white dark:bg-gray-900 p-4 sm:p-6 rounded shadow w-full max-w-xs sm:max-w-md">
              <h4 className="text-sm sm:text-md font-bold mb-2">지원자 상세</h4>
              <div className="mb-2 text-sm sm:text-base">이름: {selectedApplicant.name}</div>
              <div className="mb-2 text-sm sm:text-base">이메일: {selectedApplicant.email}</div>
              <div className="mb-2 text-sm sm:text-base">연락처: {selectedApplicant.phone}</div>
              <div className="mb-2 text-sm sm:text-base">진행상태: {selectedApplicant.status}</div>
              <div className="mb-2 text-sm sm:text-base">지원일: {selectedApplicant.appliedAt}</div>
              <a
                href={`/${selectedApplicant.resume}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline mb-2 text-sm sm:text-base"
                aria-label="이력서 다운로드"
              >
                이력서 다운로드
              </a>
              <div className="flex gap-2 mt-4 justify-end">
                <button type="button" className="px-3 py-2 bg-gray-300 rounded text-sm sm:text-base" onClick={() => setSelectedApplicant(null)}>
                  닫기
                </button>
                <button type="button" className="px-3 py-2 bg-green-600 text-white rounded text-sm sm:text-base">
                  합격 처리
                </button>
                <button type="button" className="px-3 py-2 bg-red-600 text-white rounded text-sm sm:text-base">
                  불합격 처리
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
