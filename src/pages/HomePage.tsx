import {
  GraduationCap,
  ArrowRight,
  Code2,
  Network,
  BarChart3,
  MapPin,
  Terminal,
  Users,
  Box,
} from 'lucide-react';
import { PROFILE, PROJECTS, type PageId, type ProjectItem } from '../data/portfolio';
import { AvatarImage } from '../components/AvatarImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenProject: (project: ProjectItem) => void;
}

export function HomePage({ onNavigate, onOpenProject }: HomePageProps) {
  const featured = [PROJECTS[0], PROJECTS[1], PROJECTS[3]];

  return (
    <>
      {/* Hero Section */}
      <section
        aria-labelledby="hero-heading"
        className="p-6 sm:p-8 lg:p-10 rounded-xl bg-surface-container border border-outline grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
      >
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pastel-blue text-on-surface border border-outline font-mono text-mono-sm">
              <GraduationCap className="w-4 h-4 text-on-surface shrink-0" />
              <span>{PROFILE.university}</span>
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-pastel-mint border border-outline font-label text-label-md text-on-surface">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="live-dot-pulse absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success" />
              </span>
              <span>Open to Internship</span>
            </span>
          </div>

          <div className="flex flex-col gap-4">
            <h1
              id="hero-heading"
              className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-on-surface leading-tight"
            >
              Mohamad{' '}
              <span className="inline-block px-4 py-0.5 rounded-full border-[1.5px] border-outline bg-pastel-lavender/40">
                Najmi
              </span>
            </h1>
            <p className="font-title text-title-lg font-semibold text-on-surface">
              {PROFILE.headline}
            </p>
          </div>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            A Computer Networking undergraduate at the Faculty of Information and Communication Technology (FTMK). I build dependable C++ and Java applications, structured MySQL databases, and resilient network topologies.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-surface cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('resume')}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-surface cursor-pointer"
            >
              <span>Download Resume</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[380px]">
            {/* Floating Corner Tech Badges */}
            <span
              aria-hidden="true"
              className="animate-float-slow hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pastel-blue border border-outline font-mono text-mono-sm text-on-surface shadow-[2px_2px_0px_#1A1A1A] absolute -top-3 -left-3 z-20"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>C++</span>
            </span>
            <span
              aria-hidden="true"
              className="animate-float-reverse hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pastel-mint border border-outline font-mono text-mono-sm text-on-surface shadow-[2px_2px_0px_#1A1A1A] absolute top-10 -right-4 z-20"
            >
              <Network className="w-3.5 h-3.5" />
              <span>Packet Tracer</span>
            </span>
            <span
              aria-hidden="true"
              className="animate-float-slow hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pastel-sand border border-outline font-mono text-mono-sm text-on-surface shadow-[2px_2px_0px_#1A1A1A] absolute -bottom-3 -left-2 z-20"
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>R</span>
            </span>

            <figure className="bento-card w-full p-5 rounded-xl bg-pastel-lavender border border-outline flex flex-col gap-4">
              <div className="aspect-square w-full overflow-hidden rounded-lg bg-surface-container border border-outline">
                <AvatarImage
                  src={PROFILE.portraitUrl}
                  alt="Portrait of Mohamad Najmi, FTMK student at UTeM"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-1">
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-lg text-on-surface truncate">
                    {PROFILE.degree}
                  </span>
                  <span className="font-body text-body-md text-on-surface/80 truncate">
                    {PROFILE.specialization}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container border border-outline font-mono text-mono-sm text-on-surface shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{PROFILE.location}</span>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Quick Stats Strip */}
      <section
        aria-label="Core Qualifications Summary"
        className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"
      >
        <article className="bento-card h-full p-6 rounded-xl bg-surface-container border border-outline flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-pastel-blue border border-outline font-mono text-mono-sm text-on-surface uppercase">
              Core Stack
            </span>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-pastel-blue/40 border border-outline text-on-surface">
              <Terminal className="w-5 h-5" />
            </span>
          </div>
          <p className="font-title text-title-lg font-bold text-on-surface">
            C++, Java, MySQL, R
          </p>
          <p className="font-body text-body-md text-on-surface-variant">
            Systems fundamentals, OOP, relational databases, and Cisco routing.
          </p>
        </article>

        <article className="bento-card h-full p-6 rounded-xl bg-surface-container border border-outline flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-pastel-lavender border border-outline font-mono text-mono-sm text-on-surface uppercase">
              Leadership Roles
            </span>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-pastel-lavender/40 border border-outline text-on-surface">
              <Users className="w-5 h-5" />
            </span>
          </div>
          <p className="font-title text-title-lg font-bold text-on-surface tabular-nums">
            Deputy President FICTS
          </p>
          <p className="font-body text-body-md text-on-surface-variant">
            FTMK&apos;s Student Society Executive Committee &amp; Head of Sports Committee for SAF-20.
          </p>
        </article>

        <article className="bento-card h-full p-6 rounded-xl bg-surface-container border border-outline flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-pastel-mint border border-outline font-mono text-mono-sm text-on-surface uppercase">
              Key Projects
            </span>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-pastel-mint/40 border border-outline text-on-surface">
              <Box className="w-5 h-5" />
            </span>
          </div>
          <p className="font-title text-title-lg font-bold text-on-surface tabular-nums">
            Network Engineering Builds
          </p>
          <p className="font-body text-body-md text-on-surface-variant">
            Desktop POS systems, Proxmox home labs, Cisco security, and R analytics.
          </p>
        </article>
      </section>

      {/* Featured Projects Preview Grid */}
      <section
        id="featured-projects"
        aria-labelledby="projects-heading"
        className="flex flex-col gap-gutter-lg"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2
              id="projects-heading"
              className="font-display text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface"
            >
              Featured{' '}
              <span className="inline-block px-3 py-0.5 rounded-full border-[1.5px] border-outline bg-pastel-sand/50">
                Projects
              </span>
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
              Selected builds demonstrating software architecture, database modeling, network security, and data visualization.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container border border-outline font-label text-label-md text-on-surface hover:bg-pastel-blue transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer whitespace-nowrap"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {featured.map((project) => (
            <article
              key={project.id}
              className="bento-card group h-full flex flex-col justify-between rounded-xl bg-surface-container border border-outline overflow-hidden"
            >
              <div
                className={`p-6 ${project.accentBg} border-b border-outline flex items-start justify-between gap-3 transition-all duration-300 group-hover:brightness-[1.03]`}
              >
                <h3 className="font-title text-title-lg font-bold text-on-surface">
                  {project.shortTitle}
                </h3>
                <span className="font-mono text-mono-sm text-on-surface bg-surface-container border border-outline px-2.5 py-1 rounded-full shrink-0 whitespace-nowrap">
                  {project.homeCategoryBadge}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {project.homeSummary}
                </p>
                <footer className="flex items-center justify-between pt-4 border-t border-outline-variant">
                  <span className="font-mono text-mono-sm text-on-surface-variant">
                    {project.homeFooterMeta}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm cursor-pointer whitespace-nowrap"
                  >
                    <span>{project.homeCtaLabel}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
