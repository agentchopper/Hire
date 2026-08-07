import { ChatView } from "@/components/chat/chat-view";
import { FreelancerDashboardView } from "@/components/freelancer/dashboard-view";
import { JobsView } from "@/components/freelancer/jobs-view";
import { FreelancerProfileView } from "@/components/freelancer/profile-view";

export default async function FreelancerSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (section === "jobs") return <JobsView />;
  if (section === "chats") return <ChatView role="freelancer" />;
  if (section === "profile") return <FreelancerProfileView />;
  if (section === "earnings") return <div className="flex min-h-[60vh] items-center justify-center text-center"><div><p className="text-eyebrow text-primary">Earnings</p><h1 className="mt-3 text-display text-3xl">Coming soon, on purpose.</h1><p className="mx-auto mt-3 max-w-md text-muted-foreground">Real payouts and payment history are planned for a later phase. Your agreed project values remain visible inside Jobs for now.</p></div></div>;
  return <FreelancerDashboardView />;
}
