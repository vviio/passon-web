import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function ExamsPage() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('questions')
    .select('year, exam_id')
    .order('year', { ascending: false })
    .order('exam_id', { ascending: true })

  if (error) {
    return <main className="p-8 text-red-600">에러: {error.message}</main>
  }

  const grouped = data.reduce<Record<number, number[]>>((acc, row) => {
    if (!acc[row.year]) acc[row.year] = []
    if (!acc[row.year].includes(row.exam_id)) acc[row.year].push(row.exam_id)
    return acc
  }, {})

  const years = Object.keys(grouped).map(Number).sort((a, b) => b - a)

  return (
    <main className="min-h-screen bg-gray-50 p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-8">시험 목록</h1>
      {years.map((year) => (
        <section key={year} className="mb-10">
          <h2 className="text-lg font-semibold text-gray-500 mb-3">{year}년</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {grouped[year].map((examId, i) => (
              <div key={examId} className="bg-white rounded-xl border shadow-sm p-4 flex items-center justify-between">
                <span className="text-sm font-medium">{i + 1}회차</span>
                <div className="flex gap-2">
                  <Link
                    href={`/solve/${examId}`}
                    className="px-3 py-1.5 text-xs border rounded-lg hover:bg-gray-50"
                  >
                    학습 모드
                  </Link>
                  <Link
                    href={`/exam-mode/${examId}`}
                    className="px-3 py-1.5 text-xs bg-black text-white rounded-lg hover:bg-gray-800"
                  >
                    시험 모드
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}
