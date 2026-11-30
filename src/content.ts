import { designCopy } from "./design-copy.ts";
import { memberCopy } from "./member-copy.ts";
import type { Localized } from "./data";

export const copy = {
  ...designCopy,
  ...memberCopy,
  skip: ["Skip to content", "Saltar al contenido", "Перейти до вмісту"],
  home: ["Home", "Inicio", "Головна"],
  destinations: ["Destinations", "Destinos", "Напрямки"],
  experiences: ["Experiences", "Experiencias", "Враження"],
  journal: ["Journal", "Revista", "Журнал"],
  favorites: ["Favorites", "Favoritos", "Обране"],
  about: ["About", "Acerca de", "Про проєкт"],
  search: ["Search", "Buscar", "Пошук"],
  language: ["Language", "Idioma", "Мова"],
  menu: ["Menu", "Menú", "Меню"],
  close: ["Close", "Cerrar", "Закрити"],
  searchHint: [
    "Try Spain or Kyoto",
    "Prueba con España o Kioto",
    "Наприклад, Іспанія або Кіото",
  ],
  searchLabel: [
    "Search by country or city",
    "Buscar por país o ciudad",
    "Пошук за країною чи містом",
  ],
  heroFirst: ["Go a little", "Viaja un poco", "Подорожуй"],
  heroLast: ["further.", "más lejos.", "трохи далі."],
  heroText: [
    "Find your next place in the world. Start with destination guides, local experiences and stories from the road.",
    "Encuentra tu próximo lugar en el mundo entre guías, experiencias locales e historias del camino.",
    "Знайди своє наступне місце у світі серед путівників, місцевих вражень та історій із дороги.",
  ],
  explore: ["Explore destinations", "Explorar destinos", "Дослідити напрямки"],
  heroCaption: [
    "Manarola, Italian Riviera",
    "Manarola, Riviera italiana",
    "Манарола, Італійська Рив’єра",
  ],
  featured: ["Somewhere to start", "Por dónde empezar", "З чого почати"],
  featuredText: [
    "Three places to get you dreaming, from the Mediterranean coast to the streets of Kyoto.",
    "Tres lugares para empezar a soñar, desde el Mediterráneo hasta las calles de Kioto.",
    "Три місця для мрій, від узбережжя Середземного моря до вулиць Кіото.",
  ],
  allDestinations: ["All destinations", "Todos los destinos", "Усі напрямки"],
  experiencesTitle: [
    "Travel your way",
    "Viaja a tu manera",
    "Подорожуй по-своєму",
  ],
  experiencesText: [
    "Start with what you love doing and find a place to do it.",
    "Empieza por lo que te gusta hacer y encuentra el lugar ideal.",
    "Почни з улюбленого заняття й знайди для нього своє місце.",
  ],
  allExperiences: ["All experiences", "Todas las experiencias", "Усі враження"],
  storiesTitle: [
    "Stories from the road",
    "Historias del camino",
    "Історії з дороги",
  ],
  readStory: ["Read story", "Leer artículo", "Читати статтю"],
  allStories: ["Read the journal", "Leer la revista", "Читати журнал"],
  newsletterTitle: [
    "A postcard from Wayfarer",
    "Una postal de Wayfarer",
    "Листівка від Wayfarer",
  ],
  newsletterText: [
    "Try the newsletter demo. Your signup is saved in this browser.",
    "Prueba la demo del boletín. Tu registro se guarda en este navegador.",
    "Спробуй демоверсію розсилки. Підписка збережеться в цьому браузері.",
  ],
  email: ["Email address", "Correo electrónico", "Електронна пошта"],
  subscribe: ["Sign up", "Suscribirme", "Підписатися"],
  subscribed: [
    "You’re on the demo list.",
    "Ya estás en la lista de la demo.",
    "Ти вже в списку деморозсилки.",
  ],
  duplicate: [
    "This address is already on the demo list.",
    "Este correo ya está en la lista de la demo.",
    "Ця адреса вже є у списку деморозсилки.",
  ],
  invalidEmail: [
    "Enter a valid email address.",
    "Introduce un correo válido.",
    "Введи дійсну електронну адресу.",
  ],
  storageError: [
    "Your browser couldn’t save the signup.",
    "El navegador no ha podido guardar el registro.",
    "Браузер не зміг зберегти підписку.",
  ],
  footerIntro: [
    "An independent collection of travel guides and stories.",
    "Una colección independiente de guías e historias de viaje.",
    "Незалежна добірка путівників та історій про подорожі.",
  ],
  privacy: ["Privacy", "Privacidad", "Конфіденційність"],
  terms: ["Terms", "Condiciones", "Умови"],
  contact: ["Contact", "Contacto", "Контакти"],
  filterRegion: ["Continent", "Continente", "Континент"],
  filterCategory: ["Experience", "Experiencia", "Враження"],
  allRegions: ["All continents", "Todos los continentes", "Усі континенти"],
  sort: ["Sort by", "Ordenar por", "Сортувати за"],
  featuredSort: ["Featured", "Destacados", "Рекомендовані"],
  alphabetical: ["Name A–Z", "Nombre A–Z", "Назва А–Я"],
  reverse: ["Name Z–A", "Nombre Z–A", "Назва Я–А"],
  reset: ["Clear filters", "Limpiar filtros", "Очистити фільтри"],
  noResults: [
    "No destinations match your search.",
    "No hay destinos que coincidan con tu búsqueda.",
    "За цим запитом напрямків немає.",
  ],
  catalogText: [
    "Find a place by name, continent or the kind of trip you have in mind.",
    "Encuentra un lugar por nombre, continente o tipo de viaje.",
    "Знайди місце за назвою, континентом або типом подорожі.",
  ],
  favoritesText: [
    "Keep the places you want to come back to in one list.",
    "Guarda en una lista los lugares a los que quieres volver.",
    "Зберігай місця, до яких хочеш повернутися, в одному списку.",
  ],
  noFavorites: [
    "Save a destination with the heart to see it here.",
    "Pulsa el corazón de un destino para guardarlo aquí.",
    "Натисни сердечко біля напрямку, щоб зберегти його тут.",
  ],
  save: ["Save to favorites", "Guardar en favoritos", "Додати до обраного"],
  remove: [
    "Remove from favorites",
    "Quitar de favoritos",
    "Видалити з обраного",
  ],
  overview: ["Overview", "Introducción", "Огляд"],
  highlights: ["Places to go", "Lugares que visitar", "Куди піти"],
  food: ["Food & culture", "Gastronomía y cultura", "Їжа й культура"],
  season: ["When to go", "Cuándo ir", "Коли їхати"],
  tip: ["Before you go", "Antes de salir", "Перед поїздкою"],
  galleries: ["Galleries", "Galerías", "Галереї"],
  gallery: ["Gallery", "Galería", "Галерея"],
  galleryTitle: ["Places in pictures", "Lugares en imágenes", "Місця у кадрі"],
  galleryIntro: [
    "From city streets to wild coastlines, explore each destination in images.",
    "De calles urbanas a costas salvajes, explora cada destino en imágenes.",
    "Від міських вулиць до дикого узбережжя — відкривай кожен напрямок у кадрах.",
  ],
  openGallery: ["Explore gallery", "Explorar galería", "Відкрити галерею"],
  allGalleries: ["All galleries", "Todas las galerías", "Усі галереї"],
  galleryNote: [
    "Travel photography and AI-generated destination illustrations.",
    "Fotografía de viajes e ilustraciones de destinos generadas con IA.",
    "Туристичні фотографії та ілюстрації місць, створені ШІ.",
  ],
  enlargeImage: ["View larger image", "Ampliar imagen", "Збільшити зображення"],
  previousImage: ["Previous", "Anterior", "Попереднє"],
  nextImage: ["Next", "Siguiente", "Наступне"],
  map: ["Open map", "Abrir mapa", "Відкрити мапу"],
  related: ["Where to next?", "¿Y después?", "Куди далі?"],
  guide: ["Destination guide", "Guía de destino", "Путівник"],
  artwork: ["Travel artwork", "Ilustración de viaje", "Ілюстрація подорожі"],
  backHome: ["Back to home", "Volver al inicio", "На головну"],
  notFound: [
    "This page took a detour",
    "Esta página se desvió",
    "Ця сторінка збилася з дороги",
  ],
  notFoundText: [
    "The address may have changed. You can still find your next destination.",
    "Puede que la dirección haya cambiado. Aún puedes encontrar tu próximo destino.",
    "Можливо, адреса змінилася. Ти все ще можеш знайти наступний напрямок.",
  ],
  loading: ["Loading…", "Cargando…", "Завантаження…"],
  error: ["Something went wrong", "Algo ha fallado", "Щось пішло не так"],
  retry: ["Reload page", "Recargar página", "Перезавантажити сторінку"],
} satisfies Record<string, Localized>;

export type Story = {
  slug: string;
  guide: string;
  category: Localized;
  title: Localized;
  summary: Localized;
  paragraphs: readonly Localized[];
};

export const stories: readonly Story[] = [
  {
    slug: "beijing-above-the-roofs", guide: "china",
    category: ["City walks","Paseos urbanos","Міські прогулянки"],
    title: ["Beijing, from roofs to water","Pekín, de los tejados al agua","Пекін, від дахів до води"],
    summary: ["A day measured in two views, from Jingshan to Shichahai.","Dos vistas para un día, de Jingshan a Shichahai.","Два краєвиди одного дня, від Цзіншань до Шичахай."],
    paragraphs: [
      ["From the hill in Jingshan Park, the Forbidden City looks almost flat. Follow one line of golden tiles with your eye and another courtyard appears behind it. Down at street level, that sense of order dissolves at the first turn into a hutong.","Desde la colina de Jingshan, la Ciudad Prohibida parece casi plana. Sigue con la vista una hilera de tejas doradas y aparece otro patio. A pie de calle, basta girar hacia un hutong para perder aquella simetría.","Із пагорба Цзіншань Заборонене місто здається майже пласким. Веди поглядом уздовж золотих дахів, і за ними проступить іще один двір. Унизу симетрія зникає за першим поворотом у хутун."],
      ["Leave the afternoon for Shichahai. Order a bowl of zhajiangmian and stir the soybean sauce through the noodles. At the lakes the best seat faces away from the shops, toward the willows whose tips brush the water.","Dedica la tarde a Shichahai. Pide zhajiangmian y mezcla la pasta de soja con los fideos. Junto al lago, busca un asiento que mire hacia los sauces que rozan el agua.","Залиши пообіддя для Шичахай. Замов чжацзянмянь і перемішай локшину із соєвою пастою. Біля озера обери лавку з видом на верби, що торкаються води."]
    ]
  },
  {
    slug: "brooklyn-at-the-waterline", guide: "united-states",
    category: ["Waterfront walks","Paseos junto al agua","Прогулянки біля води"],
    title: ["Brooklyn at the waterline","Brooklyn a orillas del East River","Бруклін на березі Іст-Рівер"],
    summary: ["One skyline seen twice, from the promenade and the piers below.","Un horizonte visto dos veces, desde el paseo y desde los muelles.","Один краєвид із двох висот, з променаду й причалів."],
    paragraphs: [
      ["Begin among the brownstone stoops of Brooklyn Heights. The promenade gives little warning of the view: one block of front doors, a turn, and Lower Manhattan stretches across the river. From up here even the ferries look slow.","Empieza entre las escalinatas de Brooklyn Heights. El paseo apenas anuncia la vista: una calle de portales, un giro y todo el sur de Manhattan al otro lado del río. Desde arriba hasta los ferris parecen lentos.","Почни серед ґанків Бруклін-Гайтс. Квартал дверей, один поворот — і за річкою відкривається Нижній Мангеттен. Звідси навіть пороми здаються повільними."],
      ["Follow Old Fulton Street down to the waterfront and turn south into Brooklyn Bridge Park. At Pier 1 the passing ferries have a sound again. Take your lunch to the grass and watch their wakes cross beneath the bridge.","Baja por Old Fulton Street y gira hacia el sur para entrar en Brooklyn Bridge Park. En el Pier 1 ya se oye el paso de los ferris. Come en el césped mientras sus estelas se cruzan bajo el puente.","Спустися Олд-Фултон-стріт і зверни на південь у Бруклін-Бридж-парк. На першому причалі вже чути пороми. Влаштуй обід на траві й простеж, як під мостом перетинаються хвилі."]
    ]
  },
  {
    slug: "girona-between-the-bridges",
    guide: "spain",
    category: ["Field notes", "Cuaderno de viaje", "Подорожні нотатки"],
    title: [
      "Girona, between the bridges",
      "Girona, entre puentes",
      "Жирона між мостами",
    ],
    summary: [
      "A day on foot from the cathedral steps to the tables beneath the arcades.",
      "Un día a pie desde la escalinata de la catedral hasta las mesas bajo los soportales.",
      "День пішки від сходів собору до столиків під аркадами.",
    ],
    paragraphs: [
      [
        "Begin on Pont de Pedra. The colored houses hang over the Onyar with their backs to the water, washing lines where you might expect grand balconies. Cross into the old town and follow Carrer de la Força uphill. In the Call the sky narrows to a strip between stone walls. Then the lane opens at the cathedral and the sky is suddenly everywhere.",
        "Empieza en el Pont de Pedra. Las casas de colores dan la espalda al Onyar, con tendederos donde uno imaginaría balcones señoriales. Cruza al casco antiguo y sube por el carrer de la Força. En el Call el cielo se reduce a una franja entre muros. Al llegar a la catedral, de pronto vuelve a abrirse.",
        "Почни на Понт-де-Педра. Кольорові будинки повернуті до Оньяру спинами: над водою висять мотузки з білизною. Перейди у старе місто й піднімайся вулицею Форса. У кварталі Калль між мурами видно лише смугу неба. Біля собору провулок розступається, і небо знову всюди.",
      ],
      [
        "For lunch, come back down to the Rambla de la Llibertat. Choose a table under the arches and give the city an hour to pass in front of you. Afterwards, step onto the red iron bridge. Through its diagonal beams the same houses you saw this morning fall into a dozen small pictures.",
        "Para comer, baja a la Rambla de la Llibertat. Escoge una mesa bajo los arcos y deja que la ciudad pase delante de ti durante una hora. Después entra en el puente de hierro rojo. Entre sus diagonales, las casas de la mañana se convierten en una docena de pequeños cuadros.",
        "На обід спустися на Рамбла-де-ла-Льїбертат. Обери стіл під арками й дай місту годину пройти перед тобою. Потім ступи на червоний залізний міст. Між діагоналями балок ранкові будинки складаються в десяток маленьких картин.",
      ],
      [
        "Finish across the river on Plaça de la Independència. Order something to share beneath the arcades. When the lamps come on, walk back to the water for one last look: the windows now make a second, trembling row in the river.",
        "Termina al otro lado del río, en la plaça de la Independència. Pide algo para compartir bajo los soportales. Cuando se enciendan las farolas, vuelve al agua: las ventanas dibujan ahora una segunda hilera temblorosa en el río.",
        "Заверши прогулянку на площі Незалежності за річкою. Замов під аркадами кілька страв на всіх. Коли засвітяться ліхтарі, повернися до води: освітлені вікна утворять у річці другий, тремтливий ряд.",
      ],
    ],
  },
  {
    slug: "a-journey-through-the-alps",
    guide: "switzerland",
    category: ["Travel stories", "Historias de viaje", "Історії подорожей"],
    title: [
      "A Journey Through the Alps",
      "Un viaje por los Alpes",
      "Подорож Альпами",
    ],
    summary: [
      "Hiking, mountain lakes and the freedom of the open trail.",
      "Senderos, lagos y libertad en la montaña.",
      "Стежки, озера та свобода в горах.",
    ],
    paragraphs: [
      [
        "In the Lauterbrunnen valley, the view changes with a turn of the head. Staubbach Falls drops from the cliff above the village; farther along the valley floor, barns and meadows give the rock walls a human scale. Leave the return walk for the opposite direction of light.",
        "En el valle de Lauterbrunnen basta girar la cabeza para cambiar de paisaje. La cascada de Staubbach cae junto al pueblo. Más adelante, los graneros y prados dan escala a las paredes de roca. A la vuelta, la luz llega desde el otro lado.",
        "У долині Лаутербруннен достатньо повернути голову, щоб побачити інший краєвид. Поряд із селом падає водоспад Штауббах. Далі луки й дерев’яні стодоли допомагають відчути висоту скель. На зворотному шляху світло падає вже з іншого боку.",
      ],
      [
        "The lake appears between the trees before the trail opens onto the ridge. Set aside the morning for the ascent and leave room for an unhurried picnic by the water.",
        "El lago aparece entre los árboles antes de que el sendero llegue a la cresta. Reserva la mañana para la subida y disfruta de un picnic junto al agua.",
        "Озеро видно крізь дерева ще до виходу на хребет. Залиш ранок для підйому та відпочинь біля води.",
      ],
      [
        "On the way back, stop where the path meets the village. A bakery, a bench and a view of the peaks make a fine last chapter.",
        "De vuelta al pueblo, una panadería, un banco y las cumbres al fondo cierran la jornada.",
        "На зворотному шляху зупинись у селі. Крамничка з хлібом, лавка й краєвид на вершини завершать день.",
      ],
    ],
  },
  {
    slug: "a-slower-riviera",
    guide: "italy",
    category: ["Slow travel", "Viajes sin prisa", "Повільні подорожі"],
    title: [
      "A slower way to see the Riviera",
      "La Riviera, sin prisas",
      "Некваплива подорож Рив’єрою",
    ],
    summary: [
      "A morning train, a swim and an unhurried day in Cinque Terre.",
      "Un tren temprano, un baño y un día tranquilo en Cinque Terre.",
      "Ранковий потяг, купання й неквапливий день у Чинкве-Терре.",
    ],
    paragraphs: [
      [
        "Above Manarola, the vineyards explain the shape of this coast better than a map. Dry-stone walls divide the slope into narrow shelves. Down by the harbor the same shortage of level ground puts fishing boats right on the lane, a few steps from the front doors.",
        "Sobre Manarola, los viñedos explican la costa mejor que un mapa. Muros de piedra seca dividen la ladera en bancales estrechos. Abajo falta también el terreno llano y las barcas ocupan la calle, a pocos pasos de las casas.",
        "Над Манаролою виноградники пояснюють цей берег краще за карту. Сухі кам’яні мури ділять схил на вузькі тераси. Унизу теж бракує рівної землі, тож рибальські човни стоять просто у провулку біля дверей будинків.",
      ],
      [
        "Pick two villages instead of trying to see all five in a day. Start in Manarola, where the lane from the train station leads downhill to the harbor. Follow the path up to the village viewpoint before lunch.",
        "Elige dos pueblos en lugar de intentar ver los cinco en un día. Empieza en Manarola, donde la calle baja desde la estación hasta el puerto. Sube al mirador antes de comer.",
        "Обери два села на день. Почни з Манароли, де вулиця від станції спускається до гавані. До обіду піднімися стежкою до оглядового майданчика.",
      ],
      [
        "Take the train to Monterosso for a swim if conditions allow. Order focaccia, leave time for the old quarter and take the next train when you’re ready to go.",
        "Toma el tren a Monterosso para darte un baño si el mar acompaña. Pide focaccia, deja tiempo para el casco antiguo y toma el siguiente tren cuando te apetezca.",
        "Сідай на потяг до Монтероссо й скупайся, якщо дозволяє погода. Замов фокачу, залиш час на старий квартал і їдь далі, коли захочеться.",
      ],
    ],
  },
  {
    slug: "kyoto-before-breakfast",
    guide: "japan",
    category: ["City notes", "Crónicas urbanas", "Міські нотатки"],
    title: [
      "Kyoto before breakfast",
      "Kioto antes del desayuno",
      "Кіото до сніданку",
    ],
    summary: [
      "An early walk through the lanes of Higashiyama.",
      "Un paseo temprano por las callejuelas de Higashiyama.",
      "Рання прогулянка провулками Хіґасіями.",
    ],
    paragraphs: [
      [
        "At the bend in the lane, the five stories of Yasaka Pagoda appear above the tiled roofs. Pause here before continuing uphill. The view works because the street turns: after a few steps the tower disappears behind the wooden shopfronts again.",
        "Al doblar la calle, los cinco pisos de la pagoda Yasaka asoman sobre las tejas. Detente antes de seguir cuesta arriba. La curva hace que, unos pasos después, la torre vuelva a esconderse tras las fachadas de madera.",
        "За поворотом над черепичними дахами з’являються п’ять ярусів пагоди Ясака. Зупинися перед підйомом. Через вигин вулиці вже за кілька кроків вежа знову ховається за дерев’яними фасадами.",
      ],
      [
        "Walk east from the Kamo River towards Higashiyama and let the city wake around you. The slopes of Sannenzaka give you a sense of the old route up to Kiyomizu-dera.",
        "Camina desde el río Kamo hacia Higashiyama y deja que la ciudad despierte a tu alrededor. Las cuestas de Sannenzaka recuerdan el antiguo camino a Kiyomizu-dera.",
        "Іди від річки Камо до Хіґасіями й спостерігай, як прокидається місто. Підйоми Саннендзаки нагадують старий шлях до Кійомідзу-дера.",
      ],
      [
        "Head down towards the river once the shops start opening. Make time for a small café and spend the rest of the morning exploring a single neighborhood on foot.",
        "Vuelve al río cuando empiecen a abrir las tiendas. Párate en una cafetería y dedica el resto de la mañana a recorrer un solo barrio a pie.",
        "Коли крамниці відчинятимуться, спускайся до річки. Зайди до маленької кав’ярні й проведи решту ранку, досліджуючи один район пішки.",
      ],
    ],
  },
  {
    slug: "lisbon-on-foot",
    guide: "portugal",
    category: ["Walking routes", "Rutas a pie", "Піші маршрути"],
    title: [
      "Lisbon, one hill at a time",
      "Lisboa, cuesta a cuesta",
      "Лісабон від пагорба до пагорба",
    ],
    summary: [
      "From the Tagus waterfront to the viewpoints above Alfama.",
      "Del paseo junto al Tajo a los miradores de Alfama.",
      "Від набережної Тежу до оглядових майданчиків над Алфамою.",
    ],
    paragraphs: [
      [
        "At Santa Luzia, look out over Alfama before looking down at the blue-and-white tiles. From here the red roofs seem almost level. On the way down, the stairways between them tell a different story, with little landings opening onto the river.",
        "En Santa Luzia mira primero los tejados de Alfama y luego los azulejos blancos y azules. Desde arriba los tejados parecen casi nivelados. Al bajar, las escaleras entre las casas cuentan otra historia y cada rellano abre una vista del río.",
        "На майданчику Санта-Лузія спершу роздивися Алфаму, а потім синьо-білі кахлі. Звідси червоні дахи здаються майже на одному рівні. На спуску сходи між будинками відкривають зовсім інший рельєф і маленькі просвіти до річки.",
      ],
      [
        "Start by the water at Praça do Comércio. Walk uphill into Alfama, leaving the larger streets for shaded stairways and tiled façades.",
        "Empieza junto al río, en la Praça do Comércio. Sube hacia Alfama y cambia las calles grandes por escaleras a la sombra y fachadas de azulejos.",
        "Почни біля води на площі Праса-ду-Комерсіу. Піднімайся до Алфами, звертаючи з великих вулиць до затінених сходів і кахляних фасадів.",
      ],
      [
        "Take a break at the Santa Luzia viewpoint. Then come down towards the center by a different lane for a new view of the city.",
        "Descansa en el mirador de Santa Luzia. Después, baja al centro por otra calle para descubrir otra perspectiva de la ciudad.",
        "Перепочинь на оглядовому майданчику Санта-Лузія. Потім спускайся до центру іншим провулком, щоб побачити місто з нового боку.",
      ],
    ],
  },
];
