import { AppShell } from "@/components/layout/app-shell";
import type { Role } from "@/lib/types";

export function WorkspaceLayout({ role, children }: { role: Role; children: React.ReactNode }) {
  return <AppShell role={role}>{children}</AppShell>;
}
