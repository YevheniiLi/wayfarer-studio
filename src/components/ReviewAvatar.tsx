const samplePortraits: Readonly<Record<string, string>> = {
  portugal: "portugal",
  greece: "greece",
  france: "france",
  spain: "spain",
  italy: "italy",
  japan: "japan",
};

export function ReviewAvatar({
  author,
  sample,
}: {
  author?: string;
  sample?: string;
}) {
  const portrait = sample && samplePortraits[sample];
  if (portrait) {
    return (
      <img
        className="review-avatar individual-portrait"
        width={48}
        height={48}
        alt=""
        loading="lazy"
        src={"/images/traveler-" + portrait + ".jpg"}
      />
    );
  }
  const initials = author
    ?.trim()
    .split(/\s+/u)
    .slice(0, 2)
    .map((word) => Array.from(word)[0])
    .join("")
    .toLocaleUpperCase();
  return (
    <span className="review-avatar" aria-hidden="true">
      {initials || "·"}
    </span>
  );
}
