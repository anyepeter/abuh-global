import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={cn("h-9 w-9", className)}>
      <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="2" />
      <circle cx="24" cy="24" r="12.5" stroke="currentColor" strokeWidth="2" />
      <path d="M3 24h42M24 3v42" stroke="currentColor" strokeWidth="2" />
      <circle cx="24" cy="24" r="3" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className, light = true }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <LogoMark className="text-gold-400" />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-[17px] font-bold tracking-[0.08em]", light ? "text-white" : "text-navy-950")}>
          ABUH GLOBAL
        </span>
        <span className={cn("mt-1 text-[10px] font-medium tracking-[0.2em]", light ? "text-white/55" : "text-navy-500")}>
          PEOPLE • PRODUCTS • POSSIBILITIES
        </span>
      </span>
    </span>
  );
}
