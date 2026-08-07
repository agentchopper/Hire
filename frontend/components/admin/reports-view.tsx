"use client";

import { AlertTriangle, Check, CircleAlert, Flag, MoreHorizontal } from "lucide-react";
import { toast } from "sonner";
import { SectionHeader } from "@/components/shared/section-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useMarketplaceState } from "@/hooks/use-marketplace-state";
import type { ReportStatus } from "@/lib/types";

export function ReportsView() {
  const { state, updateReport } = useMarketplaceState();
  const update = (id: string, status: ReportStatus) => { updateReport(id, status); toast.success(`Report marked ${status}`); };
  return <div className="space-y-8"><SectionHeader eyebrow="Reports" title="Handle the edge cases early." description="Disputes, spam, and fake-account flags stay visible until there is a clear resolution." /><div className="space-y-4">{state.reports.map((report) => { const status = report.status; const subject = state.users.find((user) => user.id === report.subjectId)?.name ?? state.requests.find((request) => request.id === report.subjectId)?.title ?? report.subjectId; return <Card key={report.id} className={`border-border bg-white shadow-none ${status === "open" ? "border-l-4 border-l-warning" : ""}`}><CardContent className="flex flex-col gap-5 p-5 sm:flex-row sm:items-start sm:justify-between"><div className="flex gap-4"><span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${status === "open" ? "bg-[#fff7e6] text-warning" : "bg-muted text-muted-foreground"}`}>{status === "open" ? <AlertTriangle className="size-5" aria-hidden="true" /> : <Flag className="size-5" aria-hidden="true" />}</span><div><div className="flex flex-wrap items-center gap-2"><p className="font-heading font-bold">{subject}</p><StatusBadge status={status} /></div><p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{report.reason}</p><p className="mt-2 text-xs text-muted-foreground">Reported by {state.users.find((user) => user.id === report.reporterId)?.name ?? "demo account"} · {report.subjectType}</p></div></div><DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline" size="icon" aria-label={`Actions for ${subject}`}><MoreHorizontal aria-hidden="true" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem onSelect={() => update(report.id, "investigating")}><CircleAlert className="mr-2 size-4" aria-hidden="true" /> Mark investigating</DropdownMenuItem><DropdownMenuItem onSelect={() => update(report.id, "resolved")}><Check className="mr-2 size-4" aria-hidden="true" /> Resolve report</DropdownMenuItem></DropdownMenuContent></DropdownMenu></CardContent></Card>})}</div></div>;
}
