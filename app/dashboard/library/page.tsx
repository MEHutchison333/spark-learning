'use client';

import { useState, useEffect } from 'react';
import { Library, Trash2, Search, Download, Printer } from 'lucide-react';

interface SavedLesson {
  id: string;
  title: string;
  ageGroup: string;
  subject: string;
  theme: string;
  type: 'daily' | 'weekly';
  content: string;
  savedDate: string;
}

interface SavedObservation {
  id: string;
  childName: string;
  date: string;
  observation: string;
  savedDate: string;
}

export default function MyLibrary() {
  const [lessons, setLessons] = useState<SavedLesson[]>([]);
  const [observations, setObservations] = useState<SavedObservation[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'daily' | 'weekly'>('all');
  const [filteredLessons, setFilteredLessons] = useState<SavedLesson[]>([]);
  const [activeTab, setActiveTab] = useState<'lessons' | 'observations'>('lessons');

  // Load saved lessons from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('savedLessons');
    if (saved) {
      setLessons(JSON.parse(saved));
    }
    
    const savedObs = localStorage.getItem('savedObservations');
    if (savedObs) {
      setObservations(JSON.parse(savedObs));
    }
  }, []);

  // Filter lessons based on search and type
  useEffect(() => {
    let filtered = lessons.filter((lesson) => {
      const matchesSearch =
        lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lesson.theme.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lesson.subject.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType = filterType === 'all' || lesson.type === filterType;

      return matchesSearch && matchesType;
    });

    setFilteredLessons(filtered);
  }, [searchTerm, filterType, lessons]);

  const handleDeleteLesson = (id: string) => {
    const updated = lessons.filter((lesson) => lesson.id !== id);
    setLessons(updated);
    localStorage.setItem('savedLessons', JSON.stringify(updated));
  };

  const handleDeleteObservation = (id: string) => {
    const updated = observations.filter((obs) => obs.id !== id);
    setObservations(updated);
    localStorage.setItem('savedObservations', JSON.stringify(updated));
  };

  const handlePrintLesson = (lesson: SavedLesson) => {
    const printWindow = window.open('', '', 'height=600,width=800');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>${lesson.title}</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              h1 { color: #333; }
              .section { margin: 20px 0; }
              .label { font-weight: bold; color: #666; font-size: 12px; }
              .value { color: #333; margin-bottom: 10px; }
              .badge { display: inline-block; padding: 5px 10px; margin-right: 10px; background: #e3f2fd; color: #1976d2; border-radius: 20px; font-size: 12px; }
            </style>
          </head>
          <body>
            <h1>${lesson.title}</h1>
            <div class="badge">${lesson.ageGroup}</div>
            <div class="badge">${lesson.type === 'daily' ? 'Daily' : 'Weekly'}</div>
            
            <div class="section">
              <div class="label">SUBJECT</div>
              <div class="value">${lesson.subject}</div>
            </div>
            
            <div class="section">
              <div class="label">THEME</div>
              <div class="value">${lesson.theme}</div>
            </div>
            
            <div class="section">
              <div class="label">CONTENT</div>
              <div class="value">${lesson.content.replace(/\n/g, '<br>')}</div>
            </div>
            
            <div class="section">
              <div class="label">SAVED DATE</div>
              <div class="value">${lesson.savedDate}</div>
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const handleDownloadLesson = (lesson: SavedLesson) => {
    const content = `Lesson: ${lesson.title}\nAge Group: ${lesson.ageGroup}\nSubject: ${lesson.subject}\nTheme: ${lesson.theme}\nType: ${lesson.type}\nSaved Date: ${lesson.savedDate}\n\n${lesson.content}`;
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', `${lesson.title.replace(/\s+/g, '_')}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleAddLesson = (
    title: string,
    ageGroup: string,
    subject: string,
    theme: string,
    type: 'daily' | 'weekly',
    content: string
  ) => {
    const newLesson: SavedLesson = {
      id: Date.now().toString(),
      title,
      ageGroup,
      subject,
      theme,
      type,
      content,
      savedDate: new Date().toLocaleDateString(),
    };

    const updated = [newLesson, ...lessons];
    setLessons(updated);
    localStorage.setItem('savedLessons', JSON.stringify(updated));
  };

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold text-gray-900 flex items-center gap-3">
        <Library className="w-10 h-10 text-blue-500" />
        My Library
      </h1>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-gray-300">
        <button
          onClick={() => setActiveTab('lessons')}
          className={`px-6 py-3 font-semibold transition-all ${
            activeTab === 'lessons'
              ? 'border-b-2 border-blue-600 text-blue-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Lesson Plans
        </button>
        <button
          onClick={() => setActiveTab('observations')}
          className={`px-6 py-3 font-semibold transition-all ${
            activeTab === 'observations'
              ? 'border-b-2 border-blue-600 text-blue-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Observations
        </button>
      </div>

      {/* Lessons Tab */}
      {activeTab === 'lessons' && (
        <>
      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
        <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-4 py-2">
          <Search className="w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search by theme, subject, or title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-gray-100 outline-none text-gray-700"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              filterType === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All Lessons
          </button>
          <button
            onClick={() => setFilterType('daily')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              filterType === 'daily'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Daily Plans
          </button>
          <button
            onClick={() => setFilterType('weekly')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              filterType === 'weekly'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Weekly Plans
          </button>
        </div>
      </div>

      {/* Info Message */}
      {lessons.length === 0 && (
        <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
          <p className="text-blue-900">
            You haven't saved any lessons yet. Generate lessons from the Daily Spark or Weekly Spark
            generators and save them here!
          </p>
        </div>
      )}

      {/* Lessons Grid */}
      {filteredLessons.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredLessons.map((lesson) => (
            <div key={lesson.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{lesson.title}</h3>
                  <div className="flex gap-2 mt-2">
                    <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">
                      {lesson.ageGroup}
                    </span>
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                      {lesson.type === 'daily' ? '📅 Daily' : '📖 Weekly'}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteLesson(lesson.id)}
                  className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-500 font-semibold">SUBJECT</p>
                  <p className="text-sm text-gray-700">{lesson.subject}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-semibold">THEME</p>
                  <p className="text-sm text-gray-700">{lesson.theme}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-semibold">CONTENT PREVIEW</p>
                  <p className="text-sm text-gray-700 line-clamp-3">{lesson.content}</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center">
                <p className="text-xs text-gray-500">Saved: {lesson.savedDate}</p>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handlePrintLesson(lesson)}
                    className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors"
                    title="Print lesson"
                  >
                    <Printer className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDownloadLesson(lesson)}
                    className="p-2 hover:bg-green-50 text-green-600 rounded-lg transition-colors"
                    title="Save to device"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-semibold rounded hover:bg-blue-200 transition-colors">
                    View Full
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* No Results Message */}
      {lessons.length > 0 && filteredLessons.length === 0 && (
        <div className="bg-yellow-50 rounded-lg p-6 border border-yellow-200">
          <p className="text-yellow-900">No lessons match your search criteria. Try adjusting your filters.</p>
        </div>
      )}
        </>
      )}

      {/* Observations Tab */}
      {activeTab === 'observations' && (
        <div className="space-y-6">
          {observations.length === 0 ? (
            <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
              <p className="text-blue-900">
                You haven't saved any observations yet. Start documenting observations about children's learning and development!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {observations.map((obs) => (
                <div key={obs.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{obs.childName}</h3>
                      <p className="text-sm text-gray-500 mt-1">Observation Date: {obs.date}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteObservation(obs.id)}
                      className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-500 font-semibold">OBSERVATION</p>
                      <p className="text-sm text-gray-700 line-clamp-4">{obs.observation}</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center">
                    <p className="text-xs text-gray-500">Saved: {obs.savedDate}</p>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          const printWindow = window.open('', '', 'height=600,width=800');
                          if (printWindow) {
                            printWindow.document.write(`
                              <html>
                                <head>
                                  <title>Observation - ${obs.childName}</title>
                                  <style>
                                    body { font-family: Arial, sans-serif; margin: 20px; }
                                    h1 { color: #333; }
                                    .section { margin: 20px 0; }
                                    .label { font-weight: bold; color: #666; font-size: 12px; }
                                    .value { color: #333; margin-bottom: 10px; }
                                  </style>
                                </head>
                                <body>
                                  <h1>Observation - ${obs.childName}</h1>
                                  
                                  <div class="section">
                                    <div class="label">OBSERVATION DATE</div>
                                    <div class="value">${obs.date}</div>
                                  </div>
                                  
                                  <div class="section">
                                    <div class="label">OBSERVATION</div>
                                    <div class="value">${obs.observation.replace(/\n/g, '<br>')}</div>
                                  </div>
                                  
                                  <div class="section">
                                    <div class="label">SAVED DATE</div>
                                    <div class="value">${obs.savedDate}</div>
                                  </div>
                                </body>
                              </html>
                            `);
                            printWindow.document.close();
                            printWindow.print();
                          }
                        }}
                        className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors"
                        title="Print observation"
                      >
                        <Printer className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => {
                          const content = `Observation: ${obs.childName}\nDate: ${obs.date}\n\n${obs.observation}`;
                          const element = document.createElement('a');
                          element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
                          element.setAttribute('download', `Observation_${obs.childName.replace(/\s+/g, '_')}_${obs.date}.txt`);
                          element.style.display = 'none';
                          document.body.appendChild(element);
                          element.click();
                          document.body.removeChild(element);
                        }}
                        className="p-2 hover:bg-green-50 text-green-600 rounded-lg transition-colors"
                        title="Save to device"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-semibold rounded hover:bg-blue-200 transition-colors">
                        View Full
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
