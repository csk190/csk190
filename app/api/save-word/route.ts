import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const { passageId, word, definition, partOfSpeech, exampleSentence } = await request.json();

    const { data, error } = await supabase
      .from('words')
      .insert({
        passage_id: passageId,
        word,
        definition,
        part_of_speech: partOfSpeech,
        example_sentence: exampleSentence,
        mastery_count: 0,
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { error: 'Failed to save word' },
        { status: 500 }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error saving word:', error);
    return NextResponse.json(
      { error: 'Failed to save word' },
      { status: 500 }
    );
  }
}
