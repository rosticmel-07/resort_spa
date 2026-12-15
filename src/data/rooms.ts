import type { StaticImageData } from "next/image";
import type { Locale } from "@/i18n/config";
import { addDays, fromISO, type ISODate } from "@/lib/dates";
import { photos } from "./photos";

type L = Record<Locale, string>;

export type RoomSlug = "standard" | "family" | "junior-suite" | "suite" | "apartment";

/**
 * Room categories. Sizes, guests and prices come from public listings of the resort
 * and must be confirmed by the client; room photos are temporary stock photos.
 */
export type Room = {
  slug: RoomSlug;
  name: L;
  tagline: L;
  description: L[];
  guests: number;
  extraBeds: number;
  bedrooms: number; // number of rooms in the unit
  area: number;
  /** Low season price per night, UAH. */
  priceWeekday: number;
  /** High season price per night (15 Dec – 15 Jan, June – September), UAH. */
  priceWeekend: number;
  /** How many units of this category the resort has (used for availability in demo mode). */
  total: number;
  cover: StaticImageData;
  gallery: StaticImageData[];
  amenities: L[];
};

const base: L[] = [
  { uk: "Власний санвузол, фен", en: "Private bathroom, hairdryer" },
  { uk: "Телевізор", en: "TV" },
  { uk: "Холодильник і електрочайник", en: "Fridge and kettle" },
  { uk: "Wi‑Fi і парковка", en: "Wi‑Fi and parking" },
  { uk: "Басейн 1 годину на день", en: "Pool, 1 hour a day" },
];

export const rooms: Room[] = [
  {
    slug: "standard",
    name: { uk: "Стандарт", en: "Standard" },
    tagline: {
      uk: "Номер з балконом для двох: двоспальне або два окремі ліжка",
      en: "A room for two with a balcony: one double or two single beds",
    },
    description: [
      {
        uk: "Світлий номер на 20 м² з балконом, звідки видно гори над Яремчем. Підходить для пари або двох друзів.",
        en: "A bright 20 m² room with a balcony looking out on the mountains above Yaremche. Good for a couple or two friends.",
      },
      {
        uk: "Можна обрати двоспальне ліжко (Double) або два окремі (Twin). За потреби поставимо додаткове місце.",
        en: "Choose a double bed or two single beds. We can add an extra bed if needed.",
      },
    ],
    guests: 2,
    extraBeds: 1,
    bedrooms: 1,
    area: 20,
    priceWeekday: 1980,
    priceWeekend: 2640,
    total: 6,
    cover: photos.roomStandard,
    gallery: [photos.roomTwin, photos.balconyCoffeeView, photos.roomDetail, photos.mainBuildingGarden],
    amenities: [{ uk: "Балкон з видом на гори", en: "Balcony with a mountain view" }, ...base],
  },
  {
    slug: "family",
    name: { uk: "Сімейний двокімнатний", en: "Family two-room" },
    tagline: {
      uk: "Дві кімнати на 35 м² для родини або компанії з чотирьох",
      en: "Two rooms, 35 m², for a family or a group of four",
    },
    description: [
      {
        uk: "Дві окремі кімнати, тож дорослі й діти мають свій простір. Чотири спальні місця і балкон.",
        en: "Two separate rooms so parents and children each have their own space. Four beds and a balcony.",
      },
      {
        uk: "Діти до 7 років на ліжку з батьками живуть безкоштовно.",
        en: "Children under 7 sharing a bed with their parents stay free.",
      },
    ],
    guests: 4,
    extraBeds: 0,
    bedrooms: 2,
    area: 35,
    priceWeekday: 3300,
    priceWeekend: 3850,
    total: 3,
    cover: photos.roomFamily,
    gallery: [photos.roomFamilyLiving, photos.balconyCappuccino, photos.roomDetail, photos.gardenSummer],
    amenities: [
      { uk: "Дві кімнати", en: "Two rooms" },
      { uk: "Балкон", en: "Balcony" },
      ...base,
    ],
  },
  {
    slug: "junior-suite",
    name: { uk: "Напівлюкс", en: "Junior suite" },
    tagline: {
      uk: "Простора кімната на 40 м² з диваном і балконом",
      en: "A spacious 40 m² room with a sofa and a balcony",
    },
    description: [
      {
        uk: "Великий номер з двоспальним ліжком і диваном. Місця вистачить на трьох, ще одного гостя розмістимо на додатковому ліжку.",
        en: "A large room with a double bed and a sofa. It sleeps three, and we can add an extra bed for a fourth guest.",
      },
    ],
    guests: 3,
    extraBeds: 1,
    bedrooms: 1,
    area: 40,
    priceWeekday: 3300,
    priceWeekend: 3850,
    total: 3,
    cover: photos.roomJunior,
    gallery: [photos.roomDetail, photos.sunsetGardenView, photos.balconyCoffeeView, photos.winterParkView],
    amenities: [
      { uk: "Двоспальне ліжко і диван", en: "Double bed and sofa" },
      { uk: "Балкон", en: "Balcony" },
      ...base,
    ],
  },
  {
    slug: "suite",
    name: { uk: "Люкс", en: "Suite" },
    tagline: {
      uk: "Спальня і вітальня, міні-кухня, кондиціонер і халати",
      en: "Bedroom and living room, kitchenette, air conditioning and bathrobes",
    },
    description: [
      {
        uk: "Двокімнатний люкс на 40 м²: окрема спальня і вітальня з диваном. Є міні-кухня, кондиціонер, халати в ванній.",
        en: "A 40 m² two-room suite: a separate bedroom and a living room with a sofa. Kitchenette, air conditioning and bathrobes.",
      },
      {
        uk: "Є варіанти з балконом і без балкона.",
        en: "Available with or without a balcony.",
      },
    ],
    guests: 3,
    extraBeds: 1,
    bedrooms: 2,
    area: 40,
    priceWeekday: 3410,
    priceWeekend: 4180,
    total: 2,
    cover: photos.roomLux,
    gallery: [photos.roomJunior, photos.roomDetail, photos.balconyCappuccino, photos.rainbowMountains],
    amenities: [
      { uk: "Спальня і вітальня", en: "Bedroom and living room" },
      { uk: "Міні-кухня", en: "Kitchenette" },
      { uk: "Кондиціонер", en: "Air conditioning" },
      { uk: "Халати", en: "Bathrobes" },
      ...base,
    ],
  },
  {
    slug: "apartment",
    name: { uk: "Апартаменти", en: "Apartment" },
    tagline: {
      uk: "Найбільший номер: 60 м², три кімнати, балкон",
      en: "Our largest unit: 60 m², three rooms, a balcony",
    },
    description: [
      {
        uk: "Спальня, вітальня і передпокій на 60 м². Міні-кухня, кондиціонер, балкон з видом на гори.",
        en: "Bedroom, living room and hallway across 60 m². Kitchenette, air conditioning and a balcony facing the mountains.",
      },
      {
        uk: "Підходить для тривалого відпочинку з родиною або для гостей, яким потрібен простір.",
        en: "Good for longer family stays or for guests who want room to spread out.",
      },
    ],
    guests: 4,
    extraBeds: 0,
    bedrooms: 3,
    area: 60,
    priceWeekday: 6710,
    priceWeekend: 7700,
    total: 1,
    cover: photos.roomApart,
    gallery: [photos.roomApart2, photos.roomLux, photos.sunsetGardenView, photos.winterBuilding],
    amenities: [
      { uk: "Спальня, вітальня, передпокій", en: "Bedroom, living room, hallway" },
      { uk: "Міні-кухня", en: "Kitchenette" },
      { uk: "Кондиціонер", en: "Air conditioning" },
      { uk: "Балкон", en: "Balcony" },
      ...base,
    ],
  },
];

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
