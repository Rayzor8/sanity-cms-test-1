import { SanityLive } from "@/sanity/lib/live";
import Link from "next/link";

export default function FrontendLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900">
      <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-10">
        <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-semibold tracking-tight text-lg">
            GlowStudio
          </Link>
          <div className="flex gap-6 text-sm font-medium">
            <Link href="/" className="hover:text-rose-500">
              Home
            </Link>
            <Link href="/about" className="hover:text-rose-500">
              About
            </Link>
            <Link href="/works" className="hover:text-rose-500">
              Works
            </Link>
          </div>
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      <SanityLive />
    </div>
  );
}
