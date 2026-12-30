import { useEffect } from 'react';
import {
  X,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Target,
  Wrench,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisuals';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onContact: () => void;
  allProjects: ProjectItem[];
}

export function ProjectCaseStudyModal({
  project,
  onClose,
  onSelectProject,
  onContact,
  allProjects,
}: ProjectCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIdx > 0
      ? allProjects[currentIdx - 1]
      : allProjects[allProjects.length - 1];
  const nextProject =
    currentIdx < allProjects.length - 1
      ? allProjects[currentIdx + 1]
      : allProjects[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-ink-charcoal/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="page-enter relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl bg-surface-container border border-outline shadow-[6px_6px_0px_#1A1A1A] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Header */}
        <div
          className={`p-6 sm:p-8 ${project.accentBg} border-b border-outline flex items-start justify-between gap-4 sticky top-0 z-10`}
        >
          <div className="flex flex-col gap-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-mono-sm text-on-surface">
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.caseStudy.timeframe}</span>
            </div>
            <h2
              id="case-study-title"
              className="font-display text-headline-lg-mobile sm:text-headline-md uppercase text-on-surface leading-tight"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container border border-outline text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 flex flex-col gap-8">
          {/* Visual Banner */}
          <div className="aspect-video w-full overflow-hidden rounded-lg bg-surface-container-low border border-outline">
            <ProjectVisual project={project} interactiveHover={false} />
          </div>

          {/* Highlight Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {project.caseStudy.highlights.map((item) => (
              <div
                key={item.label}
                className="p-4 rounded-lg bg-surface-container-low border border-outline flex flex-col gap-1"
              >
                <span className="font-mono text-mono-sm text-on-surface-variant">
                  {item.label}
                </span>
                <span className="font-title text-title-md font-bold text-on-surface">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          {/* Role & Environment */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 border-y border-outline-variant font-body text-body-md">
            <div>
              <span className="font-semibold text-on-surface">Role: </span>
              <span className="text-on-surface-variant">
                {project.caseStudy.role}
              </span>
            </div>
            <div>
              <span className="font-semibold text-on-surface">Environment: </span>
              <span className="text-on-surface-variant">
                {project.caseStudy.environment}
              </span>
            </div>
          </div>

          {/* Overview & Challenge */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-on-surface">
                <Layers className="w-4 h-4 shrink-0" />
                <h3 className="font-title text-title-md font-bold">Overview</h3>
              </div>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {project.caseStudy.overview}
              </p>
            </section>
            <section className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-on-surface">
                <Target className="w-4 h-4 shrink-0" />
                <h3 className="font-title text-title-md font-bold">
                  Problem &amp; Goals
                </h3>
              </div>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {project.caseStudy.challenge}
              </p>
            </section>
          </div>

          {/* Implementation Details */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-on-surface">
              <Wrench className="w-4 h-4 shrink-0" />
              <h3 className="font-title text-title-lg font-bold">
                Architecture &amp; Execution
              </h3>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.caseStudy.architecture.map((point, i) => (
                <li
                  key={point}
                  className="p-4 rounded-lg bg-surface-container-low border border-outline flex items-start gap-3"
                >
                  <span className="font-mono text-mono-sm font-semibold text-secondary tabular-nums shrink-0 mt-0.5">
                    0{i + 1}.
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Outcomes */}
          <section className="p-6 rounded-xl bg-pastel-mint/45 border border-outline flex flex-col gap-3">
            <h3 className="font-title text-title-md font-bold text-on-surface">
              Key Outcomes
            </h3>
            <ul className="flex flex-col gap-2">
              {project.caseStudy.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 font-body text-body-md text-on-surface"
                >
                  <CheckCircle2 className="w-4 h-4 mt-1 shrink-0 text-success" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Modal Footer Controls */}
          <div className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-surface-container border border-outline font-label text-label-md text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-surface-container border border-outline font-label text-label-md text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                <span>Next Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onContact();
              }}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              <span>Discuss This Build</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
