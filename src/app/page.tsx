import { PageShell } from "@/components/layout/PageShell";
import { About } from "@/components/sections/About";
import { Blogs } from "@/components/sections/Blogs";
import { Career } from "@/components/sections/Career";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Stats } from "@/components/sections/Stats";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { aboutContent, statsContent } from "@/data/about";
import { blogsContent } from "@/data/blogs";
import { careerContent } from "@/data/career";
import { heroContent } from "@/data/hero";
import { projectsContent } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { buildJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildJsonLd()} />
      <PageShell mainClassName="flex flex-col gap-section">
        <Hero content={heroContent} site={siteConfig} />
        <Reveal>
          <Stats content={statsContent} />
        </Reveal>
        <Reveal>
          <About content={aboutContent} site={siteConfig} />
        </Reveal>
        <Reveal>
          <Career content={careerContent} />
        </Reveal>
        <Reveal>
          <Projects content={projectsContent} />
        </Reveal>
        <Reveal>
          <Blogs content={blogsContent} />
        </Reveal>
      </PageShell>
    </>
  );
}
