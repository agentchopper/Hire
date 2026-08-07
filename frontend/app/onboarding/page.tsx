"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { OnboardingShell } from "@/components/onboarding/onboarding-shell";
import type { Role } from "@/lib/types";

function OnboardingContent() {
  const searchParams = useSearchParams();
  const rawRole = searchParams.get("role");
  const forcedRole: Role | undefined = rawRole === "client" || rawRole === "freelancer" ? rawRole : undefined;
  return <OnboardingShell forcedRole={forcedRole} />;
}

export default function OnboardingPage() {
  return <Suspense fallback={<main className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">Loading setup…</main>}><OnboardingContent /></Suspense>;
}
