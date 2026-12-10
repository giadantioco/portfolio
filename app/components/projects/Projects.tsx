"use client";

import CarouselCard from "./CarouselCard";
import { myProjects } from "@/data/projectsData";
import { useInfiniteCarousel } from "@/hooks/useInfiniteCarousel";
import { useCarouselTouch } from "@/hooks/useCarouselTouch";
import { SkillBadge } from "../atoms";
import LinkButton from "../atoms/LinkButton";

export default function Projects() {
  const { visibleItems, scroll, activeIndex } = useInfiniteCarousel(myProjects);
  const { handleTouchStart, handleTouchEnd } = useCarouselTouch(
    () => scroll("left"),
    () => scroll("right"),
  );

  const activeProject = visibleItems.find(
    (item) => item.position === "active",
  )?.project;

  return (
    <section className="relative min-h-screen border-b border-melon/30 overflow-hidden" id="projects">
      <div className="flex min-h-screen flex-col justify-center py-20">
        {/* Heading */}
        <div className="mx-auto mb-15 w-full max-w-wrap px-6">
          <div className="text-center" translate="no">
            <h2 className="flex flex-col items-center justify-center gap-2 font-mono text-base text-off-white md:flex-row md:gap-4 md:text-lg">
              Here are a few
              <span className="font-display text-4xl leading-tight tracking-tighter text-melon md:text-6xl">
                Projects
              </span>
              I loved working on
            </h2>
          </div>
        </div>

        {/* Project title */}
        <div className="mb-6 h-8 text-center">
          <h3
            translate="no"
            className="font-display text-3xl font-bold leading-none tracking-tight text-off-white md:text-2xl"
          >
            {activeProject?.name}
          </h3>
        </div>

        {/* Carousel */}
        <div
          className="relative mx-auto h-75 w-full overflow-hidden md:h-80 lg:h-90 xl:h-105 2xl:h-150"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {visibleItems.map(({ project, position }) => (
            <CarouselCard
              key={project.id}
              project={project}
              position={position}
            />
          ))}

          {/* Navigation */}
          <div className="absolute inset-x-0 px-6 top-1/2 -translate-y-1/2 justify-between hidden md:flex z-999 pointer-events-none">
            <button
              onClick={() => scroll("left")}
              aria-label="Previous project"
              className="p-4 border bg-violet/80 border-pink rounded-[10px] hover:border-melon transition-colors pointer-events-auto"
            >
              <img src="/icons/icon_triangle.svg" alt="arrow" className="w-3 h-3" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Next project"
              className="p-4 border bg-violet/80 border-pink rounded-[10px] hover:border-melon transition-colors pointer-events-auto"
            >
              <img
                src="/icons/icon_triangle.svg"
                alt="arrow"
                className="w-3 h-3 transform rotate-180"
              />
            </button>
          </div>
        </div>

        {/* Active project details (stacked: height = tallest project) */}
        <div className="grid">
          {myProjects.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={project.id}
                className={`col-start-1 row-start-1 flex flex-col items-center gap-4 ${isActive ? "visible" : "invisible"}`}
              >
                {/* Caption */}
                <p className="font-mono text-off-white text-[12px] max-w-md text-center px-6">
                  {project.description}
                </p>
                {/* Tags */}
                <div className="flex flex-wrap justify-center gap-2">
                  {project.tags.map((tag) => (
                    <SkillBadge
                      key={tag}
                      label={tag}
                      size="sm"
                      variant="outline"
                    />
                  ))}
                </div>
                {/* Urls */}
                <div className="flex gap-3">
                  {project.caseStudy && (
                    <LinkButton
                      label="project"
                      href={`/case-studies/${project.slug}`}
                      variant="primary"
                    />
                  )}
                  {project.url && (
                    <LinkButton
                      label="website"
                      href={project.url}
                      variant="primary"
                    />
                  )}
                  {project.github && (
                    <LinkButton
                      label="github"
                      href={project.github}
                      variant="secondary"
                    />
                  )}

                </div>
              </div>
            );
          })}
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center gap-3 mt-8">
          {myProjects.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={project.id}
                onClick={() => {
                  if (index < activeIndex) {
                    scroll("left"); // backwards
                  } else {
                    scroll("right"); // forwards
                  }
                }}
                className="group flex h-6 min-w-6 items-center justify-center"
                aria-label={`Go to project ${index + 1}`}
              >
                <span
                  className={`h-2 w-2 rounded-full transition-all ${isActive
                    ? "bg-melon w-8"
                    : "bg-pink/40 group-hover:bg-pink/60"
                    }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
