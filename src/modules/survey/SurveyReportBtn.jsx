import React from 'react';
import { jsPDF } from 'jspdf';

export default function SurveyReportBtn({ survey }) {
  const handleDownload = () => {
    const doc = new jsPDF();
    doc.setFont('helvetica');
    doc.setFontSize(16);
    doc.text('개인 역량평가 리포트', 20, 20);
    doc.setFontSize(12);
    doc.text(`설문 제목: ${survey.title}`, 20, 35);
    doc.text(`기간: ${survey.periodStart} ~ ${survey.periodEnd}`, 20, 45);
    doc.text(`유형: ${survey.type}`, 20, 55);
    doc.text(`상태: ${survey.status}`, 20, 65);
    // 샘플 점수
    doc.text('평균점수: 4.2', 20, 80);
    doc.text('업무 이해도: 4.2', 20, 90);
    doc.text('협업 능력: 3.8', 20, 100);
    doc.text('자기 개발: 4.5', 20, 110);
    doc.save('survey_report.pdf');
  };

  return (
    <button
      className="px-4 py-2 bg-purple-600 text-white rounded mt-4"
      onClick={handleDownload}
      aria-label="PDF 리포트 다운로드"
    >
      PDF 요약 다운로드
    </button>
  );
}
