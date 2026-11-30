import { EmailAccount } from "../features/EmailAccount";
import { SavedList } from "../features/SavedList";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { CalendarDays, Users } from "lucide-react";
import { Artwork, PageHeading } from "../components/shared";
import {
  cloud,
  useMember,
  signOut,
  addTrip,
  readTrips,
  removeTrip,
} from "../account";
import { destinations, localize } from "../data";
import { places } from "../places";
import { Link, useLocation, usePreferences } from "../state";
import { nameSchema, requestSchema, today } from "../member-data";
import type { TripRequest } from "../member-data";

import { SignInProviders } from "../components/SignInProviders";

export function Profile() {
  const { language, t } = usePreferences();
  const member = useMember();
  const userId = member.user?.id;
  const [trips, setTrips] = useState<TripRequest[]>([]);
  const [tripStatus, setTripStatus] = useState<"idle" | "loading" | "error">(
    "loading",
  );
  const [message, setMessage] = useState<
    "saved" | "saveFailed" | "authFailed" | null
  >(null);
  const [working, setWorking] = useState(false);
  const url = new URL(window.location.href);
  const authError =
    url.searchParams.has("error") ||
    new URLSearchParams(url.hash.slice(1)).has("error");

  useEffect(() => {
    if (cloud && !userId) return;
    let active = true;
    readTrips()
      .then((rows) => {
        if (active) {
          setTrips(rows);
          setTripStatus("idle");
        }
      })
      .catch(() => {
        if (active) setTripStatus("error");
      });
    return () => {
      active = false;
    };
  }, [userId]);

  async function handleName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!nameSchema.safeParse(data.get("name")).success) {
      setMessage("saveFailed");
      return;
    }
    setWorking(true);
    try {
      await member.saveName(String(data.get("name")));
      setMessage("saved");
    } catch {
      setMessage("saveFailed");
    } finally {
      setWorking(false);
    }
  }

  async function deleteRequest(id: string) {
    if (!window.confirm(t("tripDeletePrompt"))) return;
    setWorking(true);
    try {
      await removeTrip(id);
      setTrips((rows) => rows.filter((row) => row.id !== id));
    } catch {
      setMessage("saveFailed");
    } finally {
      setWorking(false);
    }
  }

  return (
    <div className="shell inner-page member-page">
      <PageHeading title={t("profile")} description={t("profileIntro")} />
      <div className="studio-tabs">
        <Link className="button button-outline" href="/favorites">
          {t("favorites")}
        </Link>
        <Link className="button button-primary" href="/planner">
          {t("planLabel")}
        </Link>
      </div>
      <div className="member-grid">
        <section className="form-panel">
          {member.loading ? (
            <p role="status">{t("loading")}</p>
          ) : (
            <>
              {!cloud && <p className="mode-note">{t("setup")}</p>}
              {member.user?.user_metadata?.avatar_url?.startsWith?.(
                "https://",
              ) && (
                <img
                  className="profile-avatar"
                  alt=""
                  src={member.user.user_metadata.avatar_url}
                />
              )}
              {member.user?.email && (
                <p className="account-address">{member.user.email}</p>
              )}
              {(!cloud || member.user) && (
                <form onSubmit={handleName} key={member.name}>
                  <label>
                    {t("name")}
                    <input
                      name="name"
                      defaultValue={member.name}
                      required
                      minLength={2}
                      maxLength={70}
                      autoComplete="nickname"
                    />
                  </label>
                  <button className="button button-primary" disabled={working}>
                    {t("saveProfile")}
                  </button>
                </form>
              )}
              {cloud && member.user ? (
                <button
                  className="text-link"
                  disabled={working}
                  onClick={async () => {
                    setWorking(true);
                    try {
                      await signOut();
                      setTrips([]);
                      setMessage(null);
                      setTripStatus("loading");
                    } catch {
                      setMessage("authFailed");
                    } finally {
                      setWorking(false);
                    }
                  }}
                >
                  {t("signOut")}
                </button>
              ) : cloud ? <SignInProviders /> : null}
              <EmailAccount signedIn={Boolean(member.user)} />
            </>
          )}
          {(message || authError) && (
            <p className="form-feedback" role="status">
              {t(message ?? "authFailed")}
            </p>
          )}
        </section>
        <section className="member-trips">
          <div className="member-heading">
            <h2>{t("trips")}</h2>

          </div>
          {cloud && !member.user ? (
            <p>{t(member.loading ? "loading" : "signInFirst")}</p>
          ) : tripStatus !== "idle" ? (
            <p role="status">
              {t(tripStatus === "loading" ? "loading" : "loadFailed")}
            </p>
          ) : trips.length === 0 ? (
            <p>{t("tripEmpty")}</p>
          ) : (
            <ul className="trip-list">
              {trips.map((trip) => {
                const destination = destinations.find(
                  ({ slug }) => slug === trip.destination,
                );
                const place = places.find(
                  (item) =>
                    item.destination.slug === trip.destination &&
                    item.slug === trip.place,
                );
                const date = new Intl.DateTimeFormat(language, {
                  dateStyle: "medium",
                  timeZone: "UTC",
                }).format(new Date(trip.depart_on + "T12:00:00Z"));
                return (
                  <li key={trip.id}>
                    <h3>
                      {place
                        ? localize(place.name, language)
                        : destination
                          ? localize(destination.country, language)
                          : trip.destination}
                    </h3>
                    <div className="trip-facts">
                      <span>
                        <CalendarDays size={16} />
                        {date}
                      </span>
                      <span>
                        <Users size={16} />
                        {t("travelers")}: {trip.travelers}
                      </span>
                    </div>
                    {trip.notes && <p>{trip.notes}</p>}
                    <button
                      className="text-link"
                      type="button"
                      disabled={working}
                      onClick={() => deleteRequest(trip.id)}
                    >
                      {t("tripDelete")}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
      <SavedList />
    </div>
  );
}

export function PlanTrip() {
  const { language, t } = usePreferences();
  const member = useMember();
  const location = useLocation();
  const params = new URLSearchParams(location.split("?")[1]);
  const fromUrl = destinations.find(
    (destination) => destination.slug === params.get("destination"),
  );
  const [destination, setDestination] = useState(fromUrl?.slug ?? "");
  const [selectedPlace, setSelectedPlace] = useState(params.get("place") ?? "");
  const [message, setMessage] = useState<
    "invalidTrip" | "saveFailed" | "tripSaved" | null
  >(null);
  const [working, setWorking] = useState(false);
  const placesInCountry = places.filter(
    (item) => item.destination.slug === destination,
  );
  const cover =
    destinations.find(({ slug }) => slug === destination) ?? destinations[0];
  const sorted = [...destinations].sort((a, b) =>
    localize(a.country, language).localeCompare(
      localize(b.country, language),
      language,
    ),
  );

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const parsed = requestSchema.safeParse(Object.fromEntries(data));
    if (
      !parsed.success ||
      parsed.data.depart_on < today() ||
      !destination ||
      (parsed.data.place &&
        !placesInCountry.some(({ slug }) => slug === parsed.data.place))
    ) {
      setMessage("invalidTrip");
      return;
    }
    setWorking(true);
    try {
      await addTrip(parsed.data);
      setMessage("tripSaved");
    } catch {
      setMessage("saveFailed");
    } finally {
      setWorking(false);
    }
  }
  return (
    <div className="shell inner-page member-page">
      <PageHeading title={t("trip")} description={t("tripIntro")} />
      <div className="member-grid plan-grid">
        <section className="form-panel">
          {!cloud && <p className="mode-note">{t("demo")}</p>}
          <p className="form-hint">{t("tripNote")}</p>
          {cloud && !member.user ? (
            <Link className="button button-primary" href="/profile">
              {t(member.loading ? "loading" : "signInFirst")}
            </Link>
          ) : message === "tripSaved" ? (
            <div className="trip-success">
              <p role="status">{t("tripSaved")}</p>
              <Link href="/profile" className="button button-primary">
                {t("profile")}
              </Link>
            </div>
          ) : (
            <form onSubmit={submit}>
              <label>
                {t("country")}
                <select
                  name="destination"
                  value={destination}
                  required
                  onChange={(event) => {
                    setDestination(event.currentTarget.value);
                    setSelectedPlace("");
                  }}
                >
                  <option value="" disabled>
                    {t("country")}
                  </option>
                  {sorted.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {localize(item.country, language)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("city")}
                <select
                  name="place"
                  value={
                    placesInCountry.some(({ slug }) => slug === selectedPlace)
                      ? selectedPlace
                      : ""
                  }
                  onChange={(event) =>
                    setSelectedPlace(event.currentTarget.value)
                  }
                >
                  <option value="">{t("anyCity")}</option>
                  {placesInCountry.map((place) => (
                    <option key={place.slug} value={place.slug}>
                      {localize(place.name, language)}
                    </option>
                  ))}
                </select>
              </label>
              <div className="form-pair">
                <label>
                  {t("date")}
                  <input name="depart_on" type="date" min={today()} required />
                </label>
                <label>
                  {t("travelers")}
                  <input
                    name="travelers"
                    type="number"
                    defaultValue={1}
                    min={1}
                    max={12}
                    required
                  />
                </label>
              </div>
              <label>
                {t("notes")}
                <textarea name="notes" rows={3} maxLength={500} />
              </label>
              <button className="button button-primary" disabled={working}>
                {t(working ? "loading" : "trip")}
              </button>
              {message && (
                <p role="status" className="form-feedback">
                  {t(message)}
                </p>
              )}
            </form>
          )}
        </section>
        <figure className="plan-image">
          <Artwork
            image={cover.images[0]}
            alt={localize(cover.country, language)}
            eager
          />
          <figcaption>{localize(cover.country, language)}</figcaption>
        </figure>
      </div>
    </div>
  );
}
