import { NextRequest, NextResponse } from 'next/server';
import { generateJSON } from '@/lib/gemini';

interface WordDefinitionResponse {
  word: string;
  definition: string;
  partOfSpeech: string;
  exampleSentence: string;
}

export async function POST(request: NextRequest) {
  try {
    const { word } = await request.json();

    const prompt = `Provide a clear, learner-friendly definition for the English word: "${word}"

Return the response in JSON format:
{
  "word": "${word}",
  "definition": "Clear, simple definition suitable for English learners",
  "partOfSpeech": "noun/verb/adjective/etc.",
  "exampleSentence": "A natural example sentence using this word"
}`;

    const result = await generateJSON<WordDefinitionResponse>(prompt);

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error getting word definition:', error);
    return NextResponse.json(
      { error: 'Failed to get word definition' },
      { status: 500 }
    );
  }
}
