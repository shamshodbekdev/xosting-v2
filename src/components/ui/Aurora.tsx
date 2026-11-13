import { cn } from "@/lib/utils";

/** Animated aurora backdrop: blurred gradient blobs + fine grid + film grain. Pure CSS, GPU-friendly. */
export function Aurora({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute left-1/2 top-[-18%] h-[720px] w-[1200px] -translate-x-1/2 opacity-80">
        <div className="absolute left-[8%] top-[10%] h-[460px] w-[620px] animate-aurora-1 rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.55),transparent)] blur-[60px] will-change-transform" />
        <div className="absolute right-[6%] top-[0%] h-[420px] w-[560px] animate-aurora-2 rounded-full bg-[radial-gradient(closest-side,rgb(34_211_238/0.38),transparent)] blur-[70px] will-change-transform" />
        <div className="absolute left-[32%] top-[30%] h-[380px] w-[520px] animate-aurora-3 rounded-full bg-[radial-gradient(closest-side,rgb(139_92_246/0.35),transparent)] blur-[80px] will-change-transform" />
      </div>
      <div className="absolute inset-0 bg-grid mask-fade-y" />
      <div className="absolute inset-0 noise opacity-[0.035] mix-blend-overlay" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink-950" />
    </div>
  );
}
