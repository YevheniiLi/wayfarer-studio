import type { Localized } from "./data.ts";
import { places } from "./places.ts";
import type { Place } from "./places.ts";

function findPlace(country: string, slug: string): Place {
  const place = places.find(
    (item) => item.destination.slug === country && item.slug === slug,
  );
  if (!place)
    throw new Error("Unknown itinerary place " + country + "/" + slug);
  return place;
}

export type Itinerary = {
  slug: string;
  title: Localized;
  description: Localized;
  photo: string;
  stops: readonly [Place, ...Place[]];
};

export const itineraries: readonly Itinerary[] = [
  {
    slug: "catalonia-to-the-sea",
    title: [
      "Catalonia to the sea",
      "Cataluña hasta el mar",
      "Каталонією до моря",
    ],
    description: [
      "From Barcelona’s streets to the banks of the Onyar and the fishing boats of Cadaqués.",
      "De las calles de Barcelona a la orilla del Onyar y las barcas de Cadaqués.",
      "Від вулиць Барселони до берегів Оньяра й рибальських човнів Кадакеса.",
    ],
    photo: "photo-spain-coast",
    stops: [
      findPlace("spain", "barcelona"),
      findPlace("spain", "girona"),
      findPlace("spain", "cadaques"),
    ],
  },
  {
    slug: "kyoto-after-dawn",
    title: ["Kyoto after dawn", "Kioto al amanecer", "Кіото після світанку"],
    description: [
      "Make time for the quieter streets of Kyoto before ending in the canal-side bustle of Osaka.",
      "Recorre las calles tranquilas de Kioto y termina junto a los canales de Osaka.",
      "Прогуляйся тихими вулицями Кіото, а наостанок завітай до жвавих каналів Осаки.",
    ],
    photo: "photo-japan-gion",
    stops: [
      findPlace("japan", "higashiyama"),
      findPlace("japan", "kyoto"),
      findPlace("japan", "osaka"),
    ],
  },
  {
    slug: "along-the-ligurian-coast",
    title: [
      "Along the Ligurian coast",
      "Por la costa de Liguria",
      "Уздовж узбережжя Лігурії",
    ],
    description: [
      "Cliffside lanes in Manarola and a slow last morning on the seafront at Monterosso.",
      "Callejones sobre el mar en Manarola y una última mañana tranquila en Monterosso.",
      "Провулки над урвищами Манароли й останній неквапливий ранок біля моря в Монтероссо.",
    ],
    photo: "photo-italy-monterosso",
    stops: [findPlace("italy", "manarola"), findPlace("italy", "monterosso")],
  },
];

export const sights = [
  { place: findPlace("peru", "machu-picchu"), photo: "photo-peru-cover" },
  { place: findPlace("iceland", "skogafoss"), photo: "photo-iceland-falls" },
  { place: findPlace("japan", "higashiyama"), photo: "photo-japan-dawn" },
  { place: findPlace("norway", "reine"), photo: "photo-norway-cover" },
];

export const itineraryUrl = (slug: string) => "/routes/" + slug;
export const sightUrl = (slug: string) => "/sights/" + slug;
