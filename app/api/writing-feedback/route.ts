import { NextRequest, NextResponse } from 'next/server';
import { generateJSON } from '@/lib/gemini';
import { supabase } from '@/lib/supabase';

interface FeedbackResponse {
  grammarCorrections: string[];
  structureSuggestions: string[];
  vocabularySuggestions: string[];
  encouragement: string;
}

export async function POST(request: NextRequest) {
  try {
    const { passageId, content } = await request.json();

    const prompt = `You are a supportive English teacher providing feedback on a student's writing.

Student's writing:
"${content}"

Provide constructive, encouraging feedback in the following areas:
1. Grammar corrections (if any errors exist)
2. Structure suggestions (how to improve organization and flow)
3. Vocabulary suggestions (better word choices or more advanced alternatives)
4. Encouragement message (positive, motivating feedback)

Be gentle and encouraging. Focus on 2-3 key points per category. If the writing is already good, acknowledge it!

Return the response in JSON format:
{
  "grammarCorrections": ["Point 1", "Point 2"],
  "structureSuggestions": ["Point 1", "Point 2"],
  "vocabularySuggestions": ["Point 1", "Point 2"],
  "encouragement": "Encouraging message praising what they did well and motivating them to continue"
}

If a category has no suggestions, return an empty array.`;

    const feedback = await generateJSON<FeedbackResponse>(prompt);

    // Save writing and feedback to database
    const { error } = await supabase
      .from('writings')
      .insert({
        passage_id: passageId,
        content,
        feedback,
      });

    if (error) {
      console.error('Error saving writing:', error);
    }

    return NextResponse.json({ feedback });
  } catch (error) {
    console.error('Error generating feedback:', error);
    return NextResponse.json(
      { error: 'Failed to generate feedback' },
      { status: 500 }
    );
  }
}
