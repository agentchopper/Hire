"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Building2, Check, UserRound } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { KycForm } from "@/components/onboarding/kyc-form";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { clientProfileSchema, type ClientProfileInput } from "@/lib/validation";
import { useMarketplaceState } from "@/hooks/use-marketplace-state";

export function ClientOnboarding() {
  const router = useRouter();
  const { state, session, updateClientProfile, updateKyc, setSession } = useMarketplaceState();
  const userId = session?.userId ?? "user-client-1";
  const profile = state.clientProfiles.find((item) => item.userId === userId) ?? state.clientProfiles[0];
  const kyc = state.kycRecords.find((item) => item.id === profile?.kycId) ?? state.kycRecords[0];
  const [step, setStep] = useState(0);
  const form = useForm<ClientProfileInput>({ resolver: zodResolver(clientProfileSchema), defaultValues: { businessType: profile?.businessType ?? "personal", businessName: profile?.businessName ?? "", productOrService: profile?.productOrService ?? "", website: profile?.website ?? "" }, mode: "onBlur" });
  const businessType = form.watch("businessType");

  const saveAndNext = (values: ClientProfileInput) => {
    if (profile) updateClientProfile(userId, { ...values, businessType: values.businessType });
    setStep(1);
  };

  const completeKyc = (input: Parameters<typeof updateKyc>[1] & { proof?: NonNullable<Parameters<typeof updateKyc>[1]>["proof"] }) => {
    if (!kyc) return;
    updateKyc(kyc.id, { ...input, status: "submitted", isLocked: false });
    setSession(session ? { ...session, onboardingComplete: true } : { userId, role: "client", phoneVerified: true, onboardingComplete: true });
    setStep(2);
  };

  return <div className="mt-8"><Card className="border-border bg-white shadow-xl shadow-primary/5"><CardHeader className="border-b border-border/70 pb-5"><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-primary"><span className={`flex size-6 items-center justify-center rounded-full ${step >= 0 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{step > 0 ? <Check className="size-3.5" aria-hidden="true" /> : "1"}</span><span className="h-px w-9 bg-border" /><span className={`flex size-6 items-center justify-center rounded-full ${step >= 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{step > 1 ? <Check className="size-3.5" aria-hidden="true" /> : "2"}</span><span className="h-px w-9 bg-border" /><span className={`flex size-6 items-center justify-center rounded-full ${step >= 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>3</span><span className="ml-1 text-muted-foreground">{step === 0 ? "Profile" : step === 1 ? "KYC" : "Ready"}</span></div><CardTitle className="mt-5 text-display text-2xl">{step === 0 ? "Tell us what you’re building" : step === 1 ? "Verify the basics" : "You’re ready to explore"}</CardTitle><CardDescription>{step === 0 ? "A few details help us shape your client experience." : step === 1 ? "This fictional proof review keeps the marketplace safer for everyone." : "You can browse now. KYC approval is needed before posting a request."}</CardDescription></CardHeader><CardContent className="p-6 sm:p-8">{step === 0 && <form onSubmit={form.handleSubmit(saveAndNext)} className="space-y-6" noValidate><div className="space-y-3"><Label>What are you here for?</Label><RadioGroup value={businessType} onValueChange={(value) => form.setValue("businessType", value as ClientProfileInput["businessType"], { shouldValidate: true })} className="grid gap-3 sm:grid-cols-2"><Label htmlFor="personal" className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 ${businessType === "personal" ? "border-primary bg-secondary/50" : "border-border"}`}><RadioGroupItem id="personal" value="personal" className="mt-0.5" /><span><span className="flex items-center gap-2 font-heading text-sm font-bold"><UserRound className="size-4 text-primary" aria-hidden="true" /> Personal</span><span className="mt-1 block text-xs font-normal leading-5 text-muted-foreground">I’m hiring for myself.</span></span></Label><Label htmlFor="business" className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 ${businessType === "business" ? "border-primary bg-secondary/50" : "border-border"}`}><RadioGroupItem id="business" value="business" className="mt-0.5" /><span><span className="flex items-center gap-2 font-heading text-sm font-bold"><Building2 className="size-4 text-primary" aria-hidden="true" /> Business</span><span className="mt-1 block text-xs font-normal leading-5 text-muted-foreground">I’m hiring for a team or brand.</span></span></Label></RadioGroup></div>{businessType === "business" && <div className="grid gap-5 sm:grid-cols-2"><div className="space-y-2"><Label htmlFor="businessName">Business name</Label><Input id="businessName" placeholder="Mango & Metric" {...form.register("businessName")} /></div><div className="space-y-2"><Label htmlFor="productOrService">Product or service</Label><Input id="productOrService" placeholder="What does the business do?" {...form.register("productOrService")} /></div><div className="space-y-2 sm:col-span-2"><Label htmlFor="website">Website <span className="font-normal text-muted-foreground">(optional)</span></Label><Input id="website" type="url" placeholder="https://" {...form.register("website")} />{form.formState.errors.website && <p className="text-sm text-destructive">{form.formState.errors.website.message}</p>}</div></div>}<Button type="submit" className="w-full rounded-full sm:w-auto">Save profile <ArrowRight aria-hidden="true" /></Button></form>}{step === 1 && kyc && <KycForm record={kyc} onSave={(input) => updateKyc(kyc.id, { ...input, status: "draft", isLocked: false })} onSubmit={completeKyc} />} {step === 2 && <div className="space-y-6"><Alert className="border-success/20 bg-[#e8f5ef]"><Check className="size-4 text-success" aria-hidden="true" /><AlertDescription className="text-foreground">Your profile is saved. You can explore verified professionals now; posting a request unlocks after KYC approval.</AlertDescription></Alert><div className="grid gap-3 sm:grid-cols-2"><div className="rounded-xl border border-border bg-background p-4"><p className="text-eyebrow text-muted-foreground">Next up</p><p className="mt-2 font-heading font-bold">Browse Explore</p><p className="mt-1 text-sm leading-5 text-muted-foreground">Save a profile or start an inquiry.</p></div><div className="rounded-xl border border-border bg-background p-4"><p className="text-eyebrow text-muted-foreground">When ready</p><p className="mt-2 font-heading font-bold">Post a request</p><p className="mt-1 text-sm leading-5 text-muted-foreground">Share your budget, timeline, and desired outcome.</p></div></div><div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between"><Button type="button" variant="outline" onClick={() => setStep(1)}><ArrowLeft aria-hidden="true" /> Review KYC</Button><Button type="button" className="rounded-full" onClick={() => router.push("/client")}>Go to Explore <ArrowRight aria-hidden="true" /></Button></div></div>}</CardContent></Card></div>;
}
