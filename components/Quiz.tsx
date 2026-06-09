'use client';

import { useEffect, useState } from 'react';

interface QuizProps {
  passageId: string;
}

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
}

interface QuizData {
  questions: Question[];
}

export default function Quiz({ passageId }: QuizProps) {
  const [quiz, setQuiz] = useState<QuizData | null>(null);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleGenerate = async () => {
    setLoading(true);
    setSubmitted(false);
    setAnswers([]);

    try {
      const response = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passageId }),
      });

      if (!response.ok) throw new Error('Failed to generate quiz');

      const data = await response.json();
      setQuiz(data);
      setAnswers(new Array(data.questions.length).fill(-1));
    } catch (error) {
      console.error('Error generating quiz:', error);
      alert('Failed to generate quiz');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = () => {
    if (answers.includes(-1)) {
      alert('Please answer all questions');
      return;
    }

    let correct = 0;
    quiz?.questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) {
        correct++;
      }
    });

    setScore(correct);
    setSubmitted(true);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900">✅ Comprehension Quiz</h2>
        {!quiz && (
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:bg-gray-400 transition-colors"
          >
            {loading ? 'Generating...' : '📝 Generate Quiz'}
          </button>
        )}
      </div>

      {!quiz ? (
        <p className="text-gray-600 text-center py-8">
          Click the button above to generate a quiz based on this passage
        </p>
      ) : (
        <div className="space-y-6">
          {quiz.questions.map((q, qIdx) => (
            <div key={qIdx} className="border-b border-gray-200 pb-4 last:border-0">
              <h3 className="font-semibold text-gray-900 mb-3">
                {qIdx + 1}. {q.question}
              </h3>

              <div className="space-y-2">
                {q.options.map((option, optIdx) => {
                  const isSelected = answers[qIdx] === optIdx;
                  const isCorrect = optIdx === q.correctAnswer;
                  const showResult = submitted;

                  let buttonClass = 'w-full text-left px-4 py-2 border rounded-md transition-colors ';

                  if (showResult) {
                    if (isCorrect) {
                      buttonClass += 'bg-green-100 border-green-500 text-green-900';
                    } else if (isSelected) {
                      buttonClass += 'bg-red-100 border-red-500 text-red-900';
                    } else {
                      buttonClass += 'bg-gray-50 border-gray-300 text-gray-700';
                    }
                  } else {
                    buttonClass += isSelected
                      ? 'bg-indigo-100 border-indigo-500 text-indigo-900'
                      : 'bg-white border-gray-300 hover:bg-gray-50';
                  }

                  return (
                    <button
                      key={optIdx}
                      onClick={() => {
                        if (!submitted) {
                          const newAnswers = [...answers];
                          newAnswers[qIdx] = optIdx;
                          setAnswers(newAnswers);
                        }
                      }}
                      disabled={submitted}
                      className={buttonClass}
                    >
                      {String.fromCharCode(65 + optIdx)}. {option}
                      {showResult && isCorrect && ' ✓'}
                      {showResult && !isCorrect && isSelected && ' ✗'}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {!submitted ? (
            <button
              onClick={handleSubmit}
              className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 transition-colors"
            >
              Submit Quiz
            </button>
          ) : (
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-indigo-900 mb-2">
                Score: {score} / {quiz.questions.length}
              </p>
              <p className="text-indigo-700">
                {score === quiz.questions.length
                  ? '🎉 Perfect score! Excellent work!'
                  : score >= quiz.questions.length * 0.7
                  ? '👍 Good job! Keep practicing!'
                  : '💪 Keep trying! Review the passage and try again.'}
              </p>
              <button
                onClick={() => {
                  setQuiz(null);
                  setSubmitted(false);
                  setAnswers([]);
                }}
                className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
              >
                Generate New Quiz
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
