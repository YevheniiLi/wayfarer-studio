import type { Destination } from "../data.ts";
export const countryPhotos: Record<
  string,
  {
    title: string;
    source: string;
    artist?: string;
    license?: string;
    licenseUrl?: string;
  }
> = {
  italy: {
    title: "Florence Cathedral",
    source:
      "https://commons.wikimedia.org/wiki/File%3ACattedrale_di_Santa_Maria_del_Fiore_%E2%80%93_Il_Duomo_di_Firenze.jpg",
    artist: "Gary Campbell-Hall",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
  },
  spain: {
    title: "Casa Batlló",
    source:
      "https://commons.wikimedia.org/wiki/File%3ACasa_Batllo_Overview_Barcelona_Spain_cut.jpg",
    artist: "ChristianSchd",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  japan: {
    title: "Osaka Castle",
    source:
      "https://commons.wikimedia.org/wiki/File%3AOsaka_Castle_03bs3200.jpg",
    artist: "663highland",
    license: "CC BY 2.5",
    licenseUrl: "https://creativecommons.org/licenses/by/2.5",
  },
  portugal: {
    title: "Pena Palace",
    source:
      "https://commons.wikimedia.org/wiki/File%3ASintra_-_Palacio_da_Pena_%2820332995770%29.jpg",
    artist: "Singa Hitam",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
  },
  greece: {
    title: "Parthenon",
    source:
      "https://commons.wikimedia.org/wiki/File%3AThe_Parthenon_in_Athens.jpg",
    artist: "Steve Swayne",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
  },
  iceland: {
    title: "Hallgrímskirkja",
    source:
      "https://commons.wikimedia.org/wiki/File%3AHallgrimskirkja_mai_2026.jpg",
    artist: "Steinninn",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
  },
  morocco: {
    title: "Aït Benhaddou",
    source:
      "https://commons.wikimedia.org/wiki/File%3AKsar_A%C3%AFt_Benhaddou%2C_Marocco_%28%D8%A3%D9%8A%D8%AA_%D8%A8%D9%86_%D8%AD%D8%AF%D9%88%D8%8C_%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8%2C_%E2%B4%B0%E2%B5%A2%E2%B5%9C_%E2%B5%83%E2%B4%B0%E2%B4%B7%E2%B4%B7%E2%B5%93%29.jpg",
    artist: "Petar Milošević",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  canada: {
    title: "Lake Louise (Alberta)",
    source:
      "https://commons.wikimedia.org/wiki/File%3A1_lake_louise_pano_2019.jpg",
    artist: "Chensiyuan",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  france: {
    title: "Pont du Gard",
    source: "https://commons.wikimedia.org/wiki/File%3APont_du_Gard_BLS.jpg",
  },
  netherlands: {
    title: "Erasmusbrug",
    source:
      "https://commons.wikimedia.org/wiki/File%3AErasmusbrug%2C_September_2019.jpg",
    artist: "Martin Falbisoner",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  switzerland: {
    title: "Kapellbrücke",
    source: "https://commons.wikimedia.org/wiki/File%3AKapellbruecke.JPG",
  },
  germany: {
    title: "Brandenburg Gate",
    source:
      "https://commons.wikimedia.org/wiki/File%3ABrandenburger_Tor_abends.jpg",
  },
  austria: {
    title: "Schönbrunn Palace",
    source:
      "https://commons.wikimedia.org/wiki/File%3AWien_-_Schloss_Sch%C3%B6nbrunn.JPG",
  },
  czechia: {
    title: "Charles Bridge",
    source:
      "https://commons.wikimedia.org/wiki/File%3APrague_07-2016_view_from_Lesser_Town_Tower_of_Charles_Bridge_img3.jpg",
  },
  croatia: {
    title: "Diocletian's Palace",
    source:
      "https://commons.wikimedia.org/wiki/File%3ACroatia-01239_-_The_Peristil_%289551533404%29.jpg",
  },
  turkey: {
    title: "Hagia Sophia",
    source:
      "https://commons.wikimedia.org/wiki/File%3AHagia_Sophia_%28228968325%29.jpeg",
  },
  indonesia: {
    title: "Borobudur",
    source: "https://commons.wikimedia.org/wiki/File%3APradaksina.jpg",
  },
  peru: {
    title: "Machu Picchu",
    source:
      "https://commons.wikimedia.org/wiki/File%3AMachu_Picchu%2C_2023_%28012%29.jpg",
  },
  norway: {
    title: "Bryggen",
    source:
      "https://commons.wikimedia.org/wiki/File%3ABryggen%2C_Bergen%2C_Noruega%2C_2019-09-08%2C_DD_115-117_PAN.jpg",
  },
  mexico: {
    title: "Palacio de Bellas Artes",
    source: "https://commons.wikimedia.org/wiki/File%3ABellas_Artes_01.jpg",
  },
  "united-kingdom": {
    title: "Tower Bridge",
    source:
      "https://commons.wikimedia.org/wiki/File%3ATower_Bridge_at_Dawn.jpg",
  },
  "united-states": {
    title: "Golden Gate Bridge",
    source:
      "https://commons.wikimedia.org/wiki/File%3AGolden_Gate_Bridge_as_seen_from_Battery_East.jpg",
  },
  "south-africa": {
    title: "Table Mountain",
    source:
      "https://commons.wikimedia.org/wiki/File%3ATable_Mountain_DanieVDM.jpg",
  },
  argentina: {
    title: "Casa Rosada",
    source:
      "https://commons.wikimedia.org/wiki/File%3ACasa_Rosada_exterior_from_Plaza_de_Mayo.JPG",
  },
};
export const photoAlbum = (destination: Destination) =>
  countryPhotos[destination.slug]
    ? ["atlas-" + destination.slug, ...destination.images]
    : [...destination.images];
