import { withTripDetails } from "../travel";
import { useState } from "react";
import { Search } from "lucide-react";
import { FlightPlanner } from "../components/FlightPlanner";
import { Artwork, FavoriteButton, PageHeading } from "../components/shared";
import { captions, galleryUrl } from "../gallery";
import { localize } from "../data";
import { places, placeUrl } from "../places";
import type { Place } from "../places";
import { Link, usePreferences } from "../state";
import { normalize } from "../travel";

import { useText } from "../features/ui";
export function Cities() {
  const { language, t } = usePreferences();
  const [query, setQuery] = useState("");
  const term = normalize(query).trim();
  const matched = places.filter((place) =>
    normalize([...place.name, ...place.destination.country].join(" ")).includes(
      term,
    ),
  );
  const sorted = [...matched].sort((a, b) =>
    localize(a.name, language).localeCompare(
      localize(b.name, language),
      language,
    ),
  );

  return (
    <div className="shell inner-page">
      <PageHeading title={t("cities")} description={t("citiesIntro")} />
      <label className="atlas-search city-search">
        <input
          type="search"
          aria-label={t("findPlace")}
          placeholder={t("findPlace")}
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
        />
        <Search aria-hidden="true" />
      </label>
      <p className="results-summary" aria-live="polite">
        {sorted.length} · {t("cities")}
      </p>
      {sorted.length === 0 ? (
        <p>{t("noResults")}</p>
      ) : (
        <ul className="place-index">
          {sorted.map((place) => (
            <li key={placeUrl(place)}>
              <Link
                href={withTripDetails(placeUrl(place), window.location.search)}
              >
                <strong>{localize(place.name, language)}</strong>
                <span>{localize(place.destination.country, language)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function CityDetail({ place }: { place: Place }) {
  const { language, t } = usePreferences();
  const l = useText();
  const country = place.destination;
  const photo =
    country.images.find((image) =>
      captions[image]?.some((name) =>
        name.toLowerCase().includes(place.name[0].toLowerCase()),
      ),
    ) ?? country.images[0];
  const related = places.filter(
    (item) => item.destination === country && item.slug !== place.slug,
  );
  const name = localize(place.name, language);
  return (
    <article className="shell inner-page">
      <nav className="breadcrumb" aria-label={t("cities")}>
        <Link href="/cities">{t("cities")}</Link>
        <span aria-hidden="true">/</span>
        <Link href={"/destinations/" + country.slug}>
          {localize(country.country, language)}
        </Link>
      </nav>
      <PageHeading
        title={name}
        description={country.slug === "france" && place.slug === "paris" ? l("Start beside Notre-Dame on Île de la Cité. Cross Pont Saint-Louis to Île Saint-Louis, then Pont Marie to the right bank. Walk to Place des Vosges for lunch under the arcades and finish on Rue de Sévigné at the Musée Carnavalet.", "Empieza junto a Notre-Dame. Cruza el puente Saint-Louis hasta la isla de San Luis y el puente Marie hasta la orilla derecha. Come bajo los soportales de la place des Vosges y termina en la rue de Sévigné, junto al Museo Carnavalet.", "Від Нотр-Даму перейди мостом Сен-Луї на однойменний острів, а мостом Марі — на правий берег. Пообідай під аркадами площі Вогезів і заверши прогулянку на вулиці Севіньє біля музею Карнавале.") : localize(place.description, language)}
      />
      <div className="city-actions">
        <Link
          className="button button-primary"
          href={withTripDetails(
            "/planner?destination=" + country.slug + "&place=" + place.slug,
            window.location.search,
          )}
        >
          {t("planLabel")}
        </Link>
        <Link className="button button-outline" href={galleryUrl(country.slug)}>
          {t("openGallery")}
        </Link>
        <FavoriteButton slug={placeUrl(place)} name={name} />
        <a
          className="text-link"
          href={
            "https://www.openstreetmap.org/search?query=" +
            encodeURIComponent(place.name[0] + ", " + country.country[0])
          }
          target="_blank"
          rel="noreferrer"
        >
          {t("map")}
        </a>
      </div>
      <figure className="city-photo">
        <Artwork
          image={photo}
          alt={localize(captions[photo], language)}
          eager
          sizes="(max-width: 800px) 100vw, 1240px"
        />
        <figcaption>{localize(captions[photo], language)}</figcaption>
      </figure>
      <section className="guide-section city-country">
        <h2>{localize(country.country, language)}</h2>
        <p>{localize(country.season, language)}</p>
        <Link className="text-link" href={"/destinations/" + country.slug}>
          {t("visitGuide")}
        </Link>
      </section>
      <section className="guide-section">
        <h2>
          {l("Around", "Por", "Навколо")} {name}
        </h2>
        <p>{localize(country.food, language)}</p>
        <div className="studio-tabs">
          {[
            ["restaurants", l("Where to eat", "Dónde comer", "Де поїсти")],
            ["hotels", l("Where to stay", "Alojamiento", "Де зупинитись")],
            [
              "public transport",
              l("Local transport", "Transporte local", "Місцевий транспорт"),
            ],
          ].map(([q, label]) => (
            <a
              className="text-link"
              key={q}
              href={
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(
                  q + " " + place.name[0] + ", " + country.country[0],
                )
              }
              target="_blank"
              rel="noreferrer"
            >
              {label} ↗
            </a>
          ))}
        </div>
      </section>
      <FlightPlanner country={country} place={place} />
      <section className="guide-section">
        <h2>{t("related")}</h2>
        <ul className="place-index">
          {related.map((item) => (
            <li key={item.slug}>
              <Link href={placeUrl(item)}>
                <strong>{localize(item.name, language)}</strong>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
