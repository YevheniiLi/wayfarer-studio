import { countryPhotos } from "./features/countryPhotos.ts";
import { expandedDestinations } from "./atlas-data.ts";
import type { Localized } from "./data.ts";

export const galleryUrl = (slug: string) => "/galleries/" + slug;

export const captions: Readonly<Record<string, Localized>> = {
  ...Object.fromEntries(
    Object.entries(countryPhotos).map(([slug, p]) => [
      "atlas-" + slug,
      [p.title, p.title, p.title] as Localized,
    ]),
  ),
  ...Object.fromEntries(
    expandedDestinations.flatMap((destination) =>
      destination.images.map((image, index) => [
        image,
        destination.highlights[index].name,
      ]),
    ),
  ),
  "photo-italy-monterosso": [
    "The bay at Monterosso",
    "La bahía de Monterosso",
    "Бухта Монтероссо",
  ],
  "photo-spain-oldtown": [
    "Steps in old Girona",
    "Escaleras en la Girona antigua",
    "Сходи старої Жирони",
  ],
  "photo-japan-gion": [
    "Gion at blue hour",
    "Gion a la hora azul",
    "Ґіон у сутінках",
  ],
  "photo-portugal-cascais": [
    "The coast near Cascais",
    "La costa cerca de Cascais",
    "Узбережжя біля Кашкайша",
  ],
  "rome-italy": ["Rome", "Roma", "Рим"],
  "barcelona-spain": ["Barcelona", "Barcelona", "Барселона"],
  "tokyo-japan": ["Tokyo", "Tokio", "Токіо"],
  "reykjavik-iceland": ["Reykjavík", "Reikiavik", "Рейк’явік"],
  "photo-italy-coast": [
    "Manarola above the Ligurian Sea",
    "Manarola sobre el mar de Liguria",
    "Манарола над Лігурійським морем",
  ],
  "photo-italy-lane": [
    "A quiet lane in Cinque Terre",
    "Una calle tranquila de Cinque Terre",
    "Тиха вуличка Чинкве-Терре",
  ],
  "photo-spain-coast": [
    "Fishing boats in Cadaqués",
    "Barcas de pesca en Cadaqués",
    "Рибальські човни в Кадакесі",
  ],
  "photo-spain-girona": [
    "The Onyar riverfront in Girona",
    "Las casas del Onyar en Girona",
    "Будинки на річці Оньяр у Жироні",
  ],
  "photo-portugal-roofs": [
    "Alfama’s rooftops and the Tagus",
    "Los tejados de Alfama y el Tajo",
    "Дахи Алфами та річка Тежу",
  ],
  "photo-portugal-lane": [
    "A tiled stairway in Alfama",
    "Una escalera con azulejos en Alfama",
    "Сходи з азулежу в Алфамі",
  ],
  "photo-greece-coast": [
    "Oia above the Aegean",
    "Oia sobre el Egeo",
    "Ія над Егейським морем",
  ],
  "photo-greece-lane": [
    "A blue doorway in Pyrgos",
    "Una puerta azul en Pyrgos",
    "Сині двері в Піргосі",
  ],
  "photo-japan-dawn": [
    "Early morning in Higashiyama",
    "Primera hora en Higashiyama",
    "Ранок у Хіґасіямі",
  ],
  "photo-japan-lane": [
    "A wooden machiya storefront in Kyoto",
    "La fachada de una machiya en Kioto",
    "Фасад дерев’яної матія в Кіото",
  ],
  "photo-canada-lake": [
    "Lake Louise and the Canadian Rockies",
    "Lake Louise y las Rocosas canadienses",
    "Озеро Луїз і Канадські Скелясті гори",
  ],
  "photo-canada-river": [
    "The Bow River near Banff",
    "El río Bow cerca de Banff",
    "Річка Боу біля Банфа",
  ],
  "photo-iceland-falls": [
    "Skógafoss on Iceland’s south coast",
    "Skógafoss en la costa sur de Islandia",
    "Скоуґафосс на півдні Ісландії",
  ],
  "photo-iceland-coast": [
    "Black sand and sea stacks at Reynisfjara",
    "Arena negra y farallones en Reynisfjara",
    "Чорний пісок і морські скелі Рейнісф’яри",
  ],
  "photo-morocco-riad": [
    "Late afternoon in a Marrakech riad",
    "Últimas horas de la tarde en un riad de Marrakech",
    "Надвечір’я в ріаді Марракеша",
  ],
  "photo-morocco-atlas": [
    "A mountainside village near Imlil",
    "Un pueblo en la ladera cerca de Imlil",
    "Гірське село поблизу Імліля",
  ],
};
