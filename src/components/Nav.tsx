'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/exams', label: '시험 목록' },
  { href: '/wrongnotes', label: '오답노트' },
]

export default function Nav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-3 z-50">
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={`text-sm font-medium ${pathname.startsWith(href) ? 'text-black' : 'text-gray-400'}`}
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}
