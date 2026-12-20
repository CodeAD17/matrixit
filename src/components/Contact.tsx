'use client';

import { useState, type FormEvent } from 'react';
import * as Select from '@radix-ui/react-select';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  UserRound,
} from 'lucide-react';
import { BRAND, SERVICES } from '@/data/matrix';
import { AmbientNetworkCanvas } from './AmbientNetworkCanvas';
import { MatrixLogo } from './MatrixLogo';

interface ContactProps {
  selectedService: string;
  onServiceChange: (val: string) => void;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Turnkey Office Project (IT + Interiors + HVAC)',
];

export function Contact({ selectedService, onServiceChange }: ContactProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || (!phone.trim() && !email.trim())) {
      setError('Please enter your name and at least a phone number or email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const mailtoHref = (() => {
    const subject = encodeURIComponent(
      `Inquiry: ${selectedService || 'General Consultation'} — ${name.trim() || 'Website Visitor'}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Phone: ${phone.trim() || 'Not provided'}`,
        `Email: ${email.trim() || 'Not provided'}`,
        `Service Area: ${selectedService || 'General'}`,
        '',
        'Project Details:',
        message.trim() || 'Requesting a consultation callback.',
      ].join('\n'),
    );
    return `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  })();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#050d17] py-24 sm:py-32 text-white scroll-mt-10 border-t border-white/10"
    >
      <div
        className="pointer-events-none absolute -bottom-32 left-1/5 h-[420px] w-[420px] rounded-full bg-sage-500/24 blur-[125px] animate-glow-drift"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-1/5 h-[420px] w-[420px] rounded-full bg-steel-500/24 blur-[125px] animate-glow-drift-delayed"
        aria-hidden="true"
      />
      <div className="arch-grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <AmbientNetworkCanvas className="opacity-55" />

      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <div className="mb-6">
              <MatrixLogo tone="light" showDescriptor={false} />
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-[#0b1726] px-3.5 py-1 text-[12px] font-medium tracking-[0.04em] text-mist uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-sage-400" aria-hidden="true" />
              Get in touch
            </span>

            <h2 className="font-pixel mt-5 text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.02em] text-white">
              Plan your next build with us.
            </h2>

            <p className="mt-4 text-[15px] leading-[1.65] text-white/72">
              Speak directly with our Lucknow engineering and sales team for custom software, networking audits, AMC coverage, or turnkey workspace execution.
            </p>

            <div className="mt-9 space-y-5 border-t border-white/12 pt-8">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-4.5 w-4.5 shrink-0 text-sage-400" strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/52">
                    Head Office
                  </div>
                  <div className="mt-0.5 text-[14.5px] leading-[1.55] text-white/92">
                    {BRAND.address}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-4.5 w-4.5 shrink-0 text-steel-400" strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/52">
                    Primary Desk
                  </div>
                  <a
                    href={BRAND.phoneHref}
                    className="mt-0.5 inline-block text-[15px] font-medium text-white transition-colors hover:text-sage-400 tabular-nums"
                  >
                    {BRAND.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-1 h-4.5 w-4.5 shrink-0 text-steel-400" strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/52">
                    Email
                  </div>
                  <a
                    href={BRAND.emailHref}
                    className="mt-0.5 inline-block text-[15px] font-medium text-white transition-colors hover:text-sage-400"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {BRAND.contacts.map((person) => (
                <a
                  key={person.phone}
                  href={person.href}
                  className="glass-tile group rounded-2xl p-4 transition-colors"
                >
                  <div className="flex items-center gap-2 text-white/55">
                    <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.08em]">
                      Direct Contact
                    </span>
                  </div>
                  <div className="mt-2 text-[14.5px] font-semibold text-white">
                    {person.name}
                  </div>
                  <div className="mt-0.5 text-[13.5px] text-sage-400 tabular-nums group-hover:underline">
                    +91 {person.phone}
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="glass-panel-strong rounded-3xl p-7 text-white sm:p-9">
              {submitted ? (
                <div className="py-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sage-400/35 bg-sage-500/20 text-sage-400">
                    <CheckCircle2 className="h-6 w-6" strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-5 text-[22px] font-semibold tracking-[-0.02em] text-white">
                    Inquiry draft ready
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-white/75">
                    Thank you, <span className="font-semibold text-white">{name}</span>. Click below to open your pre-filled inquiry email to <span className="font-medium text-white">{BRAND.email}</span>, or reach our Lucknow desk directly on <a href={BRAND.phoneHref} className="font-medium text-sage-400 underline">{BRAND.phone}</a>.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13.5px] font-semibold text-navy-900 transition-colors hover:bg-mist"
                    >
                      <span>Open email draft</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="rounded-full border border-white/22 bg-white/[0.04] px-5 py-3 text-[13.5px] font-medium text-white transition-colors hover:bg-white/[0.12] cursor-pointer"
                    >
                      Edit / start new
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-white">
                      Request a consultation
                    </h3>
                    <p className="mt-1 text-[13.5px] text-white/62">
                      Share your requirement and we&apos;ll help scope the right solution across software, IT, or infrastructure.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-[12.5px] font-semibold text-white/88">
                        Full name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl border border-white/14 bg-white/[0.06] px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/40 transition-colors focus:border-sage-400/70 focus:bg-white/[0.09] focus:outline-none focus:ring-2 focus:ring-sage-400/25"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-[12.5px] font-semibold text-white/88">
                        Phone number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="mt-1.5 w-full rounded-xl border border-white/14 bg-white/[0.06] px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/40 transition-colors focus:border-sage-400/70 focus:bg-white/[0.09] focus:outline-none focus:ring-2 focus:ring-sage-400/25"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-email" className="block text-[12.5px] font-semibold text-white/88">
                        Work email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-xl border border-white/14 bg-white/[0.06] px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/40 transition-colors focus:border-sage-400/70 focus:bg-white/[0.09] focus:outline-none focus:ring-2 focus:ring-sage-400/25"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-service" className="block text-[12.5px] font-semibold text-white/88">
                        Service vertical
                      </label>
                      <Select.Root value={selectedService} onValueChange={onServiceChange}>
                        <Select.Trigger
                          id="contact-service"
                          aria-label="Service vertical"
                          className="mt-1.5 flex w-full items-center justify-between gap-2 rounded-xl border border-white/14 bg-white/[0.06] px-3.5 py-2.5 text-left text-[14px] text-white transition-colors focus:border-sage-400/70 focus:bg-white/[0.09] focus:outline-none focus:ring-2 focus:ring-sage-400/25 cursor-pointer"
                        >
                          <span className="truncate">
                            <Select.Value placeholder="Choose a service" />
                          </span>
                          <Select.Icon>
                            <ChevronDown className="h-4 w-4 shrink-0 text-white/60" />
                          </Select.Icon>
                        </Select.Trigger>
                        <Select.Portal>
                          <Select.Content
                            position="popper"
                            sideOffset={6}
                            className="z-50 max-h-72 w-[var(--radix-select-trigger-width)] overflow-hidden rounded-xl border border-white/18 bg-[#0b1827] p-1 text-white shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
                          >
                            <Select.Viewport className="p-0.5">
                              {SERVICE_OPTIONS.map((opt) => (
                                <Select.Item
                                  key={opt}
                                  value={opt}
                                  className="relative flex cursor-pointer select-none items-center rounded-lg py-2 pl-3 pr-8 text-[13.5px] text-white/88 outline-none data-[highlighted]:bg-white/12 data-[highlighted]:text-white"
                                >
                                  <Select.ItemText>{opt}</Select.ItemText>
                                  <Select.ItemIndicator className="absolute right-2.5 flex items-center text-sage-400">
                                    <Check className="h-3.5 w-3.5" />
                                  </Select.ItemIndicator>
                                </Select.Item>
                              ))}
                            </Select.Viewport>
                          </Select.Content>
                        </Select.Portal>
                      </Select.Root>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[12.5px] font-semibold text-white/88">
                      Project details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe your software, networking, AMC, procurement, interior, or HVAC requirement..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-white/14 bg-white/[0.06] px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/40 transition-colors focus:border-sage-400/70 focus:bg-white/[0.09] focus:outline-none focus:ring-2 focus:ring-sage-400/25"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-[13px] font-medium text-red-300">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-[14px] font-semibold text-navy-900 transition-all hover:bg-mist cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-400"
                    >
                      <span>Prepare inquiry</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="text-[12px] text-white/58">
                      Or call directly: <a href={BRAND.phoneHref} className="font-medium text-white hover:underline tabular-nums">{BRAND.phone}</a>
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
