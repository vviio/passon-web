import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function RoundPage({ params }: { params: Promise<{ year: string; round: string }> }) {
  const { year, round } = await params
  const yearNum = Number(year)
  const roundDecoded = decodeURIComponent(round)
  if (isNaN(yearNum)) notFound()

  const supabase = await createClient()
  const { data, error } = await supabase
    .from('exams')
    .select('id, subject')
    .eq('year', yearNum)
    .eq('round', roundDecoded)
    .order('subject', { ascending: true })

  if (error) return <main className="p-8 text-red-600">에러: {error.message}</main>
  if (!data || data.length === 0) notFound()

  return (
    <main className="min-h-screen bg-gray-50 p-6 max-w-3xl mx-auto">
      <Link href={`/exams/${yearNum}`} className="text-sm text-gray-400 hover:text-black mb-4 inline-block">← {yearNum}년</Link>
      <h1 className="text-2xl font-bold mb-6">{yearNum}년 {roundDecoded}</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {data.map((exam) => (
          <Link
            key={exam.id}
            href={`/exams/${yearNum}/${round}/${encodeURIComponent(exam.subject)}`}
            className="bg-white rounded-2xl border shadow-sm p-5 hover:shadow-md transition-shadow"
          >
            <p className="text-sm font-semibold">{exam.subject}</p>
          </Link>
        ))}
      </div>
    </main>
  )
}
