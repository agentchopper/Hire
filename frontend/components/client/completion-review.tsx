"use client";

import { useState } from "react";
import { Check, MessageSquareWarning, Star } from "lucide-react";
import { toast } from "sonner";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useMarketplaceState } from "@/hooks/use-marketplace-state";
import { formatInr } from "@/lib/formatters";

export function CompletionReview() {
  const { state, session, updateJobStatus, addReview } = useMarketplaceState();
  const clientId = session?.userId ?? "user-client-1";
  const [reviewJobId, setReviewJobId] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState("");
  const jobs = state.jobs.filter((job) => job.clientId === clientId && ["submitted", "disputed", "completed"].includes(job.status));
  const reviewJob = jobs.find((job) => job.id === reviewJobId);
  const submitReview = () => {
    if (!reviewJob || body.trim().length < 10) return;
    addReview({ jobId: reviewJob.id, clientId, freelancerId: reviewJob.freelancerId, rating, body: body.trim() });
    setReviewJobId(null);
    setBody("");
    toast.success("Review shared", { description: "Thanks for closing the loop." });
  };

  if (!jobs.length) return null;
  return <Card className="border-border bg-white shadow-none"><CardHeader><p className="text-eyebrow text-primary">Current jobs</p><CardTitle className="mt-2 text-display text-xl">Close the loop with care.</CardTitle></CardHeader><CardContent className="space-y-3">{jobs.map((job) => { const request = state.requests.find((item) => item.id === job.requestId); const freelancer = state.freelancers.find((item) => item.userId === job.freelancerId); const alreadyReviewed = state.reviews.some((review) => review.jobId === job.id); return <div key={job.id} className="flex flex-col gap-4 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><p className="truncate font-heading font-bold">{request?.title}</p><StatusBadge status={job.status} /></div><p className="mt-1 text-sm text-muted-foreground">{freelancer?.name} · {formatInr(job.agreedBudget)}</p>{job.submissionNote && <p className="mt-3 line-clamp-2 text-sm leading-6 text-foreground">“{job.submissionNote}”</p>}</div><div className="flex shrink-0 flex-wrap gap-2">{job.status === "submitted" && <><Button size="sm" onClick={() => { updateJobStatus(job.id, "completed"); toast.success("Job marked complete"); }}><Check aria-hidden="true" /> Approve work</Button><Button size="sm" variant="outline" onClick={() => { updateJobStatus(job.id, "disputed"); toast.warning("Dispute opened"); }}><MessageSquareWarning aria-hidden="true" /> Raise dispute</Button></>}{job.status === "completed" && !alreadyReviewed && <Button size="sm" variant="outline" onClick={() => setReviewJobId(job.id)}><Star aria-hidden="true" /> Leave review</Button>}{alreadyReviewed && <span className="inline-flex items-center gap-1 text-xs font-semibold text-success"><Check className="size-3.5" aria-hidden="true" /> Reviewed</span>}</div></div>})}</CardContent><Dialog open={Boolean(reviewJobId)} onOpenChange={(open) => !open && setReviewJobId(null)}><DialogContent><DialogHeader><DialogTitle className="text-display text-xl">How did the work feel?</DialogTitle><DialogDescription>Your review helps the next client make a more confident choice.</DialogDescription></DialogHeader><div className="space-y-5"><div className="flex justify-center gap-2" aria-label="Rating"><span className="sr-only">Choose a rating from 1 to 5</span>{[1, 2, 3, 4, 5].map((value) => <button key={value} type="button" onClick={() => setRating(value)} aria-label={`${value} star${value === 1 ? "" : "s"}`} className="rounded-lg p-2 focus-visible:ring-2 focus-visible:ring-primary"><Star className={`size-7 ${value <= rating ? "fill-accent-strong text-accent-strong" : "text-border"}`} aria-hidden="true" /></button>)}</div><Textarea value={body} onChange={(event) => setBody(event.target.value)} placeholder="Share one useful detail about the experience…" className="min-h-28" />{body.length > 0 && body.trim().length < 10 && <p className="text-sm text-destructive">Add at least 10 characters.</p>}</div><DialogFooter><Button variant="outline" onClick={() => setReviewJobId(null)}>Cancel</Button><Button onClick={submitReview} disabled={body.trim().length < 10}>Publish review</Button></DialogFooter></DialogContent></Dialog></Card>;
}
