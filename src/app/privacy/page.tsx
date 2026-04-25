import Link from 'next/link'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <Link href="/" className="text-lg font-bold">
          Pass<span className="text-[#f97316]">On</span>
        </Link>
      </header>
      <main className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold mb-6">개인정보처리방침</h1>
        <p className="text-white/40">출시 전 작성 예정입니다.</p>
      </main>
    </div>
  )
}
