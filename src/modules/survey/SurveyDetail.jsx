import React, { useState } from 'react';
import SurveyResponse from './SurveyResponse';
import SurveyReportBtn from './SurveyReportBtn';

export default function SurveyDetail({ survey, onClose }) {
  const [showResponse, setShowResponse] = useState(false);
  if (!survey) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50" role="dialog" aria-modal="true">
      <div className="bg-white dark:bg-gray-900 p-6 rounded shadow w-full max-w-lg">
        <h3 className="text-lg font-bold mb-4">설문 상세 관리</h3>
        <div className="mb-2"><b>제목:</b> {survey.title}</div>
        <div className="mb-2"><b>기간:</b> {survey.periodStart} ~ {survey.periodEnd}</div>
        <div className="mb-2"><b>유형:</b> {survey.type}</div>
        <div className="mb-2"><b>상태:</b> {survey.status}</div>
        <SurveyReportBtn survey={survey} />
        <div className="mt-4 flex gap-2 justify-end">
          <button className="px-4 py-2 bg-gray-300 rounded" onClick={onClose}>닫기</button>
          <button className="px-4 py-2 bg-green-600 text-white rounded">배포</button>
          <button className="px-4 py-2 bg-red-600 text-white rounded">마감</button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={() => setShowResponse(true)}>응답하기</button>
        </div>
      </div>
      {showResponse && (
        <SurveyResponse survey={survey} onClose={() => setShowResponse(false)} />
      )}
    </div>
  );
}
