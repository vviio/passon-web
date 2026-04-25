import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import RetryClient from './RetryClient'
import type { Question } from '@/types/database'

export default async function RetryPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // 틀린 문제의 question_id 목록 (중복 제거, 최근 오답 기준)
  const { data: attempts, error } = await supabase
    .from('user_attempts')
    .select('question_id')
    .eq('user_id', user.id)
    .eq('is_correct', false)
    .order('created_at', { ascending: false })

  if (error) return <main className="p-8 text-red-600">에러: {error.message}</main>

  const uniqueIds = [...new Set((attempts ?? []).map((a) => a.question_id))]

  if (uniqueIds.length === 0) {
    redirect('/wrongnotes')
  }

  const { data: questions, error: qError } = await supabase
    .from('questions')
    .select(`
      id,
      exam_id,
      year,
      question_number,
      question_text,
      answer,
      explanation,
      category,
      difficulty,
      options(option_number, option_text, is_correct)
    `)
    .in('id', uniqueIds)

  if (qError) return <main className="p-8 text-red-600">에러: {qError.message}</main>

  const sorted = uniqueIds
    .map((id) => (questions ?? []).find((q) => q.id === id))
    .filter(Boolean) as Question[]

  return <RetryClient questions={sorted} />
}
