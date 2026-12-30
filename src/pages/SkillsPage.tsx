import {
  Terminal,
  Code2,
  Wrench,
  Database,
  GitCommitHorizontal,
  BarChart3,
  Network,
  Server,
  Box,
  ArrowRight,
} from 'lucide-react';
import {
  LANGUAGES_SKILLS,
  TOOLS_PLATFORMS,
  type PageId,
} from '../data/portfolio';

interface SkillsPageProps {
  onNavigate: (page: PageId) => void;
}

const toolIcons = {
  terminal: Terminal,
  database: Database,
  commit: GitCommitHorizontal,
  bar_chart: BarChart3,
  hub: Network,
  dns: Server,
  deployed_code: Box,
};

export function SkillsPage({ onNavigate }: SkillsPageProps) {
  return (
    <>
      {/* Page Header */}
      <section aria-labelledby="skills-heading" className="flex flex-col gap-4 max-w-3xl">
        <span className="inline-flex w-fit items-center gap-2 px-3.5 py-1.5 rounded-full bg-pastel-blue text-on-surface border border-outline font-mono text-mono-sm">
          <Terminal className="w-4 h-4 shrink-0" />
          <span>Technical Stack &amp; Tooling</span>
        </span>
        <h1
          id="skills-heading"
          className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-on-surface leading-tight"
        >
          Technical{' '}
          <span className="inline-block px-4 py-0.5 rounded-full border-[1.5px] border-outline bg-pastel-lavender/40">
            Skills
          </span>{' '}
          &amp; Platforms
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant text-pretty">
          Programming languages, relational databases, network simulation environments, and self-hosted virtualization tools used across academic labs and independent builds.
        </p>
      </section>

      {/* Categorized Technical Skills */}
      <section
        aria-labelledby="languages-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch"
      >
        {/* Languages with Clean Visual Proficiency Dots & Pastel Pill Tags */}
        <article className="bento-card lg:col-span-6 h-full p-6 lg:p-8 rounded-xl bg-surface-container border border-outline flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h2
                  id="languages-heading"
                  className="font-display text-headline-sm uppercase text-on-surface"
                >
                  Languages
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Core programming and query languages for systems, OOP, and analytics.
                </p>
              </div>
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-pastel-blue border border-outline text-on-surface shrink-0">
                <Code2 className="w-5 h-5" />
              </span>
            </div>

            <div className="flex flex-col gap-3.5">
              {LANGUAGES_SKILLS.map((lang, langIdx) => (
                <div
                  key={lang.name}
                  className="p-4 rounded-lg bg-surface-container-low border border-outline flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-2.5">
                      <span className="font-title text-title-md font-bold text-on-surface">
                        {lang.name}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full ${lang.badgeClass} border border-outline text-on-surface font-mono text-mono-sm`}
                      >
                        {lang.badge}
                      </span>
                    </div>
                    <div
                      className="flex items-center gap-2.5"
                      aria-label={`Proficiency: ${lang.level}`}
                    >
                      <span className="font-mono text-mono-sm text-on-surface">
                        {lang.level}
                      </span>
                      <div className="flex items-center gap-1" aria-hidden="true">
                        {[1, 2, 3, 4, 5].map((dot) => {
                          const filled = dot <= lang.dots;
                          return (
                            <span
                              key={dot}
                              style={
                                filled
                                  ? { animationDelay: `${80 + langIdx * 60 + dot * 65}ms` }
                                  : undefined
                              }
                              className={`w-2.5 h-2.5 rounded-full ${
                                filled
                                  ? 'skill-dot-pop bg-secondary border border-outline'
                                  : 'bg-surface-container border border-outline-variant'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  <span className="font-body text-body-md text-on-surface-variant">
                    {lang.description}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-outline-variant flex flex-wrap gap-2">
            {LANGUAGES_SKILLS.map((lang) => (
              <span
                key={lang.name}
                className={`px-3 py-1 rounded-full ${lang.badgeClass} border border-outline text-on-surface font-mono text-mono-sm`}
              >
                {lang.name}
              </span>
            ))}
          </div>
        </article>

        {/* Tools & Platforms */}
        <article className="bento-card lg:col-span-6 h-full p-6 lg:p-8 rounded-xl bg-surface-container border border-outline flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-headline-sm uppercase text-on-surface">
                  Tools &amp; Platforms
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  IDEs, database administration, networking labs, and container infrastructure.
                </p>
              </div>
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-pastel-mint border border-outline text-on-surface shrink-0">
                <Wrench className="w-5 h-5" />
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {TOOLS_PLATFORMS.map((tool) => {
                const Icon = toolIcons[tool.icon];
                return (
                  <div
                    key={tool.name}
                    tabIndex={0}
                    className={`tool-tile group relative p-4 rounded-lg bg-surface-container-low border border-outline flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                      tool.fullSpan ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <span
                      role="tooltip"
                      className="pointer-events-none opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-200 absolute -top-3 right-3 z-20 px-2.5 py-0.5 rounded-full bg-primary text-on-primary font-mono text-mono-sm border border-outline shadow-sm whitespace-nowrap"
                    >
                      {tool.tooltip}
                    </span>
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-md ${tool.bgClass} text-on-surface border border-outline shrink-0`}
                    >
                      <Icon className="w-[18px] h-[18px]" />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="font-title text-title-md font-semibold text-on-surface">
                        {tool.name}
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        {tool.subtitle}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-outline-variant flex flex-wrap gap-2">
            {TOOLS_PLATFORMS.map((tool) => (
              <span
                key={tool.shortName}
                className={`px-3 py-1 rounded-full ${tool.bgClass} border border-outline text-on-surface font-mono text-mono-sm`}
              >
                {tool.shortName}
              </span>
            ))}
          </div>
        </article>
      </section>

      {/* Callout to Projects */}
      <section
        aria-labelledby="stack-cta-heading"
        className="bento-card rounded-xl border border-outline overflow-hidden grid grid-cols-1 md:grid-cols-12"
      >
        <div className="md:col-span-8 p-8 lg:p-10 bg-pastel-mint flex flex-col justify-center gap-3 border-b md:border-b-0 md:border-r border-outline">
          <h2
            id="stack-cta-heading"
            className="font-display text-headline-md uppercase text-on-surface"
          >
            See these tools in production &amp; lab builds.
          </h2>
          <p className="font-body text-body-lg text-on-surface/80 max-w-prose">
            Explore how C++, MySQL, Proxmox VE, Cisco Packet Tracer, and RStudio come together across five documented projects.
          </p>
        </div>
        <div className="md:col-span-4 p-8 lg:p-10 bg-pastel-sand flex items-center justify-start md:justify-center">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary shrink-0 cursor-pointer"
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </>
  );
}
