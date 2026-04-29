import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = { title: "시험 목록" };

export default async function ExamsPage() {
  const supabase = await createClient();

  const { data, error } = await supabase.from("exams").select("year, subject");

  if (error) return <main className="p-8 text-red-600">에러: {error.message}</main>;
  if (!data || data.length === 0)
    return <main className="p-8 text-ink-muted">데이터가 없습니다.</main>;

  const grouped = data.reduce<Record<number, Set<string>>>((acc, row) => {
    if (!acc[row.year]) acc[row.year] = new Set();
    acc[row.year].add(row.subject);
    return acc;
  }, {});

  const years = Object.keys(grouped)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <>
      {/* 앱 다운로드 유도 띠 */}
      <div className="bg-brand-light border-b border-brand/20 px-5 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <p className="text-sm text-ink">
            앱에서 더 편하게 — 시험 모드·오답노트는 앱에서만 제공돼요.
          </p>
          <a href="#" className="text-sm font-semibold text-brand whitespace-nowrap">
            앱 받기 →
          </a>
        </div>
      </div>

      <main className="flex-1 px-5 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold mb-2 text-ink">시험 목록</h1>
          <p className="text-ink-muted mb-6">연도별로 골라 풀어보세요.</p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {years.map((year) => {
              const subjectCount = grouped[year].size;
              return (
                <Link key={year} href={`/exams/${year}`}>
                  <Card className="hover:ring-brand cursor-pointer transition-all hover:shadow-md">
                    <CardContent className="p-5">
                      <p className="text-2xl font-bold text-ink">{year}</p>
                      <p className="text-xs text-ink-muted mt-1">{subjectCount}과목</p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
    </>
  );
}
