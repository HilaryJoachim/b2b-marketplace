export const BUYER_MESSAGES_READ_EVENT = "kifaru-buyer-messages-read";

function getSeenCountsKey(email: string): string {
  return `kifaru_buyer_seen_seller_msgs_${email.trim().toLowerCase()}`;
}

/** Counts messages sent by a seller inside a `leads.message` JSON payload. */
export function countSellerMessagesFromRaw(rawMessage: unknown): number {
  if (typeof rawMessage !== "string" || !rawMessage.trim()) return 0;
  try {
    const parsed = JSON.parse(rawMessage);
    if (!Array.isArray(parsed)) return 0;
    return parsed.filter((m) => m && m.sender === "seller").length;
  } catch {
    return 0;
  }
}

export function getSeenSellerCounts(email: string): Record<string, number> {
  if (typeof window === "undefined" || !email) return {};
  try {
    const raw = localStorage.getItem(getSeenCountsKey(email));
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function getUnreadCountForLead(
  seenMap: Record<string, number>,
  leadId: string | number,
  totalSellerMsgs: number
): number {
  const seen = Number(seenMap[String(leadId)] || 0);
  return Math.max(0, totalSellerMsgs - seen);
}

export function markLeadSellerMessagesSeen(
  email: string,
  leadId: string | number,
  totalSellerMsgs: number
): void {
  if (typeof window === "undefined" || !email) return;
  const key = getSeenCountsKey(email);
  const current = getSeenSellerCounts(email);
  const idKey = String(leadId);
  if (current[idKey] === totalSellerMsgs) return;

  const updated = { ...current, [idKey]: totalSellerMsgs };
  try {
    localStorage.setItem(key, JSON.stringify(updated));
    window.dispatchEvent(new Event(BUYER_MESSAGES_READ_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}
