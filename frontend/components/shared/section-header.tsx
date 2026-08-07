import type { ReactNode } from "react";

export function SectionHeader({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: ReactNode }) {
  return <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-eyebrow text-primary">{eyebrow ?? "Workspace"}</p><h1 className="mt-2 text-display text-3xl sm:text-4xl">{title}</h1>{description && <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">{description}</p>}</div>{action && <div className="shrink-0">{action}</div>}</div>;
}
