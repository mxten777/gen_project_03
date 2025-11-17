import React from 'react';
import { jsPDF } from 'jspdf';

export default function CertificateBtn({ course, progress }) {
  const handleDownload = () => {
    const doc = new jsPDF();
    doc.setFont('helvetica');
    doc.setFontSize(16);
    doc.text('수료증', 20, 20);
    doc.setFontSize(12);
    doc.text(`과정명: ${course.title}`, 20, 35);
    doc.text(`레벨: ${course.level}`, 20, 45);
    doc.text(`수강진도: ${progress}%`, 20, 55);
    doc.text('축하합니다! 해당 과정을 성공적으로 수료하셨습니다.', 20, 70);
    doc.save('certificate.pdf');
  };

  if (progress < 100) return null;
  return (
    <button
      className="px-4 py-2 bg-purple-600 text-white rounded mt-2"
      onClick={handleDownload}
      aria-label="수료증 PDF 다운로드"
    >
      수료증 PDF 발급
    </button>
  );
}
