'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import ExplanationView from '@/components/ExplanationView'
import OptionButton from '@/components/OptionButton'
import type { Question } from '@/types/database'
import { saveAttempt } from '@/app/actions/attempts'

type Props = {
  questions: Question[]
  examId: number
}

export default function SolveClient({ questions, examId }: Props) {
  const router = useRouter()
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [checked, setChecked] = useState(false)
  const [finished, setFinished] = useState(false)

  const q = questions[current]
  const selected = answers[q.id]               // 1-indexed
  const isChecked = checked

  function selectOption(optNum: number) {
    if (checked) return
    setAnswers((prev) => ({ ...prev, [q.id]: optNum }))
  }

  async function handleCheck() {
    if (selected === undefined) return
    const isCorrect = selected === q.answer
    setChecked(true)
    await saveAttempt(q.id, selected, isCorrect)
  }

  function handleNext() {
    setChecked(false)
    if (current + 1 < questions.length) {
      setCurrent(current + 1)
    } else {
      setFinished(true)
    }
  }

  if (finished) {
    const score = questions.filter((q) => answers[q.id] === q.answer).length
    const total = questions.length
    const pct = Math.round((score / total) * 100)

    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow p-8 w-full max-w-sm text-center space-y-4">
          <h1 className="text-2xl font-bold">채점 결과</h1>
          <p className="text-5xl font-bold text-black">{pct}점</p>
          <p className="text-gray-500 text-sm">{total}문제 중 {score}개 정답</p>
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => router.push('/exams')}
              className="flex-1 border rounded-xl py-2 text-sm hover:bg-gray-50"
            >
              목록으로
            </button>
            <button
              onClick={() => router.push(`/solve/${examId}`)}
              className="flex-1 bg-black text-white rounded-xl py-2 text-sm hover:bg-gray-800"
            >
              다시 풀기
            </button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 p-4 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => router.push('/exams')} className="text-sm text-gray-400 hover:text-black">
          ← 목록
        </button>
        <span className="text-sm text-gray-500">
          {current + 1} / {questions.length}
        </span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-1.5 mb-6">
        <div
          className="bg-black h-1.5 rounded-full transition-all"
          style={{ width: `${((current + 1) / questions.length) * 100}%` }}
        />
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
        <p className="text-xs text-gray-400 mb-2">문제 {q.question_number}</p>
        <p className="text-base leading-7 whitespace-pre-wrap">{q.question_text}</p>
      </div>

      <div className="space-y-2 mb-6">
        {q.options.map((opt) => (
          <OptionButton
            key={opt.option_number}
            index={opt.option_number - 1}
            text={opt.option_text}
            selected={selected === opt.option_number}
            correct={isChecked ? opt.is_correct : null}
            onClick={() => selectOption(opt.option_number)}
          />
        ))}
      </div>

      {isChecked && q.explanation && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4 text-sm text-blue-800 leading-6">
          <p className="font-semibold mb-1">해설</p>
          <ExplanationView text={q.explanation} />
        </div>
      )}

      {!isChecked ? (
        <button
          onClick={handleCheck}
          disabled={selected === undefined}
          className="w-full bg-black text-white rounded-xl py-3 text-sm font-medium disabled:opacity-40 hover:bg-gray-800"
        >
          정답 확인
        </button>
      ) : (
        <button
          onClick={handleNext}
          className="w-full bg-black text-white rounded-xl py-3 text-sm font-medium hover:bg-gray-800"
        >
          {current + 1 < questions.length ? '다음 문제 →' : '결과 보기'}
        </button>
      )}
    </main>
  )
}
