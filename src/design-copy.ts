import type { Localized } from "./data.ts";

export const designCopy = {
 planLabel:["Plan a Trip","Planear un viaje","Спланувати подорож"],
  routeIndex: ["Routes", "Rutas", "Маршрути"],
  routeIntro: [
    "Follow a sequence of places with time to stop along the way.",
    "Sigue una ruta con tiempo para detenerte por el camino.",
    "Рухайся від місця до місця й залишай час на зупинки.",
  ],
  journey: [
    "Journeys with a point of view",
    "Viajes con una mirada propia",
    "Подорожі з власним поглядом",
  ],
  routeStops: ["Along the way", "Por el camino", "Дорогою"],
  sightIndex: ["Landmarks", "Lugares de interés", "Пам’ятки"],
  sightIntro: [
    "Natural wonders, historic streets and places worth the detour.",
    "Paisajes, calles históricas y lugares que merecen el desvío.",
    "Природні дива, історичні вулиці й місця, заради яких варто звернути з дороги.",
  ],
  photoFull: [
    "View full screen",
    "Ver a pantalla completa",
    "Переглянути на весь екран",
  ],
  heroPlace: [
    "Reine, Lofoten · Norway",
    "Reine, Lofoten · Noruega",
    "Рейне, Лофотени · Норвегія",
  ],
  goThere: [
    "Make a trip of it.",
    "Conviértelo en un viaje.",
    "Вирушай у подорож.",
  ],
  goThereText: [
    "Choose a place and save a trip request when you’re ready to plan.",
    "Elige un lugar y guarda una solicitud cuando quieras empezar a planear.",
    "Обери місце й збережи заявку, коли будеш готовий до планування.",
  ],
  selectedPlaces: ["Where to begin", "Por dónde empezar", "З чого почати"],
  allStoriesLabel: ["Read the journal", "Leer la revista", "Читати журнал"],
  visitGuide: ["Read the guide", "Leer la guía", "Читати путівник"],
  countryList: ["Countries", "Países", "Країни"],
  accountAccess: ["Account", "Cuenta", "Обліковий запис"],
  viewReviews: ["All traveler reviews", "Todas las opiniones", "Усі відгуки"],
  reviewsIntro: [
    "Read and share notes by destination.",
    "Lee y comparte opiniones por destino.",
    "Читай і залишай відгуки за напрямками.",
  ],
  flightTitle: ["Find a flight", "Busca un vuelo", "Знайди рейс"],
  flightIntro: [
    "Compare flights or look for a nearby airport if your destination has no direct service.",
    "Compara vuelos o busca un aeropuerto cercano si tu destino no tiene conexión directa.",
    "Порівняй рейси або пошукай сусідній аеропорт, якщо немає прямого сполучення.",
  ],
  arrival: ["Destination", "Destino", "Напрямок"],
  fareTerms: ["Fare conditions", "Condiciones de la tarifa", "Умови тарифу"],
  fareDetails: [
    "Check baggage, connections, changes and refunds with the seller before paying.",
    "Consulta el equipaje, las escalas, los cambios y los reembolsos con el vendedor antes de pagar.",
    "Перед оплатою уточни в продавця умови багажу, пересадок, змін і повернення.",
  ],
  departureCity: ["Flying from", "Salida desde", "Місто вильоту"],
  departureExample: ["e.g. Barcelona", "Ej. Barcelona", "Наприклад, Барселона"],
  searchFlights: [
    "Open Google Flights",
    "Abrir Google Flights",
    "Відкрити Google Flights",
  ],
  flightHandoff: [
    "Check airports, dates and prices in Google Flights. Booking and payment are handled by the airline or travel agency.",
    "Comprueba aeropuertos, fechas y precios en Google Flights. La aerolínea o agencia gestiona la reserva y el pago.",
    "Перевір аеропорти, дати й ціни в Google Flights. Бронювання й оплату оформлює авіакомпанія або агенція.",
  ],
  postcardTitle: [
    "A postcard from Girona",
    "Una postal desde Girona",
    "Листівка з Жирони",
  ],
  postcardPlace: [
    "The Onyar riverfront in Girona",
    "La ribera del Onyar en Girona",
    "Набережна Оньяра в Жироні",
  ],
  postcardBio: [
    "I’m Yevhenii, a frontend developer from Zaporizhzhia, Ukraine, now based in Girona, Spain. The old streets and the nearby Costa Brava made this a natural place to start Wayfarer.",
    "Soy Yevhenii, desarrollador frontend de Zaporiyia, Ucrania. Vivo en Girona, España, y sus calles antiguas y la cercana Costa Brava fueron el punto de partida de Wayfarer.",
    "Я Євгеній, фронтенд-розробник із Запоріжжя. Зараз живу в іспанській Жироні. Її старі вулиці та сусідня Коста-Брава стали відправною точкою для Wayfarer.",
  ],
  postcardWork: [
    "I built Wayfarer with React and TypeScript to bring the parts of planning I enjoy most into one place: choosing a city, getting a feel for it through images, and saving ideas for a trip.",
    "Creé Wayfarer con React y TypeScript para reunir lo que más disfruto al planear un viaje: elegir una ciudad, conocerla a través de imágenes y guardar ideas.",
    "Я створив Wayfarer на React і TypeScript, щоб зібрати разом улюблені етапи планування: обрати місто, відчути його через зображення й зберегти ідеї для поїздки.",
  ],
  postcardGitHub: [
    "Find my projects on GitHub",
    "Mis proyectos en GitHub",
    "Мої проєкти на GitHub",
  ],
} satisfies Record<string, Localized>;
