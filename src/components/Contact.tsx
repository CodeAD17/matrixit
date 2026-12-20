'use client';

import { useState, type FormEvent } from 'react';
import * as Select from '@radix-ui/react-select';
import {
  ArrowRight,
  CaretDown,
  Check,
  CheckCircle,
  EnvelopeSimple,
  MapPin,
  Phone,
} from '@phosphor-icons/react';
import { BRAND, SERVICES } from '@/data/matrix';
import { MatrixLogo } from './MatrixLogo';

interface ContactProps {
  selectedService: string;
  onServiceChange: (val: string) => void;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Turnkey Office Project (IT, Interiors & HVAC)',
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
      setError('Enter your name and either a phone number or email address.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const mailtoHref = (() => {
    const subject = encodeURIComponent(
      `Enquiry: ${selectedService || 'General'} (${name.trim() || 'Website'})`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Phone: ${phone.trim() || 'Not provided'}`,
        `Email: ${email.trim() || 'Not provided'}`,
        `Service division: ${selectedService || 'General'}`,
        '',
        'Requirement details:',
        message.trim() || 'Requesting a callback to discuss scope.',
      ].join('\n'),
    );
    return `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  })();

  return (
    <section
      id="contact"
      className="scroll-mt-10 bg-navy-900 py-20 sm:py-28 text-white"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left column: Office details & direct contact persons */}
          <div className="lg:col-span-5">
            <MatrixLogo tone="light" showDescriptor={false} />

            <h2 className="mt-8 text-[clamp(1.9rem,3.2vw,2.65rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
              Discuss your project with our Lucknow team
            </h2>

            <p className="mt-4 max-w-[44ch] text-[15.5px] leading-[1.62] text-white/75">
              Reach out for software scoping, network audits, AMC proposals, hardware quotes, or office interior and HVAC site visits.
            </p>

            <dl className="mt-9 space-y-5 border-t border-white/15 pt-8 text-[14.5px]">
              <div className="flex items-start gap-3">
                <MapPin size={18} weight="regular" className="mt-0.5 shrink-0 text-sage-500" aria-hidden="true" />
                <div>
                  <dt className="text-[12px] font-medium text-white/55">Office address</dt>
                  <dd className="mt-0.5 text-white/92">{BRAND.address}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={18} weight="regular" className="mt-0.5 shrink-0 text-sage-500" aria-hidden="true" />
                <div>
                  <dt className="text-[12px] font-medium text-white/55">Primary desk</dt>
                  <dd className="mt-0.5">
                    <a
                      href={BRAND.phoneHref}
                      className="font-medium text-white tabular-nums hover:underline underline-offset-4"
                    >
                      {BRAND.phone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <EnvelopeSimple size={18} weight="regular" className="mt-0.5 shrink-0 text-sage-500" aria-hidden="true" />
                <div>
                  <dt className="text-[12px] font-medium text-white/55">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={BRAND.emailHref}
                      className="font-medium text-white hover:underline underline-offset-4"
                    >
                      {BRAND.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-9 grid grid-cols-1 gap-4 border-t border-white/15 pt-7 sm:grid-cols-2">
              {BRAND.contacts.map((person) => (
                <div key={person.phone}>
                  <p className="text-[14.5px] font-semibold text-white">
                    {person.name}
                  </p>
                  <a
                    href={person.href}
                    className="mt-0.5 inline-block font-mono text-[13.5px] text-white/78 tabular-nums hover:text-white hover:underline underline-offset-4"
                  >
                    +91 {person.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: crisp flat consultation form */}
          <div className="lg:col-span-7">
            <div className="rounded-[6px] bg-surface p-6 text-ink sm:p-9">
              {submitted ? (
                <div className="py-4">
                  <CheckCircle
                    size={36}
                    weight="regular"
                    className="text-sage-600"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.02em] text-ink">
                    Enquiry ready to send
                  </h3>
                  <p className="mt-2 max-w-[48ch] text-[15px] leading-[1.6] text-ink-secondary">
                    Thank you, <span className="font-semibold text-ink">{name}</span>. Open the pre-filled email draft below to send this enquiry to {BRAND.email}, or call {BRAND.phone}.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <a
                      href={mailtoHref}
                      className="inline-flex whitespace-nowrap items-center gap-2 rounded-[4px] bg-navy-800 px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-navy-700"
                    >
                      <span>Open email draft</span>
                      <ArrowRight size={15} weight="regular" aria-hidden="true" />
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
                      className="text-[13.5px] font-medium text-ink-secondary underline underline-offset-4 hover:text-ink cursor-pointer"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">
                      Request a quote
                    </h3>
                    <p className="mt-1 text-[14px] text-ink-muted">
                      Fields marked with * are required.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-name" className="text-[13px] font-medium text-ink">
                        Full name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-[4px] border border-border-strong bg-surface px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-muted/70 transition-colors focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-sage-500/30"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-phone" className="text-[13px] font-medium text-ink">
                        Phone number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full rounded-[4px] border border-border-strong bg-surface px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-muted/70 transition-colors focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-sage-500/30"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-email" className="text-[13px] font-medium text-ink">
                        Work email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full rounded-[4px] border border-border-strong bg-surface px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-muted/70 transition-colors focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-sage-500/30"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-service" className="text-[13px] font-medium text-ink">
                        Service division
                      </label>
                      <Select.Root value={selectedService} onValueChange={onServiceChange}>
                        <Select.Trigger
                          id="contact-service"
                          aria-label="Service division"
                          className="flex w-full items-center justify-between gap-2 rounded-[4px] border border-border-strong bg-surface px-3.5 py-2.5 text-left text-[14px] text-ink transition-colors focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-sage-500/30 cursor-pointer"
                        >
                          <span className="truncate">
                            <Select.Value placeholder="Choose a service" />
                          </span>
                          <Select.Icon>
                            <CaretDown size={15} weight="regular" className="shrink-0 text-ink-muted" />
                          </Select.Icon>
                        </Select.Trigger>
                        <Select.Portal>
                          <Select.Content
                            position="popper"
                            sideOffset={4}
                            className="z-50 max-h-72 w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[4px] border border-border-strong bg-surface p-1 shadow-[0_12px_32px_rgba(14,32,52,0.16)]"
                          >
                            <Select.Viewport>
                              {SERVICE_OPTIONS.map((opt) => (
                                <Select.Item
                                  key={opt}
                                  value={opt}
                                  className="relative flex cursor-pointer select-none items-center rounded-[3px] py-2 pl-3 pr-8 text-[13.5px] text-ink outline-none data-[highlighted]:bg-surface-subtle"
                                >
                                  <Select.ItemText>{opt}</Select.ItemText>
                                  <Select.ItemIndicator className="absolute right-2.5 flex items-center text-sage-600">
                                    <Check size={14} weight="bold" />
                                  </Select.ItemIndicator>
                                </Select.Item>
                              ))}
                            </Select.Viewport>
                          </Select.Content>
                        </Select.Portal>
                      </Select.Root>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-message" className="text-[13px] font-medium text-ink">
                      Project details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe your software, networking, AMC, hardware, interior, or HVAC requirement."
                      className="w-full resize-none rounded-[4px] border border-border-strong bg-surface px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-muted/70 transition-colors focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-sage-500/30"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-[13px] font-medium text-red-700">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex whitespace-nowrap items-center gap-2 rounded-[4px] bg-navy-800 px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-navy-700 active:translate-y-[1px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 focus-visible:ring-offset-2"
                    >
                      <span>Prepare enquiry</span>
                      <ArrowRight size={15} weight="regular" aria-hidden="true" />
                    </button>
                    <span className="text-[13px] text-ink-muted">
                      Desk: <a href={BRAND.phoneHref} className="font-medium text-ink tabular-nums hover:underline">{BRAND.phone}</a>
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
