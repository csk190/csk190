'use client';

import { useEffect, useState } from 'react';

interface WordDefinitionProps {
  word: string | null;
  passageId: string;
  onClose: () => void;
}

interface WordData {
  word: string;
  definition: string;
  partOfSpeech: string;
  exampleSentence: string;
}

export default function WordDefinition({ word, passageId, onClose }: WordDefinitionProps) {
  const [wordData, setWordData] = useState<WordData | null>(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!word) {
      setWordData(null);
      setSaved(false);
      return;
    }

    async function fetchDefinition() {
      setLoading(true);
      try {
        const response = await fetch('/api/word-definition', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ word }),
        });

        if (!response.ok) throw new Error('Failed to fetch definition');

        const data = await response.json();
        setWordData(data);
      } catch (error) {
        console.error('Error fetching definition:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchDefinition();
  }, [word]);

  const handleSave = async () => {
    if (!wordData) return;

    try {
      const response = await fetch('/api/save-word', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          passageId,
          word: wordData.word,
          definition: wordData.definition,
          partOfSpeech: wordData.partOfSpeech,
          exampleSentence: wordData.exampleSentence,
        }),
      });

      if (!response.ok) throw new Error('Failed to save word');

      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error('Error saving word:', error);
      alert('Failed to save word');
    }
  };

  if (!word) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">📚 Vocabulary</h2>
        <p className="text-gray-600 text-center py-8">
          Click on any word in the passage to see its definition
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">📚 Vocabulary</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          ✕
        </button>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-2"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      ) : wordData ? (
        <div className="space-y-4">
          <div>
            <h3 className="text-2xl font-bold text-indigo-600 mb-1">
              {wordData.word}
            </h3>
            <p className="text-sm text-gray-500 italic">{wordData.partOfSpeech}</p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-700 mb-1">Definition</h4>
            <p className="text-gray-800">{wordData.definition}</p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-700 mb-1">Example</h4>
            <p className="text-gray-800 italic">&quot;{wordData.exampleSentence}&quot;</p>
          </div>

          <button
            onClick={handleSave}
            className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
              saved
                ? 'bg-green-600 text-white'
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {saved ? '✓ Saved!' : '💾 Save to Vocabulary'}
          </button>
        </div>
      ) : null}
    </div>
  );
}
