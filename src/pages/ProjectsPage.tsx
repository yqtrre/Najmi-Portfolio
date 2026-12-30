import { useCallback, useEffect, useRef, useState } from 'react';
import { Box, ArrowRight } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { ProjectVisual } from '../components/ProjectVisuals';

interface ProjectsPageProps {
  onOpenProject: (project: ProjectItem) => void;
}

const FILTER_TABS: {
  id: ProjectCategory;
  label: string;
  hoverClass: string;
}[] = [
  { id: 'all', label: 'All', hoverClass: '' },
  { id: 'software', label: 'Software Dev', hoverClass: 'hover:bg-pastel-blue' },
  {
    id: 'networking',
    label: 'Networking & Infra',
    hoverClass: 'hover:bg-pastel-lavender',
  },
  { id: 'data', label: 'Data Analysis', hoverClass: 'hover:bg-pastel-mint' },
  {
    id: 'leadership',
    label: 'Leadership/Events',
    hoverClass: 'hover:bg-pastel-olive',
  },
];

export function ProjectsPage({ onOpenProject }: ProjectsPageProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const pillRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const positionPill = useCallback((id: ProjectCategory, instant = false) => {
    const pill = pillRef.current;
    const target = tabRefs.current[id];
    if (!pill || !target) return;

    if (instant) pill.style.transition = 'none';
    pill.style.width = `${target.offsetWidth}px`;
    pill.style.height = `${target.offsetHeight}px`;
    pill.style.transform = `translate3d(${target.offsetLeft}px, ${target.offsetTop}px, 0)`;

    if (instant) {
      void pill.offsetWidth;
      pill.style.transition = '';
    }
  }, []);

  useEffect(() => {
    positionPill(filter, false);
  }, [filter, positionPill]);

  useEffect(() => {
    const onResize = () => positionPill(filter, true);
    positionPill(filter, true);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => positionPill(filter, true));
    }
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [filter, positionPill]);

  const filteredProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      {/* Page Header & Filterable Category Tabs */}
      <section aria-labelledby="showcase-heading" className="flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-4 max-w-3xl">
          <span className="inline-flex w-fit items-center gap-2 px-3.5 py-1.5 rounded-full bg-pastel-sand text-on-surface border border-outline font-mono text-mono-sm">
            <Box className="w-4 h-4 shrink-0" />
            <span>Work Produced &amp; Case Studies</span>
          </span>
          <h1
            id="showcase-heading"
            className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-on-surface leading-tight"
          >
            Projects &amp;{' '}
            <span className="inline-block px-4 py-0.5 rounded-full border-[1.5px] border-outline bg-pastel-sand/50">
              Systems
            </span>{' '}
            Built
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            A curated collection of software engineering builds, self-hosted virtualization infrastructure, network security labs, statistical analyses, and faculty event operations.
          </p>
        </div>

        {/* Filterable Category Tabs with Sliding Active Background */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="relative flex flex-wrap items-center gap-3 pt-2"
        >
          <span
            ref={pillRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 rounded-full bg-primary transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] z-0"
          />
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`relative z-10 min-h-[44px] inline-flex items-center px-5 py-2 rounded-full border border-outline font-label text-label-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-transparent text-on-primary'
                    : `bg-surface-container text-on-surface ${tab.hoverClass}`
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Detailed Project Grid */}
      <section
        aria-label="Projects Grid"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
      >
        {filteredProjects.map((project, idx) => (
          <article
            key={`${filter}-${project.id}`}
            style={{ animationDelay: `${idx * 45}ms` }}
            className="filter-reveal bento-card group h-full flex flex-col justify-between rounded-xl bg-surface-container border border-outline overflow-hidden"
          >
            <div className="flex flex-col">
              <div className={`p-4 ${project.accentBg} border-b border-outline`}>
                <div className="aspect-video w-full overflow-hidden rounded-lg bg-surface-container border border-outline">
                  <ProjectVisual project={project} />
                </div>
              </div>
              <div className="p-6 flex flex-col gap-3">
                <h2 className="font-title text-title-lg font-bold text-on-surface">
                  {project.title}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {project.summary}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tag}
                      className={`font-mono text-mono-sm text-on-surface ${
                        tagIdx < 2 ? project.accentBg : 'bg-surface-container-low'
                      } border border-outline px-2.5 py-0.5 rounded-full`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <footer className="px-6 pb-6 pt-4 border-t border-outline-variant flex items-center justify-between gap-3">
              <span className="font-mono text-mono-sm text-on-surface-variant">
                {project.categoryLabel}
              </span>
              <button
                type="button"
                onClick={() => onOpenProject(project)}
                className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary shrink-0 whitespace-nowrap cursor-pointer"
              >
                <span>View Case Study</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </footer>
          </article>
        ))}
      </section>
    </>
  );
}
