import { useState, type FormEvent } from 'react';
import {
  AtSign,
  MessageCircle,
  Mail,
  Code2,
  Briefcase,
  Copy,
  Check,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { CONTACT_CHANNELS } from '../data/portfolio';

interface ContactPageProps {
  onShowToast: (message: string) => void;
}

const channelIcons = {
  chat: MessageCircle,
  mail: Mail,
  code: Code2,
  work: Briefcase,
};

export function ContactPage({ onShowToast }: ContactPageProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errorText, setErrorText] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [sentBtn, setSentBtn] = useState(false);

  function handleCopy(id: string, label: string, value: string) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedId(id);
    onShowToast(`Copied ${label}!`);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setFeedback(null);
      setErrorText('Please fill in all fields before sending your message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFeedback(null);
      setErrorText('Please enter a valid email address.');
      return;
    }

    setErrorText(null);
    setFeedback(
      `Thank you, ${trimmedName}. Your message has been prepared for Mohamad Najmi.`
    );
    setSentBtn(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    onShowToast('Message prepared!');
    window.setTimeout(() => setSentBtn(false), 2000);
  }

  return (
    <>
      {/* 50/50 Split-Color Pastel Lavender / Warm Sand Feature Banner + Direct Channels */}
      <section
        aria-labelledby="get-in-touch-heading"
        className="bento-card rounded-xl border border-outline overflow-hidden bg-surface-container"
      >
        {/* 50/50 Split Banner */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-b border-outline">
          <div className="p-8 lg:p-10 bg-pastel-lavender flex flex-col justify-center gap-3 border-b md:border-b-0 md:border-r border-outline">
            <span className="inline-flex w-fit items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container text-on-surface border border-outline font-mono text-mono-sm">
              <AtSign className="w-4 h-4 shrink-0" />
              <span>Direct Channels · Melaka &amp; Johor, MY</span>
            </span>
            <h1
              id="get-in-touch-heading"
              className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-on-surface leading-tight"
            >
              Get in{' '}
              <span className="inline-block px-4 py-0.5 rounded-full border-[1.5px] border-outline bg-surface-container">
                Touch
              </span>
            </h1>
          </div>
          <div className="p-8 lg:p-10 bg-pastel-sand flex flex-col justify-center gap-3">
            <span className="inline-flex w-fit px-3 py-1 rounded-full bg-surface-container border border-outline font-mono text-mono-sm text-on-surface uppercase">
              Internship &amp; Collaboration
            </span>
            <p className="font-title text-title-lg font-bold text-on-surface">
              For internships, projects, or collaboration opportunities.
            </p>
            <p className="font-body text-body-md text-on-surface/80">
              Available for industrial training across Pulau Pinang, Johor, Melaka, and Kuala Lumpur.
            </p>
          </div>
        </div>

        {/* Stacked Horizontal Contact Rows with Hairline Dividers */}
        <div className="px-6 sm:px-8 lg:px-10 divide-y divide-outline">
          {CONTACT_CHANNELS.map((channel) => {
            const Icon = channelIcons[channel.icon];
            const isCopied = copiedId === channel.id;
            return (
              <div
                key={channel.id}
                className="py-5 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span
                    className={`inline-flex items-center justify-center w-11 h-11 rounded-md ${channel.bgClass} border border-outline text-on-surface shrink-0`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-md text-on-surface-variant">
                      {channel.label}
                    </span>
                    <a
                      href={channel.href}
                      target={channel.id === 'gmail' ? undefined : '_blank'}
                      rel={
                        channel.id === 'gmail' ? undefined : 'noopener noreferrer'
                      }
                      className={`group inline-flex items-center gap-1.5 font-title text-title-md sm:text-title-lg font-bold text-on-surface hover:text-secondary transition-colors truncate ${
                        channel.tabular ? 'tabular-nums' : ''
                      }`}
                    >
                      <span className="truncate">{channel.display}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-70 transition-opacity shrink-0" />
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(channel.id, channel.label, channel.copyValue)
                  }
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 rounded-full border border-outline bg-surface-container text-on-surface font-label text-label-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary hover:text-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary shrink-0 whitespace-nowrap cursor-pointer"
                >
                  {isCopied ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{isCopied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Clean Off-White Contact Form */}
      <section
        aria-labelledby="form-heading"
        className="bento-card p-6 sm:p-8 lg:p-10 rounded-xl bg-surface-container border border-outline flex flex-col gap-6"
      >
        <div className="flex flex-col gap-2 max-w-2xl">
          <h2
            id="form-heading"
            className="font-display text-headline-md uppercase text-on-surface"
          >
            Send a Message
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Share details about your internship opening, software/networking role, or project inquiry. Typical response within 24 hours.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="flex flex-col gap-2">
              <span className="font-label text-label-lg text-on-surface">
                Name
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aina Sofea"
                className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md transition-all duration-200 focus:outline-none focus:bg-surface-container focus:border-secondary focus:ring-2 focus:ring-secondary/25"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-label text-label-lg text-on-surface">
                Email
              </span>
              <div className="relative flex items-center">
                <Mail className="w-5 h-5 text-on-surface-variant absolute left-3.5 pointer-events-none" />
                <input
                  type="email"
                  required
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="recruiter@company.com"
                  className="w-full min-h-[48px] pl-11 pr-4 py-3 rounded-lg bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md transition-all duration-200 focus:outline-none focus:bg-surface-container focus:border-secondary focus:ring-2 focus:ring-secondary/25"
                />
              </div>
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className="font-label text-label-lg text-on-surface">
              Subject
            </span>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Software / Systems Internship Inquiry"
              className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md transition-all duration-200 focus:outline-none focus:bg-surface-container focus:border-secondary focus:ring-2 focus:ring-secondary/25"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-label text-label-lg text-on-surface">
              Message
            </span>
            <textarea
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share details about the role, team, or interview schedule..."
              className="w-full px-4 py-3 rounded-lg bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md transition-all duration-200 focus:outline-none focus:bg-surface-container focus:border-secondary focus:ring-2 focus:ring-secondary/25 resize-y"
            />
          </label>

          {errorText && (
            <div
              role="alert"
              className="feedback-pop p-4 rounded-lg bg-error/10 border border-error text-on-surface font-body text-body-md"
            >
              {errorText}
            </div>
          )}

          {feedback && (
            <div
              role="status"
              aria-live="polite"
              className="feedback-pop p-4 rounded-lg bg-pastel-mint border border-outline flex items-center gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-on-surface shrink-0" />
              <span className="font-body text-body-md text-on-surface">
                {feedback}
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <span className="font-body text-body-md text-on-surface-variant">
              Available for industrial training across Pulau Pinang, Johor, and KL.
            </span>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#5D5FEF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap cursor-pointer"
            >
              <span>{sentBtn ? 'Message Sent!' : 'Send Message'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </form>
      </section>
    </>
  );
}
