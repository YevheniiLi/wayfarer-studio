import { withTripDetails } from "../travel";
import { Children, isValidElement, useEffect, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { places, placeUrl } from "../places";
import type { Destination } from "../data";
import { categories, destinations, localize, regions } from "../data";
import {
  Artwork,
  DestinationCard,
  FavoriteButton,
  EmptyState,
  PageHeading,
} from "../components/shared";
import { Link, navigate, useLocation, usePreferences } from "../state";
import {
  destinationUrl,
  filterDestinations,
  normalize,
  readFilters,
} from "../travel";
import type { Filters } from "../travel";
import { experiences } from "../data";

import { useText } from "../features/ui";
import { mapUrl } from "../features/guideFacts";
import { Choice, dailyRates } from "../features/Choice";
export function Catalog() {
  const { language, t } = usePreferences();
  const l = useText();
  const [view, setView] = useState("gallery");
  const [pin, setPin] = useState("");
  const path = useLocation();
  const filters = readFilters(path.split("?")[1] ?? "");
  const [query, setQuery] = useState(filters.q);
  useEffect(() => {
    setQuery(filters.q);
  }, [filters.q]);
  const visibleFilters = { ...filters, q: query };
  const results = filterDestinations(visibleFilters, language);
  const mapped = results.find((d) => d.slug === pin) ?? results[0];
  const terms = normalize(query).trim().split(/\s+/u).filter(Boolean);
  const matchedPlaces = terms.length
    ? places.filter(
        (place) =>
          results.includes(place.destination) &&
          terms.every((term) =>
            normalize(
              [...place.name, ...place.destination.country].join(" "),
            ).includes(term),
          ),
      )
    : [];
  const update = (change: Partial<Filters>) =>
    navigate(destinationUrl({ ...visibleFilters, ...change }), {
      replace: true,
    });
  const localizedCount = new Intl.NumberFormat(language).format(results.length);
  const resultLabel = {
    en: results.length === 1 ? "destination" : "destinations",
    es: results.length === 1 ? "destino" : "destinos",
    uk:
      new Intl.PluralRules("uk").select(results.length) === "one"
        ? "напрямок"
        : new Intl.PluralRules("uk").select(results.length) === "few"
          ? "напрямки"
          : "напрямків",
  }[language];
  function reset() {
    setQuery("");
    navigate("/destinations", { replace: true });
  }

  return (
    <div className="shell inner-page">
      <PageHeading title={t("destinations")} description={t("catalogText")} />
      <div className="atlas-browse-links">
        <Link className="text-link" href="/cities">
          {t("cities")}
        </Link>
        <Link className="text-link" href="/galleries">
          {t("galleries")}
        </Link>
      </div>
      <form
        className="catalog-filters"
        onSubmit={(event) => {
          event.preventDefault();
          update({});
        }}
      >
        <div className="filter-search">
          <label htmlFor="catalog-search" className="visually-hidden">
            {t("findPlace")}
          </label>
          <span className="atlas-search">
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onBlur={() => {
                if (query.trim() !== filters.q) update({});
              }}
              placeholder={t("searchHint")}
            />
            <button
              type="submit"
              aria-label={t("search")}
              className="atlas-search-submit"
            >
              <Search size={20} aria-hidden="true" />
            </button>
          </span>
        </div>
        <SelectField
          label={t("filterRegion")}
          value={filters.region}
          onChange={(value) => update({ region: value as Filters["region"] })}
        >
          <option value="">{t("allRegions")}</option>
          {Object.entries(regions).map(([key, value]) => (
            <option value={key} key={key}>
              {localize(value, language)}
            </option>
          ))}
        </SelectField>
        <SelectField
          label={t("filterCategory")}
          value={filters.category}
          onChange={(value) =>
            update({ category: value as Filters["category"] })
          }
        >
          <option value="">{t("allExperiences")}</option>
          {Object.entries(categories).map(([key, value]) => (
            <option value={key} key={key}>
              {localize(value, language)}
            </option>
          ))}
        </SelectField>
        <SelectField
          label={l(
            "Daily group budget",
            "Presupuesto diario del grupo",
            "Бюджет групи на день",
          )}
          value={filters.budget ?? ""}
          onChange={(budget) => update({ budget })}
        >
          <option value="">—</option>
          {dailyRates.map((n) => (
            <option key={n} value={n}>
              ≤ €{(n * Number(filters.travelers || 1)).toLocaleString()}
            </option>
          ))}
        </SelectField>
        <SelectField
          label={t("sort")}
          value={filters.sort}
          onChange={(value) => update({ sort: value as Filters["sort"] })}
        >
          <option value="featured">{t("featuredSort")}</option>
          <option value="asc">{t("alphabetical")}</option>
          <option value="desc">{t("reverse")}</option>
        </SelectField>
      </form>
      <div className="results-summary">
        <p aria-live="polite">
          {localizedCount} {resultLabel}
        </p>
        {destinationUrl(visibleFilters) !== "/destinations" && (
          <button className="text-link" onClick={reset}>
            {t("reset")}
          </button>
        )}
      </div>
      {matchedPlaces.length > 0 && (
        <section className="catalog-place-results">
          <h2>{t("cities")}</h2>
          <ul className="place-index">
            {matchedPlaces.map((place) => (
              <li key={placeUrl(place)}>
                <Link
                  href={withTripDetails(
                    placeUrl(place),
                    window.location.search,
                  )}
                >
                  <strong>{localize(place.name, language)}</strong>
                  <span>{localize(place.destination.country, language)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className="studio-tabs" aria-label={t("destinations")}>
        {[
          ["list", t("countryList")],
          ["gallery", t("gallery")],
          ["map", t("map")],
        ].map(([id, title]) => (
          <button
            className="button button-outline"
            key={id}
            aria-pressed={view === id}
            onClick={() => setView(id)}
          >
            {title}
          </button>
        ))}
      </div>
      {results.length > 0 && (filters.date || filters.travelers) && (
        <p>
          <Link
            className="text-link"
            href={
              "/planner?" +
              new URLSearchParams({
                destination: mapped.slug,
                date: filters.date ?? "",
                travelers: filters.travelers ?? "1",
                budget: filters.budget ?? "",
              })
            }
          >
            {t("planLabel")} · {localize(mapped.country, language)}{" "}
            {filters.date}
          </Link>
        </p>
      )}
      {results.length && view === "map" ? (
        <section className="guide-section">
          <SelectField
            label={t("country")}
            value={mapped.slug}
            onChange={setPin}
          >
            {results.map((d) => (
              <option key={d.slug} value={d.slug}>
                {localize(d.country, language)}
              </option>
            ))}
          </SelectField>
          <iframe
            className="studio-map"
            title={localize(mapped.country, language)}
            loading="lazy"
            src={mapUrl(mapped.slug)}
          />
          <Link
            className="text-link"
            href={withTripDetails(
              "/destinations/" + mapped.slug,
              window.location.search,
            )}
          >
            {t("visitGuide")} · {localize(mapped.country, language)}
          </Link>
        </section>
      ) : results.length && view === "gallery" ? (
        <div className="destination-grid">
          {results.map((d) => (
            <DestinationCard
              key={d.slug}
              destination={d}
              href={withTripDetails(
                "/destinations/" + d.slug,
                window.location.search,
              )}
            />
          ))}
        </div>
      ) : results.length ? (
        <section
          className="country-directory"
          aria-labelledby="country-list-title"
        >
          <h2 id="country-list-title">{t("countryList")}</h2>
          <table>
            <thead>
              <tr>
                <th scope="col">{t("countryList")}</th>
                <th scope="col">{t("filterRegion")}</th>
                <th scope="col">{t("highlights")}</th>
              </tr>
            </thead>
            <tbody>
              {results.map((destination) => (
                <CountryRow key={destination.slug} destination={destination} />
              ))}
            </tbody>
          </table>
        </section>
      ) : (
        <EmptyState text={t("noResults")}>
          <button className="button button-outline" onClick={reset}>
            {t("reset")}
          </button>
        </EmptyState>
      )}
    </div>
  );
}

function CountryRow({ destination }: { destination: Destination }) {
  const { language } = usePreferences();
  const country = localize(destination.country, language);
  const cities = places
    .filter((place) => place.destination === destination)
    .slice(0, 2);
  return (
    <tr>
      <th scope="row">
        <div className="country-row-name">
          <Link
            className="country-row-link"
            href={withTripDetails(
              "/destinations/" + destination.slug,
              window.location.search,
            )}
          >
            <Artwork image={destination.images[0]} alt="" sizes="96px" />
            <span>{country}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <FavoriteButton slug={destination.slug} name={country} compact />
        </div>
      </th>
      <td>{localize(regions[destination.region], language)}</td>
      <td>
        <ul>
          {cities.map((city) => (
            <li key={placeUrl(city)}>
              <Link
                href={withTripDetails(placeUrl(city), window.location.search)}
              >
                {localize(city.name, language)}
              </Link>
            </li>
          ))}
        </ul>
      </td>
    </tr>
  );
}

function SelectField({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  const options = Children.toArray(children).flatMap((o) =>
    isValidElement<{ value: string; children: React.ReactNode }>(o)
      ? [
          {
            value: String(o.props.value),
            text: Children.toArray(o.props.children).join(""),
          },
        ]
      : [],
  );
  return (
    <div className="catalog-choice">
      <span>{label}</span>
      <Choice
        title={label}
        value={value}
        options={options}
        onChange={onChange}
      />
    </div>
  );
}

export function Favorites() {
  const { favorites, t, language } = usePreferences();
  const saved = destinations.filter((destination) =>
    favorites.includes(destination.slug),
  );
  return (
    <div className="shell inner-page">
      <PageHeading title={t("favorites")} description={t("favoritesText")} />
      {places
        .filter((p) => favorites.includes(placeUrl(p)))
        .map((p) => (
          <div className="city-actions" key={placeUrl(p)}>
            <Link className="text-link" href={placeUrl(p)}>
              {localize(p.name, language)} ·{" "}
              {localize(p.destination.country, language)}
            </Link>
            <FavoriteButton
              slug={placeUrl(p)}
              name={localize(p.name, language)}
              compact
            />
          </div>
        ))}
      {saved.length || places.some((p) => favorites.includes(placeUrl(p))) ? (
        <div className="destination-grid">
          {saved.map((destination) => (
            <DestinationCard key={destination.slug} destination={destination} />
          ))}
        </div>
      ) : (
        <EmptyState text={t("noFavorites")}>
          <Link className="button button-primary" href="/destinations">
            {t("explore")}
          </Link>
        </EmptyState>
      )}
    </div>
  );
}

const dayStops = {
  cities: [
    "Carrer de la Força · Catedral de Girona",
    "Rambla de la Llibertat · Pont de les Peixateries Velles",
    "Plaça de la Independència",
  ],
  outdoors: [
    "Banff · Bow River Trail",
    "Bow Falls · Surprise Corner",
    "Banff Avenue",
  ],
  coast: ["Oia · Panagia Platsani", "Ammoudi Bay", "Oia · Kastro"],
  culture: [
    "Marrakech · Bahia Palace",
    "Medina · Souk Semmarine",
    "Jemaa el-Fnaa",
  ],
  adventure: [
    "Reykjavík · Hallgrímskirkja",
    "Skólavörðustígur · Old Harbour",
    "Harpa · Sun Voyager",
  ],
  romance: [
    "Manarola · Via Discovolo",
    "Monterosso · Fegina",
    "Monterosso · Piazza Garibaldi",
  ],
  hidden: [
    "Kyoto · Yasaka-jinja",
    "Maruyama Park · Chion-in",
    "Gion · Shirakawa",
  ],
};
export function Experiences() {
  const { language, t } = usePreferences();
  const l = useText();
  const [selected, setSelected] = useState<keyof typeof experiences>("cities");
  const experience = experiences[selected];
  const destination = destinations.find(
    (d) => d.slug === experience.destination,
  )!;
  const spotlight = ["france", "china", "united-states"];
  const matches = [...new Set([...spotlight, ...destinations.map(d => d.slug)])]
    .flatMap(slug => places.filter(p => p.destination.slug === slug && p.destination.categories.includes(selected)).slice(0, 1));
  return (
    <div className="shell inner-page activity-page">
      <PageHeading
        title={t("experiencesTitle")}
        description={t("experiencesText")}
      />
      <div className="experience-spread">
        <div className="activity-menu" aria-label={t("experiences")}>
          {Object.keys(experiences).map((k) => {
            const key = k as keyof typeof experiences;
            return (
              <button
                key={key}
                aria-pressed={selected === key}
                onClick={() => setSelected(key)}
              >
                {localize(categories[key], language)}
              </button>
            );
          })}
        </div>
        <section className="activity-feature">
          <Artwork
            image={
              selected === "cities"
                ? "photo-spain-girona"
                : destination.images[0]
            }
            eager
            alt={localize(destination.place, language)}
          />
          <div>
            <p className="eyebrow">
              {localize(categories[selected], language)}
            </p>
            <h2>
              {selected === "cities"
                ? l("A day in Girona", "Un día en Girona", "День у Жироні")
                : localize(destination.place, language)}
            </h2>
            <p>{localize(experience.description, language)}</p>
            <ol className="day-notes">
              {dayStops[selected].map((stop, i) => (
                <li key={stop}>
                  <strong>
                    {
                      [
                        l("Morning", "Mañana", "Ранок"),
                        l("Afternoon", "Tarde", "День"),
                        l("Evening", "Noche", "Вечір"),
                      ][i]
                    }
                  </strong>
                  <span>{stop}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
      <section className="experience-places">
        <h2>{l("Where to go", "Dónde ir", "Куди поїхати")}</h2>
        <div className="place-notes">
          {matches.slice(0, 6).map(place => (
            <Link key={placeUrl(place)} href={placeUrl(place)} className="place-note-link">
              <Artwork image={place.destination.images[0]} alt="" sizes="(max-width: 700px) 36vw, 220px" />
              <div>
                <p className="eyebrow">{localize(place.destination.country, language)}</p>
                <h3>{localize(place.name, language)} <span aria-hidden="true">→</span></h3>
                <p>{localize(place.description, language)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
