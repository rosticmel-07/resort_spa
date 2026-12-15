import type { StaticImageData } from "next/image";
import type { Locale } from "@/i18n/config";
import { photos } from "./photos";

type L = Record<Locale, string>;

/**
 * Texts of the «Services» and «Things to do» pages.
 * Facts about the resort come from its public listings; distances are approximate.
 * Everything here should be checked by the client before launch.
 */
export const servicesPage = {
  title: { uk: "Послуги та оздоровлення", en: "Services and wellness" } as L,
  lead: {
    uk: "Басейн, SPA-зона, лікувальна база, ресторан і спорт під одним дахом. З номера до басейну можна дійти в халаті.",
    en: "A pool, a spa area, treatment rooms, a restaurant and sports under one roof. You can walk from your room to the pool in a robe.",
  } as L,
  hero: photos.poolWide,
  sections: [
    {
      id: "pool",
      title: { uk: "Басейн", en: "Pool" },
      text: {
        uk: "Критий басейн завдовжки 24 метри з денним світлом крізь високі вікна. Є мілководна зона, гідромасаж і водоспад.",
        en: "An indoor 24-metre pool with daylight from tall windows. It has a shallow area, hydromassage and a waterfall.",
      },
      points: [
        { uk: "Година на день входить у вартість номера", en: "One hour a day is included in the room price" },
        { uk: "Мілководна зона для дітей і тих, хто вчиться плавати", en: "A shallow area for children and learners" },
        { uk: "Гідромасаж і водоспад", en: "Hydromassage and a waterfall" },
      ],
      photos: [photos.pool1, photos.pool2, photos.poolPeople],
    },
    {
      id: "spa",
      title: { uk: "SPA-зона", en: "Spa area" },
      text: {
        uk: "Місце, щоб відновитися після дня в горах: тепло сауни й хамаму, джакузі та контрастний басейн.",
        en: "A place to recover after a day in the mountains: the warmth of the sauna and the hammam, a jacuzzi and a plunge pool.",
      },
      points: [
        { uk: "Сауна і хамам", en: "Sauna and hammam" },
        { uk: "Джакузі", en: "Jacuzzi" },
        { uk: "Контрастний басейн", en: "Plunge pool" },
      ],
      photos: [photos.saunaJacuzziContrast, photos.saunaContrastPool, photos.hammam],
    },
    {
      id: "treatment",
      title: { uk: "Лікування", en: "Treatment" },
      text: {
        uk: "«Карпати» працюють як санаторій: тут є водолікарня і кабінети процедур. Програму підбирає лікар після огляду.",
        en: "Karpaty also works as a sanatorium, with a hydrotherapy unit and treatment rooms. A doctor puts the programme together after an examination.",
      },
      points: [
        { uk: "Мінеральні та кисневі ванни, лікувальні душі", en: "Mineral and oxygen baths, therapeutic showers" },
        { uk: "Масаж і SPA-капсула", en: "Massage and a spa capsule" },
        {
          uk: "Профілі: опорно-руховий апарат, нервова система, ЛОР, травлення",
          en: "Focus areas: musculoskeletal, nervous system, ENT, digestion",
        },
      ],
      photos: [photos.spaBathCandles, photos.hydrotherapy, photos.spaCapsule],
    },
    {
      id: "restaurant",
      title: { uk: "Ресторан і тераса", en: "Restaurant and terrace" },
      text: {
        uk: "Українська кухня в ресторані, окремі зали для родинних вечерь і літня тераса з видом на гори.",
        en: "Ukrainian cuisine in the restaurant, private rooms for family dinners and a summer terrace facing the mountains.",
      },
      points: [
        { uk: "Триразове харчування можна додати до номера", en: "Three meals a day can be added to the room" },
        { uk: "Приватні зали для невеликих компаній", en: "Private dining rooms for small groups" },
        { uk: "Банкети й святкування", en: "Banquets and celebrations" },
      ],
      photos: [photos.atticDining1, photos.banquetWhite, photos.restaurantHall],
    },
    {
      id: "sport",
      title: { uk: "Спорт", en: "Sports" },
      text: {
        uk: "Тенісний корт просто неба з видом на схили, тренажерний зал і більярд для вечора.",
        en: "An open-air tennis court with a view of the slopes, a gym and billiards for the evening.",
      },
      points: [
        { uk: "Тенісний корт", en: "Tennis court" },
        { uk: "Тренажерний зал", en: "Gym" },
        { uk: "Більярд", en: "Billiards" },
      ],
      photos: [photos.tennisCourt, photos.gym],
    },
    {
      id: "kids",
      title: { uk: "Дітям", en: "For children" },
      text: {
        uk: "Окремий теплий басейн з гідромасажем, міні-аквапарк і дитячий майданчик на території.",
        en: "A separate warm pool with hydromassage, a mini water park and a playground on the grounds.",
      },
      points: [
        { uk: "Дитячий басейн", en: "Children's pool" },
        { uk: "Міні-аквапарк", en: "Mini water park" },
        { uk: "Діти до 7 років без окремого місця живуть безкоштовно", en: "Children under 7 without their own bed stay free" },
      ],
      photos: [photos.kidsPoolJacuzzi, photos.kidsPool],
    },
  ] as { id: string; title: L; text: L; points: L[]; photos: StaticImageData[] }[],
};

export const activitiesPage = {
  title: { uk: "Чим зайнятися", en: "Things to do" } as L,
  lead: {
    uk: "Можна не виходити за ворота цілий день, а можна щоранку вирушати в гори. Ось що є на території і поруч.",
    en: "You can spend the whole day without leaving the gates, or head into the mountains every morning. Here is what is on the grounds and nearby.",
  } as L,
  hero: photos.viewMountainsEntrance,
  onSite: {
    title: { uk: "На території", en: "On the grounds" } as L,
    items: [
      {
        title: { uk: "Поплавати в басейні", en: "Swim in the pool" },
        text: { uk: "24 метри води і гідромасаж. Година на день уже входить у вартість номера.", en: "24 metres of water and hydromassage. One hour a day is already in the room price." },
        photo: photos.poolPeople,
      },
      {
        title: { uk: "Погрітися в SPA", en: "Warm up in the spa" },
        text: { uk: "Сауна, хамам, джакузі й контрастний басейн після прогулянки.", en: "Sauna, hammam, jacuzzi and a plunge pool after a walk." },
        photo: photos.saunaContrastPool,
      },
      {
        title: { uk: "Зіграти в теніс", en: "Play tennis" },
        text: { uk: "Корт просто неба серед зелених схилів.", en: "An open-air court among green slopes." },
        photo: photos.tennisCourt,
      },
      {
        title: { uk: "Потренуватися", en: "Work out" },
        text: { uk: "Тренажерний зал, а ввечері більярд.", en: "A gym, and billiards in the evening." },
        photo: photos.gym,
      },
      {
        title: { uk: "Пройтися садом", en: "Walk in the garden" },
        text: { uk: "Алеї з лавками, альпійські гірки й ялини навколо корпусів.", en: "Paths with benches, rock gardens and spruces around the buildings." },
        photo: photos.gardenSummer,
      },
      {
        title: { uk: "Повечеряти на терасі", en: "Dine on the terrace" },
        text: { uk: "Українська кухня і гори перед очима, поки сідає сонце.", en: "Ukrainian cuisine with the mountains in front of you while the sun goes down." },
        photo: photos.terraceBuildingSummer,
      },
    ] as { title: L; text: L; photo: StaticImageData }[],
  },
  nearby: {
    title: { uk: "Поруч", en: "Nearby" } as L,
    lead: {
      uk: "Яремче стоїть у долині Пруту, тож головні місця регіону близько. Відстані приблизні.",
      en: "Yaremche lies in the Prut valley, so the region's main sights are close. Distances are approximate.",
    } as L,
    photo: photos.probiyWaterfall,
    items: [
      {
        name: { uk: "Скелі Довбуша", en: "Dovbush Rocks" },
        text: { uk: "Скельний лабіринт у буковому лісі. До нього веде маркована «Стежка Довбуша».", en: "A rock labyrinth in a beech forest, reached by the marked Dovbush Trail." },
        value: { uk: "4 хв", en: "4 min" },
      },
      {
        name: { uk: "Водоспад Пробій", en: "Probiy waterfall" },
        text: { uk: "Найвідоміший водоспад Яремча на Пруті, з пішохідним мостом і сувенірним ринком.", en: "Yaremche's best-known waterfall on the Prut, with a footbridge and a souvenir market." },
        value: { uk: "14 хв", en: "14 min" },
      },
      {
        name: { uk: "Гора Маковиця", en: "Mount Makovytsia" },
        text: { uk: "Вершина над містом з панорамою долини. Піший маршрут на пів дня.", en: "A summit above the town with a view over the valley. A half-day hike." },
        value: { uk: "984 м", en: "984 m" },
      },
      {
        name: { uk: "Буковель", en: "Bukovel" },
        text: { uk: "Найбільший гірськолижний курорт України: траси взимку, підйомники й озеро влітку.", en: "Ukraine's largest ski resort: slopes in winter, lifts and a lake in summer." },
        value: { uk: "32 км", en: "32 km" },
      },
      {
        name: { uk: "Говерла", en: "Hoverla" },
        text: { uk: "Найвища вершина України, 2061 м. Сходження на один день у теплий сезон.", en: "Ukraine's highest peak, 2,061 m. A one-day climb in the warm season." },
        value: { uk: "≈ 50 км", en: "≈ 50 km" },
      },
    ] as { name: L; text: L; value: L }[],
  },
  seasons: {
    title: { uk: "У будь-яку пору", en: "In any season" } as L,
    items: [
      {
        title: { uk: "Взимку", en: "In winter" },
        text: {
          uk: "Лижі в Буковелі, засніжені стежки над Прутом і теплий басейн, коли повертаєтеся.",
          en: "Skiing in Bukovel, snowy trails above the Prut and a warm pool when you come back.",
        },
        photo: photos.winterBuilding,
      },
      {
        title: { uk: "Влітку", en: "In summer" },
        text: {
          uk: "Походи на Маковицю, теніс, сад у цвіту і вечері на терасі.",
          en: "Hikes up Makovytsia, tennis, the garden in bloom and dinners on the terrace.",
        },
        photo: photos.rainbowMountains,
      },
    ] as { title: L; text: L; photo: StaticImageData }[],
  },
};
