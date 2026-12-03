"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/utils/supabase/client";
import {
  BUYER_MESSAGES_READ_EVENT,
  countSellerMessagesFromRaw,
  getSeenSellerCounts,
  getUnreadCountForLead,
} from "@/lib/buyerNotifications";

interface BuyerNotificationBellProps {
  /** "light" for white marketplace header; "dark" for dark-green buyer dashboard header. */
  variant?: "light" | "dark";
}

/** Live buyer notification bell displaying unread seller reply counts across leads. */
export default function BuyerNotificationBell({
  variant = "light",
}: BuyerNotificationBellProps) {
  const { user } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);
  const [firstUnreadChatId, setFirstUnreadChatId] = useState<string | null>(null);

  const resolveBuyerEmail = useCallback(() => {
    if (user?.email) return user.email.trim().toLowerCase();
    if (typeof window !== "undefined") {
      return localStorage.getItem("kifaru_buyer_email")?.trim().toLowerCase() || "";
    }
    return "";
  }, [user?.email]);

  const fetchUnread = useCallback(async () => {
    const buyerEmail = resolveBuyerEmail();
    if (!buyerEmail) {
      setUnreadCount(0);
      setFirstUnreadChatId(null);
      return;
    }

    try {
      const { data, error } = await supabase
        .from("leads")
        .select("id, message")
        .ilike("buyer_email", buyerEmail)
        .order("created_at", { ascending: false });

      if (error || !data) return;

      const seenMap = getSeenSellerCounts(buyerEmail);
      let totalUnread = 0;
      let latestUnreadId: string | null = null;

      for (const lead of data) {
        const sellerCount = countSellerMessagesFromRaw(lead.message);
        const leadUnread = getUnreadCountForLead(seenMap, lead.id, sellerCount);
        if (leadUnread > 0) {
          totalUnread += leadUnread;
          if (!latestUnreadId) {
            latestUnreadId = String(lead.id);
          }
        }
      }

      setUnreadCount(totalUnread);
      setFirstUnreadChatId(latestUnreadId);
    } catch {
      // Non-critical background poll
    }
  }, [resolveBuyerEmail]);

  useEffect(() => {
    fetchUnread();

    const handleReadSync = () => {
      fetchUnread();
    };

    window.addEventListener(BUYER_MESSAGES_READ_EVENT, handleReadSync);
    window.addEventListener("storage", handleReadSync);

    const channelName = `buyer_bell_${variant}_${Date.now()}_${Math.random()
      .toString(36)
      .slice(2, 7)}`;

    const channel = supabase
      .channel(channelName)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "leads" },
        () => {
          fetchUnread();
        }
      )
      .subscribe();

    const interval = setInterval(fetchUnread, 5000);

    return () => {
      window.removeEventListener(BUYER_MESSAGES_READ_EVENT, handleReadSync);
      window.removeEventListener("storage", handleReadSync);
      supabase.removeChannel(channel);
      clearInterval(interval);
    };
  }, [fetchUnread, variant]);

  const targetHref = firstUnreadChatId
    ? `/buyer/dashboard/messages?chatId=${encodeURIComponent(firstUnreadChatId)}`
    : "/buyer/dashboard/messages";

  const buttonClasses =
    variant === "dark"
      ? "relative w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors"
      : "relative w-9 h-9 rounded-full bg-orange-50 hover:bg-orange-100 flex items-center justify-center text-[#F36A1B] transition-colors";

  const badgeBorder = variant === "dark" ? "border-[#002d1b]" : "border-white";

  return (
    <Link
      href={targetHref}
      aria-label={
        unreadCount > 0
          ? `${unreadCount} unread seller ${unreadCount === 1 ? "message" : "messages"}`
          : "Messages and notifications"
      }
      title={
        unreadCount > 0
          ? `${unreadCount} unread seller ${unreadCount === 1 ? "message" : "messages"}`
          : "Messages"
      }
      className={buttonClasses}
    >
      <Bell className="w-4 h-4" strokeWidth={2} />
      {unreadCount > 0 && (
        <span
          className={`absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center leading-none border-2 ${badgeBorder} shadow-xs`}
        >
          {unreadCount > 99 ? "99+" : unreadCount}
        </span>
      )}
    </Link>
  );
}
