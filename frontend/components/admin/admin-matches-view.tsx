"use client";

import { useState } from "react";
import { ArrowRight, Check, Plus, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { SectionHeader } from "@/components/shared/section-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMarketplaceState } from "@/hooks/use-marketplace-state";
import { formatInr } from "@/lib/formatters";

export function AdminMatchesView() {
  const { state, addAdminMatch } = useMarketplaceState();
  const [requestId, setRequestId] = useState(state.requests[0]?.id ?? "");
  const [freelancerId, setFreelancerId] = useState(state.freelancers[0]?.id ?? "");
  const matches = state.matches;
  const createMatch = () => { if (!requestId || !freelancerId) return; addAdminMatch(requestId, freelancerId); toast.success("Manual match created"); };
  return <div className="space-y-8"><SectionHeader eyebrow="Matches" title="Make the right introduction." description="System suggestions are a starting point. Admin can create a manual match when context matters more than the score." action={<Button onClick={createMatch} className="rounded-full"><Plus aria-hidden="true" /> Create manual match</Button>} /><Card className="border-primary/10 bg-secondary/30 shadow-none"><CardContent className="grid gap-4 p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end"><div className="space-y-2"><label className="text-sm font-semibold" htmlFor="match-request">Request</label><Select value={requestId} onValueChange={setRequestId}><SelectTrigger id="match-request" className="bg-white"><SelectValue placeholder="Choose a request" /></SelectTrigger><SelectContent>{state.requests.filter((request) => request.status !== "closed").map((request) => <SelectItem key={request.id} value={request.id}>{request.title}</SelectItem>)}</SelectContent></Select></div><div className="space-y-2"><label className="text-sm font-semibold" htmlFor="match-freelancer">Freelancer</label><Select value={freelancerId} onValueChange={setFreelancerId}><SelectTrigger id="match-freelancer" className="bg-white"><SelectValue placeholder="Choose a freelancer" /></SelectTrigger><SelectContent>{state.freelancers.map((freelancer) => <SelectItem key={freelancer.id} value={freelancer.id}>{freelancer.name} · {freelancer.skill}</SelectItem>)}</SelectContent></Select></div><Button type="button" onClick={createMatch} className="sm:mb-0"><Sparkles aria-hidden="true" /> Match</Button></CardContent></Card><div className="grid gap-4 lg:grid-cols-2">{matches.map((match) => { const request = state.requests.find((item) => item.id === match.requestId); const freelancer = state.freelancers.find((item) => item.id === match.freelancerId); if (!request || !freelancer) return null; return <Card key={match.id} className="border-border bg-white shadow-none"><CardContent className="p-5"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">{match.source} match</p><h2 className="mt-2 font-heading text-lg font-bold">{freelancer.name}</h2><p className="mt-1 text-sm text-muted-foreground">for {request.title}</p></div><StatusBadge status={match.status} /></div><div className="mt-5 flex items-center justify-between gap-4 border-t border-border pt-4 text-sm"><span className="text-muted-foreground">{freelancer.skill} · {formatInr(request.budget)}</span>{match.status === "accepted" && <span className="inline-flex items-center gap-1 font-semibold text-success"><Check className="size-3.5" aria-hidden="true" /> Job opened</span>}{match.status === "selected" && <span className="inline-flex items-center gap-1 font-semibold text-primary">Waiting on acceptance <ArrowRight className="size-3.5" aria-hidden="true" /></span>}</div></CardContent></Card>})}</div></div>;
}
