import { AdminDashboardView } from "@/components/admin/admin-dashboard-view";
import { AdminMatchesView } from "@/components/admin/admin-matches-view";
import { AdminRequestsView } from "@/components/admin/admin-requests-view";
import { ReportsView } from "@/components/admin/reports-view";
import { SettingsView } from "@/components/admin/settings-view";
import { UsersView } from "@/components/admin/users-view";

export default async function AdminSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (section === "users") return <UsersView />;
  if (section === "requests") return <AdminRequestsView />;
  if (section === "matches") return <AdminMatchesView />;
  if (section === "reports") return <ReportsView />;
  if (section === "settings") return <SettingsView />;
  return <AdminDashboardView />;
}
