"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Link2, MapPin, Video } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileDropzone } from "@/components/onboarding/file-dropzone";
import { KycForm } from "@/components/onboarding/kyc-form";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { freelancerProfileSchema, type FreelancerProfileInput } from "@/lib/validation";
import { useMarketplaceState } from "@/hooks/use-marketplace-state";
import type { UploadedAsset } from "@/lib/types";

export function FreelancerOnboarding() {
  const router = useRouter();
  const { state, session, updateFreelancerProfile, updateKyc, setSession } = useMarketplaceState();
  const userId = session?.userId ?? "user-freelancer-1";
  const profile = state.freelancers.find((item) => item.userId === userId) ?? state.freelancers[0];
  const kyc = state.kycRecords.find((item) => item.id === profile?.kycId) ?? state.kycRecords[0];
  const [step, setStep] = useState(0);
  const [submission, setSubmission] = useState<UploadedAsset | null>(profile?.testSubmission ?? null);
  const form = useForm<FreelancerProfileInput>({ resolver: zodResolver(freelancerProfileSchema), defaultValues: { name: profile?.name ?? "", location: profile?.location ?? "", bio: profile?.bio ?? "", portfolioLinks: profile?.portfolioLinks ?? [""], pastWorkLinks: profile?.pastWorkLinks ?? [""] }, mode: "onBlur" });

  const saveProfile = (values: FreelancerProfileInput) => {
    if (profile) updateFreelancerProfile(userId, values);
    setStep(1);
  };

  const saveKyc = (input: Parameters<typeof updateKyc>[1]) => {
    if (kyc) updateKyc(kyc.id, { ...input, status: "draft", isLocked: false });
  };

  const continueFromKyc = (input: Parameters<typeof updateKyc>[1]) => {
    if (kyc) updateKyc(kyc.id, { ...input, status: "submitted", isLocked: false });
    setStep(2);
  };

  const finish = () => {
    if (!submission || !profile) return;
    updateFreelancerProfile(userId, { testSubmission: submission, onboardingStatus: "submitted", isPublic: false });
    setSession(session ? { ...session, onboardingComplete: true } : { userId, role: "freelancer", phoneVerified: true, onboardingComplete: true });
    router.push("/freelancer");
  };

  return <div className="mt-8"><Card className="border-border bg-white shadow-xl shadow-primary/5"><CardHeader className="border-b border-border/70 pb-5"><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-primary"><span className={`flex size-6 items-center justify-center rounded-full ${step >= 0 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{step > 0 ? <Check className="size-3.5" aria-hidden="true" /> : "1"}</span><span className="h-px w-9 bg-border" /><span className={`flex size-6 items-center justify-center rounded-full ${step >= 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{step > 1 ? <Check className="size-3.5" aria-hidden="true" /> : "2"}</span><span className="h-px w-9 bg-border" /><span className={`flex size-6 items-center justify-center rounded-full ${step >= 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>3</span><span className="ml-1 text-muted-foreground">{step === 0 ? "Profile" : step === 1 ? "KYC" : "Submission"}</span></div><CardTitle className="mt-5 text-display text-2xl">{step === 0 ? "Make your work easy to find" : step === 1 ? "Verify the basics" : "Show us one useful sample"}</CardTitle><CardDescription>{step === 0 ? "Keep it honest and specific. Clients are looking for a signal, not a slogan." : step === 1 ? "This fictional proof review compares your details with the uploaded document." : "A short test video or sample-work file helps our admin team review your profile."}</CardDescription></CardHeader><CardContent className="p-6 sm:p-8">{step === 0 && <form onSubmit={form.handleSubmit(saveProfile)} className="space-y-5" noValidate><div className="grid gap-5 sm:grid-cols-2"><div className="space-y-2"><Label htmlFor="freelancer-name">Profile name</Label><Input id="freelancer-name" {...form.register("name")} />{form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}</div><div className="space-y-2"><Label htmlFor="freelancer-location">Location</Label><div className="relative"><MapPin className="absolute left-3 top-3 size-4 text-muted-foreground" aria-hidden="true" /><Input id="freelancer-location" className="pl-9" placeholder="Pune, Maharashtra" {...form.register("location")} /></div>{form.formState.errors.location && <p className="text-sm text-destructive">{form.formState.errors.location.message}</p>}</div></div><div className="space-y-2"><Label htmlFor="freelancer-bio">Short profile</Label><Textarea id="freelancer-bio" className="min-h-28 resize-y" placeholder="What do you help people do?" {...form.register("bio")} />{form.formState.errors.bio && <p className="text-sm text-destructive">{form.formState.errors.bio.message}</p>}</div><div className="grid gap-5 sm:grid-cols-2"><div className="space-y-2"><Label htmlFor="portfolio-link">Portfolio link</Label><div className="relative"><Link2 className="absolute left-3 top-3 size-4 text-muted-foreground" aria-hidden="true" /><Input id="portfolio-link" type="url" className="pl-9" placeholder="https://yourwork.com" {...form.register("portfolioLinks.0")} /></div>{form.formState.errors.portfolioLinks?.[0] && <p className="text-sm text-destructive">{form.formState.errors.portfolioLinks[0]?.message}</p>}</div><div className="space-y-2"><Label htmlFor="past-work-link">Past-work link</Label><div className="relative"><Link2 className="absolute left-3 top-3 size-4 text-muted-foreground" aria-hidden="true" /><Input id="past-work-link" type="url" className="pl-9" placeholder="https://case-study.com" {...form.register("pastWorkLinks.0")} /></div>{form.formState.errors.pastWorkLinks?.[0] && <p className="text-sm text-destructive">{form.formState.errors.pastWorkLinks[0]?.message}</p>}</div></div><Button type="submit" className="rounded-full">Save profile <ArrowRight aria-hidden="true" /></Button></form>}{step === 1 && kyc && <KycForm record={kyc} onSave={saveKyc} onSubmit={continueFromKyc} submitLabel="Continue to sample" />} {step === 2 && <div className="space-y-6"><Alert className="border-primary/15 bg-secondary/50"><Video className="size-4 text-primary" aria-hidden="true" /><AlertDescription>Choose one submission. The admin review is manual in the prototype and your public listing stays hidden until approval.</AlertDescription></Alert><div className="grid gap-4 sm:grid-cols-2"><div className="rounded-xl border border-border bg-background p-4"><p className="font-heading text-sm font-bold">Test video</p><p className="mt-1 text-xs leading-5 text-muted-foreground">A short walkthrough, screen recording, or sample delivery.</p><div className="mt-4"><FileDropzone kind="test-video" value={submission?.kind === "test-video" ? submission : null} onChange={(asset) => setSubmission(asset)} /></div></div><div className="rounded-xl border border-border bg-background p-4"><p className="font-heading text-sm font-bold">Sample work</p><p className="mt-1 text-xs leading-5 text-muted-foreground">One PDF, image, or sample that represents your best work.</p><div className="mt-4"><FileDropzone kind="sample-work" value={submission?.kind === "sample-work" ? submission : null} onChange={(asset) => setSubmission(asset)} /></div></div></div><p className="text-xs text-muted-foreground">At least one submission is required. This app stores file metadata only.</p><div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-between"><Button type="button" variant="outline" onClick={() => setStep(1)}><ArrowLeft aria-hidden="true" /> Review KYC</Button><Button type="button" className="rounded-full" onClick={finish} disabled={!submission}>Submit for admin review <ArrowRight aria-hidden="true" /></Button></div></div>}</CardContent></Card></div>;
}
