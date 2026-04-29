"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErr(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setErr("이메일 또는 비밀번호가 잘못됐어요.");
      return;
    }
    router.push("/exams");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="px-5 h-14 flex items-center border-b border-gray-100">
        <Link href="/" className="font-bold text-lg tracking-tight text-ink">
          패스온<span className="text-brand">.</span>
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-5 py-10">
        <Card className="w-full max-w-sm border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-2xl text-ink">로그인</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email">이메일</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">비밀번호</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              {err && <p className="text-sm text-red-600">{err}</p>}
              <Button type="submit" variant="brand" className="w-full" disabled={loading}>
                {loading ? "처리 중..." : "로그인"}
              </Button>
              <p className="text-sm text-center text-ink-muted">
                계정이 없으신가요?{" "}
                <Link href="/signup" className="text-brand underline">
                  가입하기
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
