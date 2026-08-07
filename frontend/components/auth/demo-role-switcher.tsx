"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, BriefcaseBusiness, ShieldCheck, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DEMO_SESSIONS } from "@/lib/mock-data";
import type { Role } from "@/lib/types";
import { useMarketplaceState } from "@/hooks/use-marketplace-state";

const demoRoles: Array<{ role: Role; label: string; description: string; icon: typeof UserRound }> = [
  { role: "client", label: "Try Client", description: "Explore trusted talent and post a brief.", icon: UserRound },
  { role: "freelancer", label: "Try Freelancer", description: "Review work and manage your jobs.", icon: BriefcaseBusiness },
  { role: "admin", label: "Try Admin", description: "Review marketplace health and trust.", icon: ShieldCheck },
];

export function DemoRoleSwitcher({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const { setSession } = useMarketplaceState();

  const openDemo = (role: Role) => {
    if (role === "admin") {
      setSession(DEMO_SESSIONS.admin);
      router.push("/admin");
      return;
    }
    setSession(DEMO_SESSIONS[role]);
    router.push(role === "client" ? "/client" : "/freelancer");
  };

  if (compact) {
    return (
      <div className="flex flex-wrap gap-2" aria-label="Demo roles">
        {demoRoles.map(({ role, label }) => (
          <Button key={role} variant="outline" size="sm" onClick={() => openDemo(role)}>
            {label}
            <ArrowRight aria-hidden="true" />
          </Button>
        ))}
      </div>
    );
  }

  return (
    <Card className="overflow-hidden border-primary/10 bg-white/80 shadow-xl shadow-primary/5 backdrop-blur">
      <CardHeader className="border-b border-border/70 bg-secondary/30 pb-4">
        <p className="text-eyebrow text-primary">No setup required</p>
        <CardTitle className="text-display text-xl">See the marketplace in three minutes</CardTitle>
        <CardDescription>Use fictional demo data to walk through each side of KaamSetu.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3 p-4 sm:grid-cols-3">
        {demoRoles.map(({ role, label, description, icon: Icon }) => (
          <button
            key={role}
            type="button"
            onClick={() => openDemo(role)}
            className="group flex min-h-28 flex-col justify-between rounded-xl border border-border bg-background p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <span>
              <span className="mt-4 block font-heading text-sm font-bold text-foreground">{label}</span>
              <span className="mt-1 block text-xs leading-5 text-muted-foreground">{description}</span>
            </span>
          </button>
        ))}
      </CardContent>
    </Card>
  );
}
