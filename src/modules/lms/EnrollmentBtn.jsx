import React, { useState } from 'react';
import CertificateBtn from './CertificateBtn';

export default function EnrollmentBtn({ course }) {
  const [enrolled, setEnrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleEnroll = () => {
    setEnrolled(true);
    setProgress(0);
  };

  const handleProgress = () => {
    setProgress(p => Math.min(p + 20, 100));
  };

  return (
    <div className="mt-4">
      {!enrolled ? (
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded"
          onClick={handleEnroll}
        >
          수강신청
        </button>
      ) : (
        <div>
          <div className="mb-2">진도: {progress}%</div>
          <button
            className="px-4 py-2 bg-green-600 text-white rounded mr-2"
            onClick={handleProgress}
            disabled={progress === 100}
          >
            진도 진행
          </button>
          {progress === 100 && (
            <span className="px-4 py-2 bg-purple-600 text-white rounded">수료 완료</span>
          )}
          <CertificateBtn course={course} progress={progress} />
        </div>
      )}
    </div>
  );
}
