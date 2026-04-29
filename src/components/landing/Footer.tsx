import Link from "next/link";

export function Footer() {
  return (
    <footer className="px-5 py-10 border-t border-gray-100 text-sm text-ink-muted">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="font-bold text-ink">패스온</div>
          <div className="text-xs mt-1">공무원 9급 기출 문제풀이</div>
        </div>
        <div className="flex gap-5 text-xs">
          <Link href="/terms" className="hover:text-ink">이용약관</Link>
          <Link href="/privacy" className="hover:text-ink">개인정보처리방침</Link>
          <a href="mailto:decemv14@gmail.com" className="hover:text-ink">문의</a>
        </div>
      </div>
    </footer>
  );
}
