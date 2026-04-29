import Header from "@/components/Header";
import Nav from "@/components/Nav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen pb-16">
      <Header />
      {children}
      <Nav />
    </div>
  );
}
