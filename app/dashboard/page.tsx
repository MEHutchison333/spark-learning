'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Zap, BookOpen, ClipboardList, Library, BarChart3 } from 'lucide-react';

export default function DashboardHome() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-5xl font-bold text-gray-900 mb-2">Welcome to Spark Learning</h1>
        <p className="text-xl text-gray-600">
          Ignite creative, developmentally-appropriate lesson plans tailored to your classroom.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-sm font-semibold mb-1">Total Lessons</p>
          <p className="text-3xl font-bold text-purple-600">47</p>
          <p className="text-xs text-gray-500 mt-2">Generated this month</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-sm font-semibold mb-1">Saved Plans</p>
          <p className="text-3xl font-bold text-blue-600">12</p>
          <p className="text-xs text-gray-500 mt-2">In your library</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-sm font-semibold mb-1">Assessments</p>
          <p className="text-3xl font-bold text-teal-600">8</p>
          <p className="text-xs text-gray-500 mt-2">Completed observations</p>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Link href="/dashboard/daily">
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg shadow-md p-8 hover:shadow-lg transition-all cursor-pointer border border-purple-200">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-8 h-8 text-purple-600" />
              <h3 className="text-2xl font-bold text-purple-900">Daily Spark Generator</h3>
            </div>
            <p className="text-purple-800 mb-4">
              Create engaging, developmentally-appropriate lessons for a single day. Choose age group,
              subject, and theme to generate aligned learning activities.
            </p>
            <div className="flex items-center text-purple-600 font-semibold">
              Get Started →
            </div>
          </div>
        </Link>

        <Link href="/dashboard/weekly">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg shadow-md p-8 hover:shadow-lg transition-all cursor-pointer border border-blue-200">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="w-8 h-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-blue-900">Weekly Spark Generator</h3>
            </div>
            <p className="text-blue-800 mb-4">
              Plan your entire week with cohesive, integrated learning experiences. Includes STEAM
              and Reggio Emilia-inspired activities aligned to curriculum standards.
            </p>
            <div className="flex items-center text-blue-600 font-semibold">
              Get Started →
            </div>
          </div>
        </Link>

        <Link href="/dashboard/assessments">
          <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-lg shadow-md p-8 hover:shadow-lg transition-all cursor-pointer border border-teal-200">
            <div className="flex items-center gap-3 mb-4">
              <ClipboardList className="w-8 h-8 text-teal-600" />
              <h3 className="text-2xl font-bold text-teal-900">Assessments</h3>
            </div>
            <p className="text-teal-800 mb-4">
              Record and analyze observation notes. Use AI to rewrite and summarize observations for
              meaningful assessment documentation.
            </p>
            <div className="flex items-center text-teal-600 font-semibold">
              Get Started →
            </div>
          </div>
        </Link>

        <Link href="/dashboard/library">
          <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-lg shadow-md p-8 hover:shadow-lg transition-all cursor-pointer border border-cyan-200">
            <div className="flex items-center gap-3 mb-4">
              <Library className="w-8 h-8 text-cyan-600" />
              <h3 className="text-2xl font-bold text-cyan-900">My Library</h3>
            </div>
            <p className="text-cyan-800 mb-4">
              Build your personal collection of lesson plans and assessments. Search, filter, and
              organize your best teaching materials.
            </p>
            <div className="flex items-center text-cyan-600 font-semibold">
              Browse →
            </div>
          </div>
        </Link>

        <Link href="/dashboard/analytics">
          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg shadow-md p-8 hover:shadow-lg transition-all cursor-pointer border border-indigo-200 lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <BarChart3 className="w-8 h-8 text-indigo-600" />
              <h3 className="text-2xl font-bold text-indigo-900">Analytics</h3>
            </div>
            <p className="text-indigo-800 mb-4">
              Visualize your teaching patterns. Track most-used lesson plans and monitor your focus
              across Teaching Strategies Gold dimensions.
            </p>
            <div className="flex items-center text-indigo-600 font-semibold">
              View Insights →
            </div>
          </div>
        </Link>
      </div>

      {/* Getting Started Tips */}
      <div className="bg-amber-50 rounded-lg p-6 border border-amber-200">
        <h3 className="text-lg font-bold text-amber-900 mb-3">Quick Tips</h3>
        <ul className="space-y-2 text-amber-900">
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">→</span>
            <span>
              Start with the <strong>Daily Spark Generator</strong> to quickly create a lesson for
              today
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">→</span>
            <span>Save your favorite lessons to build your personal library over time</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">→</span>
            <span>Record observations in Assessments to create rich documentation of learning</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">→</span>
            <span>
              Use Analytics to identify patterns and ensure balance across curriculum dimensions
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
