'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import ExplanationView from '@/components/ExplanationView'
import OptionButton from '@/components/OptionButton'
import type { Question } from '@/types/database'
import { saveAttempt } from '@/app/actions/attempts'

const EXAM_MINUTES = 20

type Props = {
  questions: Question[]
  examId: number
}

export default function ExamModeClient({ questions, examId }: Props) {
  const router = useRouter()
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [timeLeft, setTimeLeft] = useState(EXAM_MINUTES * 60)
  const [finished, setFinished] = useState(false)
  const [results, setResults] = useState<{ question: Question; selected: number | null; correct: boolean }[]>([])

  const submit = useCallback(async (finalAnswers: Record<number, number>) => {
    setFinished(true)
    const res = questions.map((q) => ({
      question: q,
      selected: finalAnswers[q.id] ?? null,
      correct: finalAnswers[q.id] === q.answer,
    }))
    setResults(res)
    // DB 저장
    for (const r of res) {
      if (r.selected !== null) {
        await saveAttempt(r.question.id, r.selected, r.correct)
      }
    }
  }, [questions])

  useEffect(() => {
    if (finished) return
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer)
          submit(answers)
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [finished, answers, submit])

  function selectOption(optNum: number) {
    setAnswers((prev) => ({ ...prev, [questions[current].id]: optNum }))
  }

  const mm = String(Math.floor(timeLeft / 60)).padStart(2, '0')
  const ss = String(timeLeft % 60).padStart(2, '0')
  const isLowTime = timeLeft <= 60
  const answered = Object.keys(answers).length

  // ── 결과 화면 ──────────────────────────────────────────────────────────────
  if (finished && results.length > 0) {
    const score = results.filter((r) => r.correct).length
    const total = results.length
    const pct = Math.round((score / total) * 100)

    return (
      <main className="min-h-screen bg-gray-50 p-4 max-w-2xl mx-auto pb-20">
        <div className="bg-white rounded-2xl shadow p-6 mb-6 text-center">
          <h1 className="text-xl font-bold mb-2">시험 종료</h1>
          <p className="text-5xl font-bold my-4">{pct}점</p>
          <p className="text-gray-500 text-sm">{total}문제 중 {score}개 정답</p>
          <div className="flex gap-3 mt-4">
            <button onClick={() => router.push('/exams')} className="flex-1 border rounded-xl py-2 text-sm hover:bg-gray-50">목록으로</button>
            <button onClick={() => router.push(`/exam-mode/${examId}`)} className="flex-1 bg-black text-white rounded-xl py-2 text-sm hover:bg-gray-800">다시 풀기</button>
          </div>
        </div>

        <h2 className="text-base font-semibold mb-3">문제별 결과</h2>
        <div className="space-y-3">
          {results.map((r, i) => (
            <div key={r.question.id} className={`bg-white rounded-xl border p-4 ${r.correct ? 'border-green-200' : 'border-red-200'}`}>
              <p className="text-xs text-gray-400 mb-1">문제 {r.question.question_number}</p>
              <p className="text-sm leading-6 mb-3 line-clamp-2">{r.question.question_text}</p>
              <div className="space-y-1">
                {r.question.options.map((opt) => {
                  const isMyAnswer = opt.option_number === r.selected
                  const isCorrect = opt.is_correct
                  const labels = ['①', '②', '③', '④', '⑤']
                  let style = 'text-gray-500 text-xs'
                  if (isCorrect) style = 'text-green-700 text-xs font-semibold'
                  else if (isMyAnswer) style = 'text-red-500 text-xs line-through'
                  return (
                    <p key={opt.option_number} className={style}>
                      {labels[opt.option_number - 1]} {opt.option_text}
                      {isCorrect && ' ✓'}
                      {isMyAnswer && !isCorrect && ' (내 선택)'}
                    </p>
                  )
                })}
              </div>
              {r.question.explanation && (
                <div className="mt-3 bg-blue-50 rounded-lg p-3 text-xs text-blue-800 leading-5">
                  <ExplanationView text={r.question.explanation} />
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    )
  }

  // ── 시험 화면 ──────────────────────────────────────────────────────────────
  const q = questions[current]
  const selected = answers[q.id]

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      {/* 상단 바 */}
      <div className="sticky top-0 bg-white border-b px-4 py-3 flex items-center justify-between z-10">
        <button onClick={() => router.push('/exams')} className="text-sm text-gray-400 hover:text-black">✕</button>
        <span className={`text-lg font-bold tabular-nums ${isLowTime ? 'text-red-500' : 'text-black'}`}>
          {mm}:{ss}
        </span>
        <span className="text-sm text-gray-400">{answered}/{questions.length}</span>
      </div>

      {/* 문제 번호 그리드 */}
      <div className="px-4 py-3 flex flex-wrap gap-2">
        {questions.map((q, i) => (
          <button
            key={q.id}
            onClick={() => setCurrent(i)}
            className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors
              ${i === current ? 'bg-black text-white' : answers[q.id] ? 'bg-gray-200 text-black' : 'bg-white border text-gray-400'}`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* 문제 */}
      <div className="px-4 space-y-3">
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <p className="text-xs text-gray-400 mb-2">문제 {q.question_number}</p>
          <p className="text-base leading-7 whitespace-pre-wrap">{q.question_text}</p>
        </div>

        <div className="space-y-2">
          {q.options.map((opt) => (
            <OptionButton
              key={opt.option_number}
              index={opt.option_number - 1}
              text={opt.option_text}
              selected={selected === opt.option_number}
              correct={null}
              onClick={() => selectOption(opt.option_number)}
            />
          ))}
        </div>

        {/* 이전/다음 + 제출 */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={() => setCurrent((c) => Math.max(0, c - 1))}
            disabled={current === 0}
            className="flex-1 border rounded-xl py-3 text-sm disabled:opacity-30 hover:bg-gray-50"
          >
            ← 이전
          </button>
          {current < questions.length - 1 ? (
            <button
              onClick={() => setCurrent((c) => c + 1)}
              className="flex-1 bg-black text-white rounded-xl py-3 text-sm hover:bg-gray-800"
            >
              다음 →
            </button>
          ) : (
            <button
              onClick={() => submit(answers)}
              className="flex-1 bg-black text-white rounded-xl py-3 text-sm font-semibold hover:bg-gray-800"
            >
              제출하기
            </button>
          )}
        </div>
      </div>
    </main>
  )
}
