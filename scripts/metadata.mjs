import { mkdir, readFile, writeFile } from "node:fs/promises";
import { destinations } from "../src/data.ts";
import { copy, stories } from "../src/content.ts";
import { galleryUrl } from "../src/gallery.ts";
import {
  itineraries,
  itineraryUrl,
  sightUrl,
  sights,
} from "../src/itineraries.ts";
import { places, placeUrl } from "../src/places.ts";

const dist = new URL("../dist/", import.meta.url);
const template = await readFile(new URL("index.html", dist), "utf8");
const base = process.env.SITE_URL ? new URL(process.env.SITE_URL) : null;
if (
  base &&
  (!["https:", "http:"].includes(base.protocol) ||
    base.pathname !== "/" ||
    base.search ||
    base.hash)
) {
  throw new Error("SITE_URL must be the site's HTTP(S) origin.");
}
const routes = [
  {
    path: "/planner",
    title: copy.planLabel[0],
    description: copy.tripIntro[0],
  },
  {
    path: "/flights",
    title: copy.flightTitle[0],
    description: copy.flightIntro[0],
  },
  ...places.map((p) => ({
    path: placeUrl(p).replace("/cities/", "/destinations/"),
    title: p.name[0],
    description: p.description[0],
  })),
  {
    path: "/",
    title: `Wayfarer · ${copy.homeTitle[0]} ${copy.homeAccent[0]}`,
    description: copy.homeIntro[0],
    image: "manarola-hero",
  },
  {
    path: "/destinations",
    title: copy.destinations[0],
    description: copy.catalogText[0],
  },
  {
    path: "/experiences",
    title: copy.experiencesTitle[0],
    description: copy.experiencesText[0],
  },
  {
    path: "/journal",
    title: copy.storiesTitle[0],
    description: copy.footerIntro[0],
  },
  {
    path: "/reviews",
    title: copy.reviews[0],
    description: copy.reviewsIntro[0],
  },
  {
    path: "/favorites",
    title: copy.favorites[0],
    description: copy.favoritesText[0],
    noIndex: true,
  },
  ...["about", "privacy", "terms", "contact"].map((key) => ({
    path: "/" + key,
    title: copy[key][0],
    description: copy.footerIntro[0],
  })),
  ...destinations.map((guide) => ({
    path: "/destinations/" + guide.slug,
    title: guide.country[0],
    description: guide.summary[0],
    image: guide.images[0],
  })),
  {
    path: "/galleries",
    title: copy.galleryTitle[0],
    description: copy.galleryIntro[0],
    image: destinations[0].images[0],
  },
  ...destinations.map((guide) => ({
    path: galleryUrl(guide.slug),
    title: guide.country[0] + " · " + copy.gallery[0],
    description: guide.summary[0],
    image: guide.images[0],
  })),
  { path: "/cities", title: copy.cities[0], description: copy.citiesIntro[0] },
  { path: "/plan", title: copy.trip[0], description: copy.tripIntro[0] },
  {
    path: "/profile",
    title: copy.profile[0],
    description: copy.profileIntro[0],
    noIndex: true,
  },
  ...places.map((place) => ({
    path: placeUrl(place),
    title: place.name[0],
    description: place.description[0],
    image: place.destination.images[0],
  })),
  {
    path: "/routes",
    title: copy.routeIndex[0],
    description: copy.routeIntro[0],
  },
  {
    path: "/sights",
    title: copy.sightIndex[0],
    description: copy.sightIntro[0],
  },
  ...itineraries.map((route) => ({
    path: itineraryUrl(route.slug),
    title: route.title[0],
    description: route.description[0],
    image: route.photo,
  })),
  ...sights.map(({ place, photo }) => ({
    path: sightUrl(place.slug),
    title: place.name[0],
    description: place.description[0],
    image: photo,
  })),
  ...stories.map((story) => ({
    path: "/journal/" + story.slug,
    title: story.title[0],
    description: story.summary[0],
    image: destinations.find((guide) => guide.slug === story.guide)?.images[0],
  })),
];

const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const externalUrl = (path) => (base ? new URL(path, base).href : path);

for (const route of [
  ...routes,
  {
    path: "/404",
    title: copy.notFound[0],
    description: copy.notFoundText[0],
    noIndex: true,
  },
]) {
  const title = escape(
    route.path === "/" ? route.title : route.title + " · Wayfarer",
  );
  const description = escape(route.description);
  const imageUrl = escape(
    externalUrl("/images/" + (route.image ?? "manarola-hero") + (route.image?.startsWith("atlas-") ? ".jpg" : ".webp")),
  );
  const canonical =
    base && !route.noIndex
      ? `<link rel="canonical" href="${escape(externalUrl(route.path))}" />`
      : "";
  const pageTemplate = route.path === "/"
    ? template.replace("</head>", '<link rel="preload" as="image" fetchpriority="high" href="/images/hero-italy-wide.jpg" media="(min-width:651px)" /><link rel="preload" as="image" fetchpriority="high" href="/images/hero-italy-mobile.jpg" media="(max-width:650px)" /></head>')
    : template;
  const html = pageTemplate
    .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
    .replace(
      /(<meta\s+name="description"\s+content=")[^"]*/,
      (_, prefix) => prefix + description,
    )
    .replace(
      /(<meta\s+property="og:title"\s+content=")[^"]*/,
      (_, prefix) => prefix + title,
    )
    .replace(
      /(<meta\s+property="og:description"\s+content=")[^"]*/,
      (_, prefix) => prefix + description,
    )
    .replace(
      /(<meta\s+property="og:image"\s+content=")[^"]*/,
      (_, prefix) => prefix + imageUrl,
    )
    .replace(
      /(<meta\s+name="robots"\s+content=")[^"]*/,
      (_, prefix) =>
        prefix + (route.noIndex ? "noindex,follow" : "index,follow"),
    )
    .replace("</head>", () => canonical + "\n  </head>");
  const file =
    route.path === "/" ? "index.html" : route.path.slice(1) + ".html";
  const output = new URL(file, dist);
  await mkdir(new URL(".", output), { recursive: true });
  await writeFile(output, html);
}

if (base) {
  const entries = routes
    .filter((route) => !route.noIndex)
    .map(
      (route) => `  <url><loc>${escape(externalUrl(route.path))}</loc></url>`,
    );
  await writeFile(
    new URL("sitemap.xml", dist),
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      entries.join("\n") +
      "\n</urlset>\n",
  );
  await writeFile(
    new URL("robots.txt", dist),
    "User-agent: *\nAllow: /\nSitemap: " + externalUrl("/sitemap.xml") + "\n",
  );
}
