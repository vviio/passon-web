import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { LandingHeader } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Stats } from "@/components/landing/Stats";
import { Features } from "@/components/landing/Features";
import { CtaBand } from "@/components/landing/CtaBand";
import { Footer } from "@/components/landing/Footer";

export default async function HomePage() {
  const user = await getUser();
  if (user) redirect("/exams");

  return (
    <>
      <LandingHeader />
      <main>
        <Hero />
        <Stats />
        <Features />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
