import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function YearPage({ params }: { params: Promise<{ year: string }> }) {
  const { year } = await params
  const yearNum = Number(year)
  if (isNaN(yearNum)) notFound()

  const supabase = await createClient()
  const { data, error } = await supabase
    .from('exams')
    .select('round, subject')
    .eq('year', yearNum)

  if (error) return <main className="p-8 text-red-600">에러: {error.message}</main>
  if (!data || data.length === 0) notFound()

  const rounds = [...new Set(data.map((r) => r.round))].sort()

  return (
    <main className="min-h-screen bg-gray-50 p-6 max-w-3xl mx-auto">
      <Link href="/exams" className="text-sm text-gray-400 hover:text-black mb-4 inline-block">← 목록</Link>
      <h1 className="text-2xl font-bold mb-6">{yearNum}년</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {rounds.map((round) => {
          const subjectCount = data.filter((r) => r.round === round).length
          return (
            <Link
              key={round}
              href={`/exams/${yearNum}/${encodeURIComponent(round)}`}
              className="bg-white rounded-2xl border shadow-sm p-5 hover:shadow-md transition-shadow"
            >
              <p className="text-lg font-bold">{round}</p>
              <p className="text-sm text-gray-400 mt-1">{subjectCount}과목</p>
            </Link>
          )
        })}
      </div>
    </main>
  )
}
