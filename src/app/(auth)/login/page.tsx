'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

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
        <div className="text-center mb-10">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            Pass<span className="text-[#f97316]">On</span>
          </Link>
          <p className="text-white/40 text-sm mt-2">공무원 기출문제 풀이</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-white/70">이메일</Label>
            <Input
              id="email"
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-[#f97316]/40 focus-visible:border-[#f97316]/60"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password" className="text-white/70">비밀번호</Label>
            <Input
              id="password"
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-[#f97316]/40 focus-visible:border-[#f97316]/60"
            />
          </div>

          {error && <p className="text-red-400 text-xs px-1">{error}</p>}

          <Button type="submit" disabled={loading} className="w-full mt-1">
            {loading ? '로그인 중...' : '로그인'}
          </Button>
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
