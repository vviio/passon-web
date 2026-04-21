'use client'

type Props = {
  index: number
  text: string
  selected: boolean
  correct: boolean | null   // null = 채점 전
  onClick: () => void
}

export default function OptionButton({ index, text, selected, correct, onClick }: Props) {
  const labels = ['①', '②', '③', '④', '⑤']

  let style = 'border-gray-200 bg-white hover:border-black'
  if (correct === null) {
    if (selected) style = 'border-black bg-black text-white'
  } else {
    if (correct) style = 'border-green-500 bg-green-50 text-green-800'
    else if (selected) style = 'border-red-500 bg-red-50 text-red-800'
  }

  return (
    <button
      onClick={onClick}
      disabled={correct !== null}
      className={`w-full text-left border-2 rounded-xl px-4 py-3 text-sm transition-colors ${style}`}
    >
      <span className="font-bold mr-2">{labels[index]}</span>
      {text}
    </button>
  )
}
