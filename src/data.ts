import { expandedDestinations } from "./atlas-data.ts";

export type Language = "en" | "es" | "uk";
export type Localized = readonly [en: string, es: string, uk: string];
export const languages = {
  en: "English",
  es: "Español",
  uk: "Українська",
} as const;
export const localize = (value: Localized, language: Language) =>
  value[language === "en" ? 0 : language === "es" ? 1 : 2];

export const categories = {
  coast: ["Beaches & islands", "Playas e islas", "Пляжі й острови"],
  outdoors: ["Mountains & nature", "Montañas y naturaleza", "Гори й природа"],
  cities: ["City escapes", "Escapadas urbanas", "Міські подорожі"],
  culture: ["Culture & history", "Cultura e historia", "Культура й історія"],
  adventure: ["Adventure", "Aventura", "Пригоди"],
  romance: ["Romantic getaways", "Escapadas románticas", "Романтичні подорожі"],
  hidden: ["Hidden gems", "Rincones con encanto", "Приховані перлини"],
} satisfies Record<string, Localized>;
export type Category = keyof typeof categories;

export const regions = {
  europe: ["Europe", "Europa", "Європа"],
  asia: ["Asia", "Asia", "Азія"],
  africa: ["Africa", "África", "Африка"],
  america: ["North America", "América del Norte", "Північна Америка"],
  southAmerica: ["South America", "América del Sur", "Південна Америка"],
} satisfies Record<string, Localized>;
export type Region = keyof typeof regions;

type Highlight = { slug?: string; name: Localized; description: Localized };
export type Destination = {
  slug: string;
  country: Localized;
  place: Localized;
  region: Region;
  categories: readonly Category[];
  images: readonly [string, ...string[]];
  summary: Localized;
  introduction: Localized;
  highlights: readonly Highlight[];
  food: Localized;
  season: Localized;
  tip: Localized;
};
const highlight = (name: Localized, description: Localized): Highlight => ({
  name,
  description,
});

export const destinations: readonly Destination[] = [
  {
    slug: "italy",
    country: ["Italy", "Italia", "Італія"],
    place: [
      "Italian Riviera & Rome",
      "Riviera italiana y Roma",
      "Італійська Рив’єра та Рим",
    ],
    region: "europe",
    categories: ["coast", "romance", "culture"],
    images: [
      "photo-italy-coast",
      "photo-italy-lane",
      "photo-italy-monterosso",
      "rome-italy",
    ],
    summary: [
      "Pastel villages, saltwater swims and long lunches.",
      "Pueblos de colores, baños en el mar y sobremesas largas.",
      "Барвисті села, морські купання й неквапливі обіди.",
    ],
    introduction: [
      "Follow the railway along the Ligurian coast, stopping for cliffside views and focaccia. Farther south, spend a few days walking through Rome’s layers of history.",
      "Sigue el tren por la costa de Liguria entre miradores y focaccia. Más al sur, dedica unos días a recorrer la historia de Roma a pie.",
      "Їдьте потягом уздовж Лігурійського узбережжя, зупиняючись заради краєвидів і фокачі. Далі на південь прогуляйтеся історичними кварталами Рима.",
    ],
    highlights: [
      highlight(
        ["Manarola", "Manarola", "Манарола"],
        [
          "Walk uphill from the harbor for a classic view of the village.",
          "Sube desde el puerto hasta el mirador del pueblo.",
          "Підніміться від гавані до оглядового майданчика.",
        ],
      ),
      highlight(
        ["Rome", "Roma", "Рим"],
        [
          "Balance the Roman Forum with an evening walk through Trastevere.",
          "Combina el Foro Romano con un paseo al atardecer por Trastevere.",
          "Після Римського форуму прогуляйтеся вечірнім Трастевере.",
        ],
      ),
    ],
    food: [
      "Try focaccia and trofie al pesto in Liguria, or cacio e pepe in Rome.",
      "Prueba la focaccia y las trofie al pesto en Liguria, o el cacio e pepe en Roma.",
      "Скуштуйте фокачу й троф’є з песто в Лігурії або качо-е-пепе в Римі.",
    ],
    season: [
      "April–May and September–October for milder days and quieter paths.",
      "Abril–mayo y septiembre–octubre para pasear con temperaturas suaves.",
      "Квітень–травень і вересень–жовтень для м’якої погоди й тихіших стежок.",
    ],
    tip: [
      "Check trail openings before walking between the Cinque Terre villages.",
      "Consulta qué senderos están abiertos antes de ir a pie entre pueblos de Cinque Terre.",
      "Перед прогулянкою між селами Чинкве-Терре перевірте, які стежки відкриті.",
    ],
  },
  {
    slug: "spain",
    country: ["Spain", "España", "Іспанія"],
    place: [
      "Barcelona & the Costa Brava",
      "Barcelona y la Costa Brava",
      "Барселона та Коста-Брава",
    ],
    region: "europe",
    categories: ["coast", "cities", "culture"],
    images: [
      "photo-spain-coast",
      "photo-spain-girona",
      "photo-spain-oldtown",
      "barcelona-spain",
    ],
    summary: [
      "Modernist streets give way to pine-lined coves.",
      "Calles modernistas que dan paso a calas entre pinos.",
      "Вулиці модернізму й затишні бухти серед сосен.",
    ],
    introduction: [
      "Start in Barcelona for architecture and neighborhood markets. Then head north to Girona and the Costa Brava for medieval lanes, fishing towns and walks above the sea.",
      "Empieza en Barcelona entre arquitectura y mercados. Después, ve al norte a Girona y la Costa Brava para explorar calles medievales, pueblos marineros y caminos junto al mar.",
      "Почніть із Барселони та її архітектури й ринків. Потім рушайте до Жирони й Коста-Брави за середньовічними вулицями, рибальськими селами й прогулянками над морем.",
    ],
    highlights: [
      highlight(
        ["Barcelona", "Barcelona", "Барселона"],
        [
          "Pair a visit to the Sagrada Família with a walk through Gràcia.",
          "Combina la Sagrada Família con un paseo por Gràcia.",
          "Поєднайте відвідини Саграда Фамілія з прогулянкою Грасією.",
        ],
      ),
      highlight(
        ["Girona & Calella", "Girona y Calella", "Жирона й Калелья"],
        [
          "Explore Girona’s old town, then walk the coast between Calella de Palafrugell and Llafranc.",
          "Recorre el casco antiguo de Girona y el camino costero de Calella de Palafrugell a Llafranc.",
          "Погуляйте старою Жироною, а потім пройдіть узбережжям від Калельї-де-Палафружель до Льяфранка.",
        ],
      ),
    ],
    food: [
      "Order pa amb tomàquet and anchovies from L’Escala.",
      "Pide pa amb tomàquet y anchoas de L’Escala.",
      "Замовте хліб із томатом і анчоуси з Л’Ескали.",
    ],
    season: [
      "May–June for coastal walks, September for the sea after summer.",
      "Mayo–junio para caminar y septiembre para disfrutar del mar después del verano.",
      "Травень–червень для прогулянок, вересень для моря після літа.",
    ],
    tip: [
      "Reserve a time slot for Gaudí’s most popular buildings.",
      "Reserva hora para los edificios más visitados de Gaudí.",
      "Забронюйте час відвідування найпопулярніших будівель Гауді.",
    ],
  },
  {
    slug: "japan",
    country: ["Japan", "Japón", "Японія"],
    place: ["Kyoto & Tokyo", "Kioto y Tokio", "Кіото й Токіо"],
    region: "asia",
    categories: ["cities", "culture", "hidden"],
    images: [
      "photo-japan-dawn",
      "photo-japan-lane",
      "photo-japan-gion",
      "tokyo-japan",
    ],
    summary: [
      "Quiet garden paths and cities that stay up late.",
      "Jardines silenciosos y ciudades que trasnochan.",
      "Тихі садові стежки й міста, що не сплять допізна.",
    ],
    introduction: [
      "Give Kyoto’s hillside lanes an early start. In Tokyo, pick one neighborhood at a time and leave room for the small shops and noodle bars in between.",
      "Madruga para recorrer las cuestas de Kioto. En Tokio, explora un barrio cada vez y deja tiempo para las tiendas y los bares de fideos.",
      "Почніть день на пагорбах Кіото. У Токіо досліджуйте по одному району й залишайте час на маленькі крамниці та локшинові.",
    ],
    highlights: [
      highlight(
        ["Higashiyama", "Higashiyama", "Хіґасіяма"],
        [
          "Follow the lanes toward Kiyomizu-dera, then explore the steps of Sannenzaka.",
          "Sigue las callejuelas hasta Kiyomizu-dera y baja por Sannenzaka.",
          "Пройдіть провулками до Кійомідзу-дера, а далі сходами Саннендзака.",
        ],
      ),
      highlight(
        ["Tokyo", "Tokio", "Токіо"],
        [
          "Start with Asakusa and the riverside before heading to Shibuya in the evening.",
          "Empieza por Asakusa y la orilla del río, y deja Shibuya para la noche.",
          "Почніть з Асакуси й набережної, а ввечері вирушайте до Сібуї.",
        ],
      ),
    ],
    food: [
      "Look for seasonal Kyoto sweets with matcha and soba at a neighborhood counter.",
      "Prueba los dulces de temporada con matcha en Kioto y el soba en un local de barrio.",
      "Спробуйте сезонні кіотські солодощі з матчею та собу в місцевому кафе.",
    ],
    season: [
      "Late March–April for blossom season, or November for autumn color. Timing varies.",
      "Finales de marzo–abril para los cerezos o noviembre para el otoño. Las fechas varían.",
      "Кінець березня–квітень заради сакури або листопад заради осінніх барв. Дати різняться.",
    ],
    tip: [
      "Follow posted photography rules in temples and residential lanes.",
      "Respeta las normas de fotografía en los templos y calles residenciales.",
      "Дотримуйтеся правил фотографування в храмах і житлових кварталах.",
    ],
  },
  {
    slug: "portugal",
    country: ["Portugal", "Portugal", "Португалія"],
    place: ["Lisbon & Sintra", "Lisboa y Sintra", "Лісабон і Сінтра"],
    region: "europe",
    categories: ["cities", "romance", "hidden"],
    images: [
      "photo-portugal-roofs",
      "photo-portugal-lane",
      "photo-portugal-cascais",
    ],
    summary: [
      "Tiled façades, steep streets and Atlantic light.",
      "Azulejos, cuestas y luz atlántica.",
      "Кахлі, круті вулиці й атлантичне світло.",
    ],
    introduction: [
      "Explore Lisbon from its hilltop viewpoints to the Tagus waterfront. Set aside a day for Sintra’s wooded hills, gardens and palaces.",
      "Explora Lisboa desde sus miradores hasta el Tajo. Reserva un día para los bosques, jardines y palacios de Sintra.",
      "Досліджуйте Лісабон від оглядових майданчиків до набережної Тежу. Виділіть день на ліси, сади й палаци Сінтри.",
    ],
    highlights: [
      highlight(
        ["Alfama", "Alfama", "Алфама"],
        [
          "Climb to a miradouro and wander down toward the river.",
          "Sube a un mirador y baja sin prisa hacia el río.",
          "Підніміться на оглядовий майданчик і неспішно спустіться до річки.",
        ],
      ),
      highlight(
        ["Sintra", "Sintra", "Сінтра"],
        [
          "Choose one palace or estate and give its grounds a full morning.",
          "Elige un palacio o una finca y dedica la mañana a sus jardines.",
          "Виберіть один палац чи маєток і проведіть ранок у його садах.",
        ],
      ),
    ],
    food: [
      "Pair a pastel de nata with an espresso, and try bacalhau à Brás.",
      "Toma un pastel de nata con café y prueba el bacalhau à Brás.",
      "Скуштуйте паштел-де-ната з еспресо й бакаляу-а-браш.",
    ],
    season: [
      "April–June and September–October for comfortable city walks.",
      "Abril–junio y septiembre–octubre para pasear por la ciudad.",
      "Квітень–червень і вересень–жовтень для міських прогулянок.",
    ],
    tip: [
      "Wear shoes with grip. Lisbon’s limestone pavements can be slippery when wet.",
      "Lleva calzado con agarre. La calçada lisboeta resbala con la lluvia.",
      "Виберіть взуття з неслизькою підошвою. Мокра бруківка Лісабона слизька.",
    ],
  },
  {
    slug: "greece",
    country: ["Greece", "Grecia", "Греція"],
    place: ["Santorini & Athens", "Santorini y Atenas", "Санторіні й Афіни"],
    region: "europe",
    categories: ["coast", "culture", "romance"],
    images: ["photo-greece-coast", "photo-greece-lane"],
    summary: [
      "Volcanic shores, whitewashed villages and ancient Athens.",
      "Costas volcánicas, pueblos blancos y la Atenas antigua.",
      "Вулканічні береги, білі села й стародавні Афіни.",
    ],
    introduction: [
      "Start with Athens’s archaeological sites and neighborhood cafés before continuing to Santorini. On the island, make time for the quieter inland villages.",
      "Empieza por los yacimientos y cafés de Atenas antes de seguir a Santorini. En la isla, deja tiempo para los pueblos tranquilos del interior.",
      "Почніть з археологічних пам’яток і кав’ярень Афін, а далі вирушайте на Санторіні. Залиште час на тихі села в глибині острова.",
    ],
    highlights: [
      highlight(
        ["Athens", "Atenas", "Афіни"],
        [
          "Visit the Acropolis and continue downhill through Plaka.",
          "Visita la Acrópolis y baja a pie por Plaka.",
          "Відвідайте Акрополь і спустіться через Плаку.",
        ],
      ),
      highlight(
        ["Pyrgos", "Pyrgos", "Піргос"],
        [
          "Climb the narrow lanes for an inland view across Santorini.",
          "Sube por las callejuelas para contemplar Santorini desde el interior.",
          "Підніміться вузькими вулицями, щоб побачити Санторіні з глибини острова.",
        ],
      ),
    ],
    food: [
      "Try Santorini fava with capers or tomato fritters.",
      "Prueba la fava de Santorini con alcaparras o los buñuelos de tomate.",
      "Скуштуйте пюре фава з каперсами або томатні оладки.",
    ],
    season: [
      "May–June and September for warmer days outside peak summer.",
      "Mayo–junio y septiembre para disfrutar del calor fuera de temporada alta.",
      "Травень–червень і вересень заради теплих днів поза високим сезоном.",
    ],
    tip: [
      "Allow a buffer between ferries and onward travel because weather can change schedules.",
      "Deja margen entre el ferry y las conexiones por posibles cambios de horario.",
      "Залишайте запас часу між поромом і пересадкою через зміни розкладу.",
    ],
  },
  {
    slug: "iceland",
    country: ["Iceland", "Islandia", "Ісландія"],
    place: [
      "Reykjavík & the South Coast",
      "Reikiavik y la costa sur",
      "Рейк’явік і південне узбережжя",
    ],
    region: "europe",
    categories: ["outdoors", "adventure", "hidden"],
    images: ["photo-iceland-falls", "photo-iceland-coast", "reykjavik-iceland"],
    summary: [
      "Waterfalls, lava fields and black-sand beaches.",
      "Cascadas, campos de lava y playas de arena negra.",
      "Водоспади, лавові поля й чорні пляжі.",
    ],
    introduction: [
      "Base yourself in Reykjavík and travel along the South Coast for waterfalls and volcanic landscapes. Keep the itinerary flexible around daylight and weather.",
      "Instálate en Reikiavik y recorre la costa sur entre cascadas y paisajes volcánicos. Ajusta el itinerario a la luz y al tiempo.",
      "Оселіться в Рейк’явіку й вирушайте на південне узбережжя за водоспадами та вулканічними краєвидами. Плануйте з огляду на погоду й тривалість дня.",
    ],
    highlights: [
      highlight(
        ["Reykjavík", "Reikiavik", "Рейк’явік"],
        [
          "Walk from Hallgrímskirkja to the harbor and visit the Harpa waterfront.",
          "Camina desde Hallgrímskirkja hasta el puerto y el auditorio Harpa.",
          "Прогуляйтеся від Гатльґрімскірк’ї до гавані й концертної зали Harpa.",
        ],
      ),
      highlight(
        ["Skógafoss", "Skógafoss", "Скоуґафосс"],
        [
          "Stop at the waterfall and use the marked viewing areas.",
          "Para en la cascada y utiliza los miradores señalizados.",
          "Зупиніться біля водоспаду й користуйтеся позначеними майданчиками.",
        ],
      ),
    ],
    food: [
      "Warm up over a bowl of kjötsúpa, a traditional lamb soup.",
      "Entra en calor con un plato de kjötsúpa, la sopa de cordero tradicional.",
      "Зігрійтеся мискою к’єтсупи, традиційного супу з баранини.",
    ],
    season: [
      "June–August brings long days. Darker months offer a chance of northern lights.",
      "Junio–agosto trae días largos. En los meses oscuros puede haber auroras.",
      "У червні–серпні довгі дні. У темніші місяці можна побачити полярне сяйво.",
    ],
    tip: [
      "Check local weather and road updates before leaving Reykjavík.",
      "Consulta el tiempo y el estado de las carreteras antes de salir de Reikiavik.",
      "Перед виїздом з Рейк’явіка перевірте прогноз і стан доріг.",
    ],
  },
  {
    slug: "morocco",
    country: ["Morocco", "Marruecos", "Марокко"],
    place: [
      "Marrakech & the Atlas",
      "Marrakech y el Atlas",
      "Марракеш і Атлас",
    ],
    region: "africa",
    categories: ["culture", "adventure", "cities"],
    images: ["photo-morocco-riad", "photo-morocco-atlas"],
    summary: [
      "Courtyard gardens, spice markets and mountain air.",
      "Patios ajardinados, especias y aire de montaña.",
      "Сади у внутрішніх двориках, спеції й гірське повітря.",
    ],
    introduction: [
      "Explore the Marrakech medina on foot and plan a day in the foothills of the High Atlas for a change in pace.",
      "Recorre la medina de Marrakech a pie y pasa un día en las estribaciones del Alto Atlas.",
      "Дослідіть медіну Марракеша пішки й проведіть день у передгір’ї Високого Атласу.",
    ],
    highlights: [
      highlight(
        ["Marrakech medina", "Medina de Marrakech", "Медіна Марракеша"],
        [
          "Walk through the souks and visit the courtyards of Bahia Palace.",
          "Recorre los zocos y visita los patios del palacio de la Bahía.",
          "Пройдіться ринками й завітайте у дворики палацу Бахія.",
        ],
      ),
      highlight(
        ["Imlil", "Imlil", "Імліль"],
        [
          "Explore the valley around this High Atlas village with a local guide.",
          "Explora el valle que rodea este pueblo del Alto Atlas con un guía local.",
          "Дослідіть долину навколо цього села Високого Атласу з місцевим гідом.",
        ],
      ),
    ],
    food: [
      "Try a slow-cooked tagine with bread and mint tea.",
      "Prueba un tajín cocinado a fuego lento con pan y té de menta.",
      "Спробуйте таджин повільного приготування з хлібом і м’ятним чаєм.",
    ],
    season: [
      "March–May and September–November for milder city temperatures.",
      "Marzo–mayo y septiembre–noviembre para temperaturas más suaves.",
      "Березень–травень і вересень–листопад, коли в місті м’якша погода.",
    ],
    tip: [
      "Carry some cash for small purchases in the medina.",
      "Lleva algo de efectivo para compras pequeñas en la medina.",
      "Майте трохи готівки для дрібних покупок у медіні.",
    ],
  },
  {
    slug: "canada",
    country: ["Canada", "Canadá", "Канада"],
    place: [
      "Banff & the Canadian Rockies",
      "Banff y las Rocosas canadienses",
      "Банф і Канадські Скелясті гори",
    ],
    region: "america",
    categories: ["outdoors", "adventure"],
    images: ["photo-canada-lake", "photo-canada-river"],
    summary: [
      "Glacial lakes and long days in the Rockies.",
      "Lagos glaciares y días largos en las Rocosas.",
      "Льодовикові озера й довгі дні в Скелястих горах.",
    ],
    introduction: [
      "Spend a few days around Banff and Lake Louise, then follow the Icefields Parkway for broad valleys and mountain views.",
      "Pasa unos días en Banff y Lake Louise, y sigue la Icefields Parkway entre valles amplios y montañas.",
      "Проведіть кілька днів у Банфі й біля озера Луїз, а потім рушайте дорогою Icefields Parkway через широкі долини.",
    ],
    highlights: [
      highlight(
        ["Lake Louise", "Lake Louise", "Озеро Луїз"],
        [
          "Walk the lakeshore for views toward Victoria Glacier.",
          "Pasea por la orilla con vistas al glaciar Victoria.",
          "Пройдіть берегом озера з краєвидом на льодовик Вікторія.",
        ],
      ),
      highlight(
        ["Banff", "Banff", "Банф"],
        [
          "Follow the Bow River on foot and spend the afternoon in town.",
          "Pasea junto al río Bow y pasa la tarde en el pueblo.",
          "Прогуляйтеся вздовж річки Боу, а пообіддя проведіть у містечку.",
        ],
      ),
    ],
    food: [
      "Try Alberta beef or a bowl of soup after a long day outdoors.",
      "Prueba la carne de Alberta o una sopa tras un día al aire libre.",
      "Скуштуйте яловичину з Альберти або суп після дня на природі.",
    ],
    season: [
      "Summer for lake walks and early fall for golden larches.",
      "Verano para pasear junto a los lagos y principio de otoño para ver los alerces dorados.",
      "Літо для прогулянок біля озер, рання осінь заради золотих модрин.",
    ],
    tip: [
      "Plan transportation to the national park’s busiest lakes before you go.",
      "Organiza el transporte con antelación para los lagos más visitados del parque.",
      "Заздалегідь сплануйте транспорт до найпопулярніших озер парку.",
    ],
  },
  ...expandedDestinations,
];

export const experiences: Record<
  Category,
  { destination: string; description: Localized }
> = {
  coast: {
    destination: "greece",
    description: [
      "Follow the shoreline.",
      "Sigue la costa.",
      "Мандруйте узбережжям.",
    ],
  },
  outdoors: {
    destination: "canada",
    description: [
      "Make time for the trail.",
      "Dedica tiempo al sendero.",
      "Знайдіть час для стежок.",
    ],
  },
  cities: {
    destination: "portugal",
    description: [
      "Get to know a neighborhood.",
      "Conoce un barrio.",
      "Познайомтеся з районом.",
    ],
  },
  culture: {
    destination: "morocco",
    description: [
      "Go deeper into local life.",
      "Acércate a la vida local.",
      "Відчуйте місцеве життя.",
    ],
  },
  adventure: {
    destination: "iceland",
    description: [
      "Make the outdoors your itinerary.",
      "Haz de la naturaleza tu ruta.",
      "Побудуйте маршрут на природі.",
    ],
  },
  romance: {
    destination: "italy",
    description: [
      "Spend a few days together.",
      "Pasad unos días juntos.",
      "Проведіть кілька днів разом.",
    ],
  },
  hidden: {
    destination: "japan",
    description: [
      "Take the quieter route.",
      "Elige el camino tranquilo.",
      "Виберіть тихіший маршрут.",
    ],
  },
};
