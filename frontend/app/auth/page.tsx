"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BriefcaseBusiness, Check, Eye, EyeOff, ShieldCheck, UserRound } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DemoRoleSwitcher } from "@/components/auth/demo-role-switcher";
import { BrandMark } from "@/components/layout/brand-mark";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { DEMO_SESSIONS } from "@/lib/mock-data";
import { registrationSchema, type RegistrationInput } from "@/lib/validation";
import { useMarketplaceState } from "@/hooks/use-marketplace-state";

function AuthContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = searchParams.get("role") === "freelancer" ? "freelancer" : "client";
  const initialMode = searchParams.get("mode") === "register" ? "register" : "login";
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [step, setStep] = useState<"details" | "otp">("details");
  const [role, setRole] = useState<"client" | "freelancer">(initialRole);
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState("");
  const [submittedPhone, setSubmittedPhone] = useState("");
  const [error, setError] = useState("");
  const { setSession } = useMarketplaceState();

  const demoText = useMemo(() => mode === "register" ? "Create a profile in under five minutes." : "Use a demo role if you want to explore first.", [mode]);
  const form = useForm<RegistrationInput>({
    resolver: zodResolver(registrationSchema),
    defaultValues: { name: "", email: "", phone: "", password: "", role },
    mode: "onBlur",
  });

  const selectMode = (nextMode: "login" | "register") => {
    setMode(nextMode);
    setStep("details");
    setError("");
  };

  const onSubmit = (values: RegistrationInput) => {
    setSubmittedPhone(values.phone);
    setSession({ ...DEMO_SESSIONS[role], phoneVerified: false, onboardingComplete: false });
    setStep("otp");
  };

  const verifyOtp = () => {
    if (otp !== "246810") {
      setError("That code did not match. Use the development code shown below.");
      return;
    }
    setError("");
    setSession({ ...DEMO_SESSIONS[role], phoneVerified: true, onboardingComplete: false });
    router.push("/onboarding");
  };


  return (
    <main className="min-h-screen bg-background px-5 py-5 sm:px-8 lg:px-10">
      <header className="mx-auto flex max-w-7xl items-center justify-between"><BrandMark /><Button asChild variant="ghost" size="sm"><Link href="/"><ArrowLeft aria-hidden="true" /> Back home</Link></Button></header>
      <div className="mx-auto grid max-w-7xl items-center gap-12 py-12 lg:grid-cols-[0.78fr_1fr] lg:py-20">
        <div className="max-w-md"><Badge variant="outline" className="rounded-full border-primary/20 bg-white text-primary">Phone-first verification</Badge><h1 className="mt-6 text-display text-4xl sm:text-5xl">A clear start for the work ahead.</h1><p className="mt-5 text-lg leading-8 text-muted-foreground">{demoText} Your email is saved for later notifications; v1 verifies the phone number only.</p><div className="mt-8 space-y-4 text-sm text-muted-foreground"><div className="flex gap-3"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><Check className="size-3.5" aria-hidden="true" /></span><span>One account, one marketplace role.</span></div><div className="flex gap-3"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><Check className="size-3.5" aria-hidden="true" /></span><span>Move from interest to a real brief without losing context.</span></div><div className="flex gap-3"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><Check className="size-3.5" aria-hidden="true" /></span><span>Fictional prototype data is clearly labeled throughout.</span></div></div></div>
        <Card className="mx-auto w-full max-w-xl border-border bg-white shadow-xl shadow-primary/5">
          <CardHeader className="space-y-4 border-b border-border/70 pb-6"><div className="flex items-center justify-between"><div><CardTitle className="text-display text-2xl">{mode === "register" ? "Create your account" : "Welcome back"}</CardTitle><CardDescription className="mt-1">{step === "details" ? "Start with the details you already know." : `We sent a code to ${submittedPhone}.`}</CardDescription></div><span className="flex size-11 items-center justify-center rounded-2xl bg-secondary text-primary">{role === "client" ? <UserRound className="size-5" aria-hidden="true" /> : <BriefcaseBusiness className="size-5" aria-hidden="true" />}</span></div><div className="flex gap-2 text-xs font-semibold"><button type="button" onClick={() => selectMode("login")} className={`rounded-full px-3 py-1.5 ${mode === "login" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}>Log in</button><button type="button" onClick={() => selectMode("register")} className={`rounded-full px-3 py-1.5 ${mode === "register" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}>Register</button></div></CardHeader>
          <CardContent className="p-6 sm:p-8">
            {step === "details" ? <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
              {mode === "register" && <div className="space-y-3"><Label>How will you use KaamSetu?</Label><RadioGroup value={role} onValueChange={(value) => { const nextRole = value as "client" | "freelancer"; setRole(nextRole); form.setValue("role", nextRole); }} className="grid gap-3 sm:grid-cols-2"><Label htmlFor="auth-client" className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${role === "client" ? "border-primary bg-secondary/50" : "border-border hover:border-primary/30"}`}><RadioGroupItem value="client" id="auth-client" className="mt-0.5" /><span><span className="block font-heading text-sm font-bold">I’m hiring</span><span className="mt-1 block text-xs font-normal leading-5 text-muted-foreground">Browse professionals and post work.</span></span></Label><Label htmlFor="auth-freelancer" className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${role === "freelancer" ? "border-primary bg-secondary/50" : "border-border hover:border-primary/30"}`}><RadioGroupItem value="freelancer" id="auth-freelancer" className="mt-0.5" /><span><span className="block font-heading text-sm font-bold">I’m offering</span><span className="mt-1 block text-xs font-normal leading-5 text-muted-foreground">Showcase work and find good briefs.</span></span></Label></RadioGroup></div>}
              {mode === "register" && <div className="space-y-2"><Label htmlFor="name">Full name</Label><Input id="name" placeholder="Aanya Mehta" autoComplete="name" {...form.register("name")} />{form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}</div>}
              <div className="space-y-2"><Label htmlFor="email">Email address</Label><Input id="email" type="email" placeholder="you@example.com" autoComplete="email" {...form.register("email")} />{form.formState.errors.email && <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>}</div>
              <div className="space-y-2"><Label htmlFor="phone">Mobile number</Label><Input id="phone" type="tel" placeholder="+91 98765 43210" autoComplete="tel" {...form.register("phone")} />{form.formState.errors.phone && <p className="text-sm text-destructive">{form.formState.errors.phone.message}</p>}<p className="text-xs text-muted-foreground">Phone OTP is the only verification in this prototype.</p></div>
              {mode === "register" && <div className="space-y-2"><Label htmlFor="password">Password</Label><div className="relative"><Input id="password" type={showPassword ? "text" : "password"} placeholder="At least 8 characters" autoComplete="new-password" className="pr-11" {...form.register("password")} /><Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1 size-8" onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}</Button></div>{form.formState.errors.password && <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>}</div>}
              <Button type="submit" className="h-11 w-full rounded-full">Continue with phone <ArrowRight aria-hidden="true" /></Button>
            </form> : <div className="space-y-6"><div className="flex items-center justify-between rounded-xl bg-secondary/55 p-4"><div><p className="text-sm font-semibold text-foreground">Development OTP</p><p className="mt-1 text-xs text-muted-foreground">Use this fictional code to continue.</p></div><code className="rounded-md bg-white px-3 py-2 font-mono text-sm font-bold tracking-[0.2em] text-primary">246810</code></div><div className="space-y-3"><Label htmlFor="otp">6-digit code</Label><InputOTP id="otp" maxLength={6} value={otp} onChange={setOtp} onComplete={setOtp} aria-label="6-digit phone verification code"><InputOTPGroup className="w-full justify-between"><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /><InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} /></InputOTPGroup></InputOTP>{error && <p className="text-sm text-destructive" role="alert">{error}</p>}</div><Button type="button" className="h-11 w-full rounded-full" onClick={verifyOtp}>Verify phone <ShieldCheck aria-hidden="true" /></Button><Button type="button" variant="ghost" className="w-full" onClick={() => setStep("details")}><ArrowLeft aria-hidden="true" /> Change details</Button></div>}
            <div className="mt-8 border-t border-border pt-6"><p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Or explore the prototype</p><DemoRoleSwitcher compact /></div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

export default function AuthPage() {
  return <Suspense fallback={<main className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">Loading sign in…</main>}><AuthContent /></Suspense>;
}
