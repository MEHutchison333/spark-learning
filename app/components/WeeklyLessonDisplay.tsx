'use client';

import { WeeklyLessonPlan } from '@/lib/types/lessonPlan';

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

interface WeeklyLessonDisplayProps {
  lesson: WeeklyLessonPlan;
}

export default function WeeklyLessonDisplay({ lesson }: WeeklyLessonDisplayProps) {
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

      {/* Weekly Activity Table */}
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-blue-900">Weekly Activity Plan</h3>
        <div className="overflow-x-auto border rounded-lg print:text-xs">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-blue-100">
                <th className="border border-gray-300 px-3 py-2 text-left font-bold text-blue-900 w-24">
                  Activity Area
                </th>
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
                  <th
                    key={day}
                    className="border border-gray-300 px-3 py-2 text-left font-bold text-blue-900 w-32"
                  >
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lesson.activities.map((activity, idx) => (
                <tr key={activity.area} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="border border-gray-300 px-3 py-2 font-semibold text-blue-900 bg-blue-50">
                    {activity.area}
                  </td>
                  {['monday', 'tuesday', 'wednesday', 'thursday', 'friday'].map((day) => {
                    const cell = activity[day as keyof typeof activity];
                    if (typeof cell === 'object' && cell !== null && 'title' in cell) {
                      return (
                        <td
                          key={`${activity.area}-${day}`}
                          className="border border-gray-300 px-3 py-2 text-sm text-gray-800"
                        >
                          <div className="font-semibold text-blue-800 mb-1">{cell.title}</div>
                          <div className="text-xs text-gray-700 mb-2">{cell.description}</div>
                          <div className="text-xs text-blue-600 font-semibold">
                            TSG: {cell.tsgObjectives.join(', ')}
                          </div>
                        </td>
                      );
                    }
                    return null;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Materials Needed */}
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-blue-900">Materials Needed This Week</h3>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-800">
          {lesson.materialsNeeded.map((material, idx) => (
            <li key={idx}>{material}</li>
          ))}
        </ul>
      </div>

      {/* Family Connections */}
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-blue-900">Family Connections</h3>
        <ul className="space-y-2">
          {lesson.familyConnections.map((connection, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-gray-800">
              <span className="text-green-600 font-bold mt-0.5">✓</span>
              <span>{connection}</span>
            </li>
          ))}
        </ul>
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
          .print\\:text-xs {
            font-size: 0.75rem;
          }
          table {
            page-break-inside: avoid;
          }
          tr {
            page-break-inside: avoid;
          }
        }
      `}</style>
    </div>
  );
}
