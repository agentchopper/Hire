import { WorkspaceLayout } from "@/components/layout/workspace-layouts";

export default function FreelancerLayout({ children }: { children: React.ReactNode }) {
  return <WorkspaceLayout role="freelancer">{children}</WorkspaceLayout>;
}
