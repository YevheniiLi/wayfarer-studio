import { useEffect, useState } from "react";
import { destinations, localize } from "../data";
import { places } from "../places";
import { cloud, useMember } from "../account";
import { today } from "../member-data";
import { Link, useLocation, usePreferences } from "../state";
import { facts } from "../features/guideFacts";
import { savedItems, saveItem, type Itinerary } from "../features/saved";
import { SavedList } from "../features/SavedList";
import { useText } from "../features/ui";
export default function Planner() {
  const { language, t } = usePreferences();
  const l = useText();
  const member = useMember();
  const path = useLocation();
  const params = new URLSearchParams(path.split("?")[1]);
  const [plan, setPlan] = useState<Itinerary>(() => ({
    id: crypto.randomUUID(),
    kind: "itinerary",
    country:
      destinations.find((d) => d.slug === params.get("destination"))?.slug ??
      "italy",
    start: params.get("date") || today(),
    end: params.get("date") || today(),
    travelers: Math.min(12, Math.max(1, Number(params.get("travelers")) || 1)),
    budget:
      (Number(params.get("budget")) || 125) *
      Math.min(12, Math.max(1, Number(params.get("travelers")) || 1)),
    days: [{ city: params.get("place") || "", notes: (params.get("notes") || "").slice(0, 600) }],
  }));
  const [message, setMessage] = useState("");
  const [revision, setRevision] = useState(0);
  const [busy, setBusy] = useState(false);
  const id = params.get("id");
  useEffect(() => {
    let active = true;
    if (!id || (cloud && !member.user)) return;
    savedItems()
      .then((rows) => {
        const entry = rows.find((i) => i.id === id);
        if (active && entry?.kind === "itinerary") setPlan(entry);
      })
      .catch(() => {
        if (active) setMessage(t("loadFailed"));
      });
    return () => {
      active = false;
    };
  }, [id, member.user?.id, t]);
  const cities = places.filter((c) => c.destination.slug === plan.country);
  const days =
    1 + Math.round((Date.parse(plan.end) - Date.parse(plan.start)) / 86400000);
  const valid = days > 0 && days <= 31;
  const estimate = valid ? days * plan.travelers * facts(plan.country).rate : 0;
  function change<K extends keyof Itinerary>(k: K, v: Itinerary[K]) {
    setMessage("");
    setPlan((p) => ({ ...p, [k]: v }));
  }
  const entries = Array.from(
    { length: valid ? days : 0 },
    (_, i) => plan.days[i] ?? { city: "", notes: "" },
  );
  return (
    <div className="shell inner-page">
      <p className="eyebrow">Wayfarer</p>
      <h1>{t("planLabel")}</h1>
      <p className="studio-note">
        {l(
          "Build a day-by-day itinerary for up to 31 days. Costs are planning estimates in euros.",
          "Organiza hasta 31 días. Los costes son estimaciones en euros.",
          "Сплануй до 31 дня. Вартість орієнтовна, в євро.",
        )}
      </p>
      <form
        className="studio-form"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!valid || busy) return;
          setBusy(true);
          try {
            await saveItem({ ...plan, days: entries });
            setRevision((n) => n + 1);
            setMessage(t("saved"));
          } catch {
            setMessage(t("saveFailed"));
          } finally {
            setBusy(false);
          }
        }}
      >
        <label>
          {t("country")}
          <select
            value={plan.country}
            onChange={(e) =>
              setPlan({ ...plan, country: e.target.value, days: [] })
            }
          >
            {destinations.map((d) => (
              <option key={d.slug} value={d.slug}>
                {localize(d.country, language)}
              </option>
            ))}
          </select>
        </label>
        <label>
          {l("Start", "Inicio", "Початок")}
          <input
            type="date"
            required
            value={plan.start}
            onChange={(e) => change("start", e.target.value)}
          />
        </label>
        <label>
          {l("End", "Fin", "Кінець")}
          <input
            type="date"
            required
            min={plan.start}
            value={plan.end}
            onChange={(e) => change("end", e.target.value)}
          />
        </label>
        <label>
          {t("travelers")}
          <input
            type="number"
            required
            min="1"
            max="12"
            value={plan.travelers}
            onChange={(e) => change("travelers", +e.target.value)}
          />
        </label>
        <label>
          {l("Trip budget (€)", "Presupuesto (€)", "Бюджет (€)")}
          <input
            type="number"
            min="0"
            required
            value={plan.budget}
            onChange={(e) => change("budget", +e.target.value)}
          />
        </label>
        {!valid && (
          <p role="alert">
            {l(
              "Choose 1–31 days",
              "Elige entre 1 y 31 días",
              "Обери 1–31 день",
            )}
          </p>
        )}
        {entries.map((day, i) => (
          <fieldset className="full-row day-row" key={i}>
            <legend>
              {l("Day", "Día", "День")} {i + 1}
            </legend>
            <label>
              {t("cities")}
              <select
                required
                value={day.city}
                onChange={(e) =>
                  change(
                    "days",
                    entries.map((d, n) =>
                      n === i ? { ...d, city: e.target.value } : d,
                    ),
                  )
                }
              >
                <option value="">—</option>
                {cities.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {localize(c.name, language)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {l("Sights & notes", "Visitas y notas", "Пам’ятки та нотатки")}
              <input
                maxLength={600}
                value={day.notes}
                onChange={(e) =>
                  change(
                    "days",
                    entries.map((d, n) =>
                      n === i ? { ...d, notes: e.target.value } : d,
                    ),
                  )
                }
              />
            </label>
          </fieldset>
        ))}
        <p className="full-row">
          {l("Estimated cost", "Coste estimado", "Орієнтовна вартість")}{" "}
          <strong>€{estimate}</strong> · {l("Budget", "Presupuesto", "Бюджет")}{" "}
          €{plan.budget}
        </p>
        {cloud && !member.user ? (
          <Link className="button button-primary" href="/profile">
            {t("signInFirst")}
          </Link>
        ) : (
          <button className="button button-primary" disabled={!valid || busy}>
            {t("save")}
          </button>
        )}
        <button
          type="button"
          className="button button-outline"
          onClick={() => {
            setPlan({ ...plan, id: crypto.randomUUID(), days: [] });
            setMessage("");
          }}
        >
          {l("New itinerary", "Nuevo itinerario", "Новий маршрут")}
        </button>
        <p role="status">{message}</p>
      </form>
      <SavedList
        revision={revision}
        onEdit={(i) => {
          setPlan(i);
          setMessage("");
          window.scrollTo(0, 0);
        }}
      />

    </div>
  );
}
