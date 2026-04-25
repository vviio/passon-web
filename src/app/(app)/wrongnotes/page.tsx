import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import WrongNoteCard from './WrongNoteCard'

export default async function WrongNotesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data, error } = await supabase
    .from('user_attempts')
    .select(`
      id,
      selected,
      created_at,
      question:questions(
        id,
        question_number,
        question_text,
        answer,
        explanation,
        exam:exams(year, round, subject),
        options(option_number, option_text, is_correct)
      )
    `)
    .eq('is_correct', false)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) return <main className="p-8 text-red-600">에러: {error.message}</main>

  // question_id 기준 오답 횟수 집계
  const wrongCount = (data ?? []).reduce<Record<number, number>>((acc, a) => {
    const qid = (a.question as any)?.id
    if (qid) acc[qid] = (acc[qid] ?? 0) + 1
    return acc
  }, {})

  // question_id 기준 중복 제거 (가장 최근 오답만)
  const seen = new Set<number>()
  const unique = (data ?? []).filter((a) => {
    const qid = (a.question as any)?.id
    if (seen.has(qid)) return false
    seen.add(qid)
    return true
  })

  // 과목별 그룹핑
  type Attempt = typeof unique[number]
  const grouped = unique.reduce<Record<string, { label: string; href: string; items: (Attempt & { wrongCount: number })[] }>>((acc, a) => {
    const exam = (a.question as any)?.exam
    if (!exam) return acc
    const key = `${exam.year}-${exam.round}-${exam.subject}`
    if (!acc[key]) {
      acc[key] = {
        label: `${exam.year}년 ${exam.round} · ${exam.subject}`,
        href: `/exams/${exam.year}/${encodeURIComponent(exam.round)}/${encodeURIComponent(exam.subject)}`,
        items: [],
      }
    }
    acc[key].items.push({ ...a, wrongCount: wrongCount[(a.question as any)?.id] ?? 1 })
    return acc
  }, {})

  const groups = Object.values(grouped)

  return (
    <main className="min-h-screen bg-gray-50 p-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">오답노트</h1>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400">총 {unique.length}문제</span>
          {unique.length > 0 && (
            <Link
              href="/wrongnotes/retry"
              className="text-sm bg-black text-white rounded-xl px-4 py-1.5 hover:bg-gray-800 transition-colors"
            >
              전체 다시 풀기
            </Link>
          )}
        </div>
      </div>

      {groups.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <p className="text-lg">틀린 문제가 없어요</p>
          <p className="text-sm mt-1">문제를 풀면 오답이 여기에 기록됩니다</p>
        </div>
      ) : (
        <div className="space-y-8">
          {groups.map((group) => (
            <section key={group.label}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-gray-500">{group.label}</h2>
                <a
                  href={group.href}
                  className="text-xs text-black underline hover:opacity-70"
                >
                  다시 풀기 →
                </a>
              </div>
              <div className="space-y-3">
                {group.items.map((attempt) => (
                  <WrongNoteCard key={attempt.id} attempt={attempt as any} wrongCount={(attempt as any).wrongCount} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  )
}
