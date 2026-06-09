export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gradient-to-b from-indigo-50 to-white">
      <div className="max-w-4xl w-full">
        <h1 className="text-5xl font-bold text-center mb-4 text-indigo-600">
          English Reading Practice
        </h1>
        <p className="text-center text-gray-600 mb-12 text-lg">
          AI-powered English learning with reading, listening, vocabulary, quizzes, and writing
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <a
            href="/reading"
            className="border border-indigo-200 bg-white rounded-lg p-6 hover:shadow-xl hover:border-indigo-400 transition-all cursor-pointer"
          >
            <h2 className="text-2xl font-semibold mb-3">📖 Start Reading</h2>
            <p className="text-gray-600">
              Generate passages on any topic with adjustable difficulty levels
            </p>
          </a>

          <a
            href="/vocabulary"
            className="border border-purple-200 bg-white rounded-lg p-6 hover:shadow-xl hover:border-purple-400 transition-all cursor-pointer"
          >
            <h2 className="text-2xl font-semibold mb-3">📚 Review Vocabulary</h2>
            <p className="text-gray-600">
              Practice saved words with flashcards and challenge games
            </p>
          </a>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">✨ Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🎧</span>
              <div>
                <h4 className="font-semibold text-gray-900">Listening</h4>
                <p className="text-sm text-gray-600">Multiple accents & speeds</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl">📝</span>
              <div>
                <h4 className="font-semibold text-gray-900">Vocabulary</h4>
                <p className="text-sm text-gray-600">Click words to save & learn</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <h4 className="font-semibold text-gray-900">Quizzes</h4>
                <p className="text-sm text-gray-600">Auto-generated comprehension</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-2xl">✍️</span>
              <div>
                <h4 className="font-semibold text-gray-900">Writing</h4>
                <p className="text-sm text-gray-600">AI feedback & corrections</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-900 mb-3">💡 Learning Routine</h3>
          <ol className="text-sm text-blue-800 space-y-2">
            <li>1. Generate passage on topic of interest</li>
            <li>2. Listen to the passage</li>
            <li>3. Read and understand</li>
            <li>4. Save unknown words</li>
            <li>5. Take comprehension quiz</li>
            <li>6. Write a short reflection</li>
            <li>7. Get AI feedback</li>
            <li>8. Review vocabulary daily</li>
          </ol>
        </div>
      </div>
    </main>
  );
}
