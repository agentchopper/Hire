import { WorkspaceLayout } from "@/components/layout/workspace-layouts";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <WorkspaceLayout role="admin">{children}</WorkspaceLayout>;
}
