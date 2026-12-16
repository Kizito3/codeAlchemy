import Reveal from "#/components/reveal";
import Eyebrow from "#/components/about/eyebrow";
import type { Location } from "#/content/locations";

export default function LocationContext({ location }: { location: Location }) {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-360 px-6 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-[520fr_760fr] lg:gap-16">
          <div>
            <Eyebrow>In {location.city}</Eyebrow>
            <Reveal as="h2" delay={80} className="mt-6 text-[44px] leading-12 text-[#19382B] lg:text-[56px] lg:leading-15">
              {location.industriesHeading}
            </Reveal>
            <Reveal delay={160} className="mt-6 flex flex-col gap-4 font-montserrat text-base leading-6.75 text-[#647466]">
              {location.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>
          </div>

          <ol className="grid gap-5 md:grid-cols-2 lg:gap-6">
            {location.industries.map((item, i) => (
              <Reveal as="li" delay={(i % 2) * 100}
                key={item.title}
                className="border border-[#CFDAC8] bg-[#F5F7EF] p-6 lg:p-8"
              >
                <span className="font-serif text-2xl text-[#197044]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-[26px] leading-8 text-[#19382B]">
                  {item.title}
                </h3>
                <p className="mt-3 font-montserrat text-[15px] leading-6.5 text-[#647466]">
                  {item.text}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mt-12 border-l-2 border-[#197044] bg-[#F5F7EF] px-6 py-6 lg:mt-16 lg:px-8">
          <p className="font-montserrat text-[11px] uppercase tracking-[1px] text-[#197044]">
            How people in {location.city} find you
          </p>
          <p className="mt-3 max-w-3xl font-montserrat text-[15px] leading-6.5 text-[#123D2B]">
            {location.searchNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
