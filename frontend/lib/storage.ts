import type { MarketplaceState, Session } from "@/lib/types";
import { createInitialState } from "@/lib/mock-data";

export const MARKETPLACE_STORAGE_KEY = "kaamsetu-marketplace-state-v1";
export const SESSION_STORAGE_KEY = "kaamsetu-session-v1";

function isBrowser() {
  return typeof window !== "undefined";
}

export function loadMarketplaceState(): MarketplaceState {
  if (!isBrowser()) return createInitialState();
  try {
    const raw = window.localStorage.getItem(MARKETPLACE_STORAGE_KEY);
    if (!raw) return createInitialState();
    return JSON.parse(raw) as MarketplaceState;
  } catch {
    return createInitialState();
  }
}

export function saveMarketplaceState(state: MarketplaceState) {
  if (!isBrowser()) return;
  window.localStorage.setItem(MARKETPLACE_STORAGE_KEY, JSON.stringify(state));
}

export function loadSession(): Session | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function saveSession(session: Session | null) {
  if (!isBrowser()) return;
  if (!session) {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
    return;
  }
  window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
}

export function resetMarketplaceStorage() {
  if (!isBrowser()) return;
  window.localStorage.removeItem(MARKETPLACE_STORAGE_KEY);
  window.localStorage.removeItem(SESSION_STORAGE_KEY);
}
