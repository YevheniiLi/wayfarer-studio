import {
  Component,
  Suspense,
  lazy,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import type { ReactNode } from "react";
import { Header, Footer } from "./components/layout";
import { PageHeading, imagePath } from "./components/shared";
import { destinations, localize } from "./data";
import { stories } from "./content";
import { galleryUrl } from "./gallery";
import { itineraryUrl, itineraries, sightUrl, sights } from "./itineraries";
import { places, placeUrl } from "./places";
import type { InfoPageName } from "./pages/Editorial";
import { Link, useLocation, usePreferences } from "./state";

const RouteList = lazy(() =>
  import("./pages/Routes").then((m) => ({ default: m.RouteList })),
);
const RouteDetail = lazy(() =>
  import("./pages/Routes").then((m) => ({ default: m.RouteDetail })),
);
const Sights = lazy(() =>
  import("./pages/Routes").then((m) => ({ default: m.Sights })),
);
const SightDetail = lazy(() =>
  import("./pages/Routes").then((m) => ({ default: m.SightDetail })),
);
const Reviews = lazy(() => import("./pages/Reviews"));
const Planner = lazy(() => import("./pages/Planner"));
const Flights = lazy(() => import("./pages/Flights"));
import Home from "./pages/Home";
const Catalog = lazy(() =>
  import("./pages/Catalog").then((module) => ({ default: module.Catalog })),
);
const Favorites = lazy(() =>
  import("./pages/Catalog").then((module) => ({ default: module.Favorites })),
);
const Experiences = lazy(() =>
  import("./pages/Catalog").then((module) => ({ default: module.Experiences })),
);
const Galleries = lazy(() =>
  import("./pages/Galleries").then((module) => ({ default: module.Galleries })),
);
const DestinationGallery = lazy(() =>
  import("./pages/Galleries").then((module) => ({
    default: module.DestinationGallery,
  })),
);
const Cities = lazy(() =>
  import("./pages/Places").then((module) => ({ default: module.Cities })),
);
const CityDetail = lazy(() =>
  import("./pages/Places").then((module) => ({ default: module.CityDetail })),
);
const Profile = lazy(() =>
  import("./pages/Member").then((module) => ({ default: module.Profile })),
);
const PlanTrip = lazy(() =>
  import("./pages/Member").then((module) => ({ default: module.PlanTrip })),
);
const Guide = lazy(() => import("./pages/Guide"));
const Journal = lazy(() =>
  import("./pages/Editorial").then((module) => ({ default: module.Journal })),
);
const Article = lazy(() =>
  import("./pages/Editorial").then((module) => ({ default: module.Article })),
);
const InfoPage = lazy(() =>
  import("./pages/Editorial").then((module) => ({ default: module.InfoPage })),
);

export default function App() {
  const location = useLocation();
  const pathname = location.split("?")[0].replace(/\/+$/, "") || "/";
  const { language, t } = usePreferences();
  const previousPath = useRef(pathname);
  const main = useRef<HTMLElement>(null);
  const slug = pathname.split("/")[2];
  const guide =
    pathname === "/destinations/" + slug
      ? destinations.find((item) => item.slug === slug)
      : undefined;
  const gallery =
    pathname === galleryUrl(slug)
      ? destinations.find((item) => item.slug === slug)
      : undefined;
  const city =
    pathname.startsWith("/cities/") || pathname.startsWith("/destinations/")
      ? places.find(
          (place) =>
            placeUrl(place) ===
            pathname.replace(/^\/destinations\//, "/cities/"),
        )
      : undefined;
  const itinerary = pathname.startsWith("/routes/")
    ? itineraries.find((route) => itineraryUrl(route.slug) === pathname)
    : undefined;
  const sight = pathname.startsWith("/sights/")
    ? sights.find((item) => sightUrl(item.place.slug) === pathname)
    : undefined;
  const story =
    pathname === "/journal/" + slug
      ? stories.find((item) => item.slug === slug)
      : undefined;
  const info: InfoPageName | null =
    pathname === "/about" ||
    pathname === "/contact" ||
    pathname === "/privacy" ||
    pathname === "/terms"
      ? (pathname.slice(1) as InfoPageName)
      : null;

  let page = <NotFound />;
  let title = t("notFound");
  let description = t("notFoundText");
  let shareImage = "/images/manarola-hero.webp";

  if (pathname === "/") {
    page = <Home />;
    title = t("homeTitle") + " " + t("homeAccent");
    description = t("homeIntro");
  } else if (pathname === "/planner") {
    page = <Planner />;
    title = t("planLabel");
  } else if (pathname === "/flights") {
    page = <Flights />;
    title = t("flightTitle");
  } else if (pathname === "/routes") {
    page = <RouteList />;
    title = t("routeIndex");
    description = t("routeIntro");
  } else if (itinerary) {
    page = <RouteDetail route={itinerary} />;
    title = localize(itinerary.title, language);
    description = localize(itinerary.description, language);
    shareImage = imagePath(itinerary.photo);
  } else if (pathname === "/sights") {
    page = <Sights />;
    title = t("sightIndex");
    description = t("sightIntro");
  } else if (sight) {
    page = <SightDetail sight={sight} />;
    title = localize(sight.place.name, language);
    description = localize(sight.place.description, language);
    shareImage = imagePath(sight.photo);
  } else if (pathname === "/destinations") {
    page = <Catalog />;
    title = t("destinations");
    description = t("catalogText");
  } else if (pathname === "/reviews") {
    page = <Reviews />;
    title = t("reviews");
    description = t("reviewsIntro");
  } else if (pathname === "/favorites") {
    page = <Favorites />;
    title = t("favorites");
    description = t("favoritesText");
  } else if (pathname === "/experiences") {
    page = <Experiences />;
    title = t("experiences");
    description = t("experiencesText");
  } else if (pathname === "/journal") {
    page = <Journal />;
    title = t("storiesTitle");
    description = t("footerIntro");
  } else if (pathname === "/galleries") {
    page = <Galleries />;
    title = t("galleryTitle");
    description = t("galleryIntro");
    shareImage = imagePath(destinations[0].images[0]);
  } else if (gallery) {
    page = <DestinationGallery destination={gallery} />;
    title = localize(gallery.country, language) + " · " + t("gallery");
    description = localize(gallery.summary, language);
    shareImage = imagePath(gallery.images[0]);
  } else if (pathname === "/cities") {
    page = <Cities />;
    title = t("cities");
    description = t("citiesIntro");
  } else if (city) {
    page = <CityDetail place={city} />;
    title = localize(city.name, language);
    description = localize(city.description, language);
    shareImage = imagePath(city.destination.images[0]);
  } else if (pathname === "/profile") {
    page = <Profile />;
    title = t("profile");
    description = t("profileIntro");
  } else if (pathname === "/plan") {
    page = <PlanTrip key={location} />;
    title = t("trip");
    description = t("tripIntro");
  } else if (guide) {
    page = <Guide destination={guide} key={guide.slug} />;
    title = localize(guide.country, language);
    description = localize(guide.summary, language);
    shareImage = imagePath(guide.images[0]);
  } else if (story) {
    page = <Article story={story} />;
    title = localize(story.title, language);
    description = localize(story.summary, language);
    const storyGuide = destinations.find((item) => item.slug === story.guide);
    if (storyGuide) shareImage = imagePath(storyGuide.images[0]);
  } else if (info) {
    page = <InfoPage name={info} />;
    title = t(info);
    description = t("footerIntro");
  }
  const fullTitle =
    pathname === "/" ? "Wayfarer · " + title : title + " · Wayfarer";

  useEffect(() => {
    document.title = fullTitle;
    const metadata = {
      'meta[name="description"]': description,
      'meta[property="og:title"]': fullTitle,
      'meta[property="og:description"]': description,
      'meta[property="og:image"]': new URL(shareImage, window.location.origin)
        .href,
      'meta[name="robots"]':
        pathname === "/favorites" ||
        pathname === "/profile" ||
        title === t("notFound")
          ? "noindex,follow"
          : "index,follow",
    };
    for (const [selector, content] of Object.entries(metadata))
      document.querySelector(selector)?.setAttribute("content", content);
  }, [fullTitle, description, shareImage, pathname, title, t]);

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    window.scrollTo({ top: 0, behavior: "instant" });
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        <PageBoundary
          key={pathname}
          errorTitle={t("error")}
          retryLabel={t("retry")}
        >
          <Suspense
            fallback={
              <p className="shell loading" role="status">
                {t("loading")}
              </p>
            }
          >
            <div className="route-page" key={pathname}>
              {page}
            </div>
          </Suspense>
        </PageBoundary>
      </main>
      <Footer />
    </>
  );
}

function NotFound() {
  const { t } = usePreferences();
  return (
    <div className="shell inner-page">
      <PageHeading
        label="404"
        title={t("notFound")}
        description={t("notFoundText")}
      />
      <Link href="/" className="button button-primary">
        {t("backHome")}
      </Link>
    </div>
  );
}

class PageBoundary extends Component<
  { children: ReactNode; errorTitle: string; retryLabel: string },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError)
      return (
        <div className="shell inner-page">
          <PageHeading title={this.props.errorTitle} />
          <button
            className="button button-primary"
            onClick={() => window.location.reload()}
          >
            {this.props.retryLabel}
          </button>
        </div>
      );
    return this.props.children;
  }
}
