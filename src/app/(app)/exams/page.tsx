import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function ExamsPage() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('exams')
    .select('year, subject')

  if (error) return <main className="p-8 text-red-600">에러: {error.message}</main>
  if (!data || data.length === 0) return <main className="p-8 text-gray-400">데이터가 없습니다.</main>

  // 연도별 집계
  const grouped = data.reduce<Record<number, Set<string>>>((acc, row) => {
    if (!acc[row.year]) acc[row.year] = new Set()
    acc[row.year].add(row.subject)
    return acc
  }, {})

  const years = Object.keys(grouped).map(Number).sort((a, b) => b - a)

  return (
    <main className="p-5 max-w-lg mx-auto">
      <h1 className="text-lg font-bold mb-4">시험 목록</h1>
      <div className="grid grid-cols-3 gap-3">
        {years.map((year) => {
          const subjectCount = grouped[year].size
          return (
            <Link
              key={year}
              href={`/exams/${year}`}
              className="bg-white rounded-2xl border shadow-sm p-4 hover:border-orange-400 hover:shadow-md transition-all"
            >
              <p className="text-lg font-bold">{year}</p>
              <p className="text-xs text-gray-400 mt-0.5">{subjectCount}과목</p>
            </Link>
          )
        })}
      </div>
    </main>
  )
}
