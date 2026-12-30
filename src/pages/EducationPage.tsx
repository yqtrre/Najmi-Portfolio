import { useEffect, useRef, useState } from 'react';
import {
  GraduationCap,
  ChevronDown,
  GitBranch,
  Box,
  Database,
  Network,
  BarChart3,
  MonitorSmartphone,
  Trophy,
  Flag,
} from 'lucide-react';
import { COURSEWORK, EDUCATION_TIMELINE } from '../data/portfolio';

const courseworkIcons = {
  account_tree: GitBranch,
  deployed_code: Box,
  database: Database,
  hub: Network,
  bar_chart: BarChart3,
  devices: MonitorSmartphone,
};

export function EducationPage() {
  const [expandedKey, setExpandedKey] = useState<string | null>('utem');
  const trackRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    function updateLine() {
      ticking = false;
      const track = trackRef.current;
      const line = lineRef.current;
      if (!track || !line) return;
      const rect = track.getBoundingClientRect();
      const triggerPoint = window.innerHeight * 0.78;
      const filled = Math.min(
        1,
        Math.max(0.28, (triggerPoint - rect.top) / Math.max(1, rect.height))
      );
      line.style.transform = `scaleY(${filled.toFixed(3)})`;
    }
    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateLine);
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    updateLine();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Page Header */}
      <section aria-labelledby="academic-heading" className="flex flex-col gap-4 max-w-3xl">
        <span className="inline-flex w-fit items-center gap-2 px-3.5 py-1.5 rounded-full bg-pastel-blue text-on-surface border border-outline font-mono text-mono-sm">
          <GraduationCap className="w-4 h-4 shrink-0" />
          <span>Education &amp; Coursework</span>
        </span>
        <h1
          id="academic-heading"
          className="font-display text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface"
        >
          Academic{' '}
          <span className="inline-block px-3 py-0.5 rounded-full border-[1.5px] border-outline bg-pastel-lavender/50">
            History
          </span>
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant text-pretty">
          Formal computer science education, core technical coursework at UTeM FTMK, and student leadership roles across faculty and university sports committees.
        </p>
      </section>

      {/* Vertical Interactive Timeline */}
      <section aria-labelledby="timeline-heading" className="flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2
            id="timeline-heading"
            className="font-display text-headline-md uppercase text-on-surface"
          >
            Education Timeline
          </h2>
          <span className="px-3 py-1 rounded-full bg-surface-container border border-outline font-mono text-mono-sm text-on-surface">
            Click an institution to expand
          </span>
        </div>

        <div ref={trackRef} className="relative pl-8 flex flex-col gap-6 ml-3">
          {/* Scroll-Animated Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-1 bg-outline-variant/60 rounded-full overflow-hidden"
          >
            <div
              ref={lineRef}
              className="w-full h-full bg-secondary origin-top scale-y-0 transition-transform duration-150 ease-out"
            />
          </div>

          {EDUCATION_TIMELINE.map((item) => {
            const isOpen = expandedKey === item.key;
            return (
              <div key={item.key} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[41px] top-6 w-4 h-4 rounded-full transition-colors duration-150 ${
                    isOpen
                      ? 'bg-secondary ring-4 ring-secondary/20'
                      : 'bg-surface-container border-2 border-outline'
                  }`}
                />
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedKey(isOpen ? null : item.key)}
                  className="bento-card w-full text-left p-6 rounded-xl bg-surface-container border border-outline hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary flex flex-col gap-0 cursor-pointer"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 w-full">
                    <div className="flex flex-col gap-1 min-w-0 flex-1">
                      <span
                        className={`font-mono text-mono-sm tabular-nums ${
                          item.periodHighlight
                            ? 'text-secondary font-semibold'
                            : 'text-on-surface-variant'
                        }`}
                      >
                        {item.period}
                      </span>
                      <h3 className="font-title text-title-lg font-bold text-on-surface">
                        {item.institution}
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {item.program}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${item.badgeClass} border border-outline text-on-surface font-mono text-mono-sm`}
                      >
                        <span>{item.location}</span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-on-surface transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </div>

                  <div
                    className={`accordion-panel w-full ${isOpen ? 'is-open' : ''}`}
                  >
                    <div className="accordion-inner">
                      <div className="pt-4 mt-4 border-t border-outline-variant flex flex-col gap-2">
                        <p className="font-body text-body-md text-on-surface-variant text-pretty">
                          {item.details}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Highlighted Relevant Coursework Cards */}
      <section aria-labelledby="coursework-heading" className="flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-2">
          <h2
            id="coursework-heading"
            className="font-display text-headline-md uppercase text-on-surface"
          >
            Relevant{' '}
            <span className="inline-block px-3 py-0.5 rounded-full border-[1.5px] border-outline bg-pastel-mint/50">
              Coursework
            </span>
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
            Core FTMK modules forming the foundation for software engineering, data systems, and network infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {COURSEWORK.map((course) => {
            const Icon = courseworkIcons[course.icon];
            return (
              <article
                key={course.title}
                className="bento-card h-full flex flex-col gap-3 p-6 rounded-xl bg-surface-container border border-outline"
              >
                <header className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span
                      className={`w-fit px-2.5 py-0.5 rounded-full ${course.badgeClass} border border-outline font-mono text-mono-sm text-on-surface`}
                    >
                      {course.tag}
                    </span>
                    <h3 className="font-title text-title-lg font-bold text-on-surface">
                      {course.title}
                    </h3>
                  </div>
                  <span
                    className={`inline-flex items-center justify-center w-9 h-9 rounded-md ${course.iconBgClass} border border-outline text-on-surface shrink-0`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                </header>
                <p className="font-body text-body-md text-on-surface-variant">
                  {course.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Academic & Co-Curricular Leadership Highlights */}
      <section aria-labelledby="leadership-heading" className="flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-2">
          <h2
            id="leadership-heading"
            className="font-display text-headline-md uppercase text-on-surface"
          >
            Co-Curricular{' '}
            <span className="inline-block px-3 py-0.5 rounded-full border-[1.5px] border-outline bg-pastel-sand/50">
              Leadership
            </span>
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
            Organizing faculty-level initiatives, coordinating cross-functional teams, and supporting student engagement at UTeM.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          <article className="bento-card h-full p-6 lg:p-8 rounded-xl bg-surface-container border border-outline flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pastel-lavender border border-outline text-on-surface font-mono text-mono-sm">
                  Faculty Society
                </span>
                <Trophy className="w-6 h-6 text-on-surface shrink-0" />
              </div>
              <h3 className="font-title text-title-lg font-bold text-on-surface">
                Deputy President at FICTS
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Served on the Faculty of Information and Communication Technology Society (FICTS) executive committee, planning and executing faculty-wide sports tournaments, recreational programs, and student wellness logistics.
              </p>
            </div>
          </article>

          <article className="bento-card h-full p-6 lg:p-8 rounded-xl bg-surface-container border border-outline flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pastel-mint border border-outline text-on-surface font-mono text-mono-sm">
                  University Sports
                </span>
                <Flag className="w-6 h-6 text-on-surface shrink-0" />
              </div>
              <h3 className="font-title text-title-lg font-bold text-on-surface">
                Head of Sports Committee for SAF-20
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Led the Sports Committee for Sukan Antara Fakulti (SAF-20), coordinating match schedules, team registrations, venue operations, and inter-faculty contingent communications under tight event timelines.
              </p>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
