import { getUser } from '@/lib/auth'
import LogoutButton from './LogoutButton'
import Link from 'next/link'

export default async function Header() {
  const user = await getUser()
  if (!user) return null

  return (
    <header className="sticky top-0 bg-white border-b z-40 px-4 h-12 flex items-center justify-between">
      <Link href="/exams" className="font-bold text-sm tracking-tight">
        Pass<span className="text-[#f97316]">On</span>
      </Link>
      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-400 hidden sm:block">{user.email}</span>
        <LogoutButton />
      </div>
    </header>
  )
}
