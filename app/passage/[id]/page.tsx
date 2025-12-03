'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import WordDefinition from '@/components/WordDefinition';
import ListeningControls from '@/components/ListeningControls';
import Quiz from '@/components/Quiz';
import Writing from '@/components/Writing';

interface Passage {
  id: string;
  title: string;
  content: string;
  topic: string;
  difficulty: string;
  word_count: number;
}

export default function PassagePage() {
  const params = useParams();
  const [passage, setPassage] = useState<Passage | null>(null);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPassage() {
      try {
        const response = await fetch(`/api/passages/${params.id}`);
        if (!response.ok) throw new Error('Failed to fetch passage');
        const data = await response.json();
        setPassage(data);
      } catch (error) {
        console.error('Error fetching passage:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchPassage();
  }, [params.id]);

  const handleWordClick = (word: string) => {
    // Clean the word (remove punctuation)
    const cleanWord = word.replace(/[.,!?;:()]/g, '').toLowerCase();
    if (cleanWord.length > 2) {
      setSelectedWord(cleanWord);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading passage...</p>
        </div>
      </div>
    );
  }

  if (!passage) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-xl text-gray-600">Passage not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Passage Header */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {passage.title}
                  </h1>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full">
                      {passage.difficulty}
                    </span>
                    <span>📚 {passage.topic}</span>
                    <span>📝 {passage.word_count} words</span>
                  </div>
                </div>
              </div>

              {/* Listening Controls */}
              <ListeningControls text={passage.content} />
            </div>

            {/* Passage Content */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div
                className="prose max-w-none text-lg leading-relaxed cursor-pointer select-text"
                onClick={(e) => {
                  const target = e.target as HTMLElement;
                  if (target.textContent) {
                    const word = target.textContent.trim();
                    handleWordClick(word);
                  }
                }}
              >
                {passage.content.split(/\n+/).map((paragraph, idx) => (
                  <p key={idx} className="mb-4">
                    {paragraph.split(' ').map((word, wordIdx) => (
                      <span
                        key={wordIdx}
                        className="hover:bg-yellow-100 transition-colors px-0.5 cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleWordClick(word);
                        }}
                      >
                        {word}{' '}
                      </span>
                    ))}
                  </p>
                ))}
              </div>
            </div>

            {/* Quiz Section */}
            <Quiz passageId={passage.id} />

            {/* Writing Section */}
            <Writing passageId={passage.id} passageTitle={passage.title} />
          </div>

          {/* Sidebar - Word Definition */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <WordDefinition
                word={selectedWord}
                passageId={passage.id}
                onClose={() => setSelectedWord(null)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
