import { Accent, SectionHeading } from "@/components/ui/SectionHeading";
import { CareerTimeline } from "./experience/CareerTimeline";
import { GrowthPath } from "./experience/GrowthPath";

/** Career journey: story strip from the dated journey data, then the interactive milestone timeline. */
export function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-5 py-28 md:px-6 md:py-36">
      <SectionHeading
        index="05"
        eyebrow="Experience"
        title={
          <>
            Where I&apos;ve been <Accent>shipping.</Accent>
          </>
        }
      />

      <GrowthPath />
      <CareerTimeline />
    </section>
  );
}
