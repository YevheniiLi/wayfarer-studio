import { useEffect, useRef } from "react";
import type { KeyboardEventHandler, ReactNode } from "react";
import { Bookmark, Mountain, Heart } from "lucide-react";
import { categories, localize, regions } from "../data";
import type { Destination } from "../data";
import { Link, usePreferences } from "../state";
import { destinationUrl } from "../travel";

export const imagePath = (image: string) =>
  "/images/" + image + (image.startsWith("atlas-") ? ".jpg" : ".webp");

export function Brand() {
  return (
    <Link className="brand" href="/">
      <Mountain size={25} strokeWidth={1.7} aria-hidden="true" />
      <span>
        Wayfarer<span className="brand-period">.</span>
      </span>
    </Link>
  );
}

export function Artwork({
  image,
  alt,
  eager = false,
  className = "",
  sizes = "(max-width: 650px) 94vw, (max-width: 1050px) 45vw, 420px",
}: {
  image: string;
  alt: string;
  eager?: boolean;
  className?: string;
  sizes?: string;
}) {
  const responsive = image.startsWith("photo-") || image.startsWith("atlas-");
  return (
    <img
      src={imagePath(image)}
      srcSet={
        responsive
          ? imagePath(image + "-small") +
            (image.startsWith("atlas-") ? " 560w, " : " 480w, ") +
            imagePath(image) +
            (image.startsWith("atlas-") ? " 1800w" : " 750w")
          : undefined
      }
      sizes={responsive ? sizes : undefined}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      width={responsive ? 750 : 508}
      height={responsive ? 500 : 337}
      className={className}
    />
  );
}

export function DestinationCard({
  destination,
  className = "",
  href = "/destinations/" + destination.slug,
}: {
  href?: string;
  destination: Destination;
  className?: string;
}) {
  const { language, t } = usePreferences();
  const country = localize(destination.country, language);
  return (
    <article className={"destination-card " + className}>
      <div className="card-media">
        <Link href={href} tabIndex={-1} aria-hidden="true">
          <Artwork image={destination.images[0]} alt="" />
        </Link>
        <FavoriteButton slug={destination.slug} name={country} compact />
      </div>
      <div className="card-content">
        <p className="eyebrow">
          {localize(regions[destination.region], language)}
        </p>
        <h3>
          <Link href={href}>{country}</Link>
        </h3>
        <p>{localize(destination.summary, language)}</p>
        <div className="tags" aria-label={t("filterCategory")}>
          {destination.categories.slice(0, 2).map((item) => (
            <Link key={item} href={destinationUrl({ category: item })}>
              {localize(categories[item], language)}
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}

export function FavoriteButton({
  slug,
  name,
  compact = false,
}: {
  slug: string;
  name: string;
  compact?: boolean;
}) {
  const { favorites, t, toggleFavorite } = usePreferences();
  const saved = favorites.includes(slug);
  const action = t(saved ? "remove" : "save");
  return (
    <button
      type="button"
      className={
        compact ? "icon-button favorite-card-button" : "button button-outline"
      }
      aria-label={action + " · " + name}
      aria-pressed={saved}
      onClick={() => toggleFavorite(slug)}
    >
      <Heart
        size={compact ? 19 : 18}
        fill={saved ? "currentColor" : "none"}
        aria-hidden="true"
      />
      {!compact && action}
    </button>
  );
}

export function PageHeading({
  label,
  title,
  description,
}: {
  label?: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="page-heading">
      {label && <p className="eyebrow">{label}</p>}
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </header>
  );
}

export function EmptyState({
  text,
  children,
}: {
  text: string;
  children: ReactNode;
}) {
  return (
    <div className="empty-state">
      <Bookmark size={28} strokeWidth={1.4} aria-hidden="true" />
      <p>{text}</p>
      {children}
    </div>
  );
}

export function Modal({
  children,
  onClose,
  label,
  className = "",
  onKeyDown,
}: {
  children: ReactNode;
  onClose: () => void;
  label: string;
  className?: string;
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { t } = usePreferences();
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      className={"modal " + className}
      onKeyDown={onKeyDown}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
    >
      <div className="modal-inner">
        <button
          type="button"
          className="button button-outline modal-close"
          onClick={() => dialog.current?.close()}
        >
          {t("close")}
        </button>
        {children}
      </div>
    </dialog>
  );
}
