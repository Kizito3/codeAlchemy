import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import AboutCta from "#/components/about/about-cta";
import FaqSection from "#/components/home/faq";
import LocationContext from "#/components/locations/location-context";
import LocationHero from "#/components/locations/location-hero";
import LocationNearby from "#/components/locations/location-nearby";
import LocationServices from "#/components/locations/location-services";
import { getLocation } from "#/content/locations";
import { locationJsonLd, seoHead } from "#/lib/seo";

export const Route = createFileRoute("/web-designer-in/$city")({
  remountDeps: ({ params }) => params,
  loader: ({ params }) => {
    const location = getLocation(params.city);
    if (!location) throw notFound();
    return { location };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { location } = loaderData;
    const path = `/web-designer-in/${location.slug}`;

    return seoHead({
      title: location.title,
      description: location.description,
      path,
      image: "/og-image.png",
      jsonLd: locationJsonLd({
        name: `Web design and development in ${location.city}`,
        city: location.city,
        state: location.state,
        description: location.description,
        path,
        dateModified: location.updated,
        faqs: location.faqs,
      }),
    });
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="text-5xl text-[#123D2B]">Page not found.</h1>
      <Link
        to="/web-designer-in"
        className="mt-6 inline-block text-[#197044] underline"
      >
        See all locations
      </Link>
    </div>
  ),
  component: LocationPage,
});

function LocationPage() {
  const { location } = Route.useLoaderData();

  return (
    <>
      <LocationHero location={location} />
      <LocationContext location={location} />
      <LocationServices location={location} />
      <LocationNearby location={location} />
      <FaqSection faqs={location.faqs} />
      <AboutCta />
    </>
  );
}
