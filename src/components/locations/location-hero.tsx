import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Eyebrow from "#/components/about/eyebrow";
import { ORG } from "#/content/about";
import { WORKING_MODEL, type Location } from "#/content/locations";

export default function LocationHero({ location }: { location: Location }) {
  const facts = [
    { label: "Serving", value: `${location.city}, ${location.state}` },
    {
      label: "Studio base",
      value: `${ORG.location.locality}, ${ORG.location.region}, ${ORG.location.country}`,
    },
    { label: "How we work", value: location.howWeWork ?? WORKING_MODEL },
    { label: "We reply", value: ORG.replyTime },
  ];

  return (
    <section className="bg-[#E9F0E3] pb-12 pt-8 lg:pb-16 lg:pt-12">
      <div className="mx-auto max-w-360 px-6 lg:px-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 font-montserrat text-[13px] text-[#647466]">
            <li>
              <Link to="/" className="transition-colors hover:text-[#19382B]">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link
                to="/web-designer-in"
                className="transition-colors hover:text-[#19382B]"
              >
                Locations
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-[#19382B]">
              {location.city}
            </li>
          </ol>
        </nav>

        <Eyebrow onLoad className="mt-8 lg:mt-9">
          Web design / {location.city}
        </Eyebrow>

        <h1 style={{ "--reveal-delay": "80ms" } as React.CSSProperties} className="mt-6 max-w-250 text-[44px] leading-12 text-[#123D2B] lg:mt-7 lg:text-[80px] lg:leading-22 reveal-load">
          {location.h1}
        </h1>

        <p style={{ "--reveal-delay": "160ms" } as React.CSSProperties} className="mt-6 max-w-3xl font-montserrat text-lg leading-7 text-[#123D2B] lg:mt-8 lg:text-[22px] lg:leading-8 reveal-load">
          {location.lede}
        </p>

        <div style={{ "--reveal-delay": "240ms" } as React.CSSProperties} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 reveal-load">
          <Link
            to="/contact"
            className="inline-flex h-13 items-center gap-8 rounded-[3px] bg-[#123D2B] pl-5.75 pr-6 font-montserrat text-[13px] text-[#F5F7EF] transition-colors hover:bg-[#19382B]"
          >
            Start a project
            <ArrowUpRight className="size-4" strokeWidth={1.5} />
          </Link>
          <Link
            to="/work"
            className="border-b border-[#197044] pb-0.5 font-montserrat text-[13px] text-[#197044] transition-opacity hover:opacity-70"
          >
            See our work
          </Link>
        </div>

        <dl style={{ "--reveal-delay": "320ms" } as React.CSSProperties} className="mt-10 grid gap-6 border-y border-[#CFDAC8] py-6 font-montserrat sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 reveal-load">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-[11px] uppercase tracking-[1px] text-[#647466]">
                {fact.label}
              </dt>
              <dd className="mt-1.5 text-sm leading-5 text-[#123D2B]">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
