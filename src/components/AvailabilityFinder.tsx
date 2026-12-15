"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useI18n, formatPrice } from "@/i18n/client";
import { rooms, stayPrice, type Room } from "@/data/rooms";
import { addDays, fromISO, nightsBetween, today, type ISODate, type Range } from "@/lib/dates";
import RangeCalendar, { type DateValue } from "./RangeCalendar";
import Sheet from "./Sheet";
import { useDateLabel } from "./SearchBar";
import { useAvailability, type AvailabilityData } from "./useAvailability";
import { useMedia } from "./useMedia";
import styles from "./AvailabilityFinder.module.css";

/** How many categories are shown before «show all». */
const COLLAPSED = 6;
const MAX_GUESTS = 4;

/** The coming weekend and the one after it (Friday to Sunday; on a Saturday, today to Sunday). */
function weekends(now: ISODate): [Range, Range] {
  const dow = fromISO(now).getDay();
  const toFri = dow === 6 ? 0 : (5 - dow + 7) % 7;
  const first = { from: addDays(now, toFri), to: addDays(now, toFri + (dow === 6 ? 1 : 2)) };
  const nextFri = addDays(first.from, dow === 6 ? 6 : 7);
  return [first, { from: nextFri, to: addDays(nextFri, 2) }];
}

/** Rooms of the category free for the whole stay: the lowest count among its nights. */
function freeFor(data: AvailabilityData, room: Room, stay: Range) {
  let min = room.total;
  for (let d = stay.from; d < stay.to; d = addDays(d, 1)) min = Math.min(min, data.free[room.slug]?.[d] ?? room.total);
  return min;
}

/** The nearest later stay of the same length that the category can take. */
function nextFree(data: AvailabilityData, room: Room, stay: Range): Range | null {
  const nights = nightsBetween(stay.from, stay.to);
  for (let i = 1; i <= 60; i++) {
    const from = addDays(stay.from, i);
    const candidate = { from, to: addDays(from, nights) };
    if (freeFor(data, room, candidate) > 0) return candidate;
  }
  return null;
}

/**
 * «Which rooms are free on my dates?» The guest picks dates and the number of guests,
 * and gets a plain list of categories with how many are left and the price for the stay.
 */
export default function AvailabilityFinder() {
  const { t, locale } = useI18n();
  const label = useDateLabel();
  const wide = useMedia("(min-width: 768px)");
  const { data, error } = useAvailability();

  const [picked, setPicked] = useState<Range | null>(null);
  const [draft, setDraft] = useState<DateValue>({});
  const [guests, setGuests] = useState(2);
  const [open, setOpen] = useState(false);
  const [all, setAll] = useState(false);

  // The dates depend on «today», so they are worked out in the browser only, once availability has loaded.
  const presets = data ? weekends(today()) : null;
  const stay = picked ?? presets?.[0] ?? null;
  const nights = stay ? nightsBetween(stay.from, stay.to) : 0;
  const same = (a: Range | null, b?: Range) => Boolean(a && b && a.from === b.from && a.to === b.to);

  const fitting = rooms.filter((r) => r.guests + r.extraBeds >= guests);
  const rows = fitting
    .map((room) => {
      const free = data && stay ? freeFor(data, room, stay) : null;
      return {
        room,
        free,
        price: stay ? stayPrice(room, stay.from, stay.to) : room.priceWeekday,
        next: data && stay && free === 0 ? nextFree(data, room, stay) : null,
      };
    })
    .sort((a, b) => Number(a.free === 0) - Number(b.free === 0) || a.price - b.price);
  const shown = all ? rows : rows.slice(0, COLLAPSED);
  const freeCategories = rows.filter((r) => r.free !== null && r.free > 0).length;

  const link = (room: Room, s: Range | null) => {
    const q = new URLSearchParams({ guests: String(guests) });
    if (s) {
      q.set("from", s.from);
      q.set("to", s.to);
    }
    return `/${locale}/rooms/${room.slug}?${q}#booking`;
  };

  const time = data
    ? new Intl.DateTimeFormat(locale === "uk" ? "uk-UA" : "en-GB", { hour: "2-digit", minute: "2-digit" }).format(
        new Date(data.updatedAt),
      )
    : "";

  return (
    <section id="availability" className={styles.section} aria-labelledby="availability-title">
      <div className="container">
        <div className={styles.head}>
          <h2 id="availability-title" className="h2">
            {t.availability.title}
          </h2>
          <p className={styles.lead}>{t.availability.lead}</p>
        </div>

        <div className={styles.controls}>
          <div className={styles.field}>
            <span className={styles.label}>{t.availability.dates}</span>
            <div className={styles.chips}>
              {presets?.map((p, i) => (
                <button
                  key={p.from}
                  type="button"
                  className={styles.chip}
                  aria-pressed={same(stay, p)}
                  onClick={() => setPicked(p)}
                >
                  {i === 0 ? t.availability.weekend : t.availability.nextWeekend}
                  <small>
                    {label(p.from)} – {label(p.to)}
                  </small>
                </button>
              ))}
              <button
                type="button"
                className={styles.chip}
                aria-pressed={Boolean(stay && presets && !presets.some((p) => same(stay, p)))}
                onClick={() => {
                  setDraft(stay ?? {});
                  setOpen(true);
                }}
              >
                {t.availability.otherDates}
                {stay && presets && !presets.some((p) => same(stay, p)) && (
                  <small>
                    {label(stay.from)} – {label(stay.to)}
                  </small>
                )}
              </button>
            </div>
          </div>

          <div className={styles.field}>
            <span className={styles.label} id="av-guests">
              {t.search.guests}
            </span>
            <div className={styles.stepper} role="group" aria-labelledby="av-guests">
              <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} disabled={guests <= 1} aria-label="−">
                −
              </button>
              <output aria-live="polite">{guests}</output>
              <button
                type="button"
                onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))}
                disabled={guests >= MAX_GUESTS}
                aria-label="+"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <p className={styles.summary} aria-live="polite">
          {stay && data ? (
            <>
              <strong>
                {label(stay.from)} – {label(stay.to)}, {t.booking.nights(nights)}.
              </strong>{" "}
              {t.availability.found(freeCategories, rows.length)}
            </>
          ) : error ? (
            t.availability.error
          ) : (
            t.availability.loading
          )}
        </p>

        <ul className={styles.list}>
          {shown.map(({ room, free, price, next }) => (
            <li key={room.slug} className={styles.row} data-full={free === 0 || undefined}>
              <Link href={link(room, free === 0 ? next : stay)} className={styles.thumb} tabIndex={-1} aria-hidden="true">
                <Image src={room.cover} alt="" fill placeholder="blur" sizes="(min-width: 768px) 160px, 112px" />
              </Link>

              <div className={styles.info}>
                <h3 className={styles.name}>
                  <Link href={`/${locale}/rooms/${room.slug}`}>{room.name[locale]}</Link>
                </h3>
                <p className={styles.specs}>
                  {room.building ? `${t.rooms.building(room.building)} · ` : ""}
                  {t.rooms.guests(room.guests + room.extraBeds)}
                </p>
              </div>

              <p className={styles.state} data-state={free === null ? "wait" : free === 0 ? "none" : free === 1 ? "last" : "free"}>
                {free === null ? (
                  "…"
                ) : free === 0 ? (
                  <>
                    {t.availability.none}
                    {next && (
                      <small>
                        {t.availability.nearest} {label(next.from)} – {label(next.to)}
                      </small>
                    )}
                  </>
                ) : free === 1 ? (
                  t.availability.last
                ) : (
                  t.availability.freeCount(free)
                )}
              </p>

              <p className={styles.price}>
                <strong>
                  {formatPrice(price, locale)} {t.currency}
                </strong>
                <small>{nights ? t.availability.forStay(t.booking.nights(nights)) : t.rooms.perNight}</small>
              </p>

              {free === 0 ? (
                next ? (
                  <Link href={link(room, next)} className={`btn btn--ghost ${styles.action}`}>
                    {t.availability.otherDatesBook}
                  </Link>
                ) : (
                  <span className={styles.action} />
                )
              ) : (
                <Link
                  href={link(room, stay)}
                  className={`btn ${styles.action}`}
                  aria-label={`${t.rooms.book}: ${room.name[locale]}`}
                >
                  {t.rooms.book}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className={styles.foot}>
          {rows.length > COLLAPSED && (
            <button type="button" className="btn btn--ghost" onClick={() => setAll((v) => !v)} aria-expanded={all}>
              {all ? t.availability.hide : t.availability.showAll(rows.length - COLLAPSED)}
            </button>
          )}
          <p className={styles.status} data-live={data?.source === "otelms" || undefined}>
            <i aria-hidden="true" />
            {data
              ? `${data.source === "otelms" ? t.availability.live : t.availability.demo}. ${t.availability.updated} ${time}`
              : ""}
          </p>
        </div>
      </div>

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title={t.availability.sheetTitle}
        footer={
          <div className={styles.sheetFoot}>
            <span>
              {draft.from && draft.to
                ? `${label(draft.from)} – ${label(draft.to)}, ${t.booking.nights(nightsBetween(draft.from, draft.to))}`
                : ""}
            </span>
            <button
              type="button"
              className="btn"
              disabled={!draft.from || !draft.to}
              onClick={() => {
                if (draft.from && draft.to) setPicked({ from: draft.from, to: draft.to });
                setOpen(false);
              }}
            >
              {t.search.done}
            </button>
          </div>
        }
      >
        <RangeCalendar booked={[]} value={draft} onChange={setDraft} months={wide ? 2 : 1} />
      </Sheet>
    </section>
  );
}
