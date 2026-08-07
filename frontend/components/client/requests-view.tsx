"use client";

import { useState } from "react";
import { ArrowRight, CalendarDays, ChevronDown, ChevronUp, Pause, Play, Plus, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { CompletionReview } from "@/components/client/completion-review";
import { RequestForm } from "@/components/client/request-form";
import { SectionHeader } from "@/components/shared/section-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useMarketplaceState } from "@/hooks/use-marketplace-state";
import { formatDate, formatInr } from "@/lib/formatters";

export function RequestsView() {
  const { state, session, createRequest, toggleRequestSuggestions, selectMatch } = useMarketplaceState();
  const [isCreating, setIsCreating] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(state.requests[0]?.id ?? null);
  const clientId = session?.userId ?? "user-client-1";
  const kyc = state.kycRecords.find((record) => record.userId === clientId);
  const requests = state.requests.filter((request) => request.clientId === clientId);

  const postRequest = (values: Omit<Parameters<typeof createRequest>[0], "clientId">) => {
    if (kyc?.status !== "approved") {
      toast.error("KYC approval is required before posting");
      return;
    }
    createRequest({ ...values, clientId });
    setIsCreating(false);
    toast.success("Request posted", { description: "Verified freelancer suggestions will appear here." });
  };

  return (
    <div className="space-y-8">
      <SectionHeader eyebrow="Requests" title="Turn a need into a clear brief." description="Post the work, budget, and deadline. Review suggested people without losing the original context." action={<Button onClick={() => setIsCreating((current) => !current)} className="rounded-full">{isCreating ? "Close form" : <><Plus aria-hidden="true" /> Post work</>}</Button>} />
      {isCreating && <Card className="border-primary/20 bg-white shadow-xl shadow-primary/5"><CardHeader><CardTitle className="text-display text-xl">Post a new request</CardTitle><CardDescription>Specific beats polished. Tell people what a good outcome looks like.</CardDescription></CardHeader><CardContent><RequestForm categories={state.settings.categories} onSubmit={postRequest} onCancel={() => setIsCreating(false)} /></CardContent></Card>}
      {kyc?.status !== "approved" && <Alert className="border-warning/20 bg-[#fff7e6]"><Sparkles className="size-4 text-warning" aria-hidden="true" /><AlertTitle>KYC approval unlocks posting</AlertTitle><AlertDescription>Your Explore experience is open now. Complete and receive approval on KYC before you post, match, or accept work.</AlertDescription></Alert>}
      <div className="flex items-center justify-between"><div><p className="text-sm font-semibold text-muted-foreground"><span className="font-heading text-lg text-foreground">{requests.length}</span> requests</p></div><div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex"><span className="size-2 rounded-full bg-primary" /> system suggestions are mock matches</div></div>
      <div className="space-y-4">
        {requests.map((request) => {
          const matches = state.matches.filter((match) => match.requestId === request.id);
          const isOpen = expanded === request.id;
          return <Card key={request.id} className="overflow-hidden border-border bg-white shadow-none"><button type="button" className="flex w-full items-start justify-between gap-5 p-5 text-left sm:p-6" onClick={() => setExpanded(isOpen ? null : request.id)} aria-expanded={isOpen}><span className="min-w-0"><span className="flex flex-wrap items-center gap-2"><span className="font-heading text-lg font-bold text-foreground">{request.title}</span><StatusBadge status={request.status} /></span><span className="mt-2 block line-clamp-2 max-w-2xl text-sm leading-6 text-muted-foreground">{request.description}</span><span className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-muted-foreground"><span>{formatInr(request.budget)} budget</span><span className="inline-flex items-center gap-1"><CalendarDays className="size-3.5" aria-hidden="true" /> Due {formatDate(request.deadline)}</span><span>{request.category}</span></span></span><span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">{isOpen ? <ChevronUp className="size-4" aria-hidden="true" /> : <ChevronDown className="size-4" aria-hidden="true" />}</span></button>{isOpen && <div className="border-t border-border/70 bg-background/60 px-5 pb-5 pt-4 sm:px-6 sm:pb-6"><div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-eyebrow text-primary">Suggested people</p><p className="mt-1 text-sm text-muted-foreground">{matches.length ? `${matches.length} match${matches.length === 1 ? "" : "es"} from the marketplace` : "Suggestions will appear as people become available."}</p></div><Button variant="outline" size="sm" onClick={() => { toggleRequestSuggestions(request.id); toast.success(request.suggestionsPaused ? "Suggestions resumed" : "Suggestions paused"); }}>{request.suggestionsPaused ? <><Play aria-hidden="true" /> Resume suggestions</> : <><Pause aria-hidden="true" /> Pause suggestions</>}</Button></div>{matches.length > 0 && <div className="mt-4 grid gap-3 sm:grid-cols-2">{matches.map((match) => { const freelancer = state.freelancers.find((item) => item.id === match.freelancerId); if (!freelancer) return null; return <div key={match.id} className="flex items-center justify-between gap-3 rounded-xl border border-border bg-white p-4"><div className="min-w-0"><p className="truncate font-heading text-sm font-bold">{freelancer.name}</p><p className="mt-1 text-xs text-muted-foreground">{freelancer.skill} · {freelancer.location}</p><div className="mt-2 flex items-center gap-2"><StatusBadge status={match.status} label={match.source === "interest" ? "Interested" : undefined} /><span className="text-xs text-muted-foreground">{formatInr(freelancer.startingPrice)}+</span></div></div>{match.status === "suggested" || match.status === "interested" ? <Button size="sm" onClick={() => { selectMatch(match.id); toast.success(`${freelancer.name} selected`, { description: "They can now accept the match." }); }}>Select <ArrowRight aria-hidden="true" /></Button> : <Badge variant="outline" className="shrink-0">{match.status === "selected" ? "Waiting on them" : "In progress"}</Badge>}</div>; })}</div>}<Separator className="my-5" /><p className="text-xs leading-5 text-muted-foreground">Matches are suggested using fictional category, service area, availability, rating, and starting price data. Admin can override them in the Matches tab.</p></div>}</Card>;
        })}
      </div>
      {!requests.length && <Card className="border-dashed bg-white shadow-none"><CardContent className="flex min-h-48 flex-col items-center justify-center p-8 text-center"><Sparkles className="size-6 text-accent-strong" aria-hidden="true" /><h2 className="mt-4 font-heading font-bold">Your first brief starts here</h2><p className="mt-1 max-w-sm text-sm leading-6 text-muted-foreground">Give a good professional enough context to say yes with confidence.</p></CardContent></Card>}
      <CompletionReview />
    </div>
  );
}
