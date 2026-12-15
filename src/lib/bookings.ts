import "server-only";
import { rooms, type RoomSlug } from "@/data/rooms";
import { addDays, nightsBetween, today, type ISODate, type Range } from "./dates";

/**
 * Hotel availability: each category has several identical rooms. A night is unavailable for
 * a category only when every room of it is booked.
 *
 * Demo mode keeps sample bookings in memory. The next step is reading availability from Otelms
 * (the client's PMS) instead, and sending booking requests there.
 */

export type BookingRequest = {
  room: RoomSlug;
  from: string;
  to: string;
  guests: number;
  name: string;
  phone: string;
  comment?: string;
  locale?: string;
};

export type Availability = {
  source: "demo";
  updatedAt: string;
  /** Nights with no free room, merged into ranges — what the calendars cross out. */
  rooms: Record<RoomSlug, Range[]>;
  /** Free rooms per night for the next weeks, for the availability board. */
  free: Record<RoomSlug, Record<ISODate, number>>;
  total: Record<RoomSlug, number>;
};

export class DatesTakenError extends Error {}

const HORIZON_DAYS = 180;

/* ---------- Demo store ---------- */

type Store = Record<RoomSlug, Range[]>; // one range = one booked room
const g = globalThis as unknown as { __karpatyDemo3?: Store };

function store(): Store {
  // Rebuilt when the list of room categories changes (the store outlives hot reloads in dev).
  if (!g.__karpatyDemo3 || rooms.some((r) => !g.__karpatyDemo3![r.slug])) {
    const t = today();
    const r = (a: number, b: number): Range => ({ from: addDays(t, a), to: addDays(t, b) });
    // Busier weekends and a fully booked stretch in each category, so the calendar shows both states.
    const s = {} as Store;
    for (const [index, room] of rooms.entries()) {
      const list: Range[] = [];
      for (let w = 0; w < 10; w++) {
        const fri = w * 7 + ((5 - new Date().getDay() + 7) % 7);
        // Weekends are busier; now and then a category sells out, so the list shows every state.
        const share = [0.5, 0.75, 0.35, 0.6][(index + w) % 4];
        const busy = (index + w) % 5 === 0 ? room.total : Math.floor(room.total * share);
        for (let i = 0; i < busy; i++) list.push(r(fri, fri + 2));
      }
      // A sold-out Monday to Thursday in one of the coming weeks, and one room taken on weekdays.
      const monday = ((8 - new Date().getDay()) % 7 || 7) + 7 * (1 + (index % 3));
      for (let i = 0; i < room.total; i++) list.push(r(monday, monday + 3));
      if (room.total >= 4) list.push(r(1, 3));
      s[room.slug] = list;
    }
    g.__karpatyDemo3 = s;
  }
  return g.__karpatyDemo3;
}

const bookedOn = (list: Range[], night: ISODate) => list.filter((b) => b.from <= night && night < b.to).length;

/* ---------- Public API ---------- */

export async function getAvailability(): Promise<Availability> {
  const s = store();
  const start = today();
  const out: Availability = { source: "demo", updatedAt: new Date().toISOString(), rooms: {} as Availability["rooms"], free: {} as Availability["free"], total: {} as Availability["total"] };

  for (const room of rooms) {
    const free: Record<ISODate, number> = {};
    const full: Range[] = [];
    for (let i = 0; i < HORIZON_DAYS; i++) {
      const night = addDays(start, i);
      const left = Math.max(0, room.total - bookedOn(s[room.slug], night));
      free[night] = left;
      if (left === 0) {
        const last = full[full.length - 1];
        if (last && last.to === night) last.to = addDays(night, 1);
        else full.push({ from: night, to: addDays(night, 1) });
      }
    }
    out.rooms[room.slug] = full;
    out.free[room.slug] = free;
    out.total[room.slug] = room.total;
  }
  return out;
}

export async function createBooking(req: BookingRequest): Promise<string> {
  const room = rooms.find((r) => r.slug === req.room)!;
  const list = store()[req.room];
  for (let i = 0; i < nightsBetween(req.from, req.to); i++) {
    if (bookedOn(list, addDays(req.from, i)) >= room.total) throw new DatesTakenError();
  }
  list.push({ from: req.from, to: req.to });
  await notifyTelegram(req);
  return `DEMO-${Date.now().toString(36).toUpperCase()}`;
}

async function notifyTelegram(req: BookingRequest) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return;
  const room = rooms.find((r) => r.slug === req.room)!;
  const text = [
    `Нова заявка з сайту: ${room.name.uk}`,
    `${req.from} → ${req.to}, гостей: ${req.guests}`,
    `${req.name}, ${req.phone}`,
    req.comment ? `Побажання: ${req.comment}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text }),
    });
  } catch {
    // A failed notification must not fail the booking itself.
  }
}
