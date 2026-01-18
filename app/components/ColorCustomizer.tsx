'use client';

import { useState } from 'react';
import { X, Palette } from 'lucide-react';
import { useTheme } from '@/app/context/ThemeContext';
import type { ColorTheme } from '@/app/context/ThemeContext';

const colorOptions: Array<{ name: ColorTheme; label: string; bg: string }> = [
  { name: 'purple', label: 'Purple', bg: 'bg-purple-500' },
  { name: 'blue', label: 'Blue', bg: 'bg-blue-500' },
  { name: 'indigo', label: 'Indigo', bg: 'bg-indigo-500' },
  { name: 'pink', label: 'Pink', bg: 'bg-pink-500' },
  { name: 'teal', label: 'Teal', bg: 'bg-teal-500' },
];

export function ColorCustomizer() {
  const [showModal, setShowModal] = useState(false);
  const { primaryColor, setPrimaryColor } = useTheme();

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
        title="Customize theme color"
      >
        <Palette className="w-5 h-5 text-gray-700" />
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-2xl p-6 max-w-sm w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Theme Color</h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>

            <p className="text-gray-600 mb-4">Choose your preferred app theme color:</p>

            <div className="grid grid-cols-5 gap-3 mb-6">
              {colorOptions.map((option) => (
                <button
                  key={option.name}
                  onClick={() => {
                    setPrimaryColor(option.name);
                    setShowModal(false);
                  }}
                  className={`w-full aspect-square rounded-lg transition-all transform ${
                    option.bg
                  } hover:scale-110 ${
                    primaryColor === option.name
                      ? 'ring-4 ring-offset-2 ring-gray-400'
                      : 'hover:shadow-lg'
                  }`}
                  title={option.label}
                />
              ))}
            </div>

            <div className="bg-gray-100 rounded-lg p-3">
              <p className="text-sm text-gray-700">
                Current theme: <strong className="capitalize">{primaryColor}</strong>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
