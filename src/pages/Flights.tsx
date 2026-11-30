import { useState } from "react";
import {
  airports,
  demoOffers,
  type FlightQuery,
} from "../features/flightOffers";
import { saveItem } from "../features/saved";
import { cloud, useMember } from "../account";
import { today } from "../member-data";
import { Link, useLocation, usePreferences } from "../state";
import { localize } from "../data";
import { useText } from "../features/ui";
export default function Flights() {
  const { language, t } = usePreferences();
  const l = useText();
  const member = useMember();
  const params = new URLSearchParams(useLocation().split("?")[1]);
  const [round, setRound] = useState(false);
  const [q, setQ] = useState<FlightQuery | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [limit, setLimit] = useState("");
  const [date, setDate] = useState(today());
  const [message, setMessage] = useState("");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const offers = q ? demoOffers(q) : [];
  const offer = selected === null ? null : offers[selected];
  const options = airports.map((a) => (
    <option value={a.code} key={a.code}>
      {a.code} · {localize(a.country.country, language)}
    </option>
  ));
  return (
    <div className="shell inner-page">
      <p className="eyebrow">Demo</p>
      <h1>{t("flightTitle")}</h1>
      <p className="studio-note">
        {l(
          "Explore sample flights and save a selection. Airlines, fares and schedules here are fictional.",
          "Explora vuelos de ejemplo. Las compañías, tarifas y horarios son ficticios.",
          "Досліджуй демонстраційні рейси. Авіакомпанії, тарифи й розклад вигадані.",
        )}
      </p>
      <form
        className="studio-form"
        onChange={() => {
          setQ(null);
          setSelected(null);
          setSaved(false);
          setMessage("");
        }}
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const input = {
            origin: String(f.get("origin")),
            arrival: String(f.get("arrival")),
            depart: date,
            back: round ? String(f.get("back")) : "",
            travelers: Number(f.get("travelers")),
            cabin: String(f.get("cabin")),
          };
          if (input.origin === input.arrival) {
            setMessage(
              l(
                "Choose different airports",
                "Elige aeropuertos diferentes",
                "Обери різні аеропорти",
              ),
            );
            return;
          }
          setQ(input);
          setSelected(null);
          setSaved(false);
          setMessage("");
        }}
      >
        <label>
          {t("departureCity")}
          <select
            name="origin"
            defaultValue={params.get("arrival") === "BCN" ? "FCO" : "BCN"}
          >
            {options}
          </select>
        </label>
        <label>
          {t("arrival")}
          <select name="arrival" defaultValue={params.get("arrival") || "FCO"}>
            {options}
          </select>
        </label>
        <label>
          {l("Journey", "Trayecto", "Подорож")}
          <select
            value={round ? "return" : "one"}
            onChange={(e) => setRound(e.target.value === "return")}
          >
            <option value="one">
              {l("One way", "Solo ida", "В один бік")}
            </option>
            <option value="return">
              {l("Round trip", "Ida y vuelta", "Туди й назад")}
            </option>
          </select>
        </label>
        <label>
          {l("Departure", "Salida", "Виліт")}
          <input
            type="date"
            min={today()}
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        {round && (
          <label>
            {l("Return", "Regreso", "Повернення")}
            <input type="date" min={date} required name="back" />
          </label>
        )}
        <label>
          {t("travelers")}
          <input
            type="number"
            min="1"
            max="12"
            defaultValue="1"
            required
            name="travelers"
          />
        </label>
        <label>
          {l("Cabin", "Cabina", "Клас")}
          <select name="cabin">
            <option>Economy</option>
            <option>Business</option>
          </select>
        </label>
        <button className="button button-primary">{t("search")}</button>
      </form>
      {q && (
        <section>
          <h2>
            {q.origin} → {q.arrival}
          </h2>
          <p>
            {q.depart}
            {q.back && " / " + q.back} · {q.travelers} · {q.cabin}
          </p>
          <label className="studio-field">
            {l("Maximum total (€)", "Total máximo (€)", "Максимум (€)")}
            <input
              type="number"
              min="0"
              value={limit}
              onChange={(e) => {
                setLimit(e.target.value);
                setSelected(null);
              }}
            />
          </label>
          <div className="studio-results">
            {offers.map(
              (o, i) =>
                (!limit || o.total <= +limit) && (
                  <article className="studio-result" key={o.airline}>
                    <div>
                      <h3>{o.airline}</h3>
                      <p>
                        {Math.floor(o.minutes / 60)}h {o.minutes % 60}m ·{" "}
                        {o.stops} {l("stops", "escalas", "пересадок")} ·{" "}
                        {o.bags}{" "}
                        {l(
                          "checked bags",
                          "maletas facturadas",
                          "зареєстрованих валіз",
                        )}
                      </p>
                    </div>
                    <strong>€{o.total}</strong>
                    <button
                      className="button button-outline"
                      onClick={() => {
                        setSelected(i);
                        setSaved(false);
                        setMessage("");
                      }}
                    >
                      {l(
                        "Review selection",
                        "Revisar selección",
                        "Перевірити вибір",
                      )}
                    </button>
                  </article>
                ),
            )}
          </div>
          {offers.every((o) => limit && o.total > +limit) && (
            <p>{t("noResults")}</p>
          )}
          {offer && (
            <div className="flight-panel">
              <div>
                <p className="eyebrow">Demo</p>
                <h2>
                  {l(
                    "Booking summary",
                    "Resumen de reserva",
                    "Підсумок бронювання",
                  )}
                </h2>
                <p>
                  {offer.airline} · {q.origin} → {q.arrival} · €{offer.total}
                </p>
              </div>
              {cloud && !member.user ? (
                <Link href="/profile">{t("signInFirst")}</Link>
              ) : (
                <button
                  className="button button-primary"
                  disabled={busy || saved}
                  onClick={async () => {
                    setBusy(true);
                    try {
                      await saveItem({
                        ...q,
                        ...offer,
                        kind: "flight",
                        id: crypto.randomUUID(),
                      });
                      setSaved(true);
                      setMessage(t("saved"));
                    } catch {
                      setMessage(t("saveFailed"));
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  {t("save")}
                </button>
              )}
            </div>
          )}
        </section>
      )}
      <p role="status">{message}</p>
      <Link className="text-link" href="/profile">
        {t("profile")}
      </Link>
    </div>
  );
}
