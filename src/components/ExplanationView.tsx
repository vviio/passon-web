'use client'

import ReactMarkdown from 'react-markdown'

const mdComponents = {
  p: ({ children }: { children?: React.ReactNode }) => (
    <p className="mb-1 last:mb-0">{children}</p>
  ),
  strong: ({ children }: { children?: React.ReactNode }) => (
    <strong className="font-semibold">{children}</strong>
  ),
  ul: ({ children }: { children?: React.ReactNode }) => (
    <ul className="list-disc pl-4 my-1 space-y-0.5">{children}</ul>
  ),
  li: ({ children }: { children?: React.ReactNode }) => (
    <li>{children}</li>
  ),
}

export default function ExplanationView({ text }: { text: string }) {
  return (
    <ReactMarkdown components={mdComponents}>{text}</ReactMarkdown>
  )
}
