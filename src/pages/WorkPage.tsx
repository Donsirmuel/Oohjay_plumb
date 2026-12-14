import React, { useEffect, useMemo, useState } from 'react';
import { PROJECTS } from '../data/projects';
import { TESTIMONIALS } from '../data/testimonials';
import { Project } from '../types';
import { ReadMore } from '../components/ReadMore';
import { Sparkles, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

interface WorkPageProps {
  onSelectProject: (project: Project) => void;
}

type GalleryCategory = 'all' | 'bathrooms' | 'pumps' | 'piping' | 'commercial';

interface GalleryMeta {
  key: string;
  title: string;
  description: string;
  location: string;
  year: string;
  category: GalleryCategory;
  categoryLabel: string;
  image: string;
  alt: string;
  projectId: string;
}

const GALLERY_META: GalleryMeta[] = [
  {
    key: 'master-ensuite',
    title: 'Master Bathroom & Wet Room',
    description:
      'Replaced corroded old pipes behind the tiles, fitted a new shower mixer, and sloped the floor so water drains right away.',
    location: 'Abeokuta',
    year: '2024',
    category: 'bathrooms',
    categoryLabel: 'Bathrooms & Showers',
    image: '/master-bathroom-ensuite.webp',
    alt: 'Master bathroom finished cleanly with basin and shower in Abeokuta',
    projectId: 'victoria-island-master-bath',
  },
  {
    key: 'vibration-free-pump',
    title: 'Quiet Pump & Water Filter Room',
    description:
      'Stopped a loud booster pump from shaking the bedroom wall by setting it on rubber pads with neat, labelled shut-off taps.',
    location: 'Lagos',
    year: '2024',
    category: 'pumps',
    categoryLabel: 'Pumps & Water Tanks',
    image: '/pressure-pump-installs.webp',
    alt: 'Quiet water pump and filter setup with neat shut-off taps',
    projectId: 'mechanical-plant-room',
  },
  {
    key: 'kitchen-laundry-boost',
    title: 'Kitchen & Laundry Pipe Re-Route',
    description:
      'Sorted out weak water flow so the kitchen sink and washing machine both run properly at the same time without touching good tiles.',
    location: 'Abeokuta',
    year: '2024',
    category: 'piping',
    categoryLabel: 'Kitchen & Piping',
    image: '/kitchen1.webp',
    alt: 'Cleanly installed kitchen sink and tap tested under pressure',
    projectId: 'copper-manifold-installation',
  },
  {
    key: 'twin-tank-filter',
    title: 'Twin Water Tanks & Clean Filters',
    description:
      'Fitted twin overhead water tanks with whole-house filters and easy shut-off valves so clean water reaches every tap steadily.',
    location: 'Ogun State',
    year: '2024',
    category: 'pumps',
    categoryLabel: 'Clean Water & Tanks',
    image: '/overhead-water-tank.webp',
    alt: 'Overhead water tank installed neatly with valves and overflow line',
    projectId: 'pressure-testing-valving',
  },
  {
    key: 'remote-new-build',
    title: 'New House Piping for Family Abroad',
    description:
      'Complete piping for a family building from abroad — tested under pump pressure with clear video walk-throughs before tiling started.',
    location: 'Nationwide',
    year: '2024',
    category: 'piping',
    categoryLabel: 'Homes Built From Abroad',
    image: '/plumber-laying-pipes.webp',
    alt: 'Plumber laying neat pipe runs before wall tiling',
    projectId: 'subterranean-drainage-build',
  },
  {
    key: 'commercial-riser',
    title: 'Apartment Block Supply Lines',
    description:
      'Neat main supply lines and floor shut-off taps so every apartment gets steady water pressure and any unit can be serviced on its own.',
    location: 'Abuja Central',
    year: '2023',
    category: 'commercial',
    categoryLabel: 'Apartments & Offices',
    image: '/industrial-plumbing.webp',
    alt: 'Neat overhead apartment supply pipes with floor isolation taps',
    projectId: 'commercial-hydronic-risers',
  },
];

const FILTERS: { key: GalleryCategory; label: string }[] = [
  { key: 'all', label: 'All jobs' },
  { key: 'bathrooms', label: 'Bathrooms & Showers' },
  { key: 'pumps', label: 'Pumps & Tanks' },
  { key: 'piping', label: 'Pipes & New Builds' },
  { key: 'commercial', label: 'Apartments & Offices' },
];

const CLEAN_HABITS = [
  {
    icon: Sparkles,
    title: 'Shoe covers & drop cloths',
    desc: 'We wear clean shoe covers indoors, spread heavy cloths over your tiles, and wipe every drop dry before packing up.',
  },
  {
    icon: ShieldCheck,
    title: 'Careful around hidden wires',
    desc: 'Before drilling for any frame, heater, or pipe clip, we check carefully for electrical cables and hidden pipes inside the wall.',
  },
  {
    icon: CheckCircle2,
    title: 'Tested before we leave',
    desc: 'We run every tap, flush every toilet, and check every joint under pump pressure with you before calling the job finished.',
  },
];

export const WorkPage: React.FC<WorkPageProps> = ({ onSelectProject }) => {
  const [active, setActive] = useState<GalleryCategory>('all');

  const filtered = useMemo(
    () => (active === 'all' ? GALLERY_META : GALLERY_META.filter((m) => m.category === active)),
    [active]
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      document.querySelectorAll<HTMLElement>('.reveal-entry').forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll<HTMLElement>('.reveal-entry').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [active, filtered.length]);

  return (
    <div className="bg-[#fff8f3]">
      {/* Classic Centered Intro */}
      <section className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12 pt-10 md:pt-14 pb-8 reveal-entry">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
          <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#a43716]">
            Our work · Since 2014
          </span>
          <h1
            className="font-['Fraunces',serif] text-[34px] md:text-[48px] leading-[1.1] tracking-[-0.03em] font-semibold text-[#1d1b18]"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Real photos of neat pipes, clean bathrooms, and strong water.
          </h1>
          <p className="text-[16px] leading-7 text-[#58423c] mt-1">
            Photos taken right after testing and sweeping up — across Abeokuta, Lagos, and homes built for families abroad.
          </p>
        </div>
      </section>

      {/* Clean Filter Bar */}
      <section className="sticky top-20 z-30 w-full bg-[#fff8f3]/95 backdrop-blur-md py-3.5 border-y border-[#dfc0b7]/25">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12">
          <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto no-scrollbar pb-1 -mb-1">
            {FILTERS.map((f) => {
              const isActive = active === f.key;
              return (
                <button
                  key={f.key}
                  onClick={() => setActive(f.key)}
                  aria-pressed={isActive}
                  className={`whitespace-nowrap min-h-11 px-5 py-2.5 rounded-full text-[14px] font-semibold transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a43716] shrink-0 ${
                    isActive
                      ? 'bg-[#a43716] text-white shadow-sm'
                      : 'bg-[#f3ede7] text-[#1d1b18] hover:bg-[#ede7e2]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Classic Balanced 3-Column Job Cards */}
      <section className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((meta) => {
            const project = PROJECTS.find((p) => p.id === meta.projectId) ?? PROJECTS[0];
            return (
              <article
                key={meta.key}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-[#dfc0b7]/30"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#f3ede7] shrink-0">
                  <img
                    src={meta.image}
                    alt={meta.alt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 gap-2.5">
                  <span className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#7b542b]">
                    {meta.categoryLabel} · {meta.location}
                  </span>
                  <h2 className="font-bold tracking-[-0.02em] text-[#1d1b18] group-hover:text-[#a43716] transition-colors text-[19px] leading-snug">
                    {meta.title}
                  </h2>
                  <ReadMore text={meta.description} clampLines={3} textSizeClass="text-[15px]" className="flex-1" />

                  <button
                    onClick={() => onSelectProject(project)}
                    className="mt-4 pt-4 border-t border-[#dfc0b7]/25 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#a43716] hover:text-[#c54f2c] transition-colors cursor-pointer text-left"
                    aria-label={`View job story for ${meta.title}`}
                  >
                    <span>Read job story</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
        {filtered.length === 0 && <p className="mt-8 text-sm text-[#58423c] text-center">No jobs in this category yet.</p>}
      </section>

      {/* Clean Home Promise — Classic 3-Column Cards */}
      <section className="w-full bg-[#f9f2ed] py-16 md:py-20 reveal-entry">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#a43716] block mb-2">
              Tidy workmanship
            </span>
            <h2 className="font-['Fraunces',serif] text-[28px] md:text-[38px] leading-[1.12] tracking-[-0.03em] font-semibold text-[#1d1b18]">
              We leave your home as clean as we found it
            </h2>
            <p className="text-[16px] leading-7 text-[#58423c] mt-3">
              No muddy footprints, no broken tiles, and no pipes left untested.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLEAN_HABITS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-white rounded-2xl p-6 sm:p-7 border border-[#dfc0b7]/30 shadow-sm">
                  <div className="w-11 h-11 rounded-full bg-[#f9f2ed] text-[#a43716] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[18px] font-bold text-[#1d1b18] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-7 text-[#58423c] mt-2">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Words */}
      <section className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12 py-16 md:py-20 reveal-entry">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#a43716]">Kind words</span>
          <h2 className="font-['Fraunces',serif] text-[28px] md:text-[36px] leading-[1.12] tracking-[-0.03em] font-semibold text-[#1d1b18] mt-1.5">
            What families say after we finish
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white rounded-2xl p-6 sm:p-7 border border-[#dfc0b7]/30 shadow-sm flex flex-col justify-between">
              <blockquote className="text-[16px] leading-7 text-[#1d1b18]">
                “{t.quote}”
              </blockquote>
              <div className="flex flex-col pt-4 mt-5 border-t border-[#dfc0b7]/25">
                <span className="text-[14px] font-bold text-[#1d1b18]">{t.author}</span>
                <span className="text-[13px] text-[#58423c] mt-0.5">
                  {t.role} · {t.organization}
                </span>
                <span className="text-[12px] text-[#7b542b] mt-0.5">{t.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12 pb-16 reveal-entry">
        <div className="bg-[#516257] text-white rounded-2xl p-7 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="flex flex-col gap-2 max-w-xl">
            <h2 className="font-['Fraunces',serif] text-[24px] md:text-[28px] leading-[1.15] font-semibold text-white">
              Have a leak, damp wall, or new bathroom to sort out?
            </h2>
            <p className="text-[15px] leading-6 text-white/90">
              Send two quick photos on WhatsApp and one of our plumbers will reply with friendly advice and an honest price.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href="https://wa.me/2349031386928"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 bg-[#a43716] text-white rounded-full text-[14px] font-semibold hover:bg-[#c54f2c] transition-colors shadow-sm"
            >
              Send photos on WhatsApp
            </a>
            <a
              href="tel:+2349031386928"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 bg-white/15 text-white hover:bg-white/25 rounded-full text-[14px] font-semibold transition-colors"
            >
              Call 0903 138 6928
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WorkPage;
