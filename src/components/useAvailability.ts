"use client";

import { useCallback, useEffect, useState } from "react";
import type { RoomSlug } from "@/data/rooms";
import type { Range } from "@/lib/dates";

export type AvailabilityData = {
  source: "demo" | "otelms";
  updatedAt: string;
  /** Nights with no free room of the category, as ranges (what calendars cross out). */
  rooms: Record<RoomSlug, Range[]>;
  /** Free rooms per night for the coming weeks. */
  free: Record<RoomSlug, Record<string, number>>;
  total: Record<RoomSlug, number>;
};

/**
 * Loads booked dates for all rooms and keeps them fresh:
 * refetches every 30 s and whenever the tab regains focus, so a booking
 * made by phone or through Otelms shows up without reloading the page.
 */
export function useAvailability() {
  const [data, setData] = useState<AvailabilityData | null>(null);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/availability", { cache: "no-store" });
      if (!res.ok) throw new Error(String(res.status));
      setData(await res.json());
      setError(false);
    } catch {
      setError(true);
    }
  }, []);

  useEffect(() => {
    queueMicrotask(load);
    const id = setInterval(load, 30_000);
    const onFocus = () => document.visibilityState === "visible" && load();
    document.addEventListener("visibilitychange", onFocus);
    window.addEventListener("focus", onFocus);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onFocus);
      window.removeEventListener("focus", onFocus);
    };
  }, [load]);

  return { data, error, reload: load };
}
