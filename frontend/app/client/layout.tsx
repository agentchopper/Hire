import { WorkspaceLayout } from "@/components/layout/workspace-layouts";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return <WorkspaceLayout role="client">{children}</WorkspaceLayout>;
}
