import { countryPhotos, photoAlbum } from "../features/countryPhotos";
import { useState } from "react";
import { Artwork, Modal } from "../components/shared";
import { destinations, localize } from "../data";
import type { Destination } from "../data";
import { captions, galleryUrl } from "../gallery";
import { Link, usePreferences } from "../state";

export function Galleries() {
  const { language, t } = usePreferences();
  return (
    <div className="shell inner-page">
      <header className="gallery-heading">
        <h1>{t("galleryTitle")}</h1>
        <p>{t("galleryIntro")}</p>
      </header>
      <div className="gallery-collection">
        {destinations.map((destination) => (
          <Link
            className="gallery-tile"
            href={galleryUrl(destination.slug)}
            key={destination.slug}
          >
            <Artwork
              image={destination.images[0]}
              alt=""
              sizes="(max-width: 620px) 100vw, (max-width: 980px) 50vw, 570px"
            />
            <div className="gallery-tile-caption">
              <div>
                <h2>{localize(destination.country, language)}</h2>
                <p>{localize(captions[destination.images[0]], language)}</p>
              </div>
              <span className="gallery-tile-link">{t("openGallery")}</span>
            </div>
          </Link>
        ))}
      </div>
      <p className="gallery-note">{t("galleryNote")}</p>
    </div>
  );
}

export function DestinationGallery({
  destination,
}: {
  destination: Destination;
}) {
  const { language, t } = usePreferences();
  const [active, setActive] = useState<number | null>(null);
  const country = localize(destination.country, language);
  const images = photoAlbum(destination);
  const currentImage = active === null ? null : images[active];

  const step = (direction: number) => {
    setActive((current) =>
      current === null
        ? null
        : (current + direction + images.length) % images.length,
    );
  };

  return (
    <article className="shell inner-page">
      <nav className="breadcrumb" aria-label={t("galleries")}>
        <Link href="/galleries">{t("allGalleries")}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{country}</span>
      </nav>
      <header className="gallery-heading gallery-detail-heading">
        <div>
          <h1>{country}</h1>
          <p>{localize(destination.place, language)}</p>
        </div>
        <Link
          className="button button-outline"
          href={"/destinations/" + destination.slug}
        >
          {t("guide")}
        </Link>
      </header>
      <div className="photo-essay">
        {images.map((image, index) => {
          const caption = localize(captions[image], language);
          return (
            <figure className="essay-frame" key={image}>
              <button
                type="button"
                className="essay-image"
                aria-label={t("photoFull") + " · " + caption}
                onClick={() => setActive(index)}
              >
                <Artwork
                  image={image}
                  alt={caption}
                  eager={index === 0}
                  sizes="(max-width: 780px) 100vw, 1120px"
                />
              </button>
              <figcaption>{caption}</figcaption>
            </figure>
          );
        })}
      </div>
      <p className="gallery-note">
        {t("galleryNote")}{" "}
        {countryPhotos[destination.slug] && (
          <a
            className="text-link"
            href={countryPhotos[destination.slug].source}
            target="_blank"
            rel="noreferrer"
          >
            {[
              countryPhotos[destination.slug].title,
              countryPhotos[destination.slug].artist,
              countryPhotos[destination.slug].license,
              "Wikimedia Commons ↗",
            ]
              .filter(Boolean)
              .join(" · ")}
          </a>
        )}
      </p>
      <div className="gallery-end">
        <Link className="text-link" href="/galleries">
          {t("allGalleries")}
        </Link>
      </div>
      {currentImage && (
        <Modal
          label={t("gallery") + " · " + country}
          onClose={() => setActive(null)}
          className="lightbox"
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }}
        >
          <figure className="lightbox-figure">
            <Artwork
              image={currentImage}
              alt={localize(captions[currentImage], language)}
              eager
              sizes="(max-width: 780px) 100vw, 850px"
            />
            <figcaption aria-live="polite">
              {localize(captions[currentImage], language)}
            </figcaption>
          </figure>
          {images.length > 1 && (
            <div className="lightbox-controls">
              <button
                type="button"
                className="button button-outline"
                onClick={() => step(-1)}
              >
                {t("previousImage")}
              </button>
              <span>
                {(active ?? 0) + 1} / {images.length}
              </span>
              <button
                type="button"
                className="button button-outline"
                onClick={() => step(1)}
              >
                {t("nextImage")}
              </button>
            </div>
          )}
        </Modal>
      )}
    </article>
  );
}
