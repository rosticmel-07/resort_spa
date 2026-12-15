import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { servicesPage as page } from "@/data/pages";
import PageHero from "@/components/pages/PageHero";
import Feature from "@/components/pages/Feature";
import SectionNav from "@/components/pages/SectionNav";
import BookBand from "@/components/pages/BookBand";

export async function generateMetadata({ params }: PageProps<"/[locale]/services">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: `${page.title[locale]} — ${getDictionary(locale).brand}`, description: page.lead[locale] };
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <PageHero kicker={t.hero.place} title={page.title[locale]} lead={page.lead[locale]} photo={page.hero} />
      <SectionNav items={page.sections.map((s) => ({ id: s.id, label: s.title[locale] }))} />
      {page.sections.map((s, i) => (
        <Feature
          key={s.id}
          id={s.id}
          index={String(i + 1).padStart(2, "0")}
          title={s.title[locale]}
          text={s.text[locale]}
          points={s.points.map((p) => p[locale])}
          photos={s.photos}
          flip={i % 2 === 1}
        />
      ))}
      <BookBand locale={locale} />
    </>
  );
}
