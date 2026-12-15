import type { StaticImageData } from "next/image";
import type { Locale } from "@/i18n/config";
import { addDays, fromISO, type ISODate } from "@/lib/dates";
import { roomPhotos } from "./roomPhotos";

type L = Record<Locale, string>;

export type RoomSlug = keyof typeof roomPhotos;

/**
 * Room categories, named as the client named the photo folders.
 * Photos are the client's own. Prices, extra beds and the number of rooms in each
 * category are provisional and must be confirmed by the client.
 */
export type Room = {
  slug: RoomSlug;
  name: L;
  tagline: L;
  description: L[];
  /** Building number, when the client named it. */
  building: 1 | 2 | null;
  guests: number;
  extraBeds: number;
  bedrooms: number; // number of rooms in the unit
  /** Low season price per night, UAH. */
  priceWeekday: number;
  /** High season price per night (15 Dec – 15 Jan, June – September), UAH. */
  priceWeekend: number;
  /** How many units of this category the resort has (used for availability in demo mode). */
  total: number;
  /** Shown in the short list on the home page. */
  featured?: boolean;
  cover: StaticImageData;
  gallery: StaticImageData[];
  amenities: L[];
};

const A = {
  bath: { uk: "Власний санвузол з душем, фен", en: "Private bathroom with a shower, hairdryer" },
  bathtub: { uk: "Власний санвузол з ванною, фен", en: "Private bathroom with a bathtub, hairdryer" },
  tv: { uk: "Телевізор", en: "TV" },
  kettle: { uk: "Холодильник і електрочайник", en: "Fridge and kettle" },
  wifi: { uk: "Wi‑Fi і парковка", en: "Wi‑Fi and parking" },
  pool: { uk: "Басейн 1 годину на день", en: "Pool, 1 hour a day" },
  balcony: { uk: "Балкон", en: "Balcony" },
  ac: { uk: "Кондиціонер", en: "Air conditioning" },
  kitchenette: { uk: "Міні-кухня", en: "Kitchenette" },
  sofa: { uk: "Вітальня з диваном", en: "Living room with a sofa" },
} satisfies Record<string, L>;

const common = [A.tv, A.kettle, A.wifi, A.pool];

type Spec = Omit<Room, "cover" | "gallery">;

const specs: Spec[] = [
  {
    slug: "standard-renovated",
    featured: true,
    name: { uk: "Стандарт з ремонтом", en: "Renovated standard" },
    tagline: {
      uk: "Оновлений номер на двох з балконом у корпусі №1",
      en: "A renovated room for two with a balcony in building 1",
    },
    description: [
      {
        uk: "Свіжий ремонт у світлих тонах, дерев'яні меблі, балкон. Є варіанти з двоспальним ліжком і з двома окремими.",
        en: "Freshly renovated in light tones, with wooden furniture and a balcony. Available with a double bed or two single beds.",
      },
    ],
    building: 1,
    guests: 2,
    extraBeds: 0,
    bedrooms: 1,
    priceWeekday: 2200,
    priceWeekend: 2860,
    total: 6,
    amenities: [A.balcony, A.bath, ...common],
  },
  {
    slug: "standard-2",
    name: { uk: "Стандарт", en: "Standard" },
    tagline: {
      uk: "Номер з двома ліжками і балконом у корпусі №2",
      en: "A twin room with a balcony in building 2",
    },
    description: [
      {
        uk: "Затишний номер під дахом корпусу №2: два окремі ліжка, робочий стіл, крісло і балкон з видом на гори.",
        en: "A cosy room under the roof of building 2: two single beds, a desk, an armchair and a balcony with a mountain view.",
      },
    ],
    building: 2,
    guests: 2,
    extraBeds: 0,
    bedrooms: 1,
    priceWeekday: 1980,
    priceWeekend: 2640,
    total: 6,
    amenities: [A.balcony, A.ac, A.bath, ...common],
  },
  {
    slug: "standard-attic",
    name: { uk: "Стандарт у мансарді", en: "Attic standard" },
    tagline: {
      uk: "Номер на двох під дахом, з мансардними вікнами, без балкона",
      en: "A room for two under the roof with skylights, no balcony",
    },
    description: [
      {
        uk: "Мансардний номер з двоспальним ліжком і вікнами в даху, крізь які видно небо. Балкона немає, тому ціна нижча.",
        en: "An attic room with a double bed and skylights that open to the sky. There is no balcony, so the price is lower.",
      },
    ],
    building: null,
    guests: 2,
    extraBeds: 0,
    bedrooms: 1,
    priceWeekday: 1760,
    priceWeekend: 2420,
    total: 4,
    amenities: [A.ac, A.bath, ...common],
  },
  {
    slug: "standard-classic",
    name: { uk: "Стандарт класичний", en: "Classic standard" },
    tagline: {
      uk: "Найдоступніший номер у корпусі №1, без нового ремонту",
      en: "The most affordable room in building 1, not yet renovated",
    },
    description: [
      {
        uk: "Просторий номер у класичному стилі: двоспальне й односпальне ліжко, ванна. Ремонт тут давніший, тому це найдоступніший варіант.",
        en: "A spacious classic-style room with a double and a single bed and a bathtub. It has not been renovated recently, which makes it the most affordable option.",
      },
    ],
    building: 1,
    guests: 2,
    extraBeds: 1,
    bedrooms: 1,
    priceWeekday: 1650,
    priceWeekend: 2200,
    total: 6,
    amenities: [A.bathtub, ...common],
  },
  {
    slug: "superior-1",
    featured: true,
    name: { uk: "Покращений стандарт", en: "Superior standard" },
    tagline: {
      uk: "Оновлений номер на трьох у корпусі №1",
      en: "A renovated room for three in building 1",
    },
    description: [
      {
        uk: "Більший за стандарт: двоспальне й односпальне ліжко, шафа-купе, сучасна ванна кімната з душовою кабіною.",
        en: "Larger than a standard: a double and a single bed, a sliding wardrobe and a modern bathroom with a shower cabin.",
      },
    ],
    building: 1,
    guests: 3,
    extraBeds: 0,
    bedrooms: 1,
    priceWeekday: 2420,
    priceWeekend: 3080,
    total: 4,
    amenities: [A.ac, A.bath, ...common],
  },
  {
    slug: "superior-2",
    name: { uk: "Покращений стандарт", en: "Superior standard" },
    tagline: {
      uk: "Номер на трьох з балконом і видом на гори",
      en: "A room for three with a balcony and a mountain view",
    },
    description: [
      {
        uk: "Номер під дахом корпусу №2: двоспальне й односпальне ліжко, диван, робочий стіл. З балкона видно гори над Яремчем.",
        en: "A room under the roof of building 2 with a double and a single bed, a sofa and a desk. The balcony looks out on the mountains above Yaremche.",
      },
    ],
    building: 2,
    guests: 3,
    extraBeds: 0,
    bedrooms: 1,
    priceWeekday: 2420,
    priceWeekend: 3080,
    total: 4,
    amenities: [A.balcony, A.bath, ...common],
  },
  {
    slug: "single-1",
    name: { uk: "Одномісний стандарт", en: "Single standard" },
    tagline: {
      uk: "Оновлений номер для одного гостя в корпусі №1",
      en: "A renovated room for one guest in building 1",
    },
    description: [
      {
        uk: "Компактний номер після ремонту: односпальне ліжко, робочий стіл, шафа-купе. Зручний для відрядження чи лікування.",
        en: "A compact renovated room with a single bed, a desk and a sliding wardrobe. Handy for a business trip or a treatment stay.",
      },
    ],
    building: 1,
    guests: 1,
    extraBeds: 0,
    bedrooms: 1,
    priceWeekday: 1540,
    priceWeekend: 1980,
    total: 4,
    amenities: [A.bath, ...common],
  },
  {
    slug: "single-2",
    name: { uk: "Одномісний", en: "Single" },
    tagline: {
      uk: "Номер для одного гостя в класичному стилі",
      en: "A classic-style room for one guest",
    },
    description: [
      {
        uk: "Затишний одномісний номер у теплих тонах: ліжко, журнальний столик, велика шафа.",
        en: "A cosy single room in warm tones with a bed, a coffee table and a large wardrobe.",
      },
    ],
    building: 2,
    guests: 1,
    extraBeds: 0,
    bedrooms: 1,
    priceWeekday: 1540,
    priceWeekend: 1980,
    total: 4,
    amenities: [A.bath, ...common],
  },
  {
    slug: "family",
    featured: true,
    name: { uk: "Двокімнатний чотиримісний", en: "Two-room family" },
    tagline: {
      uk: "Дві окремі кімнати на чотирьох у корпусі №1",
      en: "Two separate rooms for four in building 1",
    },
    description: [
      {
        uk: "Дві кімнати зі спільним передпокоєм: в одній двоспальне ліжко, в іншій два окремі. Дорослі й діти мають свій простір.",
        en: "Two rooms sharing a hallway: one with a double bed, the other with two single beds. Parents and children each get their own space.",
      },
      {
        uk: "Номер після ремонту, з балконом.",
        en: "The room has been renovated and has a balcony.",
      },
    ],
    building: 1,
    guests: 4,
    extraBeds: 0,
    bedrooms: 2,
    priceWeekday: 3300,
    priceWeekend: 3850,
    total: 3,
    amenities: [{ uk: "Дві окремі кімнати", en: "Two separate rooms" }, A.balcony, A.bath, ...common],
  },
  {
    slug: "junior-suite",
    featured: true,
    name: { uk: "Напівлюкс", en: "Junior suite" },
    tagline: {
      uk: "Спальня і вітальня у світлих тонах, корпус №2",
      en: "A bedroom and a living room in light tones, building 2",
    },
    description: [
      {
        uk: "Двокімнатний номер: спальня з великим ліжком і вітальня з диваном та телевізором. З вікон видно комплекс і гори.",
        en: "A two-room suite: a bedroom with a large bed and a living room with a sofa and a TV. The windows look out on the resort and the mountains.",
      },
    ],
    building: 2,
    guests: 2,
    extraBeds: 1,
    bedrooms: 2,
    priceWeekday: 3300,
    priceWeekend: 3850,
    total: 3,
    amenities: [A.sofa, A.ac, A.bath, ...common],
  },
  {
    slug: "suite",
    name: { uk: "Люкс", en: "Suite" },
    tagline: {
      uk: "Вітальня, спальня і міні-кухня в корпусі №2",
      en: "A living room, a bedroom and a kitchenette in building 2",
    },
    description: [
      {
        uk: "Двокімнатний люкс: вітальня з кутовим диваном, окрема спальня і міні-кухня з мийкою та чайником.",
        en: "A two-room suite with a corner sofa in the living room, a separate bedroom and a kitchenette with a sink and a kettle.",
      },
    ],
    building: 2,
    guests: 2,
    extraBeds: 2,
    bedrooms: 2,
    priceWeekday: 3410,
    priceWeekend: 4180,
    total: 2,
    amenities: [A.sofa, A.kitchenette, A.ac, A.bath, ...common],
  },
  {
    slug: "suite-balcony",
    featured: true,
    name: { uk: "Люкс з балконом", en: "Suite with a balcony" },
    tagline: {
      uk: "Вітальня, спальня, міні-кухня і балкон у корпусі №2",
      en: "A living room, a bedroom, a kitchenette and a balcony in building 2",
    },
    description: [
      {
        uk: "Люкс із кованим балконом, що виходить на ліс. Вітальня з диваном, окрема спальня, міні-кухня і ванна кімната з біде.",
        en: "A suite with a wrought-iron balcony facing the forest. A living room with a sofa, a separate bedroom, a kitchenette and a bathroom with a bidet.",
      },
    ],
    building: 2,
    guests: 2,
    extraBeds: 2,
    bedrooms: 2,
    priceWeekday: 3740,
    priceWeekend: 4510,
    total: 2,
    amenities: [A.balcony, A.sofa, A.kitchenette, A.ac, A.bath, ...common],
  },
  {
    slug: "apartment",
    featured: true,
    name: { uk: "Апартаменти", en: "Apartment" },
    tagline: {
      uk: "Вітальня, дві спальні й кухня з видом на гори",
      en: "A living room, two bedrooms and a kitchen with a mountain view",
    },
    description: [
      {
        uk: "Найбільший номер комплексу: простора вітальня, дві спальні, кухня з холодильником і балкон, з якого видно гори та весь комплекс.",
        en: "The largest unit at the resort: a spacious living room, two bedrooms, a kitchen with a fridge and a balcony that takes in the mountains and the whole resort.",
      },
      {
        uk: "Підходить для тривалого відпочинку з родиною або для гостей, яким потрібен простір.",
        en: "Good for longer family stays or for guests who want room to spread out.",
      },
    ],
    building: 2,
    guests: 4,
    extraBeds: 0,
    bedrooms: 3,
    priceWeekday: 6710,
    priceWeekend: 7700,
    total: 1,
    amenities: [
      { uk: "Вітальня і дві спальні", en: "A living room and two bedrooms" },
      { uk: "Кухня з холодильником", en: "Kitchen with a fridge" },
      A.balcony,
      A.ac,
      A.bath,
      A.tv,
      A.wifi,
      A.pool,
    ],
  },
];

export const rooms: Room[] = specs.map((s) => {
  const [cover, ...gallery] = roomPhotos[s.slug];
  return { ...s, cover, gallery };
});

/** The short list for the home page. */
export const featuredRooms = rooms.filter((r) => r.featured);

export const roomBySlug = (slug: string) => rooms.find((r) => r.slug === slug);

/** High season: 15 Dec – 15 Jan and June – September. */
export const isHighSeason = (night: ISODate) => {
  const d = fromISO(night);
  const m = d.getMonth() + 1;
  const day = d.getDate();
  return (m === 12 && day >= 15) || (m === 1 && day <= 15) || (m >= 6 && m <= 9);
};

export const stayPrice = (room: Room, from: ISODate, to: ISODate) => {
  let total = 0;
  for (let d = from; d < to; d = addDays(d, 1)) total += isHighSeason(d) ? room.priceWeekend : room.priceWeekday;
  return total;
};
