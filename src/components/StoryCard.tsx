import { destinations, localize } from "../data";
import type { Story } from "../content";
import { Link, usePreferences } from "../state";
import { Artwork } from "./shared";

export function StoryCard({ story }: { story: Story }) {
  const { language, t } = usePreferences();
  const image = destinations.find(
    (destination) => destination.slug === story.guide,
  )?.images[0];
  const href = "/journal/" + story.slug;
  return (
    <article className="story-card">
      {image && (
        <Link
          href={href}
          className="story-image"
          tabIndex={-1}
          aria-hidden="true"
        >
          {story.slug === "a-journey-through-the-alps" ? (
            <img src="/images/alps-story.jpg" alt="" loading="lazy" />
          ) : (
            <Artwork
              image={
                story.slug === "girona-between-the-bridges"
                  ? "photo-spain-girona"
                  : image
              }
              alt=""
            />
          )}
        </Link>
      )}
      <div>
        <p className="eyebrow">{localize(story.category, language)}</p>
        <h3>
          <Link href={href}>{localize(story.title, language)}</Link>
        </h3>
        <p>{localize(story.summary, language)}</p>
        <Link
          href={href}
          className="text-link"
          aria-label={t("readStory") + " · " + localize(story.title, language)}
        >
          {t("readStory")}
        </Link>
      </div>
    </article>
  );
}
