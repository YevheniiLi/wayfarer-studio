import { stops, fieldNotes } from "../features/placeStops";
import { countryPhotos, photoAlbum } from "../features/countryPhotos";
import { stories } from "../content";
import { withTripDetails } from "../travel";
import { useEffect } from "react";

import { places, placeUrl } from "../places";
import { FlightPlanner } from "../components/FlightPlanner";
import { DestinationReviews } from "../components/Reviews";
import { captions, galleryUrl } from "../gallery";
import { localize, regions } from "../data";
import type { Destination } from "../data";
import { Link, usePreferences } from "../state";

import { Artwork, FavoriteButton } from "../components/shared";

import { architecture } from "../features/countryCulture";
import { facts } from "../features/guideFacts";
import { useText } from "../features/ui";
export default function Guide({ destination }: { destination: Destination }) {
  const { language, t } = usePreferences();
  useEffect(() => {
    if (location.hash === "#traveler-reviews")
      document.getElementById("traveler-reviews")?.scrollIntoView();
  }, []);
  const l = useText();
  const info = facts(destination.slug);
  const country = localize(destination.country, language);

  const stay = Math.round(info.rate * 0.5),
    meals = Math.round(info.rate * 0.28),
    transport = Math.round(info.rate * 0.1);
  const source = countryPhotos[destination.slug];
  return (
    <article className="shell inner-page guide">
      <nav className="breadcrumb" aria-label={t("guide")}>
        <Link href="/destinations">{t("destinations")}</Link>
        <span aria-hidden="true">/</span>
        <span>{country}</span>
      </nav>
      <div className="country-front">
        <div className="guide-cover">
          {source ? (
            <Artwork
              image={"atlas-" + destination.slug}
              alt={source.title}
              eager
              sizes="(max-width:760px) 94vw, 54vw"
            />
          ) : destination.slug === "italy" ? (
            <picture>
              <source
                media="(max-width: 720px)"
                srcSet="/images/manarola-mobile.webp"
              />
              <img
                src="/images/manarola-hero.webp"
                width={1800}
                height={600}
                alt={t("artwork") + " · " + t("heroCaption")}
                decoding="async"
                fetchPriority="high"
              />
            </picture>
          ) : (
            <Artwork
              image={destination.images[0]}
              alt={localize(captions[destination.images[0]], language)}
              eager
              sizes="(max-width: 780px) 100vw, 1240px"
            />
          )}
        </div>
        <header className="trip-intro">
          <p className="eyebrow">
            {localize(regions[destination.region], language)} · {t("guide")}
          </p>
          <h1>{country}</h1>
          <p className="trip-summary">
            {localize(destination.summary, language)}
          </p>
          <dl className="trip-facts">
            {[
              [t("season"), localize(destination.season, language)],
              [
                l(
                  "Daily estimate per person",
                  "Estimación diaria por persona",
                  "Орієнтир на день на людину",
                ),
                "€" + info.rate,
              ],
              [l("Currency", "Moneda", "Валюта"), info.currency],
              [t("language"), info.language],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <details className="budget-detail">
            <summary>
              {l(
                "Inside the daily budget",
                "Qué incluye el presupuesto",
                "Що входить у бюджет",
              )}{" "}
              · €{info.rate}
            </summary>
            <dl>
              {[
                [
                  l(
                    "One night’s lodging",
                    "Una noche de alojamiento",
                    "Ночівля",
                  ),
                  stay,
                ],
                [l("Meals", "Comidas", "Харчування"), meals],
                [
                  l(
                    "Local transport",
                    "Transporte urbano",
                    "Міський транспорт",
                  ),
                  transport,
                ],
                [
                  l(
                    "Visits and entry fees",
                    "Visitas y entradas",
                    "Огляд пам’яток",
                  ),
                  info.rate - stay - meals - transport,
                ],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>€{value}</dd>
                </div>
              ))}
            </dl>
            <small>
              {l(
                "Illustrative split for one person. Flights and intercity travel are extra.",
                "Distribución orientativa por persona. Vuelos y viajes entre ciudades se pagan aparte.",
                "Приклад розподілу на одну людину. Переліт і міжміські переїзди оплачуються окремо.",
              )}
            </small>
          </details>
          <div className="trip-actions">
            <Link
              className="button button-primary"
              href={withTripDetails(
                "/planner?destination=" + destination.slug,
                window.location.search,
              )}
            >
              {t("planLabel")}
            </Link>
            <FavoriteButton compact slug={destination.slug} name={country} />
          </div>
        </header>
      </div>
      <div className="country-reading">
        <section>
          <h2>
            {l(
              "Cities & places to explore",
              "Ciudades y lugares que visitar",
              "Міста й місця для подорожі",
            )}
          </h2>
          <div className="highlight-list">
            {places
              .filter((place) => place.destination.slug === destination.slug)
              .map((highlight) => (
                <div key={highlight.name[0]}>
                  <h3>
                    <Link
                      href={withTripDetails(
                        placeUrl(highlight),
                        window.location.search,
                      )}
                    >
                      {localize(highlight.name, language)}
                    </Link>
                  </h3>
                  <div>
                    <p>{localize(highlight.description, language)}</p>
                    {stops[highlight.slug] && (
                      <small className="walk-stops">
                        {l(
                          "Suggested walk",
                          "Paseo sugerido",
                          "Піша прогулянка",
                        )}{" "}
                        · {stops[highlight.slug]}
                      </small>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </section>
        <section className="country-notebook">
          <h2>
            {l("Local character", "El carácter del lugar", "Місцевий колорит")}
          </h2>
          <h3>{l("Architecture", "Arquitectura", "Архітектура")}</h3>
          <p>{localize(architecture[destination.slug], language)}</p>
          <h3>{l("Look closer", "Una mirada de cerca", "Придивись ближче")}</h3>
          <p>
            {fieldNotes[destination.slug]
              ? localize(fieldNotes[destination.slug], language)
              : localize(destination.introduction, language)}
          </p>
          <h3>{t("food")}</h3>
          <p>{localize(destination.food, language)}</p>
          <h3>{t("tip")}</h3>
          <p>{localize(destination.tip, language)}</p>
        </section>
      </div>
      <section className="country-album">
        <header>
          <h2>{t("gallery")}</h2>
          <Link className="text-link" href={galleryUrl(destination.slug)}>
            {t("openGallery")} ↗
          </Link>
        </header>
        <div>
          {photoAlbum(destination)
            .slice(0, 4)
            .map((image) => (
              <Link key={image} href={galleryUrl(destination.slug)}>
                <Artwork
                  image={image}
                  alt={localize(captions[image], language)}
                />
                <span>{localize(captions[image], language)}</span>
              </Link>
            ))}
        </div>
      </section>
      {stories
        .filter((story) => story.guide === destination.slug)
        .map((story) => (
          <section className="guide-story" key={story.slug}>
            <p className="eyebrow">{t("journal")}</p>
            <h2>
              <Link href={"/journal/" + story.slug}>
                {localize(story.title, language)}
              </Link>
            </h2>
            <p>{localize(story.summary, language)}</p>
            <Link className="text-link" href={"/journal/" + story.slug}>
              {t("readStory")} →
            </Link>
          </section>
        ))}
      <section className="country-arrival">
        <details className="flight-fold">
          <summary>{t("flightTitle")}</summary>
          <FlightPlanner country={destination} />
        </details>
      </section>
      <DestinationReviews destination={destination.slug} />
    </article>
  );
}
