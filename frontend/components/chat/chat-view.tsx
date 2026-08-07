"use client";

import { useMemo, useState } from "react";
import { MessageCircle, Send, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useMarketplaceState } from "@/hooks/use-marketplace-state";
import { formatRelativeTime } from "@/lib/formatters";

export function ChatView({ role }: { role: "client" | "freelancer" }) {
  const { state, session, sendMessage } = useMarketplaceState();
  const [selectedId, setSelectedId] = useState(state.conversations[0]?.id ?? "");
  const [draft, setDraft] = useState("");
  const userId = session?.userId ?? (role === "client" ? "user-client-1" : "user-freelancer-1");
  const conversations = state.conversations.filter((conversation) => conversation.participantIds.includes(userId));
  const active = conversations.find((conversation) => conversation.id === selectedId) ?? conversations[0];
  const otherUser = useMemo(() => { const otherId = active?.participantIds.find((id) => id !== userId); return state.users.find((user) => user.id === otherId); }, [active, state.users, userId]);

  const submit = () => {
    if (!active || !draft.trim()) return;
    sendMessage(active.id, userId, draft.trim());
    setDraft("");
    toast.success("Message sent");
  };

  return <div className="space-y-8"><SectionHeader eyebrow="Chats" title="Keep the context close." description="Inquiry and job conversations live together, so the next step is always visible." /><Card className="overflow-hidden border-border bg-white shadow-none"><div className="grid min-h-[33rem] md:grid-cols-[260px_1fr]"><aside className="border-b border-border bg-background md:border-b-0 md:border-r"><CardHeader className="pb-3"><CardTitle className="flex items-center gap-2 text-base"><MessageCircle className="size-4 text-primary" aria-hidden="true" /> Conversations</CardTitle></CardHeader><div className="px-3 pb-3"><div className="rounded-lg bg-secondary/60 px-3 py-2 text-xs leading-5 text-muted-foreground"><Sparkles className="mr-1 inline size-3.5 text-accent-strong" aria-hidden="true" /> Chat is simulated locally in this prototype.</div></div><ScrollArea className="max-h-72 md:h-[calc(33rem-7.5rem)]">{conversations.map((conversation) => { const last = conversation.messages.at(-1); return <button key={conversation.id} type="button" onClick={() => setSelectedId(conversation.id)} className={`flex w-full items-start gap-3 border-l-2 px-4 py-3 text-left transition-colors ${active?.id === conversation.id ? "border-primary bg-white" : "border-transparent hover:bg-white/70"}`}><span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-primary">{conversation.title.split(" ").map((part) => part[0]).slice(0, 2).join("")}</span><span className="min-w-0"><span className="block truncate text-sm font-bold text-foreground">{conversation.title}</span><span className="mt-1 block truncate text-xs text-muted-foreground">{last?.body}</span></span></button>; })}{!conversations.length && <div className="p-4 text-sm text-muted-foreground">No conversations yet.</div>}</ScrollArea></aside><section className="flex min-w-0 flex-col"><CardHeader className="flex-row items-center justify-between border-b border-border pb-4"><div><p className="text-eyebrow text-primary">{active?.kind === "job" ? "Job conversation" : "Inquiry"}</p><CardTitle className="mt-1 text-lg">{active?.title ?? "Choose a conversation"}</CardTitle><p className="mt-1 text-xs text-muted-foreground">{otherUser?.name ?? "Marketplace contact"}</p></div>{active?.kind === "job" && <Badge variant="outline" className="border-primary/20 bg-secondary text-primary">Work context attached</Badge>}</CardHeader>{active ? <><ScrollArea className="flex-1 p-5 sm:p-7"><div className="mx-auto flex max-w-2xl flex-col gap-4">{active.messages.map((message) => { const mine = message.senderId === userId; return <div key={message.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}><div className={`max-w-[86%] rounded-2xl px-4 py-3 text-sm leading-6 ${mine ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm bg-muted text-foreground"}`}><p>{message.body}</p><p className={`mt-2 text-[10px] ${mine ? "text-primary-foreground/65" : "text-muted-foreground"}`}>{formatRelativeTime(message.createdAt)}</p></div></div>; })}</div></ScrollArea><Separator /><div className="flex gap-3 p-4 sm:p-5"><Textarea value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); submit(); } }} placeholder="Write a useful next step…" className="min-h-12 resize-none" aria-label="Message" /><Button type="button" size="icon" className="size-12 shrink-0 rounded-xl" onClick={submit} disabled={!draft.trim()} aria-label="Send message"><Send className="size-4" aria-hidden="true" /></Button></div></> : <div className="flex flex-1 items-center justify-center p-8 text-center text-sm text-muted-foreground">Select a conversation to see the details.</div>}</section></div></Card></div>;
}
