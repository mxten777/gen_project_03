import React, { useState, useMemo } from 'react';
import PremiumTable from '../../components/PremiumTable';
import ApplicantList from './ApplicantList';

// 샘플 채용공고 데이터
const sampleJobs = [
  {
    id: 'j1',
    title: '프론트엔드 개발자',
    dept: 'IT',
    jd: 'React 기반 웹앱 개발',
    requirements: ['React', 'TypeScript'],
    status: '오픈',
    openAt: '2025-11-01',
    closeAt: '2025-11-30',
  },
  {
    id: 'j2',
    title: '백엔드 엔지니어',
    dept: 'IT',
    jd: 'Firebase 기반 API 개발',
    requirements: ['Node.js', 'Firebase'],
    status: '마감',
    openAt: '2025-10-01',
    closeAt: '2025-10-31',
  },
];

export default function JobList() {
  const [jobs, setJobs] = useState(sampleJobs);
  const [showModal, setShowModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [form, setForm] = useState({
    title: '',
    dept: '',
    jd: '',
    requirements: '',
    status: '오픈',
    openAt: '',
    closeAt: '',
  });

  const columns = useMemo(() => [
    {
      accessorKey: 'title',
      header: '제목',
      cell: info => <span className="font-semibold">{info.getValue()}</span>,
    },
    {
      accessorKey: 'dept',
      header: '부서',
    },
    {
      accessorFn: row => row.requirements.join(', '),
      id: 'requirements',
      header: '요구역량',
    },
    {
      accessorKey: 'status',
      header: '상태',
      cell: info => (
        <span className={
          info.getValue() === '오픈'
            ? 'px-2 py-1 rounded bg-green-100 text-green-700 text-xs'
            : 'px-2 py-1 rounded bg-gray-200 text-gray-700 text-xs'
        }>
          {info.getValue()}
        </span>
      ),
    },
    {
      accessorFn: row => `${row.openAt} ~ ${row.closeAt}`,
      id: 'period',
      header: '기간',
    },
    {
      id: 'actions',
      header: '관리',
      cell: info => (
        <button
          className="px-2 py-1 bg-blue-500 text-white rounded shadow hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
          onClick={() => setSelectedJob(info.row.original)}
          aria-label="공고 관리"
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
    setJobs([
      ...jobs,
      {
        id: `j${jobs.length + 1}`,
        ...form,
        requirements: form.requirements.split(',').map(r => r.trim()),
      },
    ]);
    setShowModal(false);
    setForm({ title: '', dept: '', jd: '', requirements: '', status: '오픈', openAt: '', closeAt: '' });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded shadow p-4 sm:p-6 md:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold">채용공고 리스트</h2>
        <button
          className="px-3 py-2 sm:px-4 sm:py-2 bg-blue-600 text-white rounded hover:bg-blue-700 shadow text-sm sm:text-base"
          onClick={() => setShowModal(true)}
        >
          + 공고 등록
        </button>
      </div>
      <div className="overflow-x-auto">
        <PremiumTable columns={columns} data={jobs} />
      </div>
      {/* 공고 등록 모달 */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50" role="dialog" aria-modal="true">
          <div className="bg-white dark:bg-gray-900 p-4 sm:p-6 rounded shadow w-full max-w-xs sm:max-w-md">
            <h3 className="text-base sm:text-lg font-bold mb-4">공고 등록</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                name="title"
                type="text"
                placeholder="공고 제목"
                value={form.title}
                onChange={handleChange}
                className="border rounded px-3 py-2 text-sm sm:text-base"
                required
              />
              <input
                name="dept"
                type="text"
                placeholder="부서"
                value={form.dept}
                onChange={handleChange}
                className="border rounded px-3 py-2 text-sm sm:text-base"
                required
              />
              <input
                name="jd"
                type="text"
                placeholder="직무 설명"
                value={form.jd}
                onChange={handleChange}
                className="border rounded px-3 py-2 text-sm sm:text-base"
                required
              />
              <input
                name="requirements"
                type="text"
                placeholder="요구역량(쉼표로 구분)"
                value={form.requirements}
                onChange={handleChange}
                className="border rounded px-3 py-2 text-sm sm:text-base"
              />
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="border rounded px-3 py-2 text-sm sm:text-base"
              >
                <option value="오픈">오픈</option>
                <option value="마감">마감</option>
              </select>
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
      {/* 지원자 관리 모달 */}
      {selectedJob && (
        <ApplicantList job={selectedJob} />
      )}
    </div>
  );
}
