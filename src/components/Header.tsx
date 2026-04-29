import { getUser } from "@/lib/auth";
import LogoutButton from "./LogoutButton";
import Link from "next/link";

export default async function Header() {
  const user = await getUser();
  if (!user) return null;

  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur border-b border-gray-100 z-40 px-5 h-14 flex items-center justify-between">
      <Link href="/exams" className="font-bold text-lg tracking-tight text-ink">
        패스온<span className="text-brand">.</span>
      </Link>
      <div className="flex items-center gap-3">
        <span className="text-xs text-ink-muted hidden sm:block">{user.email}</span>
        <LogoutButton />
      </div>
    </header>
  );
}
