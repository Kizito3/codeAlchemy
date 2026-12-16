import Reveal from "#/components/reveal";
import { MISSION } from "#/content/about";
import Eyebrow from "./eyebrow";

export default function AboutMission() {
  return (
    <section className="bg-[#E9F0E3] py-16 lg:py-24">
      <div className="mx-auto max-w-360 px-6 lg:px-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal as="img"
            src={MISSION.image.src}
            alt={MISSION.image.alt}
            loading="lazy"
            decoding="async"
            className="aspect-4/5 w-full object-cover"
          />

          <div>
            <Eyebrow>Mission &amp; vision</Eyebrow>
            <Reveal as="h2" delay={80} className="mt-6 text-[44px] leading-12 text-[#19382B] lg:text-[56px] lg:leading-15">
              What we’re here to do.
            </Reveal>

            <Reveal as="h3" delay={120} className="mt-8 text-[26px] leading-8 text-[#19382B]">Our mission</Reveal>
            <Reveal as="p" delay={160} className="mt-3 font-montserrat text-base leading-7 text-[#647466]">
              {MISSION.mission}
            </Reveal>

            <Reveal as="h3" delay={120} className="mt-8 text-[26px] leading-8 text-[#19382B]">Our vision</Reveal>
            <Reveal as="p" delay={160} className="mt-3 font-montserrat text-base leading-7 text-[#647466]">
              {MISSION.vision}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}