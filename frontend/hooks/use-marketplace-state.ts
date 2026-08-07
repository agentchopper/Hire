"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createInitialState } from "@/lib/mock-data";
import { loadMarketplaceState, loadSession, resetMarketplaceStorage, saveMarketplaceState, saveSession } from "@/lib/storage";
import type { FreelancerProfile, KycRecord, MarketplaceState, MatchStatus, Session } from "@/lib/types";

const makeId = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
const nowIso = () => new Date().toISOString();

type StateUpdater = (state: MarketplaceState) => MarketplaceState;

export function useMarketplaceState() {
  const [state, setState] = useState<MarketplaceState>(() => createInitialState());
  const [session, setSessionState] = useState<Session | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setState(loadMarketplaceState());
    setSessionState(loadSession());
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) saveMarketplaceState(state);
  }, [isHydrated, state]);

  const updateState = useCallback((updater: StateUpdater) => {
    setState((current) => updater(current));
  }, []);

  const setSession = useCallback((nextSession: Session | null) => {
    setSessionState(nextSession);
    saveSession(nextSession);
  }, []);

  const signOut = useCallback(() => setSession(null), [setSession]);

  const reset = useCallback(() => {
    resetMarketplaceStorage();
    setState(createInitialState());
    setSessionState(null);
  }, []);

  const toggleSavedFreelancer = useCallback((freelancerId: string, userId: string) => {
    updateState((current) => ({
      ...current,
      freelancers: current.freelancers.map((freelancer) => {
        if (freelancer.id !== freelancerId) return freelancer;
        const savedBy = freelancer.savedBy.includes(userId)
          ? freelancer.savedBy.filter((id) => id !== userId)
          : [...freelancer.savedBy, userId];
        return { ...freelancer, savedBy };
      }),
    }));
  }, [updateState]);

  const addConversation = useCallback((freelancer: FreelancerProfile, clientId: string, body: string) => {
    const conversationId = makeId("conversation");
    updateState((current) => ({
      ...current,
      conversations: [...current.conversations, {
        id: conversationId,
        kind: "inquiry",
        participantIds: [clientId, freelancer.userId],
        title: `Inquiry with ${freelancer.name}`,
        messages: [{ id: makeId("message"), senderId: clientId, body, createdAt: nowIso(), readBy: [clientId] }],
      }],
      notifications: [...current.notifications, {
        id: makeId("notification"),
        userId: freelancer.userId,
        kind: "info",
        title: "New profile inquiry",
        body: `${current.users.find((user) => user.id === clientId)?.name ?? "A client"} sent you a message.`,
        read: false,
        createdAt: nowIso(),
      }],
    }));
    return conversationId;
  }, [updateState]);

  const sendMessage = useCallback((conversationId: string, senderId: string, body: string) => {
    updateState((current) => {
      const conversation = current.conversations.find((item) => item.id === conversationId);
      const recipientId = conversation?.participantIds.find((id) => id !== senderId);
      return {
        ...current,
        conversations: current.conversations.map((item) => item.id === conversationId ? {
          ...item,
          messages: [...item.messages, { id: makeId("message"), senderId, body, createdAt: nowIso(), readBy: [senderId] }],
        } : item),
        notifications: recipientId ? [...current.notifications, {
          id: makeId("notification"),
          userId: recipientId,
          kind: "info",
          title: "New message",
          body: body.length > 70 ? `${body.slice(0, 70)}…` : body,
          read: false,
          createdAt: nowIso(),
        }] : current.notifications,
      };
    });
  }, [updateState]);

  const createRequest = useCallback((input: { clientId: string; title: string; description: string; budget: number; deadline: string; category: string }) => {
    const requestId = makeId("request");
    updateState((current) => ({
      ...current,
      requests: [{ id: requestId, ...input, status: "open", suggestionsPaused: false, createdAt: nowIso() }, ...current.requests],
    }));
    return requestId;
  }, [updateState]);

  const toggleRequestSuggestions = useCallback((requestId: string) => {
    updateState((current) => ({
      ...current,
      requests: current.requests.map((request) => request.id === requestId ? { ...request, suggestionsPaused: !request.suggestionsPaused, status: request.suggestionsPaused ? "open" : "paused" } : request),
    }));
  }, [updateState]);

  const updateMatch = useCallback((matchId: string, status: MatchStatus) => {
    updateState((current) => ({
      ...current,
      matches: current.matches.map((match) => match.id === matchId ? { ...match, status } : match),
    }));
  }, [updateState]);

  const expressInterest = useCallback((requestId: string, freelancerId: string) => {
    updateState((current) => {
      const existing = current.matches.find((match) => match.requestId === requestId && match.freelancerId === freelancerId);
      if (existing) return { ...current, matches: current.matches.map((match) => match.id === existing.id ? { ...match, status: "interested" } : match) };
      return { ...current, matches: [...current.matches, { id: makeId("match"), requestId, freelancerId, status: "interested", source: "interest", createdAt: nowIso() }] };
    });
  }, [updateState]);

  const selectMatch = useCallback((matchId: string) => updateMatch(matchId, "selected"), [updateMatch]);
  const rejectMatch = useCallback((matchId: string) => updateMatch(matchId, "rejected"), [updateMatch]);

  const acceptMatch = useCallback((matchId: string) => {
    updateState((current) => {
      const match = current.matches.find((item) => item.id === matchId);
      if (!match) return current;
      const request = current.requests.find((item) => item.id === match.requestId);
      const freelancer = current.freelancers.find((item) => item.id === match.freelancerId);
      if (!request || !freelancer) return current;
      const jobExists = current.jobs.some((job) => job.requestId === request.id && job.freelancerId === freelancer.userId);
      return {
        ...current,
        matches: current.matches.map((item) => item.id === matchId ? { ...item, status: "accepted" } : item),
        jobs: jobExists ? current.jobs : [...current.jobs, { id: makeId("job"), requestId: request.id, clientId: request.clientId, freelancerId: freelancer.userId, status: "accepted", agreedBudget: request.budget, updatedAt: nowIso() }],
        conversations: current.conversations.some((conversation) => conversation.requestId === request.id) ? current.conversations : [...current.conversations, { id: makeId("conversation"), requestId: request.id, kind: "job", participantIds: [request.clientId, freelancer.userId], title: request.title, messages: [] }],
        notifications: [...current.notifications, { id: makeId("notification"), userId: freelancer.userId, kind: "success", title: "Match accepted", body: "A client accepted your match. Your job chat is ready.", read: false, createdAt: nowIso() }],
      };
    });
  }, [updateState]);

  const updateJobStatus = useCallback((jobId: string, status: "in_progress" | "submitted" | "disputed" | "completed", submissionNote?: string) => {
    updateState((current) => {
      const job = current.jobs.find((item) => item.id === jobId);
      if (!job) return current;
      const recipientId = status === "submitted" ? job.clientId : job.freelancerId;
      return {
        ...current,
        jobs: current.jobs.map((item) => item.id === jobId ? { ...item, status, submissionNote: submissionNote ?? item.submissionNote, updatedAt: nowIso() } : item),
        notifications: [...current.notifications, { id: makeId("notification"), userId: recipientId, kind: status === "disputed" ? "warning" : "info", title: status === "submitted" ? "Work is ready to review" : `Job ${status.replace("_", " ")}`, body: "Open the job to see the latest update.", read: false, createdAt: nowIso() }],
      };
    });
  }, [updateState]);

  const addReview = useCallback((input: { jobId: string; clientId: string; freelancerId: string; rating: number; body: string }) => {
    updateState((current) => ({
      ...current,
      reviews: [...current.reviews, { id: makeId("review"), ...input, createdAt: nowIso() }],
    }));
  }, [updateState]);

  const updateKyc = useCallback((kycId: string, update: Partial<Pick<KycRecord, "status" | "reviewerNote" | "isLocked" | "proof" | "legalName" | "address" | "documentType" | "documentNumber">>) => {
    updateState((current) => ({ ...current, kycRecords: current.kycRecords.map((record) => record.id === kycId ? { ...record, ...update } : record) }));
  }, [updateState]);

  const updateClientProfile = useCallback((userId: string, update: Partial<MarketplaceState["clientProfiles"][number]>) => {
    updateState((current) => ({ ...current, clientProfiles: current.clientProfiles.map((profile) => profile.userId === userId ? { ...profile, ...update } : profile) }));
  }, [updateState]);

  const updateFreelancerProfile = useCallback((userId: string, update: Partial<MarketplaceState["freelancers"][number]>) => {
    updateState((current) => ({ ...current, freelancers: current.freelancers.map((profile) => profile.userId === userId ? { ...profile, ...update } : profile) }));
  }, [updateState]);

  const updateUserStatus = useCallback((userId: string, status: "active" | "inactive" | "blocked") => {
    updateState((current) => ({ ...current, users: current.users.map((user) => user.id === userId ? { ...user, status } : user) }));
  }, [updateState]);

  const addAdminMatch = useCallback((requestId: string, freelancerId: string) => {
    updateState((current) => ({
      ...current,
      matches: [...current.matches, { id: makeId("match"), requestId, freelancerId, status: "suggested", source: "admin", createdAt: nowIso() }],
    }));
  }, [updateState]);

  const updateReport = useCallback((reportId: string, status: "open" | "investigating" | "resolved") => {
    updateState((current) => ({ ...current, reports: current.reports.map((report) => report.id === reportId ? { ...report, status } : report) }));
  }, [updateState]);

  const updateSettings = useCallback((update: Partial<MarketplaceState["settings"]>) => {
    updateState((current) => ({ ...current, settings: { ...current.settings, ...update } }));
  }, [updateState]);

  const markNotificationRead = useCallback((notificationId: string) => {
    updateState((current) => ({ ...current, notifications: current.notifications.map((notification) => notification.id === notificationId ? { ...notification, read: true } : notification) }));
  }, [updateState]);

  const currentUser = useMemo(() => state.users.find((user) => user.id === session?.userId) ?? null, [session?.userId, state.users]);

  return {
    state,
    session,
    currentUser,
    isHydrated,
    setSession,
    signOut,
    reset,
    toggleSavedFreelancer,
    addConversation,
    sendMessage,
    createRequest,
    toggleRequestSuggestions,
    expressInterest,
    selectMatch,
    rejectMatch,
    acceptMatch,
    updateJobStatus,
    addReview,
    updateKyc,
    updateClientProfile,
    updateFreelancerProfile,
    updateUserStatus,
    addAdminMatch,
    updateReport,
    updateSettings,
    markNotificationRead,
  };
}
