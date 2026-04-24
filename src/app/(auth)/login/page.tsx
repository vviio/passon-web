'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

export default function LoginPage() {
  const router = useRouter()
  const supabase = createClient()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) { setError('이메일 또는 비밀번호가 잘못됐어요.'); return }
    router.push('/exams')
    router.refresh()
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm">
        {/* 로고 */}
        <div className="text-center mb-10">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            Pass<span className="text-[#f97316]">On</span>
          </Link>
          <p className="text-white/40 text-sm mt-2">공무원 기출문제 풀이</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="email" required placeholder="이메일"
            value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder-white/30 outline-none focus:border-[#f97316]/60 focus:ring-1 focus:ring-[#f97316]/40 transition-colors"
          />
          <input
            type="password" required placeholder="비밀번호"
            value={password} onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm placeholder-white/30 outline-none focus:border-[#f97316]/60 focus:ring-1 focus:ring-[#f97316]/40 transition-colors"
          />
          {error && <p className="text-red-400 text-xs px-1">{error}</p>}
          <button
            type="submit" disabled={loading}
            className="w-full bg-[#f97316] hover:bg-[#ea6d0c] disabled:opacity-50 text-white font-semibold py-3 rounded-xl text-sm transition-colors mt-1"
          >
            {loading ? '로그인 중...' : '로그인'}
          </button>
        </form>

        <p className="text-center text-sm text-white/30 mt-6">
          계정이 없나요?{' '}
          <Link href="/signup" className="text-[#f97316] font-medium hover:underline">
            회원가입
          </Link>
        </p>
      </div>
    </main>
  )
}
