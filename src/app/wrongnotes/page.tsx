import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import WrongNoteCard from './WrongNoteCard'

export default async function WrongNotesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // 틀린 문제 중 가장 최근 시도만 (question_id 기준 중복 제거)
  const { data, error } = await supabase
    .from('user_attempts')
    .select(`
      id,
      selected,
      is_correct,
      created_at,
      question:questions(
        id,
        question_number,
        question_text,
        answer,
        explanation,
        year,
        exam_id,
        options(option_number, option_text, is_correct)
      )
    `)
    .eq('is_correct', false)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    return <main className="p-8 text-red-600">에러: {error.message}</main>
  }

  // question_id 기준 중복 제거 (가장 최근 것만)
  const seen = new Set<number>()
  const unique = data.filter((a) => {
    const qid = (a.question as any)?.id
    if (seen.has(qid)) return false
    seen.add(qid)
    return true
  })

  return (
    <main className="min-h-screen bg-gray-50 p-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">오답노트</h1>
        <span className="text-sm text-gray-400">{unique.length}문제</span>
      </div>

      {unique.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <p className="text-lg">틀린 문제가 없어요</p>
          <p className="text-sm mt-1">문제를 풀면 오답이 여기에 기록됩니다</p>
        </div>
      ) : (
        <div className="space-y-4">
          {unique.map((attempt) => (
            <WrongNoteCard key={attempt.id} attempt={attempt as any} />
          ))}
        </div>
      )}
    </main>
  )
}
