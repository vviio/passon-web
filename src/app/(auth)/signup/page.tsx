'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

export default function SignupPage() {
  const router = useRouter()
  const supabase = createClient()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [nickname, setNickname] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const { error } = await supabase.auth.signUp({ email, password, options: { data: { nickname } } })
    setLoading(false)
    if (error) { setError(error.message); return }
    router.push('/exams')
    router.refresh()
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            Pass<span className="text-[#f97316]">On</span>
          </Link>
          <p className="text-white/40 text-sm mt-2">무료로 시작하세요</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="email" required placeholder="이메일"
            value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder-white/30 outline-none focus:border-[#f97316]/60 focus:ring-1 focus:ring-[#f97316]/40 transition-colors"
          />
          <input
            type="password" required minLength={8} placeholder="비밀번호 (8자 이상)"
            value={password} onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder-white/30 outline-none focus:border-[#f97316]/60 focus:ring-1 focus:ring-[#f97316]/40 transition-colors"
          />
          <input
            type="text" required placeholder="닉네임"
            value={nickname} onChange={(e) => setNickname(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder-white/30 outline-none focus:border-[#f97316]/60 focus:ring-1 focus:ring-[#f97316]/40 transition-colors"
          />
          {error && <p className="text-red-400 text-xs px-1">{error}</p>}
          <button
            type="submit" disabled={loading}
            className="w-full bg-[#f97316] hover:bg-[#ea6d0c] disabled:opacity-50 text-white font-semibold py-3 rounded-xl text-sm transition-colors mt-1"
          >
            {loading ? '가입 중...' : '가입하기'}
          </button>
        </form>

        <p className="text-center text-sm text-white/30 mt-6">
          이미 계정이 있나요?{' '}
          <Link href="/login" className="text-[#f97316] font-medium hover:underline">
            로그인
          </Link>
        </p>
      </div>
    </main>
  )
}
