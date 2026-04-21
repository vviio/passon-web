export type Option = {
  option_number: number
  option_text: string
  is_correct: boolean
}

export type Question = {
  id: number
  exam_id: number
  year: number
  question_number: number
  question_text: string
  explanation: string | null
  answer: number          // 1-indexed 정답 번호
  category: string | null
  difficulty: number | null
  options: Option[]
}

export type UserAttempt = {
  id: string
  user_id: string
  question_id: number
  selected: number
  is_correct: boolean
  created_at: string
}

export type ExamSession = {
  id: string
  user_id: string
  question_ids: number[]
  answers: Record<number, number> | null
  score: number | null
  total: number | null
  finished_at: string | null
  created_at: string
}
