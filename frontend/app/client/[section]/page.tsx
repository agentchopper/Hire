import { AccountView } from "@/components/profile/account-view";
import { ChatView } from "@/components/chat/chat-view";
import { ExploreView } from "@/components/client/explore-view";
import { RequestsView } from "@/components/client/requests-view";

export default async function ClientSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (section === "requests") return <RequestsView />;
  if (section === "chats") return <ChatView role="client" />;
  if (section === "account") return <AccountView />;
  return <ExploreView />;
}
