import React from 'react';
import SurveyList from './SurveyList';
import SurveyStats from './SurveyStats';

export default function SurveyPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">직원 역량평가</h1>
      <SurveyList />
      <SurveyStats />
    </div>
  );
}
