import React from 'react';
import { Link } from 'react-router-dom';

const navItems = [
  { to: '/', label: '홈' },
  { to: '/survey', label: '역량평가' },
  { to: '/lms', label: '교육과정' },
  { to: '/recruit', label: '채용' },
  { to: '/settings', label: '설정' },
];

export default function Sidebar() {
  return (
    <aside className="bg-gray-900 text-white min-h-screen min-w-[140px] sm:min-w-[180px] md:min-w-[220px] px-4 py-6 flex flex-col gap-6 border-r border-gray-200 dark:border-gray-800 shadow-lg z-20">
      <div className="text-2xl font-extrabold tracking-tight mb-8 font-pretendard">Vibe<br />People<br />Hub</div>
      <nav className="flex flex-col gap-4 text-base font-semibold">
        {navItems.map(item => (
          <Link key={item.to} to={item.to} className="hover:text-blue-400 transition-colors">
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
