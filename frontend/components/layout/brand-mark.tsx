import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3" aria-label="KaamSetu home">
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-sm font-extrabold text-primary-foreground shadow-sm transition-transform group-hover:-rotate-6">
        K
      </span>
      {!compact && (
        <span className="font-heading text-lg font-extrabold tracking-[-0.04em] text-foreground">
          Kaam<span className="text-primary">Setu</span>
          <ArrowUpRight className="ml-1 inline size-3.5 text-accent-strong" aria-hidden="true" />
        </span>
      )}
    </Link>
  );
}
