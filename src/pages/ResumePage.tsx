import { useState } from 'react';
import {
  FileText,
  Printer,
  Copy,
  Mail,
  Phone,
  Code2,
  MapPin,
  Check,
} from 'lucide-react';
import { PROFILE, type PageId } from '../data/portfolio';

interface ResumePageProps {
  onNavigate: (page: PageId) => void;
  onShowToast: (message: string) => void;
}

export function ResumePage({ onNavigate, onShowToast }: ResumePageProps) {
  const [copied, setCopied] = useState(false);

  function handleCopySummary() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.resumeSummary).catch(() => {});
    }
    setCopied(true);
    onShowToast('Copied!');
    window.setTimeout(() => setCopied(false), 1800);
  }

  function handlePrintCv() {
    window.print();
  }

  return (
    <>
      {/* Page Header & Actions */}
      <section
        aria-labelledby="resume-heading"
        className="no-print flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg"
      >
        <div className="flex flex-col gap-4 max-w-2xl">
          <span className="inline-flex w-fit items-center gap-2 px-3.5 py-1.5 rounded-full bg-pastel-mint text-on-surface border border-outline font-mono text-mono-sm">
            <FileText className="w-4 h-4 shrink-0" />
            <span>Curriculum Vitae · Internship Ready</span>
          </span>
          <h1
            id="resume-heading"
            className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-on-surface leading-tight"
          >
            Curriculum{' '}
            <span className="inline-block px-4 py-0.5 rounded-full border-[1.5px] border-outline bg-pastel-mint/50">
              Vitae
            </span>
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Concise overview of education, technical competencies, leadership experience, and engineering projects for software and systems internship applications.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePrintCv}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#5D5FEF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-[18px] h-[18px]" />
            <span>Print / Save PDF</span>
          </button>
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-full bg-surface-container border border-outline text-on-surface font-label text-label-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-pastel-blue hover:shadow-[3px_3px_0px_#1A1A1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <Check className="w-[18px] h-[18px]" />
            ) : (
              <Copy className="w-[18px] h-[18px]" />
            )}
            <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
          </button>
        </div>
      </section>

      {/* Structured Resume Sheet */}
      <article
        aria-label="Mohamad Najmi Curriculum Vitae"
        className="bento-card rounded-xl bg-surface-container border border-outline overflow-hidden"
      >
        {/* CV Top Identity Banner (Pastel Color-Blocked) */}
        <div className="p-8 lg:p-10 bg-pastel-lavender border-b border-outline text-on-surface flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface">
              {PROFILE.name}
            </h2>
            <p className="font-title text-title-lg font-semibold text-on-surface">
              {PROFILE.headline}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 font-body text-body-md text-on-surface">
            <div className="flex items-center gap-2">
              <Mail className="w-[18px] h-[18px] shrink-0" />
              <span>{PROFILE.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-[18px] h-[18px] shrink-0" />
              <span className="tabular-nums">{PROFILE.phoneDisplay}</span>
            </div>
            <div className="flex items-center gap-2">
              <Code2 className="w-[18px] h-[18px] shrink-0" />
              <span>{PROFILE.githubDisplay}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-[18px] h-[18px] shrink-0" />
              <span>Melaka / Johor, Malaysia</span>
            </div>
          </div>
        </div>

        {/* CV Body */}
        <div className="p-6 sm:p-8 lg:p-10 flex flex-col gap-10">
          {/* Career Objective */}
          <section
            aria-labelledby="cv-objective"
            className="flex flex-col gap-2.5 pb-8 border-b border-outline"
          >
            <h3
              id="cv-objective"
              className="font-mono text-mono-sm text-on-surface uppercase tracking-wider px-3 py-1 rounded-full bg-pastel-blue border border-outline w-fit"
            >
              Career Objective
            </h3>
            <p className="font-body text-body-lg text-on-surface max-w-4xl text-pretty">
              Undergraduate Computer Networking &amp; Software student at Universiti Teknikal Malaysia Melaka (UTeM), FTMK, seeking an industrial training / internship placement in software engineering, database systems, or network infrastructure. Brings hands-on experience in C++, Java, MySQL, R, Cisco Packet Tracer, and Proxmox virtualization alongside proven student committee leadership.
            </p>
          </section>

          {/* Two-Column CV Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col gap-10">
              {/* Education */}
              <section
                aria-labelledby="cv-education"
                className="resume-section rounded-xl p-3 -m-3 flex flex-col gap-5"
              >
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-outline">
                  <h3
                    id="cv-education"
                    className="font-display text-headline-sm uppercase text-on-surface"
                  >
                    Education
                  </h3>
                  <button
                    type="button"
                    onClick={() => onNavigate('education')}
                    className="no-print font-label text-label-md text-secondary hover:underline cursor-pointer"
                  >
                    Full Timeline
                  </button>
                </div>

                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-title text-title-md font-semibold text-on-surface">
                        Universiti Teknikal Malaysia Melaka (UTeM) — FTMK
                      </h4>
                      <span className="px-2.5 py-0.5 rounded-full bg-pastel-blue border border-outline font-mono text-mono-sm text-on-surface tabular-nums">
                        2025 — Present
                      </span>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Bachelor of Computer Science (Computer Networking) with Honours · Durian Tunggal, Melaka
                    </p>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Relevant Coursework: Data Structures, Object-Oriented Programming in Java, Database Systems, Computer Networking, Data Analysis in R, Human-Computer Interaction.
                    </p>
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-title text-title-md font-semibold text-on-surface">
                        Foundation — UiTM Cawangan Dengkil
                      </h4>
                      <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                        2024 — 2025
                      </span>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Pre-University Pure Science · Dengkil, Sepang
                    </p>
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-title text-title-md font-semibold text-on-surface">
                        SM Sains Sembrong (SPM)
                      </h4>
                      <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                        2019 — 2023
                      </span>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Pure Science Stream · Kluang, Johor
                    </p>
                  </div>
                </div>
              </section>

              {/* Key Projects */}
              <section
                aria-labelledby="cv-projects"
                className="resume-section rounded-xl p-3 -m-3 flex flex-col gap-5"
              >
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-outline">
                  <h3
                    id="cv-projects"
                    className="font-display text-headline-sm uppercase text-on-surface"
                  >
                    Selected Projects
                  </h3>
                  <button
                    type="button"
                    onClick={() => onNavigate('projects')}
                    className="no-print font-label text-label-md text-secondary hover:underline cursor-pointer"
                  >
                    View Showcase
                  </button>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="p-4 rounded-lg bg-surface-container-low border border-outline flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-title text-title-md font-semibold text-on-surface">
                        Badminton Racket Stringing Management System
                      </h4>
                      <span className="px-2.5 py-0.5 rounded-full bg-pastel-blue border border-outline text-on-surface font-mono text-mono-sm">
                        C++ · MySQL
                      </span>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Built a console desktop management system with normalized MySQL inventory tracking, customer racket tension logs, and monthly revenue reporting.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-surface-container-low border border-outline flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-title text-title-md font-semibold text-on-surface">
                        Home Server &amp; Virtualization Lab
                      </h4>
                      <span className="px-2.5 py-0.5 rounded-full bg-pastel-lavender border border-outline text-on-surface font-mono text-mono-sm">
                        Proxmox VE · Docker
                      </span>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Deployed isolated Linux VMs and containerized services managed via Portainer with encrypted remote mesh access over Tailscale.
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-surface-container-low border border-outline flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-title text-title-md font-semibold text-on-surface">
                        Attendance Data Analysis &amp; Visualization
                      </h4>
                      <span className="px-2.5 py-0.5 rounded-full bg-pastel-mint border border-outline text-on-surface font-mono text-mono-sm">
                        RStudio · ggplot2
                      </span>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Cleaned raw attendance logs and produced grouped and faceted statistical charts in RStudio.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 flex flex-col gap-10">
              {/* Technical Skills */}
              <section
                aria-labelledby="cv-skills"
                className="resume-section rounded-xl p-3 -m-3 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-outline">
                  <h3
                    id="cv-skills"
                    className="font-display text-headline-sm uppercase text-on-surface"
                  >
                    Technical Skills
                  </h3>
                  <button
                    type="button"
                    onClick={() => onNavigate('skills')}
                    className="no-print font-label text-label-md text-secondary hover:underline cursor-pointer"
                  >
                    Details
                  </button>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-on-surface-variant">
                      Languages
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 rounded-full bg-pastel-blue border border-outline text-on-surface font-mono text-mono-sm">
                        C++
                      </span>
                      <span className="px-3 py-1 rounded-full bg-pastel-lavender border border-outline text-on-surface font-mono text-mono-sm">
                        Java
                      </span>
                      <span className="px-3 py-1 rounded-full bg-pastel-mint border border-outline text-on-surface font-mono text-mono-sm">
                        SQL (MySQL)
                      </span>
                      <span className="px-3 py-1 rounded-full bg-pastel-sand border border-outline text-on-surface font-mono text-mono-sm">
                        R
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="font-label text-label-md text-on-surface-variant">
                      Tools &amp; Platforms
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Visual Studio Community',
                        'MySQL Workbench',
                        'GitHub',
                        'RStudio',
                        'Cisco Packet Tracer',
                        'Proxmox VE',
                        'Docker',
                      ].map((tool) => (
                        <span
                          key={tool}
                          className="px-3 py-1 rounded-full bg-surface-container-low border border-outline text-on-surface font-mono text-mono-sm"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Leadership & Co-Curriculars */}
              <section
                aria-labelledby="cv-leadership"
                className="resume-section rounded-xl p-3 -m-3 flex flex-col gap-4"
              >
                <h3
                  id="cv-leadership"
                  className="font-display text-headline-sm uppercase text-on-surface pb-2 border-b border-outline"
                >
                  Leadership &amp; Activities
                </h3>

                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <h4 className="font-title text-title-md font-semibold text-on-surface">
                      Deputy President — FICTS
                    </h4>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Led faculty executive initiatives, sports carnivals, and student engagement programs at FTMK, UTeM.
                    </p>
                  </div>

                  <div className="flex flex-col gap-1">
                    <h4 className="font-title text-title-md font-semibold text-on-surface">
                      Head of Sports Committee — SAF-20
                    </h4>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Directed tournament scheduling, venue logistics, and inter-faculty contingent coordination for Sukan Antara Fakulti.
                    </p>
                  </div>

                  <div className="flex flex-col gap-1">
                    <h4 className="font-title text-title-md font-semibold text-on-surface">
                      Event Operations — ARTIK Fusion 2026
                    </h4>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Authored operational playbooks and event management documentation for faculty showcases.
                    </p>
                  </div>
                </div>
              </section>

              {/* Soft Skills & Languages */}
              <section aria-labelledby="cv-traits" className="flex flex-col gap-4">
                <h3
                  id="cv-traits"
                  className="font-display text-headline-sm uppercase text-on-surface pb-2 border-b border-outline"
                >
                  Core Strengths
                </h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-pastel-blue border border-outline text-on-surface font-label text-label-md">
                    Leadership
                  </span>
                  <span className="px-3 py-1 rounded-full bg-pastel-lavender border border-outline text-on-surface font-label text-label-md">
                    Problem Solving
                  </span>
                  <span className="px-3 py-1 rounded-full bg-pastel-sand border border-outline text-on-surface font-label text-label-md">
                    Team Coordination
                  </span>
                  <span className="px-3 py-1 rounded-full bg-pastel-mint border border-outline text-on-surface font-label text-label-md">
                    Adaptability
                  </span>
                  <span className="px-3 py-1 rounded-full bg-pastel-olive border border-outline text-on-surface font-label text-label-md">
                    Discipline
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface-variant">
                  Languages spoken: Bahasa Melayu (Native), English (Professional Working Proficiency).
                </p>
              </section>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
