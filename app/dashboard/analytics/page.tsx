'use client';

import { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { BarChart3 } from 'lucide-react';

interface UsageData {
  name: string;
  usage: number;
}

interface DimensionData {
  name: string;
  value: number;
}

interface TrendData {
  day: string;
  lessons: number;
}

export default function Analytics() {
  const [mostUsedLessons, setMostUsedLessons] = useState<UsageData[]>([
    { name: 'Weather Exploration', usage: 12 },
    { name: 'Community Helpers', usage: 9 },
    { name: 'Seasons & Nature', usage: 7 },
    { name: 'Ocean Life', usage: 5 },
    { name: 'Transportation', usage: 3 },
  ]);

  const [tsgDimensions, setTsgDimensions] = useState<DimensionData[]>([
    { name: 'Social & Emotional', value: 25 },
    { name: 'Cognitive', value: 20 },
    { name: 'Language & Literacy', value: 18 },
    { name: 'Physical', value: 15 },
    { name: 'Creative Arts', value: 12 },
    { name: 'Science & Technology', value: 10 },
  ]);

  const [weeklyTrends, setWeeklyTrends] = useState<TrendData[]>([
    { day: 'Mon', lessons: 5 },
    { day: 'Tue', lessons: 7 },
    { day: 'Wed', lessons: 6 },
    { day: 'Thu', lessons: 8 },
    { day: 'Fri', lessons: 9 },
    { day: 'Sat', lessons: 3 },
    { day: 'Sun', lessons: 2 },
  ]);

  const COLORS = [
    '#10b981',
    '#3b82f6',
    '#f59e0b',
    '#ef4444',
    '#8b5cf6',
    '#ec4899',
  ];

  const totalLessonUses = mostUsedLessons.reduce((sum, item) => sum + item.usage, 0);
  const averageLessonsPerDay = (totalLessonUses / 7).toFixed(1);

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold text-gray-900 flex items-center gap-3">
        <BarChart3 className="w-10 h-10 text-indigo-500" />
        Analytics
      </h1>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-sm font-semibold mb-1">Total Lessons Used</p>
          <p className="text-3xl font-bold text-indigo-600">{totalLessonUses}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-sm font-semibold mb-1">Avg Per Day</p>
          <p className="text-3xl font-bold text-green-600">{averageLessonsPerDay}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-sm font-semibold mb-1">Unique Lessons</p>
          <p className="text-3xl font-bold text-blue-600">{mostUsedLessons.length}</p>
        </div>
      </div>

      {/* Most Used Lessons Chart */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Most Used Lesson Plans</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={mostUsedLessons}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="usage" fill="#10b981" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* TSG Dimensions Pie Chart */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Teaching Strategies Gold Dimensions
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={tsgDimensions}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name} (${value})`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {tsgDimensions.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Weekly Trends Chart */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Weekly Usage Trends</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weeklyTrends}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="lessons"
              stroke="#3b82f6"
              dot={{ fill: '#3b82f6', r: 6 }}
              activeDot={{ r: 8 }}
              name="Lessons Used"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Insights Section */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-6 border border-indigo-200">
        <h3 className="text-xl font-bold text-gray-900 mb-3">Insights</h3>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-indigo-600 font-bold">•</span>
            <span>"Weather Exploration" is your most-used lesson plan with 12 uses.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-600 font-bold">•</span>
            <span>You're focusing heavily on Social & Emotional development in your teaching.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-600 font-bold">•</span>
            <span>Friday is your most active day with 9 lessons used. Weekend usage drops significantly.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-600 font-bold">•</span>
            <span>Consider incorporating more Science & Technology and Creative Arts activities.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
