import { Badge } from "@/components/ui/badge";
import { formatStatusLabel } from "@/lib/formatters";

const toneByStatus: Record<string, string> = {
  approved: "border-success/20 bg-[#e8f5ef] text-success hover:bg-[#e8f5ef]",
  active: "border-success/20 bg-[#e8f5ef] text-success hover:bg-[#e8f5ef]",
  available: "border-success/20 bg-[#e8f5ef] text-success hover:bg-[#e8f5ef]",
  completed: "border-success/20 bg-[#e8f5ef] text-success hover:bg-[#e8f5ef]",
  rejected: "border-destructive/20 bg-[#fff0f1] text-destructive hover:bg-[#fff0f1]",
  blocked: "border-destructive/20 bg-[#fff0f1] text-destructive hover:bg-[#fff0f1]",
  disputed: "border-destructive/20 bg-[#fff0f1] text-destructive hover:bg-[#fff0f1]",
  warning: "border-warning/20 bg-[#fff7e6] text-warning hover:bg-[#fff7e6]",
  submitted: "border-warning/20 bg-[#fff7e6] text-warning hover:bg-[#fff7e6]",
  draft: "border-warning/20 bg-[#fff7e6] text-warning hover:bg-[#fff7e6]",
  in_progress: "border-primary/20 bg-secondary text-primary hover:bg-secondary",
  matched: "border-primary/20 bg-secondary text-primary hover:bg-secondary",
  selected: "border-primary/20 bg-secondary text-primary hover:bg-secondary",
  accepted: "border-primary/20 bg-secondary text-primary hover:bg-secondary",
  open: "border-primary/20 bg-secondary text-primary hover:bg-secondary",
  paused: "border-border bg-muted text-muted-foreground hover:bg-muted",
  inactive: "border-border bg-muted text-muted-foreground hover:bg-muted",
};

export function StatusBadge({ status, label }: { status: string; label?: string }) {
  return <Badge variant="outline" className={toneByStatus[status] ?? "border-border bg-muted text-muted-foreground hover:bg-muted"}>{label ?? formatStatusLabel(status)}</Badge>;
}
