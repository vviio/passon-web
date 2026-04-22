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
    <main className="min-h-screen bg-gray-50 p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">시험 목록</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {years.map((year) => {
          const subjectCount = grouped[year].size
          return (
            <Link
              key={year}
              href={`/exams/${year}`}
              className="bg-white rounded-2xl border shadow-sm p-5 hover:shadow-md transition-shadow"
            >
              <p className="text-xl font-bold">{year}년</p>
              <p className="text-sm text-gray-400 mt-1">{subjectCount}과목</p>
            </Link>
          )
        })}
      </div>
    </main>
  )
}
