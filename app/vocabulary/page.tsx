'use client';

import { useEffect, useState } from 'react';

interface Word {
  id: string;
  word: string;
  definition: string;
  part_of_speech: string;
  example_sentence: string;
  mastery_count: number;
}

type Mode = 'menu' | 'flashcard' | 'challenge';

export default function VocabularyPage() {
  const [words, setWords] = useState<Word[]>([]);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<Mode>('menu');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [challengeScore, setChallengeScore] = useState(0);

  useEffect(() => {
    fetchWords();
  }, []);

  const fetchWords = async () => {
    try {
      const response = await fetch('/api/vocabulary');
      if (!response.ok) throw new Error('Failed to fetch words');
      const data = await response.json();
      setWords(data);
    } catch (error) {
      console.error('Error fetching words:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMastery = async (wordId: string, mastered: boolean) => {
    try {
      const response = await fetch('/api/vocabulary/mastery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wordId, mastered }),
      });

      if (!response.ok) throw new Error('Failed to update mastery');

      // Refresh words
      fetchWords();

      // Move to next word
      if (currentIndex < words.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setMode('menu');
        setCurrentIndex(0);
      }
      setShowAnswer(false);
    } catch (error) {
      console.error('Error updating mastery:', error);
    }
  };

  const handleChallengeSubmit = () => {
    const currentWord = words[currentIndex];
    const isCorrect = userAnswer.toLowerCase().trim() === currentWord.word.toLowerCase();

    if (isCorrect) {
      setChallengeScore(challengeScore + 1);
      handleMastery(currentWord.id, true);
    } else {
      alert(`Incorrect! The answer was: ${currentWord.word}`);
      handleMastery(currentWord.id, false);
    }

    setUserAnswer('');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading vocabulary...</p>
        </div>
      </div>
    );
  }

  if (words.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center max-w-md mx-auto p-8">
          <p className="text-xl text-gray-600 mb-4">No words saved yet!</p>
          <p className="text-gray-500 mb-6">
            Start reading passages and click on words to save them to your vocabulary.
          </p>
          <a
            href="/reading"
            className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
          >
            📖 Start Reading
          </a>
        </div>
      </div>
    );
  }

  if (mode === 'menu') {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h1 className="text-3xl font-bold text-indigo-600 mb-6">
              📚 Vocabulary Review
            </h1>

            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mb-6">
              <p className="text-indigo-900 font-semibold">
                You have {words.length} word{words.length !== 1 ? 's' : ''} to review
              </p>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => setMode('flashcard')}
                className="w-full py-4 px-6 bg-indigo-600 text-white text-lg font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
              >
                🎴 Flashcard Mode
              </button>

              <button
                onClick={() => setMode('challenge')}
                className="w-full py-4 px-6 bg-purple-600 text-white text-lg font-semibold rounded-lg hover:bg-purple-700 transition-colors"
              >
                🎮 Challenge Mode
              </button>

              <a
                href="/"
                className="block text-center py-3 text-gray-600 hover:text-gray-900 transition-colors"
              >
                ← Back to Home
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentWord = words[currentIndex];

  if (mode === 'flashcard') {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="mb-4 flex items-center justify-between">
            <button
              onClick={() => {
                setMode('menu');
                setCurrentIndex(0);
                setShowAnswer(false);
              }}
              className="text-gray-600 hover:text-gray-900"
            >
              ← Back
            </button>
            <p className="text-gray-600">
              Card {currentIndex + 1} of {words.length}
            </p>
          </div>

          <div
            className="bg-white rounded-lg shadow-lg p-12 cursor-pointer min-h-[400px] flex flex-col items-center justify-center"
            onClick={() => setShowAnswer(!showAnswer)}
          >
            {!showAnswer ? (
              <div className="text-center">
                <p className="text-gray-500 mb-4">Definition:</p>
                <p className="text-2xl font-semibold text-gray-900 mb-6">
                  {currentWord.definition}
                </p>
                <p className="text-gray-400 text-sm">Click to reveal answer</p>
              </div>
            ) : (
              <div className="text-center w-full">
                <p className="text-4xl font-bold text-indigo-600 mb-4">
                  {currentWord.word}
                </p>
                <p className="text-gray-500 italic mb-2">{currentWord.part_of_speech}</p>
                <p className="text-gray-700 mb-6">&quot;{currentWord.example_sentence}&quot;</p>

                <div className="flex gap-4 justify-center mt-8">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMastery(currentWord.id, false);
                    }}
                    className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    ❌ Need Practice
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMastery(currentWord.id, true);
                    }}
                    className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    ✓ Got It!
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all"
              style={{ width: `${((currentIndex + 1) / words.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    );
  }

  // Challenge mode
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-4 flex items-center justify-between">
          <button
            onClick={() => {
              setMode('menu');
              setCurrentIndex(0);
              setUserAnswer('');
              setChallengeScore(0);
            }}
            className="text-gray-600 hover:text-gray-900"
          >
            ← Back
          </button>
          <div className="flex gap-4">
            <p className="text-gray-600">
              Question {currentIndex + 1} of {words.length}
            </p>
            <p className="text-green-600 font-semibold">Score: {challengeScore}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            What word matches this definition?
          </h2>

          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6 mb-6">
            <p className="text-lg text-indigo-900">{currentWord.definition}</p>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-purple-900">
              <strong>Example:</strong> &quot;{currentWord.example_sentence}&quot;
            </p>
          </div>

          <input
            type="text"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && userAnswer.trim()) {
                handleChallengeSubmit();
              }
            }}
            placeholder="Type the word..."
            className="w-full px-4 py-3 border border-gray-300 rounded-md text-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent mb-4"
            autoFocus
          />

          <button
            onClick={handleChallengeSubmit}
            disabled={!userAnswer.trim()}
            className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            Submit Answer
          </button>
        </div>

        <div className="mt-4 bg-gray-200 rounded-full h-2">
          <div
            className="bg-purple-600 h-2 rounded-full transition-all"
            style={{ width: `${((currentIndex + 1) / words.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
