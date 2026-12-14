import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types';
import { PROJECTS } from '../data/projects';
import { HeroShowcase } from '../components/HeroShowcase';
import { ArrowRight, FileText, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface HomePageProps {
  onExploreClick: () => void;
  onOpenQuote: () => void;
  onSelectProject: (project: Project) => void;
}

const WHAT_WE_DO = [
  {
    title: 'Fixing leaks & burst pipes',
    subtitle: 'Quick repairs & new pipework',
    desc: 'Dripping taps, running toilets, damp walls, or a burst pipe — we find the real source fast and fix it before it ruins your ceiling or tiles.',
    img: '/close-up-of-basin-install.webp',
    alt: 'Close-up of a neatly fitted basin tap and shut-off valve',
  },
  {
    title: 'Bathrooms & kitchens',
    subtitle: 'Full fit-outs & replacements',
    desc: 'From new builds to home upgrades, we fit showers, basins, toilets, and kitchen sinks level, properly sealed, and completely leak-free.',
    img: '/bathroom1.webp',
    alt: 'Finished modern bathroom with shower and neatly sealed basin',
  },
  {
    title: 'Water pumps & low pressure',
    subtitle: 'Strong, steady water on every floor',
    desc: 'Weak upstairs showers or a pump that shakes the wall? We clear airlocks, set up silent pumps, and balance water pressure across every floor.',
    img: '/silent-water-pump.webp',
    alt: 'Quiet water booster pump installed neatly with isolation valves',
  },
  {
    title: 'Water heaters & overhead tanks',
    subtitle: 'Clean, warm water safely fitted',
    desc: 'Safe fitting and servicing for water heaters, overhead storage tanks, float switches, and whole-house water filters so clean water reaches every tap.',
    img: '/water-heater.webp',
    alt: 'Safely installed water heater with pressure relief valve',
  },
];

const RECENT_JOBS = [
  {
    project: PROJECTS[2] ?? PROJECTS[0],
    location: 'Ikoyi, Lagos',
    title: 'Master Bathroom & Wet Room',
    desc: 'Replaced rusty old pipes behind the tiles, fitted a new shower mixer, and sloped the floor so water drains right away.',
    img: '/master-bathroom-ensuite.webp',
    alt: 'Master bathroom ensuite finished cleanly with shower and basin',
  },
  {
    project: PROJECTS[1] ?? PROJECTS[0],
    location: 'Victoria Island, Lagos',
    title: 'Quiet Pump & Water Filter Room',
    desc: 'Stopped a loud pump from shaking the bedroom wall by setting it on rubber pads with neat, labelled shut-off taps.',
    img: '/pressure-pump-installs.webp',
    alt: 'Quiet booster pump and filter setup with brass shut-off valves',
  },
  {
    project: PROJECTS[0] ?? PROJECTS[2],
    location: 'Abeokuta, Ogun State',
    title: 'Kitchen & Laundry Pipe Re-Route',
    desc: 'Sorted out low water pressure so the kitchen sink and washing machine run properly at the same time, without damaging existing tiles.',
    img: '/kitchen1.webp',
    alt: 'Cleanly installed kitchen sink and tap tested under pressure',
  },
];

const PROMISES = [
  {
    icon: FileText,
    title: 'Upfront prices, no surprises',
    desc: 'We check the issue first and agree on the exact price before we touch a pipe. You will never face inflated bills once things are opened up.',
  },
  {
    icon: Sparkles,
    title: 'We keep your home clean',
    desc: 'We wear shoe covers indoors, lay drop cloths over your floors and furniture, and wipe everything clean before heading out.',
  },
  {
    icon: ShieldCheck,
    title: 'Real parts that actually last',
    desc: 'We only buy proper brass valves, heavy-duty fittings, and rated pipes — never cheap thin plastics that crack six months later.',
  },
  {
    icon: CheckCircle2,
    title: 'We stand by our work',
    desc: 'Every joint is tested under full pump pressure while you watch. If anything we fitted ever drips, we come right back and put it right.',
  },
];

const HOME_FAQS = [
  {
    q: 'Do you charge just to look at photos and give a price?',
    a: 'No. Send us a few clear photos or a short video on WhatsApp and we will explain what is likely wrong and give you an honest price estimate free of charge.',
  },
  {
    q: 'How quickly can a plumber reach us?',
    a: 'From our workshop on Abiola Way in Abeokuta and our daily teams in Lagos, we usually arrive within 30 to 90 minutes for urgent leaks, and at a time that suits you for planned work.',
  },
  {
    q: 'What happens if the leak comes back after you leave?',
    a: 'We test every pipe and joint under full water pressure before packing up. If anything we fitted ever leaks or shifts, call us directly and we will come back to fix it properly.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onOpenQuote, onSelectProject }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    issue: 'Leaking tap, toilet, or burst pipe',
    area: 'Abeokuta (Abiola Way & Environs)',
    note: '',
  });

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenQuote();
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = rootRef.current;
    if (!root) return;

    const revealEls = root.querySelectorAll<HTMLElement>('.reveal-entry');
    if (prefersReduced) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry, idx) => {
            if (entry.isIntersecting) {
              window.setTimeout(() => {
                (entry.target as HTMLElement).classList.add('is-visible');
              }, idx * 50);
              obs.unobserve(entry.target);
            }
          });
        },
        { root: null, rootMargin: '0px 0px -40px 0px', threshold: 0.1 }
      );
      revealEls.forEach((el) => {
        if (!el.classList.contains('is-visible')) observer.observe(el);
      });
      return () => observer.disconnect();
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }
  }, []);

  return (
    <div ref={rootRef} className="w-full max-w-full min-w-0 overflow-x-clip bg-[#fff8f3]">
      <HeroShowcase onOpenQuote={onOpenQuote} onSelectProject={onSelectProject} />
      <div id="recent-projects-section" className="sr-only" aria-hidden="true" />

      {/* Classic 2x2 Services Grid */}
      <section className="w-full max-w-full overflow-x-clip bg-[#fff8f3] py-16 sm:py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12 reveal-entry">
            <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#a43716] mb-2">
              How we can help
            </p>
            <h2 className="font-['Fraunces',serif] font-semibold tracking-[-0.03em] text-[30px] sm:text-[38px] md:text-[42px] leading-[1.1] text-[#1d1b18]">
              Everyday plumbing, done properly
            </h2>
            <p className="mt-4 text-[16px] leading-7 text-[#58423c]">
              Whether you need a sudden leak fixed at home or new pipework for a house you are building, we explain everything plainly and get it done cleanly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-5xl mx-auto">
            {WHAT_WE_DO.map((item) => (
              <Link
                key={item.title}
                to="/services"
                className="reveal-entry group bg-white rounded-2xl overflow-hidden border border-[#dfc0b7]/30 shadow-sm hover:shadow-md transition-all flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a43716] focus-visible:ring-offset-4 focus-visible:ring-offset-[#fff8f3]"
              >
                <div className="w-full aspect-[16/9] overflow-hidden bg-[#f3ede7]">
                  <img
                    src={item.img}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <span className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#7b542b]">
                    {item.subtitle}
                  </span>
                  <h3 className="text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-[#1d1b18] group-hover:text-[#a43716] transition-colors mt-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-7 text-[#58423c] flex-1">
                    {item.desc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#a43716]">
                    <span>See details</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10 reveal-entry">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#f3ede7] text-[#1d1b18] text-[14px] font-semibold hover:bg-[#ede7e2] transition-colors group"
            >
              <span>Explore all our services</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Classic 3-Column Recent Jobs Section */}
      <section id="recent-jobs" className="w-full max-w-full overflow-x-clip bg-[#f9f2ed] py-16 sm:py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12 reveal-entry">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#a43716]">
                Recent work
              </p>
              <h2 className="font-['Fraunces',serif] font-semibold tracking-[-0.03em] text-[30px] sm:text-[38px] md:text-[42px] leading-[1.1] text-[#1d1b18] mt-1.5">
                Jobs we finished recently
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-7 text-[#58423c] mt-2 max-w-xl">
                Real homes and workplaces across Abeokuta, Lagos, and nearby states — tested and left clean.
              </p>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#a43716] hover:text-[#c54f2c] transition-colors group self-start md:self-auto shrink-0"
            >
              <span>See more finished photos</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {RECENT_JOBS.map((job) => (
              <button
                key={job.title}
                type="button"
                onClick={() => onSelectProject(job.project)}
                className="reveal-entry group bg-white rounded-2xl overflow-hidden border border-[#dfc0b7]/30 shadow-sm hover:shadow-md transition-all text-left flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a43716] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f9f2ed]"
              >
                <div className="w-full aspect-[16/10] overflow-hidden bg-[#ede7e2]">
                  <img
                    src={job.img}
                    alt={job.alt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#7b542b]">
                    {job.location}
                  </span>
                  <h3 className="text-[19px] font-bold tracking-[-0.02em] text-[#1d1b18] group-hover:text-[#a43716] transition-colors mt-1.5 leading-snug">
                    {job.title}
                  </h3>
                  <p className="text-[15px] leading-6 text-[#58423c] mt-2 flex-1">
                    {job.desc}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#a43716]">
                    <span>Read job story</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Classic 2x2 Promises Section (Zero 01-04 numbers) */}
      <section className="w-full max-w-full overflow-x-clip bg-[#fff8f3] py-16 sm:py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12 reveal-entry">
            <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#7b542b] mb-2">
              How we treat your home
            </p>
            <h2 className="font-['Fraunces',serif] font-semibold tracking-[-0.03em] text-[30px] sm:text-[38px] md:text-[40px] leading-[1.1] text-[#1d1b18]">
              Four promises we keep on every home
            </h2>
            <p className="mt-4 text-[16px] leading-7 text-[#58423c]">
              Good plumbing is just as much about honesty and tidiness as it is about pipes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {PROMISES.map((promise) => {
              const Icon = promise.icon;
              return (
                <div
                  key={promise.title}
                  className="reveal-entry bg-white rounded-2xl p-7 border border-[#dfc0b7]/30 shadow-sm flex items-start gap-5"
                >
                  <div className="w-11 h-11 rounded-full bg-[#f9f2ed] text-[#a43716] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold text-[#1d1b18] leading-snug">
                      {promise.title}
                    </h3>
                    <p className="text-[15px] leading-7 text-[#58423c] mt-2">
                      {promise.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Warm Direct Booking Section */}
      <section id="booking-form" className="w-full max-w-full overflow-x-clip bg-[#32302d] text-[#f6f0ea] py-14 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start lg:items-center">
            <div className="lg:col-span-5 flex flex-col gap-4 reveal-entry">
              <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#ffb5a0]">
                Need a plumber?
              </span>
              <h2 className="font-['Fraunces',serif] font-semibold tracking-[-0.03em] text-[34px] md:text-[44px] leading-[1.08] text-[#f6f0ea]">
                Got a leak, or building a new house?
              </h2>
              <p className="text-[16px] leading-7 text-[#e7e1dc]">
                Send us a quick note about what&apos;s happening. One of our experienced plumbers will reply shortly with helpful advice and an honest price.
              </p>
              <div className="pt-2 space-y-3">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#e7e1dc]">Call us directly</p>
                  <a href="tel:+2349031386928" className="text-[20px] font-semibold text-[#f6f0ea] hover:text-[#ffb5a0] transition-colors block mt-1">
                    +234 903 138 6928
                  </a>
                </div>
                <div className="pt-2">
                  <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#e7e1dc]">Quickest reply on WhatsApp</p>
                  <a href="https://wa.me/2349031386928" target="_blank" rel="noopener noreferrer" className="text-[15px] text-[#f6f0ea] underline hover:text-[#ffb5a0] block mt-1">
                    Send photos or chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl text-[#1d1b18] shadow-2xl reveal-entry w-full">
              <div className="mb-5">
                <h3 className="text-[19px] font-bold text-[#1d1b18]">
                  Book a plumber visit
                </h3>
                <p className="text-[15px] leading-6 text-[#58423c] mt-1">
                  We always give you a written price to agree on before starting any work.
                </p>
              </div>

              <form className="space-y-4" onSubmit={handleBookingSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-semibold text-[#1d1b18] mb-1">Your name</label>
                    <input
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      className="w-full h-12 px-4 rounded-xl bg-[#f3ede7] border-0 text-[#1d1b18] placeholder:text-[#8b716a] focus:outline-none focus:ring-2 focus:ring-[#a43716] text-[14px]"
                      placeholder="e.g. Tunde Adeyemi"
                      required
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold text-[#1d1b18] mb-1">Phone or WhatsApp</label>
                    <input
                      value={form.phone}
                      onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                      className="w-full h-12 px-4 rounded-xl bg-[#f3ede7] border-0 text-[#1d1b18] placeholder:text-[#8b716a] focus:outline-none focus:ring-2 focus:ring-[#a43716] text-[14px]"
                      placeholder="e.g. 0802 123 4567"
                      required
                      type="tel"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-semibold text-[#1d1b18] mb-1">How can we help?</label>
                    <select
                      value={form.issue}
                      onChange={(e) => setForm((p) => ({ ...p, issue: e.target.value }))}
                      className="w-full h-12 px-4 rounded-xl bg-[#f3ede7] border-0 text-[#1d1b18] focus:outline-none focus:ring-2 focus:ring-[#a43716] text-[14px] truncate"
                    >
                      <option>Leaking tap, toilet, or burst pipe</option>
                      <option>New bathroom or kitchen fitting</option>
                      <option>Low water pressure or noisy pump</option>
                      <option>Water heater or overhead tank</option>
                      <option>Piping a new house / full renovation</option>
                      <option>General plumbing check-up</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold text-[#1d1b18] mb-1">Where is the property?</label>
                    <select
                      value={form.area}
                      onChange={(e) => setForm((p) => ({ ...p, area: e.target.value }))}
                      className="w-full h-12 px-4 rounded-xl bg-[#f3ede7] border-0 text-[#1d1b18] focus:outline-none focus:ring-2 focus:ring-[#a43716] text-[14px] truncate"
                    >
                      <option>Abeokuta (Abiola Way & Environs)</option>
                      <option>Lagos — Ikoyi / Victoria Island</option>
                      <option>Lagos — Lekki / Ajah / Chevron</option>
                      <option>Lagos — Ikeja / Surulere / Mainland</option>
                      <option>Ibadan / Ogun State / Other</option>
                      <option>Abuja / Other Nigerian City</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] font-semibold text-[#1d1b18] mb-1">Brief note (optional)</label>
                  <textarea
                    value={form.note}
                    onChange={(e) => setForm((p) => ({ ...p, note: e.target.value }))}
                    className="w-full p-4 rounded-xl bg-[#f3ede7] border-0 text-[#1d1b18] placeholder:text-[#8b716a] focus:outline-none focus:ring-2 focus:ring-[#a43716] text-[14px] resize-none"
                    placeholder="Tell us what is dripping or what you would like fitted..."
                    rows={3}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#a43716] text-white text-[14px] font-semibold rounded-xl shadow-md hover:bg-[#c54f2c] transition-all active:scale-[0.99] flex items-center justify-center shine-button cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a43716] focus-visible:ring-offset-2"
                >
                  Send my request
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Classic Centered Questions Section */}
      <section className="w-full max-w-full overflow-x-clip bg-[#fff8f3] py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12">
          <div className="text-center max-w-xl mx-auto mb-10 reveal-entry">
            <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#7b542b] mb-2">
              Good to know
            </p>
            <h3 className="font-['Fraunces',serif] text-[28px] md:text-[36px] leading-[1.12] font-semibold tracking-[-0.025em] text-[#1d1b18]">
              Questions people often ask
            </h3>
            <p className="text-[16px] leading-7 text-[#58423c] mt-2">
              Honest answers before you pick up the phone.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {HOME_FAQS.map((item) => (
              <div
                key={item.q}
                className="reveal-entry bg-white rounded-2xl p-6 sm:p-7 border border-[#dfc0b7]/30 shadow-sm"
              >
                <h4 className="text-[17px] font-bold text-[#1d1b18] leading-snug">
                  {item.q}
                </h4>
                <p className="text-[15px] leading-7 text-[#58423c] mt-2">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};