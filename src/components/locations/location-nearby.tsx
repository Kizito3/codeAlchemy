import Reveal from "#/components/reveal";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Eyebrow from "#/components/about/eyebrow";
import { getLocation, type Location } from "#/content/locations";

export default function LocationNearby({ location }: { location: Location }) {
  const related = location.related
    .map((slug) => getLocation(slug))
    .filter((l): l is Location => Boolean(l));

  if (related.length === 0) return null;

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-360 px-6 lg:px-20">
        <Eyebrow>Also serving</Eyebrow>
        <Reveal as="h2" delay={80} className="mt-6 max-w-3xl text-[36px] leading-10 text-[#19382B] lg:text-[44px] lg:leading-12">
          Working with businesses across Nigeria.
        </Reveal>

        <Reveal as="ul" delay={160} className="mt-8 divide-y divide-[#E3EADD] border-y border-[#E3EADD]">
          {related.map((l) => (
            <li key={l.slug}>
              <Link
                to="/web-designer-in/$city"
                params={{ city: l.slug }}
                className="group flex items-center justify-between gap-4 py-5"
              >
                <span>
                  <span className="block text-[24px] leading-8 text-[#19382B] transition-colors group-hover:text-[#197044]">
                    Web designer in {l.city}
                  </span>
                  <span className="mt-1 block font-montserrat text-xs text-[#647466]">
                    {l.state}
                  </span>
                </span>
                <ArrowUpRight
                  className="size-4 shrink-0 text-[#19382B] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </Link>
            </li>
          ))}
        </Reveal>

        <Link
          to="/web-designer-in"
          className="mt-8 inline-block border-b border-[#197044] pb-0.5 font-montserrat text-[13px] text-[#197044] transition-opacity hover:opacity-70"
        >
          See all locations
        </Link>
      </div>
    </section>
  );
}
