import {
  User,
  Award,
  Brain,
  Users,
  Repeat,
  ShieldCheck,
  Trophy,
  Flag,
  ArrowRight,
} from 'lucide-react';
import { PROFILE, SOFT_SKILLS, type PageId } from '../data/portfolio';
import { AvatarImage } from '../components/AvatarImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const softSkillIcons = {
  award: Award,
  brain: Brain,
  users: Users,
  repeat: Repeat,
  check: ShieldCheck,
};

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      {/* Personal Bio Section */}
      <section
        aria-labelledby="about-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
      >
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="inline-flex w-fit items-center gap-2 px-3.5 py-1.5 rounded-full bg-pastel-blue text-on-surface border border-outline font-mono text-mono-sm">
            <User className="w-4 h-4 shrink-0" />
            <span>About &amp; Personal Qualities</span>
          </span>
          <h1
            id="about-heading"
            className="font-display text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface leading-snug"
          >
            Curious{' '}
            <span className="inline-block px-3 py-0.5 rounded-full border-[1.5px] border-outline bg-pastel-lavender/40">
              Builder
            </span>{' '}
            &amp; Systems Thinker
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Based in {PROFILE.fullLocation} · Undergraduate at UTeM, FTMK
          </p>
        </div>

        <div className="bento-card lg:col-span-7 p-6 lg:p-8 rounded-xl bg-surface-container border border-outline flex flex-col gap-4">
          <h2 className="font-title text-title-lg font-bold text-on-surface">
            Background &amp; Career Goals
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            I am an undergraduate Computer Networking student at Universiti Teknikal Malaysia Melaka (UTeM), Faculty of Information and Communication Technology (FTMK). My technical curiosity drives me to understand how systems work from the packet level up to user-facing applications—spanning C++ and Java development, MySQL relational design, R analytics, and virtualized home servers.
          </p>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            For my upcoming internship, I aim to join an engineering team where I can write clean, maintainable code, troubleshoot real-world infrastructure, and grow alongside experienced software and systems mentors.
          </p>
        </div>
      </section>

      {/* Soft Skills & Leadership Traits Grid */}
      <section aria-labelledby="traits-heading" className="flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-2">
          <h2
            id="traits-heading"
            className="font-display text-headline-md uppercase text-on-surface"
          >
            Soft Skills &amp;{' '}
            <span className="inline-block px-3 py-0.5 rounded-full border-[1.5px] border-outline bg-pastel-mint/50">
              Leadership
            </span>
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
            Core personal qualities developed through faculty governance, technical labs, and competitive sports.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
          {SOFT_SKILLS.map((skill, idx) => {
            const Icon = softSkillIcons[skill.icon];
            return (
              <article
                key={skill.name}
                style={{ animationDelay: `${idx * 60}ms` }}
                className="filter-reveal bento-card h-full p-5 rounded-xl bg-surface-container border border-outline flex flex-col gap-3"
              >
                <span
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-md ${skill.bgClass} border border-outline text-on-surface`}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="font-title text-title-md font-bold text-on-surface">
                  {skill.name}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {skill.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Extracurricular Balance & Highlights Strip */}
      <section
        aria-labelledby="highlights-heading"
        className="flex flex-col gap-gutter-lg"
      >
        <div className="flex flex-col gap-2">
          <h2
            id="highlights-heading"
            className="font-display text-headline-md uppercase text-on-surface"
          >
            Extracurricular{' '}
            <span className="inline-block px-3 py-0.5 rounded-full border-[1.5px] border-outline bg-pastel-blue/50">
              Highlights
            </span>
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
            Leadership in faculty student life paired with endurance athletics and strategic thinking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {/* Highlight 1: FICTS */}
          <article className="bento-card p-6 rounded-xl bg-surface-container border border-outline flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pastel-lavender border border-outline font-mono text-mono-sm text-on-surface">
                Faculty Leadership
              </span>
              <Trophy className="w-5 h-5 text-on-surface shrink-0" />
            </div>
            <h3 className="font-title text-title-lg font-bold text-on-surface">
              Deputy President at FICTS
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Organized faculty-wide sports carnivals, wellness initiatives, and student engagement programs for FTMK undergraduates.
            </p>
          </article>

          {/* Highlight 2: SAF-20 */}
          <article className="bento-card p-6 rounded-xl bg-surface-container border border-outline flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pastel-blue border border-outline font-mono text-mono-sm text-on-surface">
                University Sports
              </span>
              <Flag className="w-5 h-5 text-on-surface shrink-0" />
            </div>
            <h3 className="font-title text-title-lg font-bold text-on-surface">
              SAF-20 Sports Committee Leadership
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Served as Head of FTMK Sports Committee for Sukan Antara Fakulti (SAF-20), coordinating match schedules, venues, and inter-faculty teams.
            </p>
          </article>

          {/* Highlight 3: Endurance Running */}
          <article className="bento-card group overflow-hidden rounded-xl bg-surface-container border border-outline flex flex-col sm:flex-row md:col-span-2 md:max-w-xl md:mx-auto w-full">
            <div className="sm:w-44 h-48 sm:h-auto shrink-0 overflow-hidden bg-surface-container-low border-b sm:border-b-0 sm:border-r border-outline">
              <AvatarImage
                src={PROFILE.runningPhotoUrl}
                alt="Endurance running training"
                fallbackVariant="running"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <div className="p-6 flex flex-col justify-center gap-2">
              <span className="w-fit px-2.5 py-0.5 rounded-full bg-pastel-mint border border-outline font-mono text-mono-sm text-on-surface">
                Athletics
              </span>
              <h3 className="font-title text-title-lg font-bold text-on-surface">
                Endurance Running
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Got my Half Marathon PB at 1:45 and currently targeting 1:40. Long-distance running builds mental resilience, pacing discipline, and focus that carry directly into debugging complex systems.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* 50/50 Split-Color Lavender / Warm Sand Values & Contact Callout Banner */}
      <section
        id="contact-callout"
        aria-labelledby="callout-heading"
        className="rounded-xl border border-outline overflow-hidden grid grid-cols-1 md:grid-cols-2"
      >
        <div className="p-8 lg:p-10 bg-pastel-lavender border-b md:border-b-0 md:border-r border-outline flex flex-col justify-between gap-4">
          <span className="w-fit px-3 py-1 rounded-full bg-surface-container border border-outline font-mono text-mono-sm text-on-surface">
            Core Engineering Values
          </span>
          <h2
            id="callout-heading"
            className="font-display text-headline-md uppercase text-on-surface"
          >
            Built for Clarity &amp; Reliability
          </h2>
          <p className="font-body text-body-md text-on-surface/85">
            Clean schemas, documented network topologies, and disciplined execution from first commit to final deployment.
          </p>
        </div>

        <div className="p-8 lg:p-10 bg-pastel-sand flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="w-fit px-3 py-1 rounded-full bg-surface-container border border-outline font-mono text-mono-sm text-on-surface">
              Internship &amp; Collaboration
            </span>
            <h3 className="font-title text-title-lg font-bold text-on-surface">
              Ready to contribute to your engineering team.
            </h3>
            <p className="font-body text-body-md text-on-surface/85">
              Reach out directly via WhatsApp, Gmail, GitHub, or LinkedIn for industrial training and software/networking roles.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
