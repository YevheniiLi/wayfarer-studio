import { useState } from "react";
import { MapPin, CalendarDays, Users, Wallet, Search } from "lucide-react";
import { navigate, usePreferences } from "../state";
import { PlaceSuggestions } from "../components/PlaceSuggestions";
import { today } from "../member-data";
import { useText } from "./ui";
import { Choice, dailyRates } from "./Choice";
export default function SearchBar() {
  const { t } = usePreferences();
  const l = useText();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [travelers, setTravelers] = useState(1);
  const [budget, setBudget] = useState("125");
  const groupLabel = l(
    "Daily group budget",
    "Presupuesto diario del grupo",
    "Бюджет групи на день",
  );
  return (
    <form
      className="shell studio-search"
      role="search"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      onSubmit={(e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        new FormData(e.currentTarget).forEach((v, k) => {
          if (String(v).trim()) params.set(k, String(v).trim());
        });
        navigate("/destinations?" + params);
      }}
    >
      <label>
        <MapPin />
        <span>
          {t("findPlace")}
          <input
            type="search"
            name="q"
            value={q}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setQ(e.target.value);
              setOpen(true);
            }}
            placeholder={l("Where to?", "¿Adónde?", "Куди?")}
          />
        </span>
      </label>
      <label>
        <CalendarDays />
        <span>
          {l("Travel date", "Fecha de viaje", "Дата подорожі")}
          <input
            aria-label={l("Departure", "Salida", "Виїзд")}
            type="date"
            name="date"
            min={today()}
          />
        </span>
      </label>
      <div className="search-part">
        <Users />
        <div>
          <span>{t("travelers")}</span>
          <div className="party-stepper">
            <button
              type="button"
              aria-label={l(
                "Fewer travelers",
                "Menos viajeros",
                "Менше мандрівників",
              )}
              disabled={travelers === 1}
              onClick={() => setTravelers((n) => n - 1)}
            >
              −
            </button>
            <output>{travelers}</output>
            <button
              type="button"
              aria-label={l(
                "More travelers",
                "Más viajeros",
                "Більше мандрівників",
              )}
              disabled={travelers === 12}
              onClick={() => setTravelers((n) => n + 1)}
            >
              +
            </button>
          </div>
          <input type="hidden" name="travelers" value={travelers} />
        </div>
      </div>
      <div className="search-part">
        <Wallet />
        <div>
          <span>{groupLabel}</span>
          <Choice
            title={groupLabel}
            value={budget}
            onChange={setBudget}
            options={[
              { value: "", text: l("Any budget", "Cualquiera", "Будь-який") },
              ...dailyRates.map((n) => ({
                value: String(n),
                text: "≤ €" + (n * travelers).toLocaleString(),
              })),
            ]}
          />
          <input type="hidden" name="budget" value={budget} />
        </div>
      </div>
      <button className="button button-primary">
        <Search size={16} />
        {t("search")}
      </button>
      {open && q && <PlaceSuggestions query={q} />}
    </form>
  );
}
