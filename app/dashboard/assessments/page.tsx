'use client';

import { useState } from 'react';
import { ClipboardList, Loader, Lightbulb, Sparkles, Copy, Check, Upload, X, Image, Video } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import confetti from 'canvas-confetti';

export default function Assessments() {
  const [observationNotes, setObservationNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [rewriteLoading, setRewriteLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [summary, setSummary] = useState('');
  const [mediaFiles, setMediaFiles] = useState<Array<{ file: File; preview: string; type: 'image' | 'video' }>>([]);
  const [savedAssessments, setSavedAssessments] = useState<
    Array<{ notes: string; summary: string; date: string; media?: Array<{ preview: string; type: 'image' | 'video' }> }>
  >([]);

  const handleConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const handleRewrite = async () => {
    if (!observationNotes.trim()) {
      alert('Please enter some observation notes');
      return;
    }

    handleConfetti();
    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          notes: observationNotes,
          type: 'assessment',
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      const newSummary = data.lesson || 'Failed to generate summary';
      setSummary(newSummary);

      // Save assessment
      setSavedAssessments([
        ...savedAssessments,
        {
          notes: observationNotes,
          summary: newSummary,
          date: new Date().toLocaleDateString(),
          media: mediaFiles.map(({ preview, type }) => ({ preview, type })),
        },
      ]);
      setObservationNotes('');
      setMediaFiles([]);
    } catch (error) {
      console.error('Error:', error);
      setSummary('Error generating summary. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRewriteNotes = async () => {
    if (!observationNotes.trim()) {
      alert('Please enter some observation notes to rewrite');
      return;
    }

    setRewriteLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          notes: observationNotes,
          type: 'assessment-rewrite',
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      const rewrittenNotes = data.lesson || 'Failed to rewrite notes';
      setObservationNotes(rewrittenNotes);
    } catch (error) {
      console.error('Error:', error);
      alert('Error rewriting notes. Please try again.');
    } finally {
      setRewriteLoading(false);
    }
  };

  const handleCopyNotes = () => {
    navigator.clipboard.writeText(observationNotes);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const isImage = file.type.startsWith('image/');
        const isVideo = file.type.startsWith('video/');
        if (isImage || isVideo) {
          const reader = new FileReader();
          reader.onload = (event) => {
            setMediaFiles((prev) => [
              ...prev,
              {
                file,
                preview: event.target?.result as string,
                type: isImage ? 'image' : 'video',
              },
            ]);
          };
          reader.readAsDataURL(file);
        }
      });
    }
  };

  const removeMedia = (index: number) => {
    setMediaFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="relative">
          <ClipboardList className="w-14 h-14 text-teal-500 animate-pulse drop-shadow-lg" />
          <Sparkles className="w-7 h-7 text-cyan-400 absolute -top-1 -right-1 animate-bounce" />
        </div>
        <h1 className="text-5xl font-black bg-gradient-to-r from-teal-500 via-cyan-400 to-blue-400 bg-clip-text text-transparent drop-shadow-sm">
          Observations & Assessments
        </h1>
      </div>

      {/* Input Section */}
      <div className="bg-gradient-to-br from-teal-100 via-cyan-100 to-blue-100 rounded-3xl shadow-xl p-8 space-y-6 border-2 border-teal-200">
        {/* Observation Notes Textarea */}
        <div>
          <label className="block text-sm font-bold text-teal-900 mb-3">
            📝 Observation Notes
          </label>
          <textarea
            value={observationNotes}
            onChange={(e) => setObservationNotes(e.target.value)}
            placeholder="Record your observations about the children's learning, behavior, and development..."
            className="w-full h-32 px-4 py-3 bg-white bg-opacity-80 border-2 border-teal-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-gray-800 font-medium placeholder-gray-500 shadow-sm hover:bg-opacity-100 transition-all resize-none"
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={handleRewriteNotes}
              disabled={rewriteLoading}
              className="px-4 py-2 bg-teal-200 text-teal-900 font-semibold rounded-lg hover:bg-teal-300 disabled:opacity-50 transition-colors text-sm flex items-center gap-2"
            >
              {rewriteLoading ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Rewriting...
                </>
              ) : (
                <>
                  ✏️ Rewrite Notes
                </>
              )}
            </button>
            <button
              onClick={handleCopyNotes}
              disabled={!observationNotes.trim()}
              className="px-4 py-2 bg-green-200 text-green-900 font-semibold rounded-lg hover:bg-green-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm flex items-center gap-2"
              title="Copy notes to clipboard for Smart Teach"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Notes
                </>
              )}
            </button>
          </div>
        </div>

        {/* Media Upload Section */}
        <div>
          <label className="block text-sm font-bold text-teal-900 mb-3">
            📸 📹 Upload Media (Pictures & Videos)
          </label>
          <div className="border-2 border-dashed border-teal-400 rounded-2xl p-6 bg-white bg-opacity-50 hover:bg-opacity-75 transition-all">
            <input
              type="file"
              multiple
              accept="image/*,video/*"
              onChange={handleMediaUpload}
              className="hidden"
              id="media-upload"
            />
            <label
              htmlFor="media-upload"
              className="flex flex-col items-center cursor-pointer gap-2"
            >
              <Upload className="w-8 h-8 text-teal-500" />
              <span className="font-semibold text-teal-900">Click to upload or drag and drop</span>
              <span className="text-xs text-teal-700">PNG, JPG, MP4, MOV, etc.</span>
            </label>
          </div>
          {/* Media Preview */}
          {mediaFiles.length > 0 && (
            <div className="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {mediaFiles.map((media, index) => (
                <div key={index} className="relative group rounded-lg overflow-hidden border-2 border-teal-300 bg-white shadow-md">
                  {media.type === 'image' ? (
                    <img
                      src={media.preview}
                      alt={`Upload ${index + 1}`}
                      className="w-full h-24 object-cover"
                    />
                  ) : (
                    <video
                      src={media.preview}
                      className="w-full h-24 object-cover bg-black"
                    />
                  )}
                  <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    {media.type === 'image' ? (
                      <Image className="w-6 h-6 text-white" />
                    ) : (
                      <Video className="w-6 h-6 text-white" />
                    )}
                  </div>
                  <button
                    onClick={() => removeMedia(index)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Remove media"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Button */}
        <button
          onClick={handleRewrite}
          disabled={loading}
          className="w-full bg-gradient-to-r from-teal-500 via-cyan-400 to-blue-400 text-white font-black py-4 px-6 rounded-2xl hover:from-teal-600 hover:via-cyan-500 hover:to-blue-500 disabled:opacity-50 flex items-center justify-center gap-3 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105 disabled:hover:scale-100 text-lg uppercase tracking-wide"
        >
          {loading ? (
            <>
              <Loader className="w-6 h-6 animate-spin" />
              Sparking...
            </>
          ) : (
            <>
              <Lightbulb className="w-6 h-6 fill-current" />
              Spark It Summary!
            </>
          )}
        </button>
      </div>

      {/* Summary Display */}
      {summary && (
        <div className="bg-white rounded-2xl p-8 border-2 border-purple-200 shadow-lg overflow-x-auto">
          <style>{`
            .prose-content h1 { color: #003366; font-weight: 900; font-size: 2rem; margin-bottom: 1rem; }
            .prose-content h2 { color: #003366; font-weight: 800; font-size: 1.5rem; margin-top: 1.5rem; margin-bottom: 0.75rem; }
            .prose-content h3 { color: #003366; font-weight: 700; font-size: 1.25rem; margin-top: 1rem; margin-bottom: 0.5rem; }
            .prose-content p { color: #003366; font-size: 1rem; line-height: 1.6; margin-bottom: 1rem; }
            .prose-content strong { color: #003366; font-weight: 600; }
            .prose-content ul { color: #003366; margin-left: 1.5rem; }
            .prose-content li { color: #003366; margin-bottom: 0.5rem; }
          `}</style>
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-purple-500 animate-pulse" />
            <h2 className="text-3xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              ✨ Assessment Summary
            </h2>
          </div>
          <div className="prose-content">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {summary}
            </ReactMarkdown>
          </div>
        </div>
      )}

      {/* Saved Assessments */}
      {savedAssessments.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-2xl font-black text-teal-900 flex items-center gap-2">
            📚 Saved Assessments
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {savedAssessments.map((assessment, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 border-2 border-purple-200 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-black text-purple-900">Assessment #{index + 1}</h4>
                  <span className="text-xs font-semibold text-purple-600">{assessment.date}</span>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-bold text-purple-800 mb-1 uppercase">Notes:</p>
                    <p className="text-sm text-gray-800 line-clamp-3">{assessment.notes}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-purple-800 mb-1 uppercase">Summary:</p>
                    <div className="text-sm text-gray-800 line-clamp-3 prose-content prose-sm">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {assessment.summary}
                      </ReactMarkdown>
                    </div>
                  </div>
                  {assessment.media && assessment.media.length > 0 && (
                    <div>
                      <p className="text-xs font-bold text-purple-800 mb-2 uppercase">Media Attachments:</p>
                      <div className="flex gap-2 flex-wrap">
                        {assessment.media.map((med, idx) => (
                          <div key={idx} className="relative w-12 h-12 rounded-lg overflow-hidden border border-purple-300 bg-white shadow">
                            {med.type === 'image' ? (
                              <img src={med.preview} alt={`Media ${idx}`} className="w-full h-full object-cover" />
                            ) : (
                              <video src={med.preview} className="w-full h-full object-cover bg-black" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
