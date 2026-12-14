import React, { useEffect, useRef, useState } from 'react';

export interface ContactPageProps {
  onOpenQuote?: (serviceTitle?: string) => void;
}

const MAP_PLACEHOLDER = '/overhead-water-tank.webp';

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenQuote }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [propertyCategory, setPropertyCategory] = useState<'Private Home' | 'Workplace' | 'Living Abroad'>(
    'Private Home'
  );
  const [form, setForm] = useState({
    name: '',
    phone: '',
    location: 'Abeokuta — Abiola Way & Environs',
    scope: 'Leaking pipe, dripping tap, or urgent shut-off',
    note: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = root.querySelectorAll<HTMLElement>('.reveal-entry');

    if (prefersReduced) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              (entry.target as HTMLElement).classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );
      els.forEach((el) => {
        if (!el.classList.contains('is-visible')) observer.observe(el);
      });
      return () => observer.disconnect();
    } else {
      els.forEach((el) => el.classList.add('is-visible'));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      if (onOpenQuote) onOpenQuote(form.scope || undefined);
    }, 550);
  };

  const waForScope = `https://wa.me/2349031386928?text=${encodeURIComponent(
    `Hello OOH JAY — I'd like a quote.\n\nName: ${form.name || '(to confirm)'}\nPhone/WhatsApp: ${form.phone || '(to confirm)'}\nProperty: ${propertyCategory}\nLocation: ${form.location}\nNeeds: ${form.scope}\nNote: ${form.note || 'Happy to share photos'}`
  )}`;

  return (
    <div ref={rootRef} className="w-full bg-[#fff8f3] text-[#1d1b18]">
      {/* Classic Header */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12 pt-10 pb-8 md:pb-12 reveal-entry">
        <div className="max-w-3xl flex flex-col gap-3">
          <h1
            className="text-[#1d1b18] tracking-[-0.03em] leading-[1.08] font-semibold"
            style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(32px, 5vw, 52px)' }}
          >
            Got a leak, or building something new?{' '}
            <span className="font-semibold text-[#a43716]">Talk straight to a plumber.</span>
          </h1>

          <p className="text-[16px] leading-7 text-[#58423c] max-w-2xl">
            No call centres and no runaround. Send a photo or a short note, and one of our experienced plumbers will reply plainly with practical advice and a fair price.
          </p>
          <p className="text-[13px] font-semibold tracking-[0.04em] uppercase text-[#7b542b]">
            Abiola Way, Abeokuta · Lagos field teams · Serving Nigeria
          </p>
        </div>
      </div>

      {/* Main Dual Column Workspace */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12 py-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-6 reveal-entry">
            {/* Urgent Helpline Card */}
            <div className="bg-[#a43716] text-white rounded-2xl shadow-lg overflow-hidden flex flex-col lg:flex-row">
              <div className="p-8 md:p-10 flex-1 flex flex-col gap-4 justify-center">
                <span className="text-[12px] tracking-[0.08em] uppercase text-[#ffdbd1] font-semibold">
                  Urgent leak line · Abiola Way
                </span>
                <h2 className="font-['Fraunces',serif] text-[26px] md:text-[32px] leading-[1.1] font-semibold tracking-[-0.03em] text-white">
                  Need to stop water fast?
                </h2>
                <p className="text-[15px] md:text-[16px] leading-7 text-white/90 max-w-lg">
                  Call us right away and we will talk you through shutting off the right tap over the phone while a plumber heads over.
                </p>
                <div className="pt-2 flex flex-col gap-2">
                  <a
                    href="tel:+2349031386928"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#a43716] text-[16px] font-bold rounded-full shadow-md hover:bg-[#fff8f3] transition-all whitespace-nowrap active:scale-[0.98]"
                  >
                    Call 0903 138 6928
                  </a>
                  <span className="text-[13px] text-white/80">Open 7am–7pm daily, plus urgent after-hours calls</span>
                </div>
              </div>
              <div className="lg:w-[40%] relative min-h-[220px] lg:min-h-[340px] bg-[#7a1f0a] overflow-hidden">
                <img
                  src={MAP_PLACEHOLDER}
                  alt="Overhead water tank installation"
                  className="w-full h-full object-cover opacity-90"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#32302d]/85 via-transparent to-transparent" aria-hidden="true" />
                <div className="absolute bottom-5 left-5 right-5 flex flex-col">
                  <span className="text-[13px] font-bold text-white leading-none">Abiola Way, Abeokuta</span>
                  <span className="text-[12px] text-white/80 mt-1">Ogun State · Lagos &amp; nationwide</span>
                </div>
              </div>
            </div>

            {/* Contact Channels */}
            <div className="bg-white rounded-2xl border border-[#dfc0b7]/25 divide-y divide-[#f3ede7] shadow-sm">
              <div className="p-6">
                <h3 className="text-[16px] font-bold text-[#1d1b18]">
                  Message us on WhatsApp
                </h3>
                <p className="text-[15px] leading-6 text-[#58423c] mt-1.5">
                  Send a photo or short clip of what&apos;s dripping, weak shower water, or a noisy pump. An experienced plumber will tell you what&apos;s causing it and give you a written price.
                </p>
                <a
                  href="https://wa.me/2349031386928?text=Hello%20OOH%20JAY%2C%20I%20have%20a%20plumbing%20issue%20I%20need%20help%20with"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center text-[#a43716] text-[14px] font-semibold hover:underline"
                >
                  Open WhatsApp chat →
                </a>
                <p className="text-[12px] text-[#8b716a] mt-1">Usually answered within the hour</p>
              </div>
              <div className="p-6">
                <h3 className="text-[16px] font-bold text-[#1d1b18]">
                  Building or fixing a home from abroad?
                </h3>
                <p className="text-[15px] leading-6 text-[#58423c] mt-1.5">
                  If you live in the UK, US, Canada, or elsewhere and are working on a home in Nigeria, we send clear video walk-throughs, original shop receipts, and call around your time zone.
                </p>
                <a
                  href="https://wa.me/2349031386928?text=Hello%2C%20I%20am%20reaching%20out%20from%20abroad%20about%20my%20home%20in%20Nigeria"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center text-[#a43716] text-[14px] font-semibold hover:underline"
                >
                  Chat about an overseas project →
                </a>
              </div>
            </div>

            {/* Workshop Location */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-[#dfc0b7]/25 flex flex-col gap-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-[18px] font-bold text-[#1d1b18]">
                    Our workshop in Abeokuta
                  </h3>
                  <p className="text-[15px] leading-6 text-[#58423c]">Abiola Way, Abeokuta, Ogun State — with teams across Lagos and Nigeria.</p>
                </div>
                <a
                  href="tel:+2349031386928"
                  className="px-5 py-2.5 bg-[#d4e7d8] text-[#1d1b18] rounded-full text-[13px] font-semibold w-fit hover:bg-[#b8cbbd] transition-colors"
                >
                  Call our workshop
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-4 border-y border-[#dfc0b7]/35">
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#58423c]">Regular opening hours</span>
                  <span className="text-[15px] font-semibold text-[#1d1b18]">Monday to Saturday</span>
                  <span className="text-[14px] text-[#8b716a]">7:00 AM – 7:00 PM</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#a43716]">Sundays &amp; late-night leaks</span>
                  <span className="text-[15px] font-semibold text-[#1d1b18]">Urgent call-outs</span>
                  <span className="text-[14px] text-[#8b716a]">Call anytime for burst pipes</span>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-[14px] font-semibold text-[#1d1b18]">“You always speak straight to the people doing the work.”</p>
                <p className="text-[14px] leading-6 text-[#58423c]">
                  Every visit is handled or checked by a trained senior plumber — honest about prices, tidy inside your home, and careful with every joint.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Intake Form */}
          <div className="lg:col-span-5 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-[#dfc0b7]/25 flex flex-col gap-6 reveal-entry">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#a43716]">Quick message</span>
              <h2 className="font-['Fraunces',serif] text-[24px] font-semibold tracking-[-0.03em] text-[#1d1b18]">
                Ask for a quote
              </h2>
              <p className="text-[15px] leading-6 text-[#58423c]">
                Takes less than a minute. We will reply on WhatsApp or give you a ring with a clear estimate.
              </p>
            </div>

            {!submitted ? (
              <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
                <div className="flex flex-col gap-2">
                  <label htmlFor="full-name" className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#58423c]">
                    Your Name
                  </label>
                  <input
                    id="full-name"
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="e.g. Tunde Adeyemi"
                    required
                    type="text"
                    autoComplete="name"
                    className="w-full px-0 py-3 bg-transparent text-[#1d1b18] border-0 border-b border-[#dfc0b7]/60 rounded-none text-[15px] outline-none focus:border-[#a43716] transition-colors placeholder:text-[#8b716a]/70"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="phone-number" className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#58423c]">
                    Phone or WhatsApp Number
                  </label>
                  <input
                    id="phone-number"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="+234 800 000 0000"
                    required
                    type="tel"
                    autoComplete="tel"
                    className="w-full px-0 py-3 bg-transparent text-[#1d1b18] border-0 border-b border-[#dfc0b7]/60 rounded-none text-[15px] outline-none focus:border-[#a43716] transition-colors placeholder:text-[#8b716a]/70"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#58423c]">Who is it for?</span>
                  <div className="grid grid-cols-3 gap-2" role="group" aria-label="Property Category">
                    {(
                      [
                        ['Private Home', 'Home'],
                        ['Workplace', 'Business'],
                        ['Living Abroad', 'From Abroad'],
                      ] as const
                    ).map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setPropertyCategory(value)}
                        aria-pressed={propertyCategory === value}
                        className={`min-h-11 py-2.5 px-2 text-center rounded-full text-[12px] font-semibold transition-all cursor-pointer border ${
                          propertyCategory === value
                            ? 'bg-[#1d1b18] text-white border-[#1d1b18] shadow-sm'
                            : 'bg-white text-[#58423c] border-[#dfc0b7]/35 hover:bg-[#fffaf7]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="service-location" className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#58423c]">
                    Area / City
                  </label>
                  <select
                    id="service-location"
                    value={form.location}
                    onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                    className="w-full px-0 py-3 bg-transparent text-[#1d1b18] border-0 border-b border-[#dfc0b7]/60 rounded-none text-[14px] outline-none focus:border-[#a43716] transition-colors cursor-pointer"
                  >
                    <option>Abeokuta — Abiola Way & Environs</option>
                    <option>Abeokuta — Adigbe / Obantoko / Laderin</option>
                    <option>Abeokuta — Kemta / Idi-Aba / Oke-Ilewo</option>
                    <option>Lagos — Ikoyi & Victoria Island</option>
                    <option>Lagos — Lekki Phase 1 / Oniru / Chevron / Ajah</option>
                    <option>Lagos — Ikeja GRA / Mainland / Maryland</option>
                    <option>Lagos — Surulere / Yaba</option>
                    <option>Ibadan / Sagamu / Ogun Corridor</option>
                    <option>Abuja — Maitama / Central</option>
                    <option>Other location in Nigeria</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="service-scope" className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#58423c]">
                    How can we help?
                  </label>
                  <select
                    id="service-scope"
                    value={form.scope}
                    onChange={(e) => setForm((p) => ({ ...p, scope: e.target.value }))}
                    className="w-full px-0 py-3 bg-transparent text-[#1d1b18] border-0 border-b border-[#dfc0b7]/60 rounded-none text-[14px] outline-none focus:border-[#a43716] transition-colors cursor-pointer"
                  >
                    <option>Leaking pipe, dripping tap, or urgent shut-off</option>
                    <option>Low water pressure or noisy water pump</option>
                    <option>Bathroom or kitchen fitting (new or replacement)</option>
                    <option>Water heater or overhead tank</option>
                    <option>Piping a new house or full renovation</option>
                    <option>General plumbing check-up</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="issue-notes" className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#58423c]">
                    Tell us briefly what&apos;s going on
                  </label>
                  <textarea
                    id="issue-notes"
                    value={form.note}
                    onChange={(e) => setForm((p) => ({ ...p, note: e.target.value }))}
                    placeholder="e.g. Damp spot behind the upstairs shower, noisy pump, or building a new 4-bedroom house..."
                    rows={3}
                    className="w-full px-3.5 py-3 bg-[#fffaf7] text-[#1d1b18] rounded-xl text-[14px] outline-none border border-[#dfc0b7]/30 focus:border-[#a43716] transition-all placeholder:text-[#8b716a]/60 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full mt-2 py-4 px-6 bg-[#a43716] text-white text-[14px] font-semibold rounded-full shadow-sm hover:bg-[#c54f2c] transition-all duration-150 flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-70 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin inline-block" aria-hidden="true" />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <span>Send my request</span>
                  )}
                </button>

                <p className="text-[13px] leading-5 text-[#8b716a] text-center">
                  No obligation. We share a clear written price before starting anything.
                </p>
              </form>
            ) : (
              <div className="flex flex-col items-center text-center p-6 bg-[#d4e7d8] text-[#1d1b18] rounded-xl gap-3">
                <span className="w-3 h-3 rounded-full bg-[#516257]" aria-hidden="true" />
                <h3 className="text-[18px] font-bold text-[#1d1b18]">
                  Message received
                </h3>
                <p className="text-[15px] leading-6 text-[#58423c]">
                  Thank you{form.name ? `, ${form.name}` : ''}. Our plumbers in Abeokuta have your note and will reply on WhatsApp or phone shortly.
                </p>
                <div className="mt-1 flex flex-col sm:flex-row gap-2 w-full justify-center">
                  <a
                    href={waForScope}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center px-6 py-2.5 bg-white text-[#1d1b18] rounded-full text-[14px] font-semibold shadow-sm hover:bg-[#fff8f3]"
                  >
                    Open on WhatsApp
                  </a>
                  <a
                    href="tel:+2349031386928"
                    className="inline-flex items-center justify-center px-6 py-2.5 bg-[#516257] text-white rounded-full text-[14px] font-semibold hover:bg-[#3a4b40]"
                  >
                    Call now if urgent
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', phone: '', location: 'Abeokuta — Abiola Way & Environs', scope: 'Leaking pipe, dripping tap, or urgent shut-off', note: '' });
                    setPropertyCategory('Private Home');
                  }}
                  className="text-[14px] text-[#516257] underline underline-offset-2 hover:text-[#1d1b18] mt-1 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Reassurance */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12 py-8 md:py-12 w-full reveal-entry">
        <div className="p-6 md:p-8 bg-[#f3ede7] rounded-2xl border border-[#dfc0b7]/25 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#a43716]">
              Tidy &amp; tested
            </span>
            <h4 className="text-[18px] font-bold text-[#1d1b18]">
              Clean rooms and pressure-checked pipes
            </h4>
            <p className="text-[15px] leading-6 text-[#58423c]">
              We cover your floors, agree on the price before opening anything, and test every joint under pump pressure before leaving.
            </p>
          </div>
          <a
            href="https://wa.me/2349031386928?text=Hello%20OOH%20JAY%20%E2%80%94%20I%27d%20like%20to%20book%20a%20plumber%20visit"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 bg-[#516257] text-white text-[14px] font-semibold rounded-full hover:bg-[#3a4b40] transition-colors shadow-sm whitespace-nowrap inline-flex items-center"
          >
            Message on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
