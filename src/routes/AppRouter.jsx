import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import DashboardPage from '../modules/dashboard/DashboardPage';
import SurveyPage from '../modules/survey/SurveyPage';
import LmsPage from '../modules/lms/LmsPage';
import RecruitPage from '../modules/recruit/RecruitPage';
import SettingsPage from '../modules/settings/SettingsPage';
import useDarkMode from '../hooks/useDarkMode';

export default function AppRouter() {
  const [isDark, setIsDark] = useDarkMode();
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        <Sidebar />
        <main className="flex-1 min-w-0 z-10 overflow-x-auto px-2 sm:px-4 md:px-8">
          <div className="flex justify-end p-2">
            <button
              aria-label="다크모드 토글"
              className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100"
              onClick={() => setIsDark((v) => !v)}
            >
              {isDark ? '🌙 다크' : '☀️ 라이트'}
            </button>
          </div>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/survey" element={<SurveyPage />} />
            <Route path="/lms" element={<LmsPage />} />
            <Route path="/recruit" element={<RecruitPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
