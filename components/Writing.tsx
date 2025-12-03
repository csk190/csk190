'use client';

import { useState } from 'react';

interface WritingProps {
  passageId: string;
  passageTitle: string;
}

interface Feedback {
  grammarCorrections: string[];
  structureSuggestions: string[];
  vocabularySuggestions: string[];
  encouragement: string;
}

export default function Writing({ passageId, passageTitle }: WritingProps) {
  const [content, setContent] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!content.trim()) {
      alert('Please write something before submitting');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/writing-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          passageId,
          content: content.trim(),
        }),
      });

      if (!response.ok) throw new Error('Failed to get feedback');

      const data = await response.json();
      setFeedback(data.feedback);
    } catch (error) {
      console.error('Error getting feedback:', error);
      alert('Failed to get feedback');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setContent('');
    setFeedback(null);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">✍️ Writing Practice</h2>

      <p className="text-gray-600 mb-4">
        Write a short reflection about what you learned from &quot;{passageTitle}&quot;
      </p>

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write your thoughts here... (3-5 sentences minimum)"
        rows={8}
        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
        disabled={loading || !!feedback}
      />

      <div className="mt-4 flex gap-2">
        {!feedback ? (
          <button
            onClick={handleSubmit}
            disabled={loading || !content.trim()}
            className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Getting Feedback...' : '📤 Submit for Feedback'}
          </button>
        ) : (
          <button
            onClick={handleReset}
            className="px-6 py-2 bg-gray-600 text-white font-semibold rounded-md hover:bg-gray-700 transition-colors"
          >
            ✏️ Write Again
          </button>
        )}
        <span className="text-sm text-gray-500 self-center">
          {content.split(/\s+/).filter((w) => w.length > 0).length} words
        </span>
      </div>

      {feedback && (
        <div className="mt-6 space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="font-semibold text-green-900 mb-2">💚 Encouragement</h3>
            <p className="text-green-800">{feedback.encouragement}</p>
          </div>

          {feedback.grammarCorrections.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">📝 Grammar</h3>
              <ul className="list-disc list-inside space-y-1 text-blue-800">
                {feedback.grammarCorrections.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {feedback.structureSuggestions.length > 0 && (
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <h3 className="font-semibold text-purple-900 mb-2">🏗️ Structure</h3>
              <ul className="list-disc list-inside space-y-1 text-purple-800">
                {feedback.structureSuggestions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {feedback.vocabularySuggestions.length > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h3 className="font-semibold text-yellow-900 mb-2">📚 Vocabulary</h3>
              <ul className="list-disc list-inside space-y-1 text-yellow-800">
                {feedback.vocabularySuggestions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
