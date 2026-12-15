import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { photos } from "@/data/photos";
import PageHero from "@/components/pages/PageHero";
import RoomsIndex from "@/components/pages/RoomsIndex";

export async function generateMetadata({ params }: PageProps<"/[locale]/rooms">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { title: `${t.rooms.page.title} — ${t.brand}`, description: t.rooms.page.lead };
}

export default async function RoomsPage({ params }: PageProps<"/[locale]/rooms">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <PageHero
        kicker={t.hero.place}
        title={t.rooms.page.title}
        lead={t.rooms.page.lead}
        photo={photos.balconyWinterView}
        position="50% 35%"
      />
      <RoomsIndex />
    </>
  );
}
