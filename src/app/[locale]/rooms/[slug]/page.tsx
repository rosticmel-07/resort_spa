import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { roomBySlug, rooms } from "@/data/rooms";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import HouseHero from "@/components/room/HouseHero";
import HouseAbout from "@/components/room/HouseAbout";
import HouseGallery from "@/components/room/HouseGallery";
import BookingSection from "@/components/room/BookingSection";
import OtherHouses from "@/components/room/OtherHouses";
import MobileBookBar from "@/components/room/MobileBookBar";

export function generateStaticParams() {
  return locales.flatMap((locale) => rooms.map((h) => ({ locale, slug: h.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/rooms/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const room = roomBySlug(slug);
  if (!room || !isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    title: `${room.name[locale]} — ${t.brand}`,
    description: room.tagline[locale],
    openGraph: { images: [room.cover.src] },
  };
}

export default async function HousePage({ params }: PageProps<"/[locale]/rooms/[slug]">) {
  const { slug } = await params;
  const room = roomBySlug(slug);
  if (!room) notFound();

  return (
    <>
      <HouseHero slug={room.slug} />
      <HouseAbout slug={room.slug} />
      <HouseGallery slug={room.slug} />
      <Suspense>
        <BookingSection slug={room.slug} />
      </Suspense>
      <OtherHouses slug={room.slug} />
      <MobileBookBar slug={room.slug} />
    </>
  );
}
