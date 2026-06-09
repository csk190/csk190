import { NextRequest, NextResponse } from 'next/server';
import { generateJSON } from '@/lib/gemini';
import { supabase } from '@/lib/supabase';

interface PassageRequest {
  topic: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  length: 'short' | 'medium' | 'long';
}

interface PassageResponse {
  title: string;
  content: string;
  wordCount: number;
}

export async function POST(request: NextRequest) {
  try {
    const body: PassageRequest = await request.json();
    const { topic, difficulty, length } = body;

    // Determine word count based on length
    const wordCounts = {
      short: { min: 150, max: 250 },
      medium: { min: 300, max: 450 },
      long: { min: 500, max: 700 },
    };

    const targetWords = wordCounts[length];

    // Create prompt for Gemini
    const prompt = `Generate an English reading passage for language learners.

Topic: ${topic}
Difficulty Level: ${difficulty}
Target Word Count: ${targetWords.min}-${targetWords.max} words

Requirements:
- Create an engaging, well-structured passage appropriate for ${difficulty} level English learners
- Use vocabulary and sentence complexity suitable for ${difficulty} level
- The content should be informative and interesting
- Include a clear title

Difficulty Guidelines:
- Beginner: Simple sentences, basic vocabulary, present tense focus
- Intermediate: Varied sentence structures, broader vocabulary, multiple tenses
- Advanced: Complex sentences, sophisticated vocabulary, idiomatic expressions

Return the response in JSON format:
{
  "title": "Passage title",
  "content": "Full passage text"
}`;

    const passage = await generateJSON<PassageResponse>(prompt);

    // Calculate actual word count
    const wordCount = passage.content.split(/\s+/).length;

    // Save to Supabase
    const { data, error } = await supabase
      .from('passages')
      .insert({
        title: passage.title,
        content: passage.content,
        topic,
        difficulty,
        word_count: wordCount,
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { error: 'Failed to save passage' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      id: data.id,
      title: data.title,
      content: data.content,
      wordCount: data.word_count,
      difficulty: data.difficulty,
      topic: data.topic,
    });
  } catch (error) {
    console.error('Error generating passage:', error);
    return NextResponse.json(
      { error: 'Failed to generate passage' },
      { status: 500 }
    );
  }
}
