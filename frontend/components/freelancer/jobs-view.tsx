"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check, ChevronDown, ChevronUp, Clock3, Hand, Send, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import { SectionHeader } from "@/components/shared/section-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useMarketplaceState } from "@/hooks/use-marketplace-state";
import { formatDate, formatInr } from "@/lib/formatters";

export function JobsView() {
  const { state, session, expressInterest, acceptMatch, rejectMatch, updateJobStatus } = useMarketplaceState();
  const freelancerId = session?.userId ?? "user-freelancer-1";
  const profile = state.freelancers.find((item) => item.userId === freelancerId);
  const [filter, setFilter] = useState<"open" | "active" | "completed">("open");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [submissionNote, setSubmissionNote] = useState("");
  const openRequests = state.requests.filter((request) => request.status === "open");
  const activeJobs = state.jobs.filter((job) => job.freelancerId === freelancerId && ["accepted", "in_progress", "submitted", "disputed"].includes(job.status));
  const completedJobs = state.jobs.filter((job) => job.freelancerId === freelancerId && job.status === "completed");
  const rows = useMemo(() => {
    if (filter === "open") return openRequests.map((request) => ({ request, job: null }));
    const jobs = filter === "active" ? activeJobs : completedJobs;
    return jobs.map((job) => ({ request: state.requests.find((request) => request.id === job.requestId), job }));
  }, [activeJobs, completedJobs, filter, openRequests, state.requests]);

  return (
    <div className="space-y-8">
      <SectionHeader eyebrow="Jobs" title="Work that fits your way of working." description="Browse public briefs, express interest, and keep accepted work moving through clear states." />
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Job filters">
        {([ ["open", "Open requests"], ["active", "Active jobs"], ["completed", "Completed"] ] as const).map(([value, label]) => <button key={value} type="button" role="tab" aria-selected={filter === value} onClick={() => setFilter(value)} className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${filter === value ? "bg-primary text-primary-foreground" : "bg-white text-muted-foreground hover:bg-muted"}`}>{label}</button>)}
      </div>
      {filter === "open" && <Card className="border-primary/10 bg-[#152033] text-white shadow-none"><CardContent className="flex items-center gap-4 p-5"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground"><Sparkles className="size-5" aria-hidden="true" /></span><div><p className="font-heading font-bold">Open briefs are visible to approved freelancers.</p><p className="mt-1 text-sm leading-6 text-white/65">Express interest when the outcome, budget, and timeline fit. Clients make the first selection.</p></div></CardContent></Card>}
      <div className="space-y-4">
        {rows.map(({ request, job }) => {
          if (!request) return null;
          const matching = state.matches.find((match) => match.requestId === request.id && match.freelancerId === profile?.id);
          const isExpanded = expanded === request.id;
          return <Card key={request.id} className="overflow-hidden border-border bg-white shadow-none"><button type="button" onClick={() => setExpanded(isExpanded ? null : request.id)} className="flex w-full items-start justify-between gap-5 p-5 text-left sm:p-6" aria-expanded={isExpanded}><span className="min-w-0"><span className="flex flex-wrap items-center gap-2"><span className="font-heading text-lg font-bold text-foreground">{request.title}</span>{job && <StatusBadge status={job.status} />}{matching?.status === "interested" && <StatusBadge status="interested" label="Interest sent" />}</span><span className="mt-2 block line-clamp-2 max-w-2xl text-sm leading-6 text-muted-foreground">{request.description}</span><span className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-muted-foreground"><span>{request.category}</span><span>{formatInr(request.budget)}</span><span>Due {formatDate(request.deadline)}</span></span></span><span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">{isExpanded ? <ChevronUp className="size-4" aria-hidden="true" /> : <ChevronDown className="size-4" aria-hidden="true" />}</span></button>
            {isExpanded && <div className="border-t border-border/70 bg-background/60 p-5 sm:p-6"><div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between"><div><p className="text-eyebrow text-primary">{filter === "open" ? "Your response" : "Current job"}</p><p className="mt-1 text-sm leading-6 text-muted-foreground">{filter === "open" ? "A client will review your interest alongside system suggestions." : "Use the state transition buttons to simulate the work lifecycle."}</p></div>{filter === "open" ? matching?.status === "selected" ? <div className="flex flex-wrap gap-2"><Button onClick={() => { acceptMatch(matching.id); toast.success("Match accepted", { description: "Your job chat is ready." }); }}><Check aria-hidden="true" /> Accept match</Button><Button variant="outline" onClick={() => { rejectMatch(matching.id); toast.success("Match declined"); }}><X aria-hidden="true" /> Decline</Button></div> : matching?.status === "interested" ? <Badge variant="outline" className="border-success/20 bg-[#e8f5ef] text-success">Interest sent</Badge> : <Button onClick={() => { expressInterest(request.id, profile?.id ?? ""); toast.success("Interest sent to the client"); }}><Hand aria-hidden="true" /> Express interest</Button> : job?.status === "accepted" ? <Button onClick={() => { updateJobStatus(job.id, "in_progress"); toast.success("Job moved to in progress"); }}><ArrowRight aria-hidden="true" /> Start work</Button> : job?.status === "in_progress" ? <Button onClick={() => { if (!submissionNote.trim()) return; updateJobStatus(job.id, "submitted", submissionNote.trim()); setSubmissionNote(""); toast.success("Work submitted for review"); }} disabled={!submissionNote.trim()}><Send aria-hidden="true" /> Submit work</Button> : job?.status === "submitted" ? <Badge variant="outline" className="border-warning/20 bg-[#fff7e6] text-warning">Waiting for client review</Badge> : null}</div>
              {job?.status === "in_progress" && <div className="mt-5 space-y-2"><label htmlFor={`submission-${job.id}`} className="text-sm font-semibold">Submission note</label><Textarea id={`submission-${job.id}`} value={submissionNote} onChange={(event) => setSubmissionNote(event.target.value)} placeholder="What is ready, and what should the client review?" /></div>}
              {filter === "open" && <div className="mt-5 grid gap-3 sm:grid-cols-3"><div className="rounded-xl border border-border bg-white p-4"><p className="text-xs text-muted-foreground">Fit signal</p><p className="mt-1 font-heading font-bold">Category match</p></div><div className="rounded-xl border border-border bg-white p-4"><p className="text-xs text-muted-foreground">Client budget</p><p className="mt-1 font-heading font-bold">{formatInr(request.budget)}</p></div><div className="rounded-xl border border-border bg-white p-4"><p className="text-xs text-muted-foreground">Due</p><p className="mt-1 font-heading font-bold">{formatDate(request.deadline)}</p></div></div>}
              {job?.status === "submitted" && job.submissionNote && <div className="mt-5 rounded-xl border border-warning/20 bg-[#fff7e6] p-4 text-sm leading-6 text-foreground"><p className="font-heading font-bold">Your submission</p><p className="mt-1">{job.submissionNote}</p></div>}
              {matching?.status === "selected" && <div className="mt-5 flex items-center gap-2 rounded-xl bg-secondary p-4 text-sm text-primary"><Check className="size-4" aria-hidden="true" /> The client selected you. Accepting this match creates the job chat.</div>}
            </div>}
          </Card>;
        })}
        {!rows.length && <Card className="border-dashed bg-white shadow-none"><CardContent className="flex min-h-48 flex-col items-center justify-center p-8 text-center"><Clock3 className="size-6 text-muted-foreground" aria-hidden="true" /><h2 className="mt-4 font-heading font-bold">Nothing in this view yet</h2><p className="mt-1 text-sm text-muted-foreground">Try another job filter when your workflow changes.</p></CardContent></Card>}
      </div>
    </div>
  );
}
