'use server'

import { createClient } from '@/lib/supabase/server'

export async function saveAttempt(questionId: number, selected: number, isCorrect: boolean) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return

  await supabase.from('user_attempts').insert({
    user_id: user.id,
    question_id: questionId,
    selected,
    is_correct: isCorrect,
  })
}
