import { ArrowUpRight } from "lucide-react";
import { destinations, localize } from "../data";
import { places, placeUrl } from "../places";
import { Link, usePreferences } from "../state";
import { normalize } from "../travel";

export function PlaceSuggestions({ query }: { query: string }) {
  const { language, t } = usePreferences();
  const terms = normalize(query.trim()).split(/\s+/u).filter(Boolean);
  if (!terms.length) return null;
  const matches = (names: readonly string[]) => {
    const haystack = normalize(names.join(" "));
    return terms.every((term) => haystack.includes(term));
  };
  const countries = destinations
    .filter((country) => matches(country.country))
    .slice(0, 3);
  const cities = places
    .filter((place) => matches([...place.name, ...place.destination.country]))
    .slice(0, 5);
  return (
    <div className="place-suggestions">
      {countries.length === 0 && cities.length === 0 && (
        <p role="status">{t("noResults")}</p>
      )}
      {countries.length > 0 && (
        <section aria-label={t("countryList")}>
          <h3>{t("countryList")}</h3>
          {countries.map((country) => (
            <Link key={country.slug} href={"/destinations/" + country.slug}>
              {localize(country.country, language)}
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          ))}
        </section>
      )}
      {cities.length > 0 && (
        <section aria-label={t("cities")}>
          <h3>{t("cities")}</h3>
          {cities.map((city) => (
            <Link key={placeUrl(city)} href={placeUrl(city)}>
              <span>
                {localize(city.name, language)}{" "}
                <small>{localize(city.destination.country, language)}</small>
              </span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}
