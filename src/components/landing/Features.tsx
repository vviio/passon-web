import { BookOpen, Timer, NotebookPen, Smartphone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: BookOpen,
    title: "6년치 국가직 9급 기출",
    desc: "2020년부터 2025년까지 5,840문항. 매년 자동 업데이트.",
  },
  {
    icon: Timer,
    title: "시험 모드",
    desc: "실제 시험과 동일한 시간 제한·100문항 형식으로 연습.",
  },
  {
    icon: NotebookPen,
    title: "자동 오답노트",
    desc: "틀린 문제는 자동 저장. 시험 직전 복습용으로 그대로.",
  },
  {
    icon: Smartphone,
    title: "출퇴근길에 한 손으로",
    desc: "지하철·버스에서 5분만 있어도 10문항. 앱 최적화.",
  },
];

export function Features() {
  return (
    <section className="px-5 py-16 md:py-24">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 text-ink">
          왜 패스온인가요?
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {features.map((f) => (
            <Card key={f.title} className="border-gray-100">
              <CardContent className="p-6">
                <f.icon className="w-8 h-8 text-brand mb-4" />
                <h3 className="font-bold mb-2 text-ink">{f.title}</h3>
                <p className="text-sm text-ink-muted">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
