"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, BriefcaseBusiness, CircleUserRound, ShieldCheck } from "lucide-react";
import { BrandMark } from "@/components/layout/brand-mark";
import { ClientOnboarding } from "@/components/onboarding/client-onboarding";
import { FreelancerOnboarding } from "@/components/onboarding/freelancer-onboarding";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useMarketplaceState } from "@/hooks/use-marketplace-state";
import type { Role } from "@/lib/types";

export function OnboardingShell({ forcedRole }: { forcedRole?: Role }) {
  const router = useRouter();
  const { session } = useMarketplaceState();
  const role = forcedRole ?? session?.role;

  if (!role || role === "admin") {
    return <main className="flex min-h-screen items-center justify-center bg-background p-6"><div className="max-w-md text-center"><BrandMark /><h1 className="mt-8 text-display text-3xl">Choose a marketplace role first.</h1><p className="mt-3 text-muted-foreground">Start with phone verification so KaamSetu can take you to the right setup.</p><Button asChild className="mt-6 rounded-full"><Link href="/auth?mode=register">Go to registration <ArrowRight aria-hidden="true" /></Link></Button></div></main>;
  }

  const isClient = role === "client";
  return <main className="min-h-screen bg-background"><header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10"><BrandMark /><Button variant="ghost" size="sm" onClick={() => router.push("/")}><ArrowLeft aria-hidden="true" /> Exit setup</Button></header><div className="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 lg:px-10 lg:pt-14"><div className="grid gap-12 lg:grid-cols-[0.63fr_1fr] lg:gap-20"><aside className="max-w-sm"><Badge variant="outline" className="rounded-full border-primary/20 bg-white text-primary">{isClient ? "Client setup" : "Freelancer setup"}</Badge><h1 className="mt-5 text-display text-4xl">Set up the part of KaamSetu people can trust.</h1><p className="mt-4 text-lg leading-8 text-muted-foreground">{isClient ? "Tell us what kind of work you need, then verify the basics before you post a request." : "Give good work a clear home. A short profile and one sample helps the right clients find you."}</p><div className="mt-9 space-y-4"><div className="flex gap-3"><span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><CircleUserRound className="size-3.5" aria-hidden="true" /></span><div><p className="font-heading text-sm font-bold">Your basics</p><p className="mt-1 text-sm leading-5 text-muted-foreground">Name, place, and what you want to do here.</p></div></div><div className="flex gap-3"><span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><ShieldCheck className="size-3.5" aria-hidden="true" /></span><div><p className="font-heading text-sm font-bold">A proof check</p><p className="mt-1 text-sm leading-5 text-muted-foreground">One lightweight KYC review. Approved records lock.</p></div></div><div className="flex gap-3"><span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><BriefcaseBusiness className="size-3.5" aria-hidden="true" /></span><div><p className="font-heading text-sm font-bold">A useful next step</p><p className="mt-1 text-sm leading-5 text-muted-foreground">{isClient ? "Post a request when you know what you need." : "Submit a test or sample for admin review."}</p></div></div></div></aside><section className="min-w-0"><div className="mb-6 flex items-center justify-between"><div><p className="text-eyebrow text-primary">{isClient ? "Client path" : "Freelancer path"}</p><p className="mt-1 text-sm text-muted-foreground">{isClient ? "Profile · KYC · Ready" : "Profile · KYC · Submission"}</p></div><span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-muted-foreground">Step-by-step</span></div><Progress value={isClient ? 50 : 33} className="h-1.5 bg-secondary" />{isClient ? <ClientOnboarding /> : <FreelancerOnboarding />}</section></div></div></main>;
}
