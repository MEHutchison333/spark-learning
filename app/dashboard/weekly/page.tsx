'use client';

import { useState } from 'react';
import { BookOpen, Lightbulb, Loader, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import WeeklyLessonDisplay from '@/app/components/WeeklyLessonDisplay';
import { WeeklyLessonPlan } from '@/lib/types/lessonPlan';

const ageGroups = [
  'Infant (0-18 months)',
  'Toddler (18-36 months)',
  'Preschool (3-5 years)',
  'Kindergarten (5-6 years)',
  'Elementary (6-8 years)',
];

const subjects = [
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

export default function WeeklySpark() {
  const [ageGroup, setAgeGroup] = useState('');
  const [subject, setSubject] = useState('');
  const [theme, setTheme] = useState('');
  const [loading, setLoading] = useState(false);
  const [lessonPlan, setLessonPlan] = useState<WeeklyLessonPlan | null>(null);

  const handleConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
    });
  };

  const handleGenerateLessons = async () => {
    if (!ageGroup || !subject) {
      alert('Please select Age Group and Learning Dimension');
      return;
    }

    // Generate random theme if not provided
    const selectedTheme = theme.trim() || randomThemes[Math.floor(Math.random() * randomThemes.length)];

    handleConfetti();
    setLoading(true);
    try {
      // Call the backend API route instead of client-side geminiService
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ageGroup,
          subject,
          theme: selectedTheme,
          type: 'weekly',
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const result = await response.json();
      
      console.log('Full API Result:', result);
      console.log('Lesson type:', typeof result.lesson);
      console.log('Lesson value sample:', JSON.stringify(result.lesson).substring(0, 200));
      
      const lesson = result.lesson as unknown;
      
      console.log('Lesson after extraction:', lesson);
      console.log('Lesson is object?', typeof lesson === 'object');
      
      // Validate the lesson structure
      if (
        lesson &&
        typeof lesson === 'object' &&
        'title' in lesson &&
        'theme' in lesson &&
        'activities' in lesson
      ) {
        console.log('Validation passed, setting lesson plan');
        setLessonPlan(lesson as WeeklyLessonPlan);
      } else {
        console.error('Lesson validation failed.');
        console.error('Lesson keys:', Object.keys(lesson as object));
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
          <BookOpen className="w-14 h-14 text-blue-400 animate-pulse drop-shadow-lg" />
          <Sparkles className="w-7 h-7 text-cyan-300 absolute -top-1 -right-1 animate-bounce" />
        </div>
        <h1 className="text-5xl font-black bg-gradient-to-r from-blue-500 via-cyan-400 to-teal-400 bg-clip-text text-transparent drop-shadow-sm">
          Weekly Spark Generator
        </h1>
      </div>

      {/* Input Section */}
      <div className="bg-gradient-to-br from-blue-100 via-cyan-100 to-teal-100 rounded-3xl shadow-xl p-8 space-y-6 border-2 border-blue-200">
        {/* Age Group */}
        <div>
          <label htmlFor="age-group" className="block text-sm font-bold text-blue-900 mb-3">
            🎯 Age Group
          </label>
          <select
            id="age-group"
            value={ageGroup}
            onChange={(e) => setAgeGroup(e.target.value)}
            className="w-full px-4 py-3 bg-white bg-opacity-80 border-2 border-blue-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800 font-semibold shadow-sm hover:bg-opacity-100 transition-all"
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
          <label htmlFor="learning-dimension" className="block text-sm font-bold text-blue-900 mb-3">
            📚 Learning Dimension
          </label>
          <select
            id="learning-dimension"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-4 py-3 bg-white bg-opacity-80 border-2 border-blue-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800 font-semibold shadow-sm hover:bg-opacity-100 transition-all"
          >
            <option value="">Select dimension...</option>
            {subjects.map((subj) => (
              <option key={subj} value={subj} className="bg-white">
                {subj}
              </option>
            ))}
          </select>
        </div>

        {/* Theme Input */}
        <div>
          <label className="block text-sm font-bold text-blue-900 mb-3">
            ✨ Weekly Theme <span className="text-xs text-blue-600 font-normal">(Optional - Random theme if left blank)</span>
          </label>
          <input
            type="text"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            placeholder="e.g., Exploring Water, Garden Friends, Community Helpers... or leave blank for random theme"
            className="w-full px-4 py-3 bg-white bg-opacity-80 border-2 border-blue-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800 font-semibold placeholder-gray-500 shadow-sm hover:bg-opacity-100 transition-all"
          />
        </div>

        {/* 
        {/* Button */}
        <button
          onClick={handleGenerateLessons}
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-500 via-cyan-400 to-teal-400 text-white font-black py-4 px-6 rounded-2xl hover:from-blue-600 hover:via-cyan-500 hover:to-teal-500 disabled:opacity-50 flex items-center justify-center gap-3 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105 disabled:hover:scale-100 text-lg uppercase tracking-wide"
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

      {/* Lessons Display */}
      {lessonPlan && (
        <div className="space-y-6">
          <WeeklyLessonDisplay lesson={lessonPlan} />
        </div>
      )}
    </div>
  );
}
