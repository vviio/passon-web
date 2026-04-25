import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import SolveClient from '@/app/(app)/solve/[examId]/SolveClient'

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ year: string; round: string; subject: string }>
}) {
  const { year, round, subject } = await params
  const yearNum = Number(year)
  const roundDecoded = decodeURIComponent(round)
  const subjectDecoded = decodeURIComponent(subject)
  if (isNaN(yearNum)) notFound()

  const supabase = await createClient()

  // (year, round, subject) → exam.id 조회
  const { data: exam, error: examError } = await supabase
    .from('exams')
    .select('id')
    .eq('year', yearNum)
    .eq('round', roundDecoded)
    .eq('subject', subjectDecoded)
    .single()

  if (examError || !exam) notFound()

  const { data, error } = await supabase
    .from('questions')
    .select('*, options(option_number, option_text, is_correct)')
    .eq('exam_id', exam.id)
    .order('question_number', { ascending: true })

  if (error || !data || data.length === 0) notFound()

  const questions = data.map((q) => ({
    ...q,
    options: [...q.options].sort((a, b) => a.option_number - b.option_number),
  }))

  return <SolveClient questions={questions} examId={exam.id} />
}
