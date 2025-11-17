import React, { useState, useMemo } from 'react';
import PremiumTable from '../../components/PremiumTable';
import SurveyDetail from './SurveyDetail';

// 샘플 설문 데이터
const sampleSurveys = [
  {
    id: 's1',
    title: '2025 Q4 역량평가',
    periodStart: '2025-11-01',
    periodEnd: '2025-11-30',
    status: '진행중',
    type: 'Self',
  },
  {
    id: 's2',
    title: '2025 Q3 동료평가',
    periodStart: '2025-08-01',
    periodEnd: '2025-08-31',
    status: '마감',
    type: 'Peer',
  },
];

export default function SurveyList() {
  const [surveys, setSurveys] = useState(sampleSurveys);
  const [showModal, setShowModal] = useState(false);
  const [selectedSurvey, setSelectedSurvey] = useState(null);
  const [form, setForm] = useState({
    title: '',
    periodStart: '',
    periodEnd: '',
    type: 'Self',
  });

  const columns = useMemo(() => [
    {
      accessorKey: 'title',
      header: '제목',
      cell: info => <span className="font-semibold">{info.getValue()}</span>,
    },
    {
      accessorFn: row => `${row.periodStart} ~ ${row.periodEnd}`,
      id: 'period',
      header: '기간',
    },
    {
      accessorKey: 'status',
      header: '상태',
      cell: info => (
        <span className={
          info.getValue() === '진행중'
            ? 'px-2 py-1 rounded bg-green-100 text-green-700 text-xs'
            : 'px-2 py-1 rounded bg-gray-200 text-gray-700 text-xs'
        }>
          {info.getValue()}
        </span>
      ),
    },
    {
      accessorKey: 'type',
      header: '유형',
      cell: info => (
        <span className="text-blue-600 dark:text-blue-400 font-medium">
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
          onClick={() => setSelectedSurvey(info.row.original)}
          aria-label="설문 관리"
        >
          관리
        </button>
      ),
    },
  ], []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSurveys([
      ...surveys,
      {
        id: `s${surveys.length + 1}`,
        ...form,
        status: '진행중',
      },
    ]);
    setShowModal(false);
    setForm({ title: '', periodStart: '', periodEnd: '', type: 'Self' });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded shadow p-4 sm:p-6 md:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold">설문 리스트</h2>
        <button
          className="px-3 py-2 sm:px-4 sm:py-2 bg-blue-600 text-white rounded hover:bg-blue-700 shadow text-sm sm:text-base"
          onClick={() => setShowModal(true)}
        >
          + 설문 등록
        </button>
      </div>
      <div className="overflow-x-auto">
        <PremiumTable columns={columns} data={surveys} />
      </div>
      {/* 설문 등록 모달 */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50" role="dialog" aria-modal="true">
          <div className="bg-white dark:bg-gray-900 p-4 sm:p-6 rounded shadow w-full max-w-xs sm:max-w-md">
            <h3 className="text-base sm:text-lg font-bold mb-4">설문 등록</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                name="title"
                type="text"
                placeholder="설문 제목"
                value={form.title}
                onChange={handleChange}
                className="border rounded px-3 py-2 text-sm sm:text-base"
                required
              />
              <input
                name="desc"
                type="text"
                placeholder="설명"
                value={form.desc}
                onChange={handleChange}
                className="border rounded px-3 py-2 text-sm sm:text-base"
                required
              />
              <div className="flex gap-2">
                <input
                  name="openAt"
                  type="date"
                  value={form.openAt}
                  onChange={handleChange}
                  className="border rounded px-3 py-2 w-1/2 text-sm sm:text-base"
                  required
                />
                <input
                  name="closeAt"
                  type="date"
                  value={form.closeAt}
                  onChange={handleChange}
                  className="border rounded px-3 py-2 w-1/2 text-sm sm:text-base"
                  required
                />
              </div>
              <div className="flex gap-2 mt-4 justify-end">
                <button type="button" className="px-3 py-2 bg-gray-300 rounded text-sm sm:text-base" onClick={() => setShowModal(false)}>
                  취소
                </button>
                <button type="submit" className="px-3 py-2 bg-blue-600 text-white rounded text-sm sm:text-base">
                  등록
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* 설문 상세 모달 */}
      {selectedSurvey && (
        <SurveyDetail survey={selectedSurvey} onClose={() => setSelectedSurvey(null)} />
      )}
    </div>
  );
}
