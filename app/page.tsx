import { Footer } from "@/components/layout/Footer";
import { ConsoleEgg } from "@/components/fx/ConsoleEgg";
import { Preloader } from "@/components/fx/Preloader";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollUI } from "@/components/layout/ScrollUI";
import { personal } from "@/data/personal";
import { activeSocials } from "@/data/socials";
import { skillGroups } from "@/data/skills";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/contact/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { Story } from "@/components/sections/story/Story";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: personal.role,
  description: personal.intro,
  email: `mailto:${personal.email}`,
  telephone: personal.phone.replace(/\s/g, ""),
  address: { "@type": "PostalAddress", addressLocality: "Noida", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: personal.education.school },
  worksFor: { "@type": "Organization", name: personal.current.company },
  sameAs: activeSocials.map((s) => s.href),
  knowsAbout: skillGroups.flatMap((g) => g.items),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Preloader />
      <ConsoleEgg />
      <ScrollUI />
      <a
        href="#main"
        className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-full bg-fg px-4 py-2 text-sm font-medium text-ink transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <Story />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
