'use client'

import { useState } from 'react'
import ExplanationView from '@/components/ExplanationView'
import type { Option } from '@/types/database'

type Exam = { year: number; round: string; subject: string }
type Question = {
  id: number
  question_number: number
  question_text: string
  answer: number
  explanation: string | null
  exam: Exam | null
  options: Option[]
}
type Attempt = {
  id: string
  selected: number
  created_at: string
  question: Question
}

export default function WrongNoteCard({ attempt, wrongCount }: { attempt: Attempt; wrongCount: number }) {
  const [open, setOpen] = useState(false)
  const q = attempt.question
  const opts = [...q.options].sort((a, b) => a.option_number - b.option_number)
  const labels = ['①', '②', '③', '④', '⑤']

  return (
    <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left p-5 flex items-start justify-between gap-4"
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
              <p className="text-xs text-gray-400">문제 {q.question_number}</p>
              {wrongCount > 1 && (
                <span className="text-xs bg-red-100 text-red-600 rounded-full px-2 py-0.5">
                  {wrongCount}번 틀림
                </span>
              )}
            </div>
          <p className="text-sm leading-6 line-clamp-2">{q.question_text}</p>
        </div>
        <span className="text-gray-400 shrink-0 mt-0.5">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="px-5 pb-5 border-t pt-4 space-y-3">
          <div className="space-y-2">
            {opts.map((opt) => {
              const isMyAnswer = opt.option_number === attempt.selected
              const isCorrect = opt.is_correct
              let style = 'text-gray-600'
              if (isCorrect) style = 'text-green-700 font-semibold'
              else if (isMyAnswer) style = 'text-red-500 line-through'
              return (
                <p key={opt.option_number} className={`text-sm ${style}`}>
                  {labels[opt.option_number - 1]} {opt.option_text}
                  {isCorrect && ' ✓'}
                  {isMyAnswer && !isCorrect && ' (내 선택)'}
                </p>
              )
            })}
          </div>
          {q.explanation && (
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 text-xs text-blue-800 leading-5">
              <p className="font-semibold mb-1">해설</p>
              <ExplanationView text={q.explanation} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
