import React, { useState } from 'react';

export default function SettingsPage() {
  const [email, setEmail] = useState('user@company.com');
  const [notify, setNotify] = useState(true);
  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 md:p-8">
      <h2 className="text-2xl font-extrabold mb-6">설정</h2>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
        <h3 className="text-lg font-bold mb-4">계정 정보</h3>
        <div className="flex flex-col gap-3">
          <label className="font-semibold">이메일</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="border rounded px-3 py-2 text-base bg-gray-50 dark:bg-gray-900"
          />
        </div>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
        <h3 className="text-lg font-bold mb-4">알림 설정</h3>
        <div className="flex items-center gap-4">
          <span className="font-semibold">이메일 알림</span>
          <button
            className={`w-12 h-6 flex items-center rounded-full px-1 transition-colors duration-300 ${notify ? 'bg-blue-500' : 'bg-gray-300'}`}
            onClick={() => setNotify(v => !v)}
            aria-label="알림 토글"
          >
            <span
              className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform duration-300 ${notify ? 'translate-x-6' : ''}`}
            />
          </button>
          <span className="text-sm text-gray-500">{notify ? 'ON' : 'OFF'}</span>
        </div>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold mb-4">환경설정</h3>
        <div className="flex flex-col gap-3">
          <label className="font-semibold">테마</label>
          <select className="border rounded px-3 py-2 text-base bg-gray-50 dark:bg-gray-900">
            <option>시스템 기본</option>
            <option>라이트</option>
            <option>다크</option>
          </select>
        </div>
      </div>
    </div>
  );
}
