import { useState } from "react";
import { DestinationReviews } from "../components/Reviews";
import { PageHeading } from "../components/shared";
import { destinations, localize } from "../data";
import { usePreferences } from "../state";

export default function Reviews() {
  const { language, t } = usePreferences();
  const [destination, setDestination] = useState("spain");
  const country = destinations.find(({ slug }) => slug === destination);

  return (
    <div className="shell inner-page reviews-page">
      <PageHeading title={t("reviews")} description={t("reviewsIntro")} />
      <label className="review-destination">
        {t("countryList")}
        <select
          value={destination}
          onChange={(event) => setDestination(event.currentTarget.value)}
        >
          {destinations.map((country) => (
            <option key={country.slug} value={country.slug}>
              {localize(country.country, language)}
            </option>
          ))}
        </select>
      </label>
      <DestinationReviews
        key={destination}
        destination={destination}
        heading={country && localize(country.country, language)}
      />
    </div>
  );
}
