import { useEffect, useState } from "react";
import { cloud, useMember } from "../account";
import { Link, usePreferences } from "../state";
import { destinations, localize } from "../data";
import { deleteItem, savedItems, type SavedItem } from "./saved";
import { useText } from "./ui";
export function SavedList({
  onEdit,
  revision = 0,
}: {
  onEdit?: (item: Extract<SavedItem, { kind: "itinerary" }>) => void;
  revision?: number;
}) {
  const { language, t } = usePreferences();
  const l = useText();
  const member = useMember();
  const [items, setItems] = useState<SavedItem[]>([]);
  const [status, setStatus] = useState("");
  useEffect(() => {
    let active = true;
    if (cloud && !member.user) return;
    savedItems()
      .then((x) => {
        if (active) {
          setItems(x);
          setStatus("");
        }
      })
      .catch(() => {
        if (active) setStatus(t("loadFailed"));
      });
    return () => {
      active = false;
    };
  }, [member.user?.id, revision, t]);
  if (cloud && !member.user) return null;
  return (
    <section className="guide-section">
      <h2>
        {l(
          "Saved plans & flight selections",
          "Planes y vuelos guardados",
          "Збережені плани та рейси",
        )}
      </h2>
      {status && <p role="status">{status}</p>}
      {!items.length && !status && <p>{t("tripEmpty")}</p>}
      {items.map((i) => (
        <article className="studio-result" key={i.id}>
          <div>
            <h3>
              {i.kind === "flight"
                ? "Demo · " + i.origin + " → " + i.arrival
                : localize(
                    destinations.find((d) => d.slug === i.country)!.country,
                    language,
                  )}
            </h3>
            <p>
              {i.kind === "flight"
                ? i.depart + " · " + i.airline + " · €" + i.total
                : i.start + " — " + i.end + " · €" + i.budget}
            </p>
          </div>
          {i.kind === "itinerary" &&
            (onEdit ? (
              <button className="text-link" onClick={() => onEdit(i)}>
                {l("Edit", "Editar", "Редагувати")}
              </button>
            ) : (
              <Link className="text-link" href={"/planner?id=" + i.id}>
                {l("Edit", "Editar", "Редагувати")}
              </Link>
            ))}
          <button
            className="text-link"
            onClick={async () => {
              if (!confirm(t("tripDeletePrompt"))) return;
              try {
                await deleteItem(i.id);
                setItems((old) => old.filter((x) => x.id !== i.id));
              } catch {
                setStatus(t("saveFailed"));
              }
            }}
          >
            {t("tripDelete")}
          </button>
        </article>
      ))}
    </section>
  );
}
