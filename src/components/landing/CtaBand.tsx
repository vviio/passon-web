import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CtaBand() {
  return (
    <section className="px-5 py-16 bg-ink text-white">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          시험 D-day, 어디서든 풀자.
        </h2>
        <p className="text-gray-300 mb-8">앱 받으면 오프라인에서도 풀 수 있어요.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="#" className={cn(buttonVariants({ variant: "brand", size: "lg" }))}>
            App Store
          </a>
          <a href="#" className={cn(buttonVariants({ variant: "brand", size: "lg" }))}>
            Google Play
          </a>
        </div>
      </div>
    </section>
  );
}
