import { NextRequest, NextResponse } from 'next/server';
import { generateJSON } from '@/lib/gemini';
import { supabase } from '@/lib/supabase';

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
}

interface QuizResponse {
  questions: Question[];
}

export async function POST(request: NextRequest) {
  try {
    const { passageId } = await request.json();

    // Get the passage
    const { data: passage, error: passageError } = await supabase
      .from('passages')
      .select('*')
      .eq('id', passageId)
      .single();

    if (passageError || !passage) {
      return NextResponse.json(
        { error: 'Passage not found' },
        { status: 404 }
      );
    }

    // Generate quiz
    const prompt = `Generate a 3-question multiple choice quiz based on this passage:

Title: ${passage.title}
Content: ${passage.content}

Requirements:
- Create exactly 3 comprehension questions
- Each question should have 4 options (A, B, C, D)
- Questions should test understanding of main ideas and details
- Make questions appropriate for ${passage.difficulty} level learners

Return the response in JSON format:
{
  "questions": [
    {
      "question": "Question text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0
    }
  ]
}

The correctAnswer should be the index (0-3) of the correct option.`;

    const quiz = await generateJSON<QuizResponse>(prompt);

    // Save quiz to database
    const { error: quizError } = await supabase
      .from('quizzes')
      .insert({
        passage_id: passageId,
        questions: quiz.questions,
      });

    if (quizError) {
      console.error('Error saving quiz:', quizError);
    }

    return NextResponse.json(quiz);
  } catch (error) {
    console.error('Error generating quiz:', error);
    return NextResponse.json(
      { error: 'Failed to generate quiz' },
      { status: 500 }
    );
  }
}
