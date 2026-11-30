import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  light = false,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  light?: boolean;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p
        className={cn(
          "mb-4 inline-flex items-center gap-3 text-sm font-semibold",
          light ? "text-gold-300" : "text-gold-700"
        )}
      >
        <span className="h-px w-8 bg-current" />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "text-[2rem] font-bold leading-[1.08] sm:text-[2.6rem]",
          light ? "text-white" : "text-navy-950"
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p className={cn("mt-5 text-[17px] leading-relaxed", light ? "text-white/70" : "text-navy-600")}>{intro}</p>
      ) : null}
    </div>
  );
}
