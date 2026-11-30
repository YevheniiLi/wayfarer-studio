import { useState } from "react";
import { stories } from "../content";
import type { Story } from "../content";
import { destinations, localize } from "../data";
import type { Localized } from "../data";
import { Link, usePreferences } from "../state";
import { Artwork, PageHeading } from "../components/shared";

import { useText } from "../features/ui";
export function Journal() {
  const { language } = usePreferences();
  const l = useText();
  const [edition, setEdition] = useState(() => Math.floor(Math.random() * stories.length));
  const issueStories = Array.from({ length: Math.min(3, stories.length) }, (_, i) => stories[(edition + i) % stories.length]);
  return (
    <div className="shell inner-page newspaper issue">
      <header className="paper-mast">
        <p>{l("The travel edition", "Edición de viajes", "Видання про подорожі")}</p>
        <h1 id="issue-title" tabIndex={-1}>Wayfarer <em>Journal</em></h1>
      </header>
      {issueStories.map((story, i) => {
        const country = destinations.find(item => item.slug === story.guide);
        const girona = story.slug === "girona-between-the-bridges";
        return (
          <article key={story.slug} className={i === 0 ? "issue-lead" : "issue-dispatch"}>
            <header>
              <p className="eyebrow">{country && localize(country.country, language)} · {localize(story.category, language)}</p>
              <h2>{localize(story.title, language)}</h2>
              <p className="issue-deck">{localize(story.summary, language)}</p>
            </header>
            <figure>
              {story.slug === "a-journey-through-the-alps" || story.guide === "china" ? (
                <img
                  src={story.guide === "china" ? "/images/journal-beijing.jpg" : "/images/alps-story.jpg"}
                  srcSet={story.guide === "china"
                    ? "/images/atlas-china-small.jpg 560w, /images/journal-beijing.jpg 960w"
                    : "/images/alps-story-medium.jpg 720w, /images/alps-story.jpg 1200w"}
                  sizes="(max-width:720px) 92vw, 52vw"
                  width={story.guide === "china" ? 960 : 1200}
                  height={story.guide === "china" ? 640 : 600}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  alt={localize(story.title, language)}
                />
              ) : country && <Artwork image={girona ? "photo-spain-girona" : country.images[0]} alt={localize(story.title, language)} eager={i === 0} sizes="(max-width:720px) 92vw, 52vw" />}
            </figure>
            <div className="issue-copy">{story.paragraphs.map((paragraph, j) => <section key={paragraph[0]}>
              {girona && <h3>{[l("Morning", "Mañana", "Ранок"), l("Midday", "Mediodía", "Опівдні"), l("Evening", "Tarde", "Вечір")][j]}</h3>}
              <p>{localize(paragraph, language)}</p>
            </section>)}</div>
          </article>
        );
      })}
      <div className="issue-next">
        <button className="text-link" onClick={() => {
          setEdition(value => (value + issueStories.length) % stories.length);
          const mast = document.getElementById("issue-title");
          mast?.focus({ preventScroll: true });
          mast?.scrollIntoView({ block: "center" });
        }}>{l("Read another edition", "Leer otra edición", "Читати інший випуск")} →</button>
      </div>
    </div>
  );
}

export function Article({ story }: { story: Story }) {
  const { language, t } = usePreferences();
  const l = useText();
  const girona = story.slug === "girona-between-the-bridges";
  const stops = [l("Morning · Pont de Pedra", "Mañana · Pont de Pedra", "Ранок · Понт-де-Педра"), l("Lunch · Rambla de la Llibertat", "Mediodía · Rambla de la Llibertat", "Обід · Рамбла-де-ла-Льїбертат"), l("Evening · Plaça de la Independència", "Tarde · Plaça de la Independència", "Вечір · Площа Незалежності")];
  const cover = destinations.find((item) => item.slug === story.guide);
  return (
    <article className="shell inner-page editorial paper-article">
      <Link className="text-link" href="/journal">
        {t("journal")}
      </Link>
      <PageHeading
        label={localize(story.category, language)}
        title={localize(story.title, language)}
        description={localize(story.summary, language)}
      />
      {story.slug === "a-journey-through-the-alps" ? (
        <img
          className="article-cover"
          src="/images/alps-story.jpg"
          alt={localize(story.title, language)}
        />
      ) : (
        cover && (
          <Artwork
            image={
              story.slug === "girona-between-the-bridges"
                ? "photo-spain-girona"
                : cover.images[0]
            }
            alt={t("artwork") + " · " + localize(cover.place, language)}
            eager
            className="article-cover"
          />
        )
      )}
      {story.slug === "a-slower-riviera" && <video controls playsInline preload="none" className="article-cover" poster="/images/manarola-hero.webp" src="/media/wayfarer.mp4" />}
      <div className="reading-column">
        <p className="eyebrow">
          Wayfarer Journal · {cover && localize(cover.country, language)}
        </p>
        {story.paragraphs.map((paragraph, i) => (
          <section key={paragraph[0]}>{girona && <h2>{stops[i]}</h2>}<p>{localize(paragraph, language)}</p></section>
        ))}
        <Link
          className="button button-primary"
          href={"/destinations/" + story.guide}
        >
          {t("guide")}
        </Link>
      </div>
    </article>
  );
}

const pages = {
  privacy: [
    [
      "Demo profiles, reviews and trip requests stay in the current browser. With social sign-in enabled, the configured account service stores your profile and trip requests. Posting a review shares its text, rating and display name publicly.",
      "Los perfiles, opiniones y solicitudes de prueba se guardan en el navegador. Con el acceso social habilitado, el servicio de cuentas guarda el perfil y las solicitudes. Al publicar una opinión se comparten el texto, la valoración y el nombre visible.",
      "Демопрофілі, відгуки й заявки зберігаються в браузері. Якщо ввімкнено вхід через соцмережі, сервіс облікових записів зберігає профіль і заявки. Опублікований відгук показує текст, оцінку й ім’я профілю публічно.",
    ],
    [
      "Wayfarer stores your language, saved destinations and demo newsletter entries in this browser. Clearing this site’s browser data removes those entries.",
      "Wayfarer guarda el idioma, los favoritos y las entradas del boletín de prueba en este navegador. Puedes borrarlos eliminando los datos de este sitio.",
      "Wayfarer зберігає мову, обране й записи деморозсилки в цьому браузері. Щоб видалити ці записи, очисти дані сайту в браузері.",
    ],
    [
      "GitHub and OpenStreetMap open separately and apply their own privacy policies.",
      "GitHub y OpenStreetMap se abren por separado y aplican sus propias políticas de privacidad.",
      "GitHub і OpenStreetMap відкриваються окремо й застосовують власні правила конфіденційності.",
    ],
  ],
  terms: [
    [
      "Use these guides as trip inspiration. Verify opening hours, seasonal conditions and transport directly with local operators before traveling.",
      "Usa estas guías para inspirarte. Confirma horarios, condiciones de temporada y transporte con los operadores locales antes de viajar.",
      "Використовуй ці путівники для натхнення. Перед поїздкою перевір розклад, сезонні умови й транспорт у місцевих операторів.",
    ],
  ],
  contact: [
    [
      "For project feedback, find Yevhenii Lymarenko on GitHub.",
      "Para enviar comentarios sobre el proyecto, encuentra a Yevhenii Lymarenko en GitHub.",
      "Щоб поділитися відгуком про проєкт, знайди Євгенія Лимаренка на GitHub.",
    ],
  ],
} satisfies Record<string, Localized[]>;

export type InfoPageName = keyof typeof pages | "about";
export function InfoPage({ name }: { name: InfoPageName }) {
  const { language, t } = usePreferences();
  const l = useText();
  if (name === "about") return (
    <article className="shell author-sheet">
      <figure><img src="/images/yevhenii-profile.jpg" alt="Yevhenii Lymarenko" /><figcaption>Yevhenii Lymarenko<small>Frontend Developer · Girona</small></figcaption></figure>
      <div className="writing-paper">
      <header><p className="eyebrow">{l("Girona, Catalonia", "Girona, Cataluña", "Жирона, Каталонія")}</p>
        <h1>{l("A letter from Girona", "Una carta desde Girona", "Лист із Жирони")}</h1></header>
      <p className="letter-opening">{l("Hello, I’m Yevhenii. I’m from Zaporizhzhia, Ukraine. These days I live in Girona and build websites. Wayfarer began with a question I ask when I arrive somewhere new. If I have just one day here, where should I start?", "Hola, soy Yevhenii. Soy de Zaporiyia, en Ucrania. Hoy vivo en Girona y desarrollo sitios web. Wayfarer nació de una pregunta que me hago al llegar a una ciudad. Si solo tengo un día aquí, ¿por dónde empiezo?", "Привіт, я Женя. Я із Запоріжжя, зараз живу в Жироні й розробляю сайти. Ідея Wayfarer почалася із запитання, яке я ставлю собі в незнайомому місті. Якщо в мене тут лише день, з чого почати?")}</p>

      <div className="letter-body">
        <p>{l(
          "I studied engineering in Zaporizhzhia and worked with Angular and TypeScript at Lentii. Today I build interfaces in React. For Wayfarer I put those skills into something I’d carry on a trip: a city guide you can save and a walking route you can follow straight from the station.",
          "Estudié ingeniería en Zaporiyia y trabajé con Angular y TypeScript en Lentii. Hoy desarrollo interfaces con React. En Wayfarer quise darle a esa experiencia un uso muy concreto: una guía que puedas guardar y una ruta a pie que puedas seguir nada más salir de la estación.",
          "Я вивчав інженерію в Запоріжжі й працював з Angular та TypeScript у Lentii. Зараз створюю інтерфейси на React. У Wayfarer мені хотілося зробити щось корисне в дорозі: путівник, який можна зберегти, і піший маршрут, який можна почати просто від вокзалу."
        )}</p>
        <p>{l("I hope one day you’ll open Wayfarer just like that, already on your way.", "Ojalá algún día abras Wayfarer así, ya en camino.", "Буду радий, якщо одного дня ти відкриєш Wayfarer саме так — уже в дорозі.")}</p>
      </div>
      <div className="letter-closing"><span className="letter-sign" lang="ru">Yevhenii</span>
        <a className="text-link" href="https://github.com/YevheniiLi">{l("My projects on GitHub", "Mis proyectos en GitHub", "Мої проєкти на GitHub")} ↗</a>
      </div>
      </div>
    </article>
  );
  return (
    <div className="shell inner-page">
      <PageHeading title={t(name)} />
      <div className="reading-column reading-start">
        {pages[name].map((paragraph) => (
          <p key={paragraph[0]}>{localize(paragraph, language)}</p>
        ))}
        {(name === "contact") && (
          <a
            className="button button-primary"
            href="https://github.com/YevheniiLi"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        )}
      </div>
    </div>
  );
}
