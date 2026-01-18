'use client';

import { useState } from 'react';
import { Zap, Lightbulb, Loader, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import DailyLessonDisplay from '@/app/components/DailyLessonDisplay';
import { DailyLessonPlan } from '@/lib/types/dailyLessonPlan';

const ageGroups = [
  'Infant (0-18 months)',
  'Toddler (18-36 months)',
  'Preschool (3-5 years)',
  'Kindergarten (5-6 years)',
  'Elementary (6-8 years)',
];

const tsgDimensions = [
  'Social-Emotional',
  'Physical',
  'Language',
  'Cognitive',
  'Literacy',
  'Mathematics',
  'Science and Technology',
  'Social Studies',
  'The Arts',
  'STEAM Activities',
  'Reggio Emilia Activities',
  'Indoor rainy day activities',
  'Outdoor play activities',
];

const randomThemes = [
  'Exploring Water',
  'Garden Friends',
  'Community Helpers',
  'Seasons & Weather',
  'Animal Adventures',
  'Color Discovery',
  'Sound & Music',
  'Family Connections',
  'Nature Walks',
  'Space & Stars',
  'Transportation',
  'Healthy Habits',
  'Five Senses',
  'Story Time Magic',
  'Building & Construction',
  'Growing Plants',
  'Friendship Circle',
  'Outdoor Play',
  'Rainy Day Fun',
  'Holiday Celebrations',
];

// Curriculum alignment handled in DailyLessonDisplay component

export default function DailySpark() {
  const [ageGroup, setAgeGroup] = useState('');
  const [subject, setSubject] = useState('');
  const [theme, setTheme] = useState('');
  const [loading, setLoading] = useState(false);
  const [lessonPlan, setLessonPlan] = useState<DailyLessonPlan | null>(null);

  const handleConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const handleGenerateLesson = async () => {
    if (!ageGroup || !subject) {
      alert('Please select Age Group and Learning Dimension');
      return;
    }

    // Generate random theme if not provided
    const selectedTheme = theme.trim() || randomThemes[Math.floor(Math.random() * randomThemes.length)];

    handleConfetti();
    setLoading(true);
    try {
      // Call the backend API route
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ageGroup,
          subject,
          theme: selectedTheme,
          type: 'daily',
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const result = await response.json();
      
      console.log('API Result:', result);
      
      const lesson = result.lesson as unknown;
      
      // Validate the lesson structure
      if (
        lesson &&
        typeof lesson === 'object' &&
        'title' in lesson &&
        'theme' in lesson &&
        'activities' in lesson
      ) {
        console.log('Validation passed, setting lesson plan');
        setLessonPlan(lesson as DailyLessonPlan);
      } else {
        console.error('Lesson validation failed.');
        throw new Error('Invalid lesson format - missing required fields');
      }
    } catch (error) {
      console.error('Error:', error);
      alert(`Error generating lesson plan: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="relative">
          <Zap className="w-14 h-14 text-yellow-400 animate-pulse drop-shadow-lg" />
          <Sparkles className="w-7 h-7 text-yellow-300 absolute -top-1 -right-1 animate-bounce" />
        </div>
        <h1 className="text-5xl font-black bg-gradient-to-r from-purple-500 via-pink-400 to-rose-400 bg-clip-text text-transparent drop-shadow-sm">
          Daily Spark Generator
        </h1>
      </div>

      {/* Input Section */}
      <div className="bg-gradient-to-br from-purple-100 via-pink-100 to-rose-100 rounded-3xl shadow-xl p-8 space-y-6 border-2 border-purple-200">
        {/* Age Group */}
        <div>
          <label htmlFor="age-group" className="block text-sm font-bold text-purple-900 mb-3">
            🎯 Age Group
          </label>
          <select
            id="age-group"
            value={ageGroup}
            onChange={(e) => setAgeGroup(e.target.value)}
            className="w-full px-4 py-3 bg-white bg-opacity-80 border-2 border-purple-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-800 font-semibold shadow-sm hover:bg-opacity-100 transition-all"
          >
            <option value="">Select age group...</option>
            {ageGroups.map((group) => (
              <option key={group} value={group} className="bg-white">
                {group}
              </option>
            ))}
          </select>
        </div>

        {/* Learning Dimension */}
        <div>
          <label htmlFor="learning-dimension" className="block text-sm font-bold text-purple-900 mb-3">
            📚 Learning Dimension
          </label>
          <select
            id="learning-dimension"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-4 py-3 bg-white bg-opacity-80 border-2 border-purple-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-800 font-semibold shadow-sm hover:bg-opacity-100 transition-all"
          >
            <option value="">Select dimension...</option>
            {tsgDimensions.map((dim) => (
              <option key={dim} value={dim} className="bg-white">
                {dim}
              </option>
            ))}
          </select>
        </div>

        {/* Theme Input */}
        <div>
          <label className="block text-sm font-bold text-purple-900 mb-3">
            ✨ Lesson Theme <span className="text-xs text-purple-600 font-normal">(Optional - Random theme if left blank)</span>
          </label>
          <input
            type="text"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            placeholder="e.g., Weather, Animals, Community... or leave blank for random theme"
            className="w-full px-4 py-3 bg-white bg-opacity-80 border-2 border-purple-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-gray-800 font-semibold placeholder-gray-500 shadow-m hover:bg-opacity-100 transition-all"
          />
        </div>

        {/* Button */}
        <button
          onClick={handleGenerateLesson}
          disabled={loading}
          className="w-full bg-gradient-to-r from-purple-500 via-pink-400 to-rose-400 text-white font-black py-4 px-6 rounded-2xl hover:from-purple-600 hover:via-pink-500 hover:to-rose-500 disabled:opacity-50 flex items-center justify-center gap-3 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105 disabled:hover:scale-100 text-lg uppercase tracking-wide"
        >
          {loading ? (
            <>
              <Loader className="w-6 h-6 animate-spin" />
              Sparking...
            </>
          ) : (
            <>
              <Lightbulb className="w-6 h-6 fill-current" />
              Spark It!
            </>
          )}
        </button>
      </div>

      {/* Lesson Display */}
      {lessonPlan && (
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-yellow-500 animate-pulse" />
            <h2 className="text-3xl font-black bg-gradient-to-r from-yellow-600 to-pink-600 bg-clip-text text-transparent">
              ✨ Your Spark Lesson Plan
            </h2>
          </div>
          <DailyLessonDisplay lesson={lessonPlan} />
        </div>
      )}
    </div>
  );
}
