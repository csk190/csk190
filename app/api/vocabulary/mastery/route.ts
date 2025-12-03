import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const { wordId, mastered } = await request.json();

    // Get current word
    const { data: word, error: fetchError } = await supabase
      .from('words')
      .select('*')
      .eq('id', wordId)
      .single();

    if (fetchError || !word) {
      return NextResponse.json(
        { error: 'Word not found' },
        { status: 404 }
      );
    }

    if (mastered) {
      const newMasteryCount = word.mastery_count + 1;

      // If reached 3 masteries, delete the word
      if (newMasteryCount >= 3) {
        const { error: deleteError } = await supabase
          .from('words')
          .delete()
          .eq('id', wordId);

        if (deleteError) {
          console.error('Error deleting word:', deleteError);
          return NextResponse.json(
            { error: 'Failed to delete word' },
            { status: 500 }
          );
        }

        return NextResponse.json({ message: 'Word mastered and removed!' });
      } else {
        // Increment mastery count
        const { error: updateError } = await supabase
          .from('words')
          .update({ mastery_count: newMasteryCount })
          .eq('id', wordId);

        if (updateError) {
          console.error('Error updating mastery:', updateError);
          return NextResponse.json(
            { error: 'Failed to update mastery' },
            { status: 500 }
          );
        }

        return NextResponse.json({ message: 'Mastery updated', masteryCount: newMasteryCount });
      }
    } else {
      // Reset mastery count if not mastered
      const { error: updateError } = await supabase
        .from('words')
        .update({ mastery_count: 0 })
        .eq('id', wordId);

      if (updateError) {
        console.error('Error resetting mastery:', updateError);
        return NextResponse.json(
          { error: 'Failed to reset mastery' },
          { status: 500 }
        );
      }

      return NextResponse.json({ message: 'Keep practicing!' });
    }
  } catch (error) {
    console.error('Error updating mastery:', error);
    return NextResponse.json(
      { error: 'Failed to update mastery' },
      { status: 500 }
    );
  }
}
