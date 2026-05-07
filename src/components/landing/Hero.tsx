import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function Hero() {
  return (
    <section className="px-5 py-16 md:py-24">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-brand font-semibold text-sm mb-3">
            공무원 9급 기출 문제풀이
          </p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5 text-ink">
            6년치 기출,
            <br />
            손바닥 위에서.
          </h1>
          <p className="text-ink-muted text-base md:text-lg mb-8">
            2020~2025년 국가직 9급 기출 5,840문항을
            <br className="hidden sm:block" />
            시험 모드와 자동 오답노트로 풀어보세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#"
              className={cn(buttonVariants({ variant: "brand", size: "lg" }))}
              aria-label="App Store에서 다운로드 (출시 예정)"
            >
              App Store
            </a>
            <a
              href="#"
              className={cn(buttonVariants({ variant: "brand", size: "lg" }))}
              aria-label="Google Play에서 다운로드 (출시 예정)"
            >
              Google Play
            </a>
          </div>
          <p className="text-xs text-ink-muted mt-3">
            * 앱 출시 전입니다. 웹에서 미리 체험하기:&nbsp;
            <Link href="/login" className="text-brand underline">
              로그인 후 문제 보기
            </Link>
          </p>
        </div>

        {/* 핸드폰 mockup 자리 — 앱 출시 후 스크린샷으로 교체 */}
        <div className="hidden md:block relative aspect-[9/16] max-w-xs mx-auto">
          <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-brand-light to-white border-8 border-ink shadow-2xl" />
          <div className="absolute inset-4 rounded-[2rem] bg-white flex items-center justify-center text-ink-muted text-sm text-center">
            앱 화면 스크린샷
            <br />
            (앱 출시 후 교체)
          </div>
        </div>
      </div>
    </section>
  );
}
