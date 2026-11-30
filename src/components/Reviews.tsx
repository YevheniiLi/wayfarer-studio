import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { cloud, addReview, readReviews, useMember } from "../account";
import { localize } from "../data";
import type { Localized } from "../data";
import { reviewSchema } from "../member-data";
import type { Review } from "../member-data";
import { ReviewAvatar } from "./ReviewAvatar";
import { Link, usePreferences } from "../state";

export const examples: Readonly<Record<string, Localized>> = {
  portugal: [
    "We missed the first tram in Lisbon and walked down through Alfama instead. The little square where we stopped for coffee was my favorite part.",
    "Perdimos el primer tranvía en Lisboa y bajamos andando por Alfama. Lo mejor fue la placita donde paramos a tomar café.",
    "Ми пропустили трамвай у Лісабоні й пішли пішки через Алфаму. Найбільше запам’яталась маленька площа, де зупинилися на каву.",
  ],
  greece: [
    "I packed sandals for Athens. After a morning on the stone steps I swapped them for trainers and spent the evening wandering around Plaka.",
    "Llevé sandalias a Atenas. Tras una mañana de escaleras de piedra volví a por las zapatillas y pasé la tarde por Plaka.",
    "Я взяла в Афіни сандалі. Після ранку на кам’яних сходах перевзулася в кросівки й до вечора гуляла Плакою.",
  ],
  france: [
    "We meant to drive on after Annecy. Then we found a bench by the lake, unpacked our lunch and stayed until the shadows reached the water.",
    "Pensábamos seguir de ruta después de Annecy. Encontramos un banco junto al lago, sacamos la comida y nos quedamos hasta que la sombra llegó al agua.",
    "Ми хотіли одразу їхати далі з Ансі. Але знайшли лавку біля озера, дістали обід і сиділи, доки тінь не дісталася води.",
  ],
  spain: [
    "An hour in Girona before the day-trippers arrive makes the old quarter feel like a different city.",
    "Una hora en Girona antes de que lleguen las excursiones cambia por completo el casco antiguo.",
    "Година в Жироні до приїзду екскурсійних груп зовсім змінює враження від старого міста.",
  ],
  italy: [
    "Give the coast a full day. The views from the trail above Manarola were worth the early start.",
    "Dedica el día entero a la costa. Las vistas desde el sendero sobre Manarola merecieron el madrugón.",
    "Виділи цілий день на узбережжя. Краєвиди зі стежки над Манаролою варті раннього підйому.",
  ],
  japan: [
    "Gion felt quietest around dusk once we turned away from the busiest streets.",
    "Gion estaba más tranquilo al anochecer, en cuanto dejamos las calles más concurridas.",
    "Ґіон був найспокійнішим у сутінках, щойно ми звернули з найжвавіших вулиць.",
  ],
};

export function DestinationReviews({
  destination,
  heading,
}: {
  destination: string;
  heading?: string;
}) {
  const { language, t } = usePreferences();
  const member = useMember();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [message, setMessage] = useState<
    "reviewValidation" | "saveFailed" | "loadFailed" | "saved" | null
  >(null);
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState(false);
  const example = cloud ? undefined : examples[destination];

  useEffect(() => {
    let current = true;
    readReviews(destination)
      .then((rows) => {
        if (current) setReviews(rows);
      })
      .catch(() => {
        if (current) setMessage("loadFailed");
      })
      .finally(() => {
        if (current) setLoading(false);
      });
    return () => {
      current = false;
    };
  }, [destination]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const parsed = reviewSchema.safeParse({
      ...values,
      destination,
      author: cloud ? member.name : values.author,
    });
    if (!parsed.success) {
      setMessage("reviewValidation");
      return;
    }
    setWorking(true);
    try {
      await addReview(parsed.data, member.user);
      setReviews(await readReviews(destination));
      setMessage("saved");
      form.reset();
    } catch {
      setMessage("saveFailed");
    } finally {
      setWorking(false);
    }
  }

  return (
    <section
      className="guide-section review-section"
      aria-labelledby="traveler-reviews"
    >
      <h2 id="traveler-reviews">{heading ?? t("reviews")}</h2>
      <div className="review-grid">
        <div className="review-list">
          {loading && <p role="status">{t("loading")}</p>}
          {!loading &&
            reviews.length === 0 &&
            message !== "loadFailed" &&
            !example && <p>{t("reviewEmpty")}</p>}
          {reviews.map((review) => (
            <figure key={review.id} className="review-quote">
              <figcaption>
                <strong>
                  <ReviewAvatar author={review.author} />
                  {review.author}
                </strong>
                <span>{review.rating} / 5</span>
              </figcaption>
              <blockquote>{review.body}</blockquote>
            </figure>
          ))}
          {example && (
            <figure className="review-quote sample-review">
              <blockquote>“{localize(example, language)}”</blockquote>
              <figcaption>
                <ReviewAvatar sample={destination} />
                {t("reviewExample")}
              </figcaption>
            </figure>
          )}
        </div>
        <div className="form-panel">
          {cloud && !member.user ? (
            <Link className="button button-outline" href="/profile">
              {t(member.loading ? "loading" : "signInFirst")}
            </Link>
          ) : (
            <form onSubmit={submit}>
              <h3>{t("reviewForm")}</h3>
              <p className="form-hint">{t(cloud ? "reviewPublic" : "demo")}</p>
              {!cloud && (
                <label>
                  {t("name")}
                  <input
                    name="author"
                    required
                    minLength={2}
                    maxLength={70}
                    defaultValue={member.name}
                  />
                </label>
              )}
              <label>
                {t("reviewRating")}
                <select name="rating" defaultValue="5">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <option key={rating} value={rating}>
                      {rating} / 5
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("reviewLabel")}
                <textarea
                  name="body"
                  rows={3}
                  required
                  minLength={20}
                  maxLength={700}
                />
              </label>
              <button className="button button-primary" disabled={working}>
                {t(working ? "loading" : "reviewPublish")}
              </button>
            </form>
          )}
          {message && (
            <p className="form-feedback" role="status">
              {t(message)}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
