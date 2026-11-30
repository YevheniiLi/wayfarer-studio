import { Link } from "../state";
import { facts } from "../features/guideFacts";
import { Plane } from "lucide-react";
import { localize } from "../data";
import type { Destination } from "../data";
import type { Place } from "../places";
import { usePreferences } from "../state";

export function FlightPlanner({
  country,
  place,
}: {
  country: Destination;
  place?: Place;
}) {
  const { language, t } = usePreferences();
  const countryName = localize(country.country, language);
  const arrival = place
    ? localize(place.name, language) + ", " + countryName
    : countryName;
  return (
    <section className="flight-panel" aria-labelledby="flight-heading">
      <div>
        <Plane size={23} aria-hidden="true" />
        <h2 id="flight-heading">{t("flightTitle")}</h2>
        <p>{t("flightIntro")}</p>
        <dl>
          <dt>{t("arrival")}</dt>
          <dd>{arrival}</dd>
          <dt>{t("fareTerms")}</dt>
          <dd>{t("fareDetails")}</dd>
        </dl>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const fields = new FormData(event.currentTarget);
          const origin = String(fields.get("origin") ?? "").trim();
          if (!origin) return;
          const params = new URLSearchParams({
            hl: language,
            q: "Flights from " + origin + " to " + arrival,
          });
          window.location.assign(
            "https://www.google.com/travel/flights?" + params,
          );
        }}
      >
        <label>
          {t("departureCity")}
          <input
            name="origin"
            placeholder={t("departureExample")}
            required
            maxLength={80}
          />
        </label>
        <button className="button button-primary" type="submit">
          {t("searchFlights")}
        </button>
        <p>{t("flightHandoff")}</p>
        <Link
          className="text-link"
          href={"/flights?arrival=" + facts(country.slug).airport}
        >
          Demo · {t("flightTitle")} ↗
        </Link>
      </form>
    </section>
  );
}
