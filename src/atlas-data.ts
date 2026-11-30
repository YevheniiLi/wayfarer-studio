import type { Category, Destination, Localized, Region } from "./data.ts";

type CityRow = readonly [slug: string, name: Localized, description: Localized];

function destination(
  slug: string,
  country: Localized,
  region: Region,
  categories: Category[],
  summary: Localized,
  cities: readonly [CityRow, CityRow, ...CityRow[]],
  food: Localized,
  season: Localized,
  tip: Localized,
  images: Destination["images"] = ["photo-" + slug + "-cover", "photo-" + slug + "-detail"],
): Destination {
  const place: Localized = [
    cities[0][1][0] + " & " + cities[1][1][0],
    cities[0][1][1] + " y " + cities[1][1][1],
    cities[0][1][2] + " і " + cities[1][1][2],
  ];
  return {
    slug,
    country,
    region,
    categories,
    place,
    summary,
    images,
    introduction: [
      cities[0][2][0] + " " + cities[1][2][0],
      cities[0][2][1] + " " + cities[1][2][1],
      cities[0][2][2] + " " + cities[1][2][2],
    ],
    highlights: cities.map(([slug, name, description]) => ({
      slug,
      name,
      description,
    })),
    food,
    season,
    tip,
  };
}

export const expandedDestinations: readonly Destination[] = [
  destination(
    "china", ["China","China","Китай"], "asia", ["cities","culture"],
    ["Courtyards in Beijing and river walks in Shanghai.","Patios de Pekín y paseos junto al río en Shanghái.","Пекінські подвір’я та набережні Шанхая."],
    [
      ["beijing",["Beijing","Pekín","Пекін"],["Look over the palace roofs from Jingshan, then walk west to the lakeside lanes of Shichahai.","Contempla los tejados del palacio desde Jingshan y sigue hacia los callejones de Shichahai.","Оглянь палацові дахи з пагорба Цзіншань і пройди до озер Шичахай."]],
      ["shanghai",["Shanghai","Shanghái","Шанхай"],["Walk the Bund beside the Huangpu and compare its stone façades with the towers of Pudong across the water.","Recorre el Bund junto al Huangpu y compara sus fachadas de piedra con las torres de Pudong.","Пройди набережною Вайтань і порівняй кам’яні фасади з вежами Пудуна за річкою."]]
    ],
    ["Try Beijing noodles with soybean paste or Shanghai soup dumplings.","Prueba los fideos con pasta de soja de Pekín o los xiaolongbao de Shanghái.","Скуштуй пекінську локшину із соєвою пастою або шанхайські сяолунбао."],
    ["Spring or autumn for city walks.","Primavera u otoño para pasear.","Весна й осінь для піших прогулянок."],
    ["Keep the Chinese characters for your destination handy.","Guarda el nombre de tu destino en caracteres chinos.","Збережи назву місця китайськими ієрогліфами."], ["atlas-china","atlas-shanghai"]
  ),
  destination(
    "france",
    ["France", "Francia", "Франція"],
    "europe",
    ["cities", "culture", "romance"],
    [
      "From Paris rooftops to canals and Alpine lakes.",
      "De los tejados de París a los canales y lagos alpinos.",
      "Від паризьких дахів до каналів та альпійських озер.",
    ],
    [
      [
        "paris",
        ["Paris", "París", "Париж"],
        [
          "Follow the Seine into the Marais for arcades, courtyards and a stop at Place des Vosges.",
          "Sigue el Sena hasta el Marais para descubrir patios y los soportales de la place des Vosges.",
          "Пройди вздовж Сени до двориків Маре й аркад площі Вогезів.",
        ],
      ],
      [
        "annecy",
        ["Annecy", "Annecy", "Ансі"],
        [
          "Follow the canals of the old town to the lake.",
          "Sigue los canales del casco antiguo hasta el lago.",
          "Пройди каналами старого міста до озера.",
        ],
      ],
      [
        "lyon",
        ["Lyon", "Lyon", "Ліон"],
        [
          "See the old town passages and the Saône riverfront.",
          "Descubre los pasadizos del casco antiguo y la orilla del Saona.",
          "Досліди переходи старого міста й набережну Сони.",
        ],
      ],
    ],
    [
      "Try a tarte aux pralines in Lyon.",
      "Prueba una tarta de praliné en Lyon.",
      "Скуштуй у Ліоні пиріг із праліне.",
    ],
    ["May and September.", "Mayo y septiembre.", "Травень і вересень."],
    [
      "Reserve popular museums in Paris.",
      "Reserva los museos más populares de París.",
      "Бронюй популярні музеї Парижа заздалегідь.",
    ],
  ),
  destination(
    "united-kingdom",
    ["United Kingdom", "Reino Unido", "Велика Британія"],
    "europe",
    ["cities", "culture"],
    [
      "Riverside walks, Georgian streets and Scottish hills.",
      "Paseos fluviales, calles georgianas y colinas escocesas.",
      "Набережні, георгіанські вулиці та шотландські пагорби.",
    ],
    [
      [
        "london",
        ["London", "Londres", "Лондон"],
        [
          "Follow the South Bank from Westminster to Borough Market.",
          "Sigue la ribera sur desde Westminster hasta Borough Market.",
          "Пройди південним берегом від Вестмінстера до ринку Боро.",
        ],
      ],
      [
        "edinburgh",
        ["Edinburgh", "Edimburgo", "Единбург"],
        [
          "Explore closes off the Royal Mile and walk up Calton Hill.",
          "Explora los callejones de la Royal Mile y sube a Calton Hill.",
          "Досліди провулки Королівської милі та піднімися на Калтон-Гілл.",
        ],
      ],
      [
        "bath",
        ["Bath", "Bath", "Бат"],
        [
          "Walk from the Roman Baths to the Royal Crescent.",
          "Pasea desde las termas romanas hasta Royal Crescent.",
          "Прогуляйся від римських купалень до Роял-Кресент.",
        ],
      ],
    ],
    [
      "Try a Sunday roast or Scottish shortbread.",
      "Prueba un asado dominical o galletas escocesas.",
      "Скуштуй недільне печене або шотландське пісочне печиво.",
    ],
    [
      "Late spring or early autumn.",
      "Finales de primavera o principios de otoño.",
      "Пізня весна або рання осінь.",
    ],
    [
      "Book intercity trains early when travel dates are fixed.",
      "Reserva el tren con antelación si ya tienes fechas.",
      "Якщо дати відомі, купуй квитки на потяг завчасно.",
    ],
  ),
  destination(
    "netherlands",
    ["Netherlands", "Países Bajos", "Нідерланди"],
    "europe",
    ["cities", "culture"],
    [
      "Canal houses, waterfront cafés and easy rail trips.",
      "Casas junto al canal, cafés y viajes cortos en tren.",
      "Будинки над каналами, кафе біля води й короткі поїздки потягом.",
    ],
    [
      [
        "amsterdam",
        ["Amsterdam", "Ámsterdam", "Амстердам"],
        [
          "Walk Jordaan’s side streets and cross the canal ring on foot.",
          "Pasea por Jordaan y cruza el anillo de canales a pie.",
          "Пройди вуличками Йордану та кільцем каналів.",
        ],
      ],
      [
        "utrecht",
        ["Utrecht", "Utrecht", "Утрехт"],
        [
          "Follow the Oudegracht at wharf level.",
          "Recorre el Oudegracht a la altura de los muelles.",
          "Прогуляйся каналом Аудеграхт на рівні причалів.",
        ],
      ],
      [
        "rotterdam",
        ["Rotterdam", "Róterdam", "Роттердам"],
        [
          "See contemporary architecture around the old harbor.",
          "Descubre la arquitectura contemporánea del puerto antiguo.",
          "Подивись сучасну архітектуру біля старого порту.",
        ],
      ],
    ],
    [
      "Try a warm stroopwafel from a market stall.",
      "Prueba un stroopwafel caliente en un mercado.",
      "Скуштуй теплий строфвафель на ринку.",
    ],
    ["April through June.", "De abril a junio.", "З квітня до червня."],
    [
      "Watch for separate bike lanes before crossing.",
      "Mira a ambos lados antes de cruzar un carril bici.",
      "Перш ніж переходити, перевір, чи немає велодоріжки.",
    ],
  ),
  destination(
    "switzerland",
    ["Switzerland", "Suiza", "Швейцарія"],
    "europe",
    ["outdoors", "adventure", "hidden"],
    [
      "Alpine valleys, lakefront towns and mountain railways.",
      "Valles alpinos, pueblos lacustres y trenes de montaña.",
      "Альпійські долини, міста біля озер і гірські залізниці.",
    ],
    [
      [
        "lauterbrunnen",
        ["Lauterbrunnen", "Lauterbrunnen", "Лаутербруннен"],
        [
          "Walk the valley floor beneath the waterfalls.",
          "Pasea por el fondo del valle bajo las cascadas.",
          "Пройди дном долини під водоспадами.",
        ],
      ],
      [
        "lucerne",
        ["Lucerne", "Lucerna", "Люцерн"],
        [
          "Cross Chapel Bridge and continue along the lakefront.",
          "Cruza el puente de la Capilla y sigue junto al lago.",
          "Перейди Капельбрюкке й продовж прогулянку навколо озера.",
        ],
      ],
      [
        "bern",
        ["Bern", "Berna", "Берн"],
        [
          "Explore the arcades of the old town above the Aare.",
          "Explora los soportales del casco antiguo sobre el Aar.",
          "Досліди аркади старого міста над Ааре.",
        ],
      ],
    ],
    [
      "Try rösti or a traditional cheese fondue.",
      "Prueba el rösti o una fondue de queso.",
      "Скуштуй решті або традиційне сирне фондю.",
    ],
    [
      "Summer for valley walks.",
      "Verano para pasear por los valles.",
      "Літо для прогулянок долинами.",
    ],
    [
      "Check mountain weather before choosing a route.",
      "Consulta el tiempo de montaña antes de elegir una ruta.",
      "Перевір погоду в горах, перш ніж обрати маршрут.",
    ],
  ),
  destination(
    "germany",
    ["Germany", "Alemania", "Німеччина"],
    "europe",
    ["cities", "culture"],
    [
      "Museum islands, brick harbors and old market squares.",
      "Islas de museos, puertos de ladrillo y plazas históricas.",
      "Музейні острови, цегляні порти й старовинні площі.",
    ],
    [
      [
        "berlin",
        ["Berlin", "Berlín", "Берлін"],
        [
          "Walk from Museum Island along the Spree.",
          "Pasea desde la Isla de los Museos junto al Spree.",
          "Пройди від Музейного острова вздовж Шпрее.",
        ],
      ],
      [
        "hamburg",
        ["Hamburg", "Hamburgo", "Гамбург"],
        [
          "Follow the canals through Speicherstadt.",
          "Sigue los canales de Speicherstadt.",
          "Прогуляйся каналами Шпайхерштадта.",
        ],
      ],
      [
        "munich",
        ["Munich", "Múnich", "Мюнхен"],
        [
          "Start at Viktualienmarkt and end in the English Garden.",
          "Empieza en Viktualienmarkt y termina en el Jardín Inglés.",
          "Почни з Віктуалієнмаркту й закінчи в Англійському саду.",
        ],
      ],
    ],
    [
      "Try a fish sandwich in Hamburg.",
      "Prueba un bocadillo de pescado en Hamburgo.",
      "Скуштуй бутерброд із рибою в Гамбурзі.",
    ],
    ["May through September.", "De mayo a septiembre.", "З травня до вересня."],
    [
      "Check museum closing days before planning.",
      "Consulta los días de cierre de los museos.",
      "Перевір, у які дні музеї закриті.",
    ],
  ),
  destination(
    "austria",
    ["Austria", "Austria", "Австрія"],
    "europe",
    ["cities", "culture", "outdoors"],
    [
      "Coffeehouses, riverside streets and the edge of the Alps.",
      "Cafés, calles junto al río y los primeros Alpes.",
      "Кав’ярні, вулиці над річкою та підступи до Альп.",
    ],
    [
      [
        "vienna",
        ["Vienna", "Viena", "Відень"],
        [
          "Follow the Ringstrasse and stop at a traditional coffeehouse.",
          "Recorre la Ringstrasse y para en un café tradicional.",
          "Пройди Рінгштрасе й завітай у традиційну кав’ярню.",
        ],
      ],
      [
        "salzburg",
        ["Salzburg", "Salzburgo", "Зальцбург"],
        [
          "Cross the Salzach for a view of the old town and fortress.",
          "Cruza el Salzach para ver el casco antiguo y la fortaleza.",
          "Перейди Зальцах, щоб побачити старе місто й фортецю.",
        ],
      ],
      [
        "innsbruck",
        ["Innsbruck", "Innsbruck", "Інсбрук"],
        [
          "Walk the old town with the Nordkette above the rooftops.",
          "Pasea por el casco antiguo con la Nordkette sobre los tejados.",
          "Прогуляйся старим містом, над дахами якого височіє Нордкетте.",
        ],
      ],
    ],
    [
      "Order coffee and an apple strudel.",
      "Pide un café y un strudel de manzana.",
      "Замов каву і яблучний штрудель.",
    ],
    [
      "May or September for city walks.",
      "Mayo o septiembre para pasear.",
      "Травень або вересень для міських прогулянок.",
    ],
    [
      "Check cable-car operating dates outside peak season.",
      "Consulta las fechas del teleférico fuera de temporada.",
      "Поза сезоном перевір розклад канатної дороги.",
    ],
  ),
  destination(
    "czechia",
    ["Czechia", "Chequia", "Чехія"],
    "europe",
    ["cities", "culture", "hidden"],
    [
      "Gothic spires and unhurried walks through old towns.",
      "Agujas góticas y paseos tranquilos por cascos antiguos.",
      "Готичні шпилі й неквапливі прогулянки старими містами.",
    ],
    [
      [
        "prague",
        ["Prague", "Praga", "Прага"],
        [
          "Cross Charles Bridge early and climb toward the castle.",
          "Cruza temprano el puente de Carlos y sube al castillo.",
          "Рано перейди Карлів міст і підіймися до замку.",
        ],
      ],
      [
        "brno",
        ["Brno", "Brno", "Брно"],
        [
          "Walk from the vegetable market to the Petrov cathedral.",
          "Pasea desde el mercado de verduras hasta la catedral de Petrov.",
          "Пройди від овочевого ринку до собору на Петрові.",
        ],
      ],
      [
        "olomouc",
        ["Olomouc", "Olomouc", "Оломоуц"],
        [
          "Spend an afternoon at the old town’s squares and fountains.",
          "Dedica una tarde a las plazas y fuentes del casco antiguo.",
          "Проведи пообіддя на площах старого міста біля фонтанів.",
        ],
      ],
    ],
    [
      "Try svíčková with bread dumplings.",
      "Prueba svíčková con albóndigas de pan.",
      "Скуштуй свічкову з кнедликами.",
    ],
    [
      "April–May and September.",
      "Abril–mayo y septiembre.",
      "Квітень–травень і вересень.",
    ],
    [
      "Early mornings are quieter around Prague’s river crossings.",
      "Los puentes de Praga están más tranquilos temprano.",
      "Уранці на мостах Праги тихіше.",
    ],
  ),
  destination(
    "croatia",
    ["Croatia", "Croacia", "Хорватія"],
    "europe",
    ["coast", "culture", "romance"],
    [
      "Limestone towns and clear Adriatic water.",
      "Pueblos de piedra caliza y aguas claras del Adriático.",
      "Міста з вапняку й прозорі води Адріатики.",
    ],
    [
      [
        "dubrovnik",
        ["Dubrovnik", "Dubrovnik", "Дубровник"],
        [
          "Walk the walls and see the roofs of the old town.",
          "Recorre las murallas para ver los tejados del casco antiguo.",
          "Прогуляйся мурами над дахами старого міста.",
        ],
      ],
      [
        "split",
        ["Split", "Split", "Спліт"],
        [
          "Explore Diocletian’s Palace and the Riva promenade.",
          "Explora el palacio de Diocleciano y el paseo de la Riva.",
          "Досліди палац Діоклетіана й набережну Ріва.",
        ],
      ],
      [
        "zadar",
        ["Zadar", "Zadar", "Задар"],
        [
          "Walk the waterfront to the Sea Organ near sunset.",
          "Pasea hasta el Órgano del Mar al atardecer.",
          "На заході сонця прогуляйся до Морського органа.",
        ],
      ],
    ],
    [
      "Try Dalmatian grilled fish and local olive oil.",
      "Prueba pescado dálmata a la parrilla y aceite de oliva local.",
      "Скуштуй далматинську рибу на грилі з місцевою олією.",
    ],
    [
      "May–June or September.",
      "Mayo–junio o septiembre.",
      "Травень–червень або вересень.",
    ],
    [
      "Check seasonal ferry schedules before planning island trips.",
      "Consulta los horarios de ferris antes de ir a las islas.",
      "Перевір сезонний розклад поромів перед поїздкою на острови.",
    ],
  ),
  destination(
    "turkey",
    ["Türkiye", "Turquía", "Туреччина"],
    "asia",
    ["cities", "culture", "adventure"],
    [
      "Ferries on the Bosphorus and paths through Cappadocia.",
      "Ferris en el Bósforo y senderos en Capadocia.",
      "Пороми Босфору й стежки Каппадокії.",
    ],
    [
      [
        "istanbul",
        ["Istanbul", "Estambul", "Стамбул"],
        [
          "Take a ferry across the Bosphorus and explore Kadıköy on foot.",
          "Cruza el Bósforo en ferri y recorre Kadıköy a pie.",
          "Перетни Босфор поромом і пройдися Кадикьоєм.",
        ],
      ],
      [
        "goreme",
        ["Göreme", "Göreme", "Гьореме"],
        [
          "Walk the valleys among Cappadocia’s rock formations.",
          "Recorre los valles entre las formaciones rocosas de Capadocia.",
          "Пройди долинами серед скельних утворень Каппадокії.",
        ],
      ],
      [
        "izmir",
        ["İzmir", "Esmirna", "Ізмір"],
        [
          "Spend an evening on the Kordon waterfront.",
          "Pasa una tarde en el paseo marítimo de Kordon.",
          "Проведи вечір на набережній Кордон.",
        ],
      ],
    ],
    [
      "Try simit with tea and a selection of meze.",
      "Prueba simit con té y un surtido de meze.",
      "Скуштуй симіт із чаєм і різні мезе.",
    ],
    ["Spring or autumn.", "Primavera u otoño.", "Весна або осінь."],
    [
      "Check visiting hours and etiquette at religious sites.",
      "Consulta horarios y normas de visita en templos.",
      "Перевір години й правила відвідування культових місць.",
    ],
  ),
  destination(
    "indonesia",
    ["Indonesia", "Indonesia", "Індонезія"],
    "asia",
    ["coast", "culture", "outdoors"],
    [
      "Rice terraces, stone temples and tropical itineraries.",
      "Arrozales, templos de piedra y rutas tropicales.",
      "Рисові тераси, кам’яні храми та тропічні маршрути.",
    ],
    [
      [
        "ubud",
        ["Ubud", "Ubud", "Убуд"],
        [
          "Follow the paths above the rice paddies and explore nearby crafts.",
          "Sigue los caminos sobre los arrozales y descubre la artesanía local.",
          "Пройди стежками над рисовими полями й оглянь місцеві ремесла.",
        ],
      ],
      [
        "yogyakarta",
        ["Yogyakarta", "Yogyakarta", "Джок’якарта"],
        [
          "Leave a full morning for Borobudur beyond the city.",
          "Dedica una mañana completa a Borobudur, a las afueras.",
          "Виділи цілий ранок на Боробудур за містом.",
        ],
      ],
      [
        "sanur",
        ["Sanur", "Sanur", "Санур"],
        [
          "Walk the beach path early when the coast is quiet.",
          "Pasea temprano por el sendero junto a la playa.",
          "Уранці пройди стежкою вздовж тихого узбережжя.",
        ],
      ],
    ],
    [
      "Try gado-gado or nasi campur.",
      "Prueba gado-gado o nasi campur.",
      "Скуштуй гадо-гадо або насі чампур.",
    ],
    [
      "May to September in Bali and Java.",
      "De mayo a septiembre en Bali y Java.",
      "З травня до вересня на Балі й Яві.",
    ],
    [
      "Build time between activities and overland transfers.",
      "Deja margen entre las visitas y los traslados.",
      "Залишай час між відвідинами та переїздами.",
    ],
  ),
  destination(
    "peru",
    ["Peru", "Perú", "Перу"],
    "southAmerica",
    ["culture", "outdoors", "adventure"],
    [
      "Andean terraces, cobbled lanes and Pacific cliffs.",
      "Terrazas andinas, calles empedradas y acantilados del Pacífico.",
      "Андські тераси, бруковані вулиці й тихоокеанські скелі.",
    ],
    [
      [
        "machu-picchu",
        ["Machu Picchu", "Machu Picchu", "Мачу-Пікчу"],
        [
          "Choose a circuit through the terraces before booking your visit.",
          "Elige un circuito por las terrazas antes de reservar la visita.",
          "Перед бронюванням обери маршрут терасами.",
        ],
      ],
      [
        "cusco",
        ["Cusco", "Cusco", "Куско"],
        [
          "Walk through San Blas and look for Inca stonework.",
          "Recorre San Blas y fíjate en los muros incas.",
          "Прогуляйся Сан-Бласом і зверни увагу на кам’яні стіни інків.",
        ],
      ],
      [
        "lima",
        ["Lima", "Lima", "Ліма"],
        [
          "Follow the cliffs from Miraflores toward Barranco.",
          "Sigue los acantilados desde Miraflores hacia Barranco.",
          "Пройди узбережжям від Мірафлореса до Барранко.",
        ],
      ],
    ],
    [
      "Try ceviche in Lima or ají de gallina.",
      "Prueba ceviche en Lima o ají de gallina.",
      "Скуштуй севіче в Лімі або ахі-де-гальїна.",
    ],
    [
      "May–September for drier Andean days.",
      "De mayo a septiembre para días más secos en los Andes.",
      "Травень–вересень для сухішої погоди в Андах.",
    ],
    [
      "Leave a few quiet days before strenuous walks at altitude.",
      "Deja unos días tranquilos antes de hacer caminatas exigentes en altura.",
      "Виділи кілька спокійних днів перед складними походами на висоті.",
    ],
  ),
  destination(
    "norway",
    ["Norway", "Noruega", "Норвегія"],
    "europe",
    ["outdoors", "adventure", "coast"],
    [
      "Fishing villages, fjord routes and northern light.",
      "Pueblos pesqueros, fiordos y luz del norte.",
      "Рибальські села, фіорди й північне світло.",
    ],
    [
      [
        "reine",
        ["Reine", "Reine", "Рейне"],
        [
          "Follow the harbor for views of the Lofoten peaks.",
          "Bordea el puerto para ver las cumbres de Lofoten.",
          "Прогуляйся гаванню з видом на піки Лофотенів.",
        ],
      ],
      [
        "bergen",
        ["Bergen", "Bergen", "Берген"],
        [
          "Explore the timber waterfront of Bryggen.",
          "Explora los edificios de madera de Bryggen.",
          "Досліди дерев’яну набережну Брюгген.",
        ],
      ],
      [
        "oslo",
        ["Oslo", "Oslo", "Осло"],
        [
          "Spend an afternoon around the opera house and waterfront.",
          "Pasa una tarde junto a la ópera y el paseo marítimo.",
          "Проведи пообіддя біля опери й набережної.",
        ],
      ],
    ],
    [
      "Try fish soup in Bergen.",
      "Prueba sopa de pescado en Bergen.",
      "Скуштуй рибний суп у Бергені.",
    ],
    [
      "June–August for long days in the north.",
      "Junio–agosto para días largos en el norte.",
      "Червень–серпень заради довгих днів на півночі.",
    ],
    [
      "Check ferry times and leave room for weather changes.",
      "Consulta los ferris y deja margen para cambios de tiempo.",
      "Перевір пороми й залиш запас на зміну погоди.",
    ],
  ),
  destination(
    "mexico",
    ["Mexico", "México", "Мексика"],
    "america",
    ["culture", "cities"],
    [
      "Markets, painted façades and lively public squares.",
      "Mercados, fachadas de colores y plazas animadas.",
      "Ринки, барвисті фасади й жваві площі.",
    ],
    [
      [
        "mexico-city",
        ["Mexico City", "Ciudad de México", "Мехіко"],
        [
          "Spend a morning around the squares and market of Coyoacán.",
          "Pasa una mañana en las plazas y el mercado de Coyoacán.",
          "Проведи ранок на площах і ринку Койоакана.",
        ],
      ],
      [
        "oaxaca",
        ["Oaxaca", "Oaxaca", "Оахака"],
        [
          "Walk from Santo Domingo to the old town’s food markets.",
          "Camina desde Santo Domingo hasta los mercados del centro.",
          "Прогуляйся від Санто-Домінго до продуктових ринків центру.",
        ],
      ],
      [
        "puebla",
        ["Puebla", "Puebla", "Пуебла"],
        [
          "Look for Talavera tiles around the historic center.",
          "Busca azulejos de Talavera por el centro histórico.",
          "Пошукай кахлі Талавера в історичному центрі.",
        ],
      ],
    ],
    [
      "Try a tlayuda in Oaxaca.",
      "Prueba una tlayuda en Oaxaca.",
      "Скуштуй тлаюду в Оахаці.",
    ],
    [
      "November–March for milder trips in the central highlands.",
      "Noviembre–marzo para viajar por el altiplano central.",
      "Листопад–березень для подорожей центральним плоскогір’ям.",
    ],
    [
      "Make time for markets early in the day.",
      "Reserva tiempo para visitar los mercados por la mañana.",
      "Виділи час на ринки в першій половині дня.",
    ],
  ),
  destination(
    "united-states",
    ["United States", "Estados Unidos", "Сполучені Штати"],
    "america",
    ["cities", "culture"],
    [
      "Neighborhood walks and waterfronts on both coasts.",
      "Paseos de barrio y costas de un océano a otro.",
      "Прогулянки кварталами й набережними на обох узбережжях.",
    ],
    [
      [
        "new-york",
        ["New York", "Nueva York", "Нью-Йорк"],
        [
          "Cross into Brooklyn for brownstones and skyline views.",
          "Cruza a Brooklyn para ver sus casas y el horizonte de Manhattan.",
          "Поїдь у Бруклін за старовинними будинками й краєвидом Мангеттена.",
        ],
      ],
      [
        "san-francisco",
        ["San Francisco", "San Francisco", "Сан-Франциско"],
        [
          "Walk North Beach and climb toward the bay views of Telegraph Hill.",
          "Recorre North Beach y sube a Telegraph Hill para ver la bahía.",
          "Пройди Норт-Біч і піднімися на Телеграф-Гілл за видом на затоку.",
        ],
      ],
      [
        "chicago",
        ["Chicago", "Chicago", "Чикаго"],
        [
          "Follow the Riverwalk toward Lake Michigan.",
          "Sigue el Riverwalk hacia el lago Míchigan.",
          "Пройди набережною в напрямку озера Мічиган.",
        ],
      ],
    ],
    [
      "Try a bagel in New York or a burrito in the Mission.",
      "Prueba un bagel en Nueva York o un burrito en Mission.",
      "Скуштуй бейгл у Нью-Йорку або буріто в районі Мішн.",
    ],
    [
      "Spring or autumn for long city walks.",
      "Primavera u otoño para largas caminatas urbanas.",
      "Весна або осінь для довгих міських прогулянок.",
    ],
    [
      "Treat cross-country flights as a separate travel day.",
      "Cuenta los vuelos entre costas como un día de viaje.",
      "Плануй перельоти між узбережжями як окремий день подорожі.",
    ],
  ),
  destination(
    "argentina",
    ["Argentina", "Argentina", "Аргентина"],
    "southAmerica",
    ["outdoors", "cities", "adventure"],
    [
      "Street cafés and the granite peaks of Patagonia.",
      "Cafés de barrio y montañas de granito en la Patagonia.",
      "Вуличні кав’ярні й гранітні вершини Патагонії.",
    ],
    [
      [
        "el-chalten",
        ["El Chaltén", "El Chaltén", "Ель-Чальтен"],
        [
          "Choose a walk with views of the Fitz Roy massif.",
          "Elige un sendero con vistas al macizo del Fitz Roy.",
          "Обери стежку з краєвидами масиву Фіцрой.",
        ],
      ],
      [
        "buenos-aires",
        ["Buenos Aires", "Buenos Aires", "Буенос-Айрес"],
        [
          "Explore the cafés and old streets of San Telmo.",
          "Recorre los cafés y calles antiguas de San Telmo.",
          "Досліди кав’ярні й старі вулиці Сан-Тельмо.",
        ],
      ],
      [
        "mendoza",
        ["Mendoza", "Mendoza", "Мендоса"],
        [
          "Explore the plazas before heading toward the foothills.",
          "Recorre las plazas antes de salir hacia el piedemonte.",
          "Прогуляйся площами, перш ніж вирушити до передгір’я.",
        ],
      ],
    ],
    [
      "Try empanadas and a slice of Rogel.",
      "Prueba empanadas y una porción de Rogel.",
      "Скуштуй емпанади й шматок торта Рохель.",
    ],
    [
      "November–March for many Patagonian itineraries.",
      "Noviembre–marzo para muchas rutas patagónicas.",
      "Листопад–березень для багатьох маршрутів Патагонією.",
    ],
    [
      "Keep hiking days flexible around the wind and weather.",
      "Deja los días de senderismo flexibles por el viento.",
      "Плануй походи гнучко з огляду на вітер і погоду.",
    ],
  ),
  destination(
    "south-africa",
    ["South Africa", "Sudáfrica", "Південна Африка"],
    "africa",
    ["coast", "outdoors", "cities"],
    [
      "Ocean views, mountain passes and vineyard valleys.",
      "Océano, pasos de montaña y valles de viñedos.",
      "Краєвиди океану, гірські перевали й долини виноградників.",
    ],
    [
      [
        "cape-town",
        ["Cape Town", "Ciudad del Cabo", "Кейптаун"],
        [
          "Take in Table Mountain from the waterfront and explore the central neighborhoods.",
          "Contempla la Montaña de la Mesa desde el puerto y recorre los barrios céntricos.",
          "Подивись на Столову гору з набережної й досліди центральні квартали.",
        ],
      ],
      [
        "stellenbosch",
        ["Stellenbosch", "Stellenbosch", "Стелленбос"],
        [
          "Explore the streets and foothill vineyards of the Cape Winelands.",
          "Recorre las calles y viñedos del Cabo.",
          "Досліди вулиці й виноградники передгір’я мису.",
        ],
      ],
      [
        "hermanus",
        ["Hermanus", "Hermanus", "Германус"],
        [
          "Follow the cliff path for ocean views.",
          "Sigue el sendero del acantilado para ver el océano.",
          "Пройди стежкою над скелями з видом на океан.",
        ],
      ],
    ],
    [
      "Try Cape Malay curry or bobotie.",
      "Prueba un curry malayo del Cabo o bobotie.",
      "Скуштуй капське малайське карі або боботі.",
    ],
    [
      "February–April for Cape Peninsula outings.",
      "Febrero–abril para excursiones por la península del Cabo.",
      "Лютий–квітень для прогулянок Капським півостровом.",
    ],
    [
      "Check the wind before planning the Table Mountain cableway.",
      "Consulta el viento antes de usar el teleférico.",
      "Перевір вітер перед поїздкою канатною дорогою.",
    ],
  ),
];
