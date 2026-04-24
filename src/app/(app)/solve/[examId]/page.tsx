import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import SolveClient from './SolveClient'

export default async function SolvePage({ params }: { params: Promise<{ examId: string }> }) {
  const { examId } = await params
  const id = Number(examId)
  if (isNaN(id)) notFound()

  const supabase = await createClient()
  const { data, error } = await supabase
    .from('questions')
    .select('*, options(option_number, option_text, is_correct)')
    .eq('exam_id', id)
    .order('question_number', { ascending: true })

  if (error || !data || data.length === 0) notFound()

  // options를 option_number 순으로 정렬
  const questions = data.map((q) => ({
    ...q,
    options: [...q.options].sort((a, b) => a.option_number - b.option_number),
  }))

  return <SolveClient questions={questions} examId={id} />
}
