import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function MetricCard({ label, value, detail, icon: Icon, tone = "primary", trend }: { label: string; value: string; detail: string; icon: LucideIcon; tone?: "primary" | "accent" | "success" | "neutral"; trend?: "up" | "down" }) {
  const iconClass = { primary: "bg-secondary text-primary", accent: "bg-accent text-accent-foreground", success: "bg-[#e8f5ef] text-success", neutral: "bg-muted text-muted-foreground" }[tone];
  return <Card className="border-border bg-white shadow-none"><CardContent className="p-5"><div className="flex items-start justify-between gap-4"><span className={`flex size-10 items-center justify-center rounded-xl ${iconClass}`}><Icon className="size-4" aria-hidden="true" /></span>{trend && <span className={`inline-flex items-center gap-1 text-xs font-bold ${trend === "up" ? "text-success" : "text-destructive"}`}>{trend === "up" ? <ArrowUpRight className="size-3.5" aria-hidden="true" /> : <ArrowDownRight className="size-3.5" aria-hidden="true" />}{trend === "up" ? "12%" : "4%"}</span>}</div><p className="mt-5 text-sm font-semibold text-muted-foreground">{label}</p><p className="mt-1 font-heading text-2xl font-extrabold tracking-[-0.04em] text-foreground">{value}</p><p className="mt-1 text-xs text-muted-foreground">{detail}</p></CardContent></Card>;
}
