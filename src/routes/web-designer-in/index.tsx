import Reveal from "#/components/reveal";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import AboutCta from "#/components/about/about-cta";
import Eyebrow from "#/components/about/eyebrow";
import { LOCATIONS, REGION_ORDER } from "#/content/locations";
import { locationsHubJsonLd, seoHead } from "#/lib/seo";

const TITLE = "Web Design & Development Across Nigeria | codeAlchemy";
const DESCRIPTION =
  "codeAlchemy builds websites for businesses across Nigeria, from Owerri, Aba and Umuahia to Port Harcourt, Lagos, Abuja and Yola. Find your city.";

export const Route = createFileRoute("/web-designer-in/")({
  head: () =>
    seoHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/web-designer-in",
      image: "/og-image.png",
      jsonLd: locationsHubJsonLd({
        title: TITLE,
        description: DESCRIPTION,
        path: "/web-designer-in",
        locations: LOCATIONS.map((l) => ({ slug: l.slug, city: l.city })),
      }),
    }),
  component: LocationsPage,
});

function LocationsPage() {
  return (
    <>
      <section className="bg-[#E9F0E3] pb-16 pt-12 lg:pb-26 lg:pt-20">
        <div className="mx-auto max-w-360 px-6 lg:px-20">
          <Eyebrow>Locations</Eyebrow>
          <h1 style={{ "--reveal-delay": "80ms" } as React.CSSProperties} className="mt-6 max-w-250 text-[44px] leading-12 text-[#123D2B] lg:text-[80px] lg:leading-22 reveal-load">
            Web design for businesses across Nigeria.
          </h1>
          <p style={{ "--reveal-delay": "160ms" } as React.CSSProperties} className="mt-6 max-w-2xl font-montserrat text-base leading-7 text-[#647466] lg:text-lg reveal-load">
            codeAlchemy is a web design and development studio based in Owerri.
            We build websites for businesses in cities across the country. Find
            yours to see how we’d approach it.
          </p>

          <div className="mt-12 flex flex-col gap-12 lg:mt-16 lg:gap-16">
            {REGION_ORDER.map((region) => {
              const inRegion = LOCATIONS.filter((l) => l.region === region);
              if (inRegion.length === 0) return null;

              return (
                <Reveal key={region}>
                  <p className="font-montserrat text-[11px] uppercase tracking-[1px] text-[#197044]">
                    {region}
                  </p>
                  <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                    {inRegion.map((l, index) => (
                      <Reveal as="li" delay={(index % 3) * 100} key={l.slug}>
                        <Link
                          to="/web-designer-in/$city"
                          params={{ city: l.slug }}
                          className="group flex h-full flex-col border border-[#CFDAC8] bg-white p-6 transition-colors hover:border-[#197044] lg:p-8"
                        >
                          <p className="font-montserrat text-[11px] uppercase tracking-[1px] text-[#647466]">
                            {l.state}
                          </p>
                          <h2 className="mt-4 text-[28px] leading-9 text-[#19382B]">
                            Web designer in {l.city}
                          </h2>
                          <p className="mt-4 font-montserrat text-[15px] leading-6.5 text-[#647466]">
                            {l.description}
                          </p>
                          <span className="mt-auto flex items-center justify-between pt-6 font-montserrat text-xs text-[#197044]">
                            Learn more
                            <ArrowUpRight
                              className="size-4 text-[#19382B] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                              strokeWidth={1.5}
                            />
                          </span>
                        </Link>
                      </Reveal>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <AboutCta />
    </>
  );
}
