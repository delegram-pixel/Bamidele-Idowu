import { ArrowUpRight } from "lucide-react";

import { TrackedLink } from "@/components/analytics/TrackedLink";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectArt } from "@/components/projects/ProjectArt";
import { ProjectRail } from "@/components/projects/ProjectRail";
import { ProjectSpread } from "@/components/projects/ProjectSpread";
import { Section, SectionHeading } from "@/components/ui/Section";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SECTION_IDS } from "@/data/nav";
import { getFeaturedProjects, getPublishedProjects } from "@/data/projects";
import { ANALYTICS_EVENTS } from "@/lib/analytics/events";

/**
 * Selected Work (PRD section 7.3, design-brief sections 8 and 9).
 *
 * A Server Component that fetches published, featured projects and hands the
 * pre-rendered spreads to the client-side rail as children. That split matters:
 * the rail needs to be a Client Component to manage scrolling, but the project
 * content itself stays server-rendered, so it is in the initial HTML and does
 * not inflate the client bundle.
 *
 * The rail owns the index counter and the index list, because it already owns
 * the `activeIndex` they render. Passing titles down for the list keeps that
 * state in one place rather than duplicating an observer here.
 */
export function SelectedWork() {
  const featuredProjects = getFeaturedProjects();
  const moreProjects = getPublishedProjects().filter((project) => !project.featured);

  if (featuredProjects.length === 0 && moreProjects.length === 0) {
    return null;
  }

  return (
    <Section id={SECTION_IDS.work} ariaLabel="Selected work">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Things I have built"
            description="A few projects, with the problem each one solved and what I actually did."
          />
        </Reveal>
      </div>

      {featuredProjects.length > 0 ? (
        <div className="container-page mt-14 lg:mt-20">
          <ProjectRail
            itemCount={featuredProjects.length}
            labels={featuredProjects.map((project) => project.title)}
          >
            {featuredProjects.map((project, index) => (
              <ProjectSpread
                key={project.slug}
                project={project}
                index={index}
                total={featuredProjects.length}
              />
            ))}
          </ProjectRail>
        </div>
      ) : null}

      {moreProjects.length > 0 ? (
        <div className="container-page mt-14 lg:mt-20">
          <h3 className="text-ink text-2xl sm:text-3xl">More projects</h3>
          <ul className="divide-line border-line mt-6 divide-y border-y">
            {moreProjects.map((project) => (
              <li key={project.slug}>
                <TrackedLink
                  href={`/work/${project.slug}`}
                  event={ANALYTICS_EVENTS.projectOpen}
                  eventProps={{ slug: project.slug, source: "work" }}
                  aria-labelledby={`more-project-${project.slug}`}
                  className="group flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:gap-6"
                >
                  {project.coverImage ? (
                    <ProjectArt
                      project={project}
                      className="rounded-plate border-line aspect-video shrink-0 border sm:w-44 lg:w-52"
                      sizes="(min-width: 1024px) 13rem, (min-width: 640px) 11rem, 100vw"
                    />
                  ) : null}
                  <div className="flex flex-1 items-center justify-between gap-4 sm:gap-8">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span
                          id={`more-project-${project.slug}`}
                          className="font-display text-ink decoration-line-strong group-hover:decoration-ink text-2xl underline underline-offset-4"
                        >
                          {project.title}
                        </span>
                        <StatusBadge status={project.status} />
                      </div>
                      <p className="text-ink-muted mt-2 max-w-2xl text-base leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="text-ink size-5 shrink-0"
                    />
                  </div>
                </TrackedLink>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Section>
  );
}
