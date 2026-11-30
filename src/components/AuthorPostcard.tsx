import { useState } from "react";
import { Link } from "../state";
import { Artwork } from "./shared";
import { useText } from "../features/ui";

export function AuthorPostcard() {
  const l = useText();
  const [selected, setSelected] = useState(0);
  const walks = [
    {
      image: "photo-spain-girona",
      name: l("Along the Onyar", "Junto al Onyar", "Уздовж Оньяру"),
      stops: ["Pont de Pedra", "Pont de les Peixateries Velles", "Plaça de la Independència"],
    },
    {
      image: "photo-spain-oldtown",
      name: l("Through the old town", "Por el casco antiguo", "Старим містом"),
      stops: ["Carrer de la Força", "Pujada de la Catedral", "Plaça dels Jurats"],
    },
  ];
  return (
    <section className="shell home-section morning-walk" aria-labelledby="walk-title">
      <div className="walk-views">
        {walks.map((walk, i) => (
          <button type="button" key={walk.image} aria-pressed={i === selected}
            aria-controls="walk-stops" onClick={() => setSelected(i)}>
            <Artwork image={walk.image} alt="" sizes="(max-width: 720px) 70vw, 48vw" />
            <span>{walk.name}</span>
          </button>
        ))}
      </div>
      <div className="walk-notes">
        <h2 id="walk-title">{l("A morning in Girona", "Una mañana en Girona", "Ранок у Жироні")}</h2>
        <ol id="walk-stops" aria-live="polite" aria-atomic="true">
          {walks[selected].stops.map((stop, i) => <li key={stop}><time>{["09:00","09:30","10:30"][i]}</time>{stop}</li>)}
        </ol>
        <Link className="text-link" href={"/planner?" + new URLSearchParams({destination:"spain", place:"girona", notes:walks[selected].stops.map((stop,i) => ["09:00","09:30","10:30"][i] + " · " + stop).join(" → ")})}>
          {l("Add this walk to my plan", "Añadir este paseo a mi itinerario", "Додати прогулянку до маршруту")} →
        </Link>
      </div>
    </section>
  );
}
