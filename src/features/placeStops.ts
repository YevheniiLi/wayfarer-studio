import type { Localized } from "../data.ts";
export const stops: Record<string, string> = {
  rome: "Piazza della Rotonda → Pantheon → Piazza Navona",
  florence: "Piazza del Duomo → Piazza della Signoria → Ponte Vecchio",
  manarola: "Via Discovolo → Marina di Manarola",
  monterosso: "Fegina → Torre Aurora → San Giovanni Battista",
  barcelona: "Passeig de Gràcia → Casa Batlló → La Pedrera",
  girona: "Pont de Pedra → El Call → Catedral de Girona",
  kyoto: "Yasaka-jinja → Maruyama Park → Chion-in",
  athens: "Monastiraki → Roman Agora → Plaka",
  sintra: "Palácio Nacional de Sintra → Quinta da Regaleira",
  reykjavik: "Hallgrímskirkja → Skólavörðustígur → Harpa",
  fes: "Bab Bou Jeloud → Bou Inania → Talaa Kebira",
  calgary: "Peace Bridge → Prince’s Island Park",
  paris: "Place des Vosges → Musée Carnavalet → Rue des Rosiers",
  london: "Tower Bridge → Borough Market → Tate Modern",
  amsterdam: "Westerkerk → Prinsengracht → Noordermarkt",
  lucerne: "Kapellbrücke → Weinmarkt → Spreuerbrücke",
  berlin: "Brandenburger Tor → Unter den Linden → Museumsinsel",
  vienna: "Stephansdom → Graben → Hofburg",
  prague: "Staroměstské náměstí → Karlova ulice → Karlův most",
  split: "Peristil → Vestibul → Riva",
  istanbul: "Ayasofya → Sultanahmet Meydanı → Sultanahmet Camii",
  ubud: "Puri Saren Agung → Pura Taman Saraswati",
  cusco: "Plaza de Armas → Hatun Rumiyoc → San Blas",
  bergen: "Fisketorget → Bryggen → Bergenhus",
  puebla: "Zócalo → Catedral de Puebla → Calle de los Dulces",
  chicago: "Millennium Park → Chicago Riverwalk",
  "buenos-aires": "Plaza de Mayo → Calle Defensa → Plaza Dorrego",
  "cape-town": "Greenmarket Square → Bo-Kaap",
};

export const fieldNotes: Record<string, Localized> = {
  italy: [
    "Florence · Look up from the baptistery doors toward the dome and compare the colored marble across the square.",
    "Florencia · Desde el baptisterio, compara el mármol de colores de la catedral y el campanario.",
    "Флоренція · Від баптистерію порівняй кольоровий мармур собору й дзвіниці.",
  ],
  spain: [
    "Barcelona · On Passeig de Gràcia, compare the mosaic facade of Casa Batlló with the stone waves of La Pedrera.",
    "Barcelona · Compara el mosaico de la Casa Batlló con las ondas de piedra de La Pedrera.",
    "Барселона · Порівняй мозаїку Каса-Батльо з кам’яними хвилями Ла-Педрери.",
  ],
  japan: [
    "Osaka · Walk the castle moat first. From the bridges you can see how the stone walls rise directly from the water.",
    "Osaka · Rodea el foso del castillo. Desde los puentes se aprecia cómo las murallas emergen del agua.",
    "Осака · Обійди рів замку. З мостів видно, як кам’яні мури виростають із води.",
  ],
  greece: [
    "Athens · From the Acropolis look south toward the stone seating of the Theatre of Dionysus.",
    "Atenas · Desde la Acrópolis mira al sur hacia las gradas del teatro de Dioniso.",
    "Афіни · З Акрополя поглянь на південь, на кам’яні лави театру Діоніса.",
  ],
  portugal: [
    "Sintra · Allow time for the palace terraces. From the outer walls the view opens onto wooded ridges.",
    "Sintra · Reserva tiempo para las terrazas del palacio y las vistas de las colinas boscosas.",
    "Сінтра · Залиши час на тераси палацу, звідки видно лісисті хребти.",
  ],
  czechia: [
    "Prague · Cross Charles Bridge toward Malá Strana and turn down to Kampa for a water-level view of its arches.",
    "Praga · Cruza el puente de Carlos hacia Malá Strana y baja a Kampa para ver los arcos desde el río.",
    "Прага · Перейди Карлів міст до Малої Страни й спустися на Кампу, щоб побачити арки від води.",
  ],
};
