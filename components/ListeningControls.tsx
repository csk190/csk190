'use client';

import { useState, useRef } from 'react';

interface ListeningControlsProps {
  text: string;
}

export default function ListeningControls({ text }: ListeningControlsProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [accent, setAccent] = useState<'en-US' | 'en-GB' | 'en-AU' | 'en-IN'>('en-US');
  const [rate, setRate] = useState(1.0);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const accentLabels = {
    'en-US': '🇺🇸 US',
    'en-GB': '🇬🇧 UK',
    'en-AU': '🇦🇺 Australia',
    'en-IN': '🇮🇳 India',
  };

  const handlePlay = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = accent;
    utterance.rate = rate;

    utterance.onend = () => {
      setIsPlaying(false);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
  };

  return (
    <div className="bg-indigo-50 rounded-lg p-4 space-y-3">
      <h3 className="font-semibold text-indigo-900 mb-2">🎧 Listening Practice</h3>

      <div className="flex items-center gap-2 flex-wrap">
        {/* Accent Selection */}
        <div className="flex gap-1">
          {(Object.keys(accentLabels) as Array<keyof typeof accentLabels>).map((acc) => (
            <button
              key={acc}
              onClick={() => setAccent(acc)}
              className={`px-3 py-1 text-sm rounded-md transition-colors ${
                accent === acc
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {accentLabels[acc]}
            </button>
          ))}
        </div>

        {/* Speed Control */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-700">Speed:</span>
          <select
            value={rate}
            onChange={(e) => setRate(parseFloat(e.target.value))}
            className="px-2 py-1 text-sm border border-gray-300 rounded-md"
          >
            <option value="0.75">0.75x</option>
            <option value="1.0">1.0x</option>
            <option value="1.25">1.25x</option>
            <option value="1.5">1.5x</option>
          </select>
        </div>

        {/* Play/Stop Button */}
        <button
          onClick={isPlaying ? handleStop : handlePlay}
          className={`px-4 py-1 rounded-md font-medium transition-colors ${
            isPlaying
              ? 'bg-red-600 text-white hover:bg-red-700'
              : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
        >
          {isPlaying ? '⏸ Stop' : '▶️ Play'}
        </button>
      </div>
    </div>
  );
}
