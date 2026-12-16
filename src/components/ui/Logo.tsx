import { Monogram } from "./Monogram";

export function Logo({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Monogram className="h-9 w-auto text-gold" />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.35rem] tracking-[0.32em] text-ivory">JEMI&apos;S</span>
          <span className="mt-1 text-[0.52rem] tracking-[0.55em] text-gold">CUISINE</span>
        </span>
      )}
    </span>
  );
}
