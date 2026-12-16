import Reveal from "#/components/reveal";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Eyebrow from "#/components/about/eyebrow";
import { SOLUTIONS } from "#/content/solutions";
import type { Location } from "#/content/locations";

export default function LocationServices({ location }: { location: Location }) {
  return (
    <section className="bg-[#E9F0E3] py-16 lg:py-24">
      <div className="mx-auto max-w-360 px-6 lg:px-20">
        <Eyebrow>What we build</Eyebrow>
        <Reveal as="h2" delay={80} className="mt-6 max-w-3xl text-[44px] leading-12 text-[#19382B] lg:text-[56px] lg:leading-15">
          Websites and systems for {location.city} businesses.
        </Reveal>
        <Reveal as="p" delay={160} className="mt-6 max-w-2xl font-montserrat text-base leading-7 text-[#647466]">
          Choose the kind of website you need to see how we’d approach it for a
          business in {location.city}.
        </Reveal>

        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
          {SOLUTIONS.map((s, index) => (
            <Reveal as="li" delay={(index % 4) * 100} key={s.slug}>
              <Link
                to="/solutions/$slug"
                params={{ slug: s.slug }}
                className="group flex h-full flex-col border border-[#CFDAC8] bg-white p-6 transition-colors hover:border-[#197044]"
              >
                <p className="font-montserrat text-[11px] uppercase tracking-[1px] text-[#197044]">
                  {s.label}
                </p>
                <p className="mt-3 font-montserrat text-xs leading-5 text-[#647466]">
                  For {s.audience.toLowerCase()}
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
      </div>
    </section>
  );
}
