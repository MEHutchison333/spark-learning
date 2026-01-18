'use client';

import { DailyLessonPlan } from '@/lib/types/dailyLessonPlan';

const colorClasses = {
  blue: 'bg-blue-50 border-blue-200 text-blue-900',
  green: 'bg-green-50 border-green-200 text-green-900',
  purple: 'bg-purple-50 border-purple-200 text-purple-900',
  amber: 'bg-amber-50 border-amber-200 text-amber-900',
};

const cardTitleColors = {
  blue: 'text-blue-700',
  green: 'text-green-700',
  purple: 'text-purple-700',
  amber: 'text-amber-700',
};

interface DailyLessonDisplayProps {
  lesson: DailyLessonPlan;
}

export default function DailyLessonDisplay({ lesson }: DailyLessonDisplayProps) {
  return (
    <div className="w-full bg-white p-8 rounded-xl space-y-8 print:p-4">
      {/* Header */}
      <div className="space-y-2 text-center border-b-2 border-gray-300 pb-6">
        <h1 className="text-4xl font-bold text-blue-900">{lesson.title}</h1>
        <h2 className="text-2xl font-semibold text-blue-700">{lesson.theme}</h2>
        <p className="text-sm text-gray-600 italic">{lesson.disclaimer}</p>
        <div className="flex justify-center gap-8 text-sm font-semibold text-gray-700 mt-4">
          <span>Subject: {lesson.subject}</span>
          <span>Age Group: {lesson.ageGroup}</span>
        </div>
      </div>

      {/* Learning Objective */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <h3 className="font-bold text-blue-900 mb-2">Learning Objective</h3>
        <p className="text-gray-800">{lesson.learningObjective}</p>
      </div>

      {/* Curriculum Alignment Cards */}
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-blue-900 flex items-center gap-2">
          <span>✓</span> Curriculum Alignment
        </h3>
        <div className="grid grid-cols-2 gap-4 print:grid-cols-2">
          {lesson.curriculumAlignment.map((card) => (
            <div
              key={card.title}
              className={`border-2 rounded-lg p-4 ${colorClasses[card.color]}`}
            >
              <h4 className={`font-bold text-base mb-2 ${cardTitleColors[card.color]}`}>
                {card.title}
              </h4>
              <p className="text-sm leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Materials Needed */}
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-blue-900">Materials Needed</h3>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-800">
          {lesson.materialsNeeded.map((material, idx) => (
            <li key={idx}>{material}</li>
          ))}
        </ul>
      </div>

      {/* Activities */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-blue-900">Activities</h3>
        {lesson.activities.map((activity, idx) => (
          <div key={idx} className="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="font-bold text-lg text-blue-900">{activity.title}</h4>
                <p className="text-sm text-blue-700 font-semibold">{activity.duration}</p>
              </div>
            </div>
            <p className="text-gray-800 mb-3">{activity.description}</p>
            {activity.materials && activity.materials.length > 0 && (
              <div className="mb-3">
                <p className="text-xs font-semibold text-gray-700 mb-1">Materials:</p>
                <ul className="list-disc list-inside text-xs text-gray-700">
                  {activity.materials.map((mat, midx) => (
                    <li key={midx}>{mat}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="text-xs text-blue-600 font-semibold">
              TSG: {activity.tsgObjectives.join(', ')}
            </div>
          </div>
        ))}
      </div>

      {/* Assessment Method */}
      <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
        <h3 className="font-bold text-green-900 mb-2">Assessment Method</h3>
        <p className="text-gray-800">{lesson.assessmentMethod}</p>
      </div>

      {/* Family Connection */}
      <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
        <h3 className="font-bold text-purple-900 mb-2">Family Connection</h3>
        <p className="text-gray-800">{lesson.familyConnection}</p>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-gray-500 border-t pt-4 mt-6">
        <p>Created with Spark Learning | Where Learning Begins...✨</p>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          body {
            margin: 0;
            padding: 0;
          }
          .print\\:grid-cols-2 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .print\\:p-4 {
            padding: 1rem;
          }
          .print\\:text-xs {
            font-size: 0.75rem;
          }
        }
      `}</style>
    </div>
  );
}
