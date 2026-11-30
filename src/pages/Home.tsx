import { useEffect, useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { destinations, localize } from "../data";
import { Artwork } from "../components/shared";
import { AuthorPostcard } from "../components/AuthorPostcard";
import { Link, usePreferences } from "../state";
import SearchBar from "../features/SearchBar";
import { useText } from "../features/ui";

import { useRotation, RotationControl } from "../features/Rotation";
const slides = [
  { slug: "italy", image: "positano-cover.jpg", label: "Positano · Italia" },
  { slug: "norway", image: "lofoten-2100.webp", label: "Reine · Lofoten" },
  {
    slug: "switzerland",
    image: "alps-story.jpg",
    label: "Alpes · Suisse",
  },
  { slug: "china", image: "atlas-china.jpg", label: "Beijing · China" },
  { slug: "united-states", image: "atlas-united-states.jpg", label: "United States" },
  { slug: "greece", image: "atlas-greece.jpg", label: "Ελλάδα · Greece" },
  { slug: "japan", image: "atlas-japan.jpg", label: "日本 · Japan" },
  { slug: "portugal", image: "atlas-portugal.jpg", label: "Portugal" },
  { slug: "morocco", image: "atlas-morocco.jpg", label: "المغرب · Morocco" },
  { slug: "iceland", image: "atlas-iceland.jpg", label: "Ísland · Iceland" },
];
export default function Home() {
  const { language, t } = usePreferences();
  const l = useText();

  const [firstLoaded, setFirstLoaded] = useState(false);
  const [warmNext, setWarmNext] = useState(false);
  const rotation = useRotation(slides.length, 8000, !firstLoaded);
  useEffect(() => {
    if (!firstLoaded) return;
    const timer = window.setTimeout(() => setWarmNext(true), 3500);
    return () => window.clearTimeout(timer);
  }, [firstLoaded]);
  const { index, setIndex } = rotation;
  const slide = slides[index];
  return (
    <>
      <section className="studio-hero">
        <div className="hero-frames">
          {slides.map((frame, i) => (i === index || (warmNext && !rotation.paused && i === (index + 1) % slides.length) || (firstLoaded && index !== 0 && i === index - 1)) && (
            <picture
              key={frame.image}
              aria-hidden={i !== index}
              className={i === index ? "active" : ""}
            >
              <source media="(max-width:650px)" srcSet={"/images/hero-" + frame.slug + "-mobile.jpg"} />
              <img
                src={"/images/hero-" + frame.slug + "-wide.jpg"}
                onLoad={() => { if (!firstLoaded) setFirstLoaded(true); }}
                alt={frame.label}
                fetchPriority={i === index ? "high" : "low"}
              />
            </picture>
          ))}
        </div>
        <div className="shell cover-copy">
          <div className="cover-text">
            <p className="eyebrow">
              {l("Travel journal", "Diario de viaje", "Журнал подорожей")} ·{" "}
              {destinations.length} {l("countries", "países", "країни")}
            </p>
            <h1>
              {l(
                "Beyond Ordinary Destinations",
                "Más allá de lo habitual",
                "За межами звичних напрямків",
              )}
            </h1>
            <p>
              {l(
                "Unique places, authentic experiences and stories from around the world.",
                "Lugares únicos, experiencias auténticas e historias de todo el mundo.",
                "Унікальні місця, справжні враження та історії з усього світу.",
              )}
            </p>
          </div>
        </div>
        <div className="slide-controls">
          <button
            aria-label={l(
              "Previous destination",
              "Destino anterior",
              "Попередній напрямок",
            )}
            onClick={() => setIndex((index + slides.length - 1) % slides.length)}
          >
            <ArrowLeft />
          </button>
          <RotationControl {...rotation} />
          <Link href={"/destinations/" + slide.slug}>{slide.label}</Link>
          <button
            aria-label={l(
              "Next destination",
              "Siguiente destino",
              "Наступний напрямок",
            )}
            onClick={() => setIndex((index + 1) % slides.length)}
          >
            <ArrowRight />
          </button>
        </div>
      </section>
      <SearchBar />
      <section className="shell studio-section">
        <div className="studio-heading">
          <div>
            <p className="eyebrow">
              {l(
                "Popular destinations",
                "Destinos populares",
                "Популярні напрямки",
              )}
            </p>
            <h2>
              {l(
                "Discover New Horizons",
                "Descubre nuevos horizontes",
                "Відкрий нові горизонти",
              )}
            </h2>
          </div>
          <Link className="text-link" href="/destinations">
            {t("allDestinations")} ↗
          </Link>
        </div>
        <div className="horizon-grid">
          {["italy", "greece", "china", "united-states", "japan", "morocco"].map((slug) => {
            const d = destinations.find((i) => i.slug === slug)!;
            return (
              <Link href={"/destinations/" + slug} key={slug}>
                <Artwork
                  image={d.images[0]}
                  alt=""
                  sizes="(max-width: 480px) 91vw, (max-width: 850px) 45vw, 30vw"
                />
                <span>{localize(d.country, language)}</span>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="shell lead-story">
        <img
          loading="lazy"
          src="/images/alps-story.jpg"
          width="1000"
          height="540"
          alt={l(
            "Hiker above an alpine lake",
            "Senderista sobre un lago alpino",
            "Мандрівник над альпійським озером",
          )}
        />
        <div>
          <p className="eyebrow">{t("journal")}</p>
          <h2>
            {l(
              "A Journey Through the Alps",
              "Un viaje por los Alpes",
              "Подорож Альпами",
            )}
          </h2>
          <p>
            {l(
              "Hiking, mountain lakes and the freedom of the open trail.",
              "Senderos, lagos de montaña y la libertad de caminar sin prisa.",
              "Гірські стежки, озера та свобода мандрівки.",
            )}
          </p>
          <Link
            href="/journal/a-journey-through-the-alps"
            className="button button-outline"
          >
            {t("readStory")} <ArrowRight size={15} />
          </Link>
        </div>
      </section>
      <AuthorPostcard />
    </>
  );
}
