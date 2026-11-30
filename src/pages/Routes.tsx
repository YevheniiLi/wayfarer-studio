import { Artwork, PageHeading } from "../components/shared";
import { localize } from "../data";
import { itineraryUrl, itineraries, sightUrl, sights } from "../itineraries";
import type { Itinerary } from "../itineraries";
import { placeUrl } from "../places";
import { captions, galleryUrl } from "../gallery";
import { Link, usePreferences } from "../state";

export function RouteList() {
  const { language, t } = usePreferences();
  return (
    <div className="shell inner-page">
      <PageHeading title={t("routeIndex")} description={t("routeIntro")} />
      <div className="route-index-list">
        {itineraries.map((route) => (
          <article className="route-preview" key={route.slug}>
            <Link
              href={itineraryUrl(route.slug)}
              tabIndex={-1}
              aria-hidden="true"
            >
              <Artwork image={route.photo} alt="" />
            </Link>
            <div>
              <p className="eyebrow">
                {localize(route.stops[0].destination.country, language)}
              </p>
              <h2>
                <Link href={itineraryUrl(route.slug)}>
                  {localize(route.title, language)}
                </Link>
              </h2>
              <p>{localize(route.description, language)}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function RouteDetail({ route }: { route: Itinerary }) {
  const { language, t } = usePreferences();
  const start = route.stops[0];
  return (
    <article className="shell inner-page">
      <nav className="breadcrumb" aria-label={t("routeIndex")}>
        <Link href="/routes">{t("routeIndex")}</Link>
        <span>/</span>
        <span>{localize(start.destination.country, language)}</span>
      </nav>
      <PageHeading
        title={localize(route.title, language)}
        description={localize(route.description, language)}
      />
      <figure className="editorial-photo">
        <Artwork
          image={route.photo}
          alt={localize(captions[route.photo], language)}
          eager
          sizes="100vw"
        />
        <figcaption>{localize(captions[route.photo], language)}</figcaption>
      </figure>
      <section className="timeline-section" aria-labelledby="stops-heading">
        <h2 id="stops-heading">{t("routeStops")}</h2>
        <ol className="route-stops">
          {route.stops.map((stop) => (
            <li key={placeUrl(stop)}>
              <h3>
                <Link href={placeUrl(stop)}>
                  {localize(stop.name, language)}
                </Link>
              </h3>
              <p>{localize(stop.description, language)}</p>
            </li>
          ))}
        </ol>
        <Link
          className="button button-primary"
          href={
            "/plan?destination=" +
            start.destination.slug +
            "&place=" +
            start.slug
          }
        >
          {t("trip")}
        </Link>
      </section>
    </article>
  );
}

export function Sights() {
  const { language, t } = usePreferences();
  return (
    <div className="shell inner-page">
      <PageHeading title={t("sightIndex")} description={t("sightIntro")} />
      <div className="gallery-collection">
        {sights.map(({ place, photo }) => (
          <Link
            className="gallery-tile"
            key={place.slug}
            href={sightUrl(place.slug)}
          >
            <Artwork image={photo} alt="" />
            <div className="gallery-tile-caption">
              <div>
                <h2>{localize(place.name, language)}</h2>
                <p>{localize(place.destination.country, language)}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function SightDetail({ sight }: { sight: (typeof sights)[number] }) {
  const { language, t } = usePreferences();
  const { place, photo } = sight;
  return (
    <article className="shell inner-page">
      <nav className="breadcrumb" aria-label={t("sightIndex")}>
        <Link href="/sights">{t("sightIndex")}</Link>
        <span>/</span>
        <span>{localize(place.destination.country, language)}</span>
      </nav>
      <PageHeading
        title={localize(place.name, language)}
        description={localize(place.description, language)}
      />
      <figure className="editorial-photo">
        <Artwork
          image={photo}
          alt={localize(captions[photo], language)}
          eager
          sizes="100vw"
        />
        <figcaption>{localize(captions[photo], language)}</figcaption>
      </figure>
      <div className="city-actions">
        <Link className="button button-primary" href={placeUrl(place)}>
          {t("visitGuide")}
        </Link>
        <Link className="text-link" href={galleryUrl(place.destination.slug)}>
          {t("gallery")}
        </Link>
      </div>
    </article>
  );
}
