import Link from "next/link";

export function LandingHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-5 h-14 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg tracking-tight">
          패스온<span className="text-brand">.</span>
        </Link>
        <Link href="/login" className="text-sm text-ink-muted hover:text-ink">
          로그인
        </Link>
      </div>
    </header>
  );
}
