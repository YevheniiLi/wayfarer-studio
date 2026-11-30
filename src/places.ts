import { destinations, type Destination, type Localized } from "./data.ts";

export type Place = {
  slug: string;
  name: Localized;
  description: Localized;
  destination: Destination;
};

const extra: Readonly<
  Record<string, readonly [string, Localized, Localized][]>
> = {
  iceland: [
    [
      "akureyri",
      ["Akureyri", "Akureyri", "Акюрейрі"],
      [
        "Walk uphill through the old town to the church overlooking the fjord.",
        "Sube desde el casco antiguo a la iglesia que domina el fiordo.",
        "Піднімися старим містом до церкви з краєвидом на фіорд.",
      ],
    ],
  ],
  morocco: [
    [
      "fes",
      ["Fes", "Fez", "Фес"],
      [
        "Enter the medina through Bab Bou Jeloud and explore the lanes around the old madrasas.",
        "Entra por Bab Bou Jeloud y explora las calles de las antiguas madrasas.",
        "Увійди до медини через Баб-Бу-Джелуд і досліди провулки біля старих медресе.",
      ],
    ],
    [
      "essaouira",
      ["Essaouira", "Esauira", "Ес-Сувейра"],
      [
        "Walk the sea walls above the Atlantic before circling the fishing harbor.",
        "Recorre las murallas sobre el Atlántico y rodea el puerto pesquero.",
        "Пройди мурами над Атлантикою до рибальської гавані.",
      ],
    ],
  ],
  spain: [
    [
      "girona",
      ["Girona", "Girona", "Жирона"],
      [
        "Cross the Onyar bridges and follow the lanes from the Jewish Quarter to the cathedral.",
        "Cruza los puentes del Onyar y sigue las calles del Call hasta la catedral.",
        "Перейди мости Оньяра й пройди від єврейського кварталу до собору.",
      ],
    ],
    [
      "cadaques",
      ["Cadaqués", "Cadaqués", "Кадакес"],
      [
        "Walk from the whitewashed harbor along the bay to Portlligat.",
        "Pasea desde el puerto de casas blancas por la bahía hasta Portlligat.",
        "Іди вздовж бухти від білої гавані до Портльїгата.",
      ],
    ],
    [
      "madrid",
      ["Madrid", "Madrid", "Мадрид"],
      [
        "Start near the Prado and finish with a walk through El Retiro.",
        "Empieza junto al Prado y termina paseando por El Retiro.",
        "Почни біля Прадо й закінчи прогулянкою парком Ретіро.",
      ],
    ],
    [
      "seville",
      ["Seville", "Sevilla", "Севілья"],
      [
        "Cross the Guadalquivir into Triana for ceramics and river views.",
        "Cruza el Guadalquivir hacia Triana para ver cerámica y el río.",
        "Перейди Гвадалквівір до Тріани за керамікою й річковими краєвидами.",
      ],
    ],
  ],
  italy: [
    [
      "florence",
      ["Florence", "Florencia", "Флоренція"],
      [
        "Cross the Arno and climb to San Miniato al Monte.",
        "Cruza el Arno y sube a San Miniato al Monte.",
        "Перейди Арно й піднімися до Сан-Мініато-аль-Монте.",
      ],
    ],
    [
      "monterosso",
      ["Monterosso", "Monterosso", "Монтероссо"],
      [
        "Follow the crescent beach before taking the old town lanes inland.",
        "Sigue la playa y luego recorre las calles del casco antiguo.",
        "Пройди вздовж пляжу, а потім зверни у вулиці старого міста.",
      ],
    ],
  ],
  japan: [
    [
      "kyoto",
      ["Kyoto", "Kioto", "Кіото"],
      [
        "Walk Gion at dusk and explore Higashiyama the following morning.",
        "Pasea por Gion al atardecer y recorre Higashiyama a la mañana siguiente.",
        "Прогуляйся Ґіоном увечері, а наступного ранку досліди Хіґасіяму.",
      ],
    ],
    [
      "osaka",
      ["Osaka", "Osaka", "Осака"],
      [
        "Spend the evening around Dōtonbori and its canal-side food stalls.",
        "Pasa la tarde en Dōtonbori y sus puestos junto al canal.",
        "Проведи вечір біля каналу Дотонборі та місцевих закусочних.",
      ],
    ],
  ],
  portugal: [
    [
      "cascais",
      ["Cascais", "Cascais", "Кашкайш"],
      [
        "Follow the seafront toward the Boca do Inferno cliffs.",
        "Sigue el paseo hacia los acantilados de Boca do Inferno.",
        "Іди набережною до скель Бока-ду-Інферну.",
      ],
    ],
  ],
  greece: [
    [
      "oia",
      ["Oia", "Oia", "Ія"],
      [
        "Leave time for the caldera-facing lanes before sunset.",
        "Recorre las calles con vistas a la caldera antes del atardecer.",
        "До заходу сонця пройди провулками з видом на кальдеру.",
      ],
    ],
  ],
  canada: [
    [
      "calgary",
      ["Calgary", "Calgary", "Калгарі"],
      [
        "Follow the Bow River through Prince’s Island Park.",
        "Sigue el río Bow por Prince’s Island Park.",
        "Прогуляйся вздовж річки Боу через парк Принс-Айленд.",
      ],
    ],
  ],
};

const toSlug = (name: string) =>
  name
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const places: readonly Place[] = destinations.flatMap((destination) => [
  ...destination.highlights.map(({ slug, name, description }) => ({
    slug: slug ?? toSlug(name[0]),
    name,
    description,
    destination,
  })),
  ...(extra[destination.slug] ?? []).map(([slug, name, description]) => ({
    slug,
    name,
    description,
    destination,
  })),
]);

export const placeUrl = (place: Place) =>
  "/cities/" + place.destination.slug + "/" + place.slug;
