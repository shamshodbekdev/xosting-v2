import { ArrowLeft } from "lucide-react";
import { Aurora } from "@/components/ui/Aurora";
import { Logo } from "@/components/ui/Logo";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 text-center">
      <Aurora />
      <Logo className="relative h-8" />
      <p className="relative mt-10 text-8xl font-semibold tracking-tighter text-gradient">404</p>
      <Link
        href="/"
        className="relative mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm text-white/80 transition-colors hover:bg-white/[0.08] hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        xosting.net
      </Link>
    </main>
  );
}
