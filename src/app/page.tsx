import { redirect } from 'next/navigation'
import { getUser } from '@/lib/auth'
import Link from 'next/link'

export default async function LandingPage() {
  const user = await getUser()
  if (user) redirect('/exams')

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
      {/* 헤더 */}
      <header className="flex items-center justify-between px-6 py-4">
        <span className="font-bold text-lg tracking-tight">
          Pass<span className="text-[#f97316]">On</span>
        </span>
        <Link
          href="/login"
          className="text-sm text-white/60 hover:text-white transition-colors"
        >
          로그인
        </Link>
      </header>

      {/* 히어로 */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-12 pb-20">
        <span className="inline-block mb-6 text-xs font-semibold tracking-widest uppercase text-[#f97316] border border-[#f97316]/30 rounded-full px-4 py-1.5">
          국가직 · 지방직 9급 기출문제
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">
          합격의<br />
          <span className="text-[#f97316]">지름길</span>
        </h1>
        <p className="text-white/50 text-base sm:text-lg max-w-xs leading-relaxed mb-10">
          2020~2025년 6년치 기출문제를<br />
          언제 어디서나 스마트하게 풀자
        </p>
        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
          <Link
            href="/signup"
            className="flex-1 bg-[#f97316] hover:bg-[#ea6d0c] text-white font-semibold text-sm py-3 rounded-xl text-center transition-colors"
          >
            무료로 시작하기
          </Link>
          <Link
            href="/login"
            className="flex-1 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm py-3 rounded-xl text-center transition-colors"
          >
            로그인
          </Link>
        </div>
      </section>

      {/* 기능 카드 */}
      <section className="px-6 pb-16 max-w-lg mx-auto w-full">
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: '📚', label: '기출풀이', desc: '전 과목\n기출문제' },
            { icon: '❌', label: '오답노트', desc: '틀린 문제\n자동 정리' },
            { icon: '⏱️', label: '시험 모드', desc: '실전처럼\n20분 타이머' },
          ].map(({ icon, label, desc }) => (
            <div
              key={label}
              className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center"
            >
              <div className="text-2xl mb-2">{icon}</div>
              <div className="text-sm font-semibold mb-1">{label}</div>
              <div className="text-xs text-white/40 leading-snug whitespace-pre-line">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 하단 */}
      <footer className="text-center text-xs text-white/20 pb-8 space-y-2">
        <p>© 2026 PassOn. All rights reserved.</p>
        <div className="flex justify-center gap-4">
          <a href="/terms" className="hover:text-white/50 transition-colors">이용약관</a>
          <a href="/privacy" className="hover:text-white/50 transition-colors">개인정보처리방침</a>
        </div>
      </footer>
    </main>
  )
}
