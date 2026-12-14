import React, { useEffect, useRef } from 'react';
import { FileText, Sparkles, ShieldCheck, PhoneCall } from 'lucide-react';

export interface AboutPageProps {}

const HERO_MANIFOLD = '/plumber-laying-pipes.webp';
const CRAFT_INSPECT = '/close-up-of-basin-install.webp';
const PORTRAIT_OJ = '/plumber-working-in-kitchen.webp';
const PORTRAIT_BABA = '/plumber-in-kitchen.webp';
const PORTRAIT_CHIDIMA = '/plumbing-installation.webp';

const COMMITMENTS = [
  {
    icon: FileText,
    title: 'Clear prices before work starts',
    desc: 'We show you a written breakdown listing workmanship and materials separately before we begin, so there are never any hidden extras.',
    promise: 'Written quote upfront',
  },
  {
    icon: Sparkles,
    title: 'Respect for your floors and rooms',
    desc: 'We treat your house like a home, not a building site. We wear shoe covers indoors, cover floors near our work, and wipe everything clean.',
    promise: 'Tidy workspace promise',
  },
  {
    icon: ShieldCheck,
    title: 'Genuine, long-lasting fittings',
    desc: 'Cheap taps and thin pipes split quickly once a booster pump kicks in. We buy real brass valves and strong rated pipes from trusted suppliers.',
    promise: 'No imitation parts',
  },
  {
    icon: PhoneCall,
    title: 'We pick up after the job is done',
    desc: 'Our relationship doesn’t end when the bill is paid. If you ever need an adjustment or have a question later, you speak straight to our team.',
    promise: 'Workmanship we stand by',
  },
];

const TEAM = [
  {
    img: PORTRAIT_OJ,
    alt: 'Olumide working on kitchen pipework',
    tag: 'Co-founder · Since 2014',
    name: 'Olumide “OJ” Oladipo',
    role: 'Master Plumber & Pipework Lead',
    bio: 'Started OOH JAY in 2014 to bring honest, neat workmanship to Nigerian homes. Looks after water pumps, bathroom piping, and tricky leak repairs across Abeokuta and Lagos.',
    cred: 'City & Guilds Certified',
  },
  {
    img: PORTRAIT_BABA,
    alt: 'Babatunde checking water supply lines',
    tag: 'Leak tracing & pressure',
    name: 'Babatunde Adeleke',
    role: 'Leak Tracing & Pressure Specialist',
    bio: 'Finds hidden leaks behind walls and under concrete floors using careful listening checks, saving homeowners from breaking down good tiles.',
    cred: '10+ years on site',
  },
  {
    img: PORTRAIT_CHIDIMA,
    alt: 'Chidinma reviewing plumbing installation quality',
    tag: 'Quality checks & updates',
    name: 'Chidinma Eze',
    role: 'Site Supervisor & Overseas Updates',
    bio: 'Checks pipe slopes and pressure tests on every project, and sends clear dated video walk-throughs and store receipts to families living abroad.',
    cred: 'Registered Engineer',
  },
];

export const AboutPage: React.FC<AboutPageProps> = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const els = root.querySelectorAll<HTMLElement>('.reveal-entry');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              (entry.target as HTMLElement).classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      els.forEach((el) => {
        if (!el.classList.contains('is-visible')) io.observe(el);
      });
      return () => io.disconnect();
    }
    els.forEach((el) => el.classList.add('is-visible'));
  }, []);

  return (
    <div ref={rootRef} className="w-full bg-[#fff8f3] text-[#1d1b18]">
      {/* Hero Story */}
      <section id="about-hero" className="relative w-full overflow-hidden pb-12 md:pb-16 reveal-entry">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12">
          <div className="flex flex-col gap-5 pt-8 md:pt-12 max-w-3xl">
            <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#a43716]">
              Our story · Since 2014
            </span>
            <h1
              className="font-['Fraunces',serif] text-[36px] leading-[1.12] md:text-[54px] md:leading-[1.1] tracking-[-0.03em] font-semibold text-[#1d1b18]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Plumbers who treat your home like our own.
            </h1>
            <p className="text-[16px] leading-7 text-[#58423c]">
              Too many Nigerian homeowners know the stress: plumbers showing up hours late, pipes buried in concrete before anyone checks if they drip, and phones going unanswered a week later. We started OOH JAY on Abiola Way, Abeokuta to do things differently — showing up on time, testing every pipe properly, and speaking plainly.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            <div className="md:col-span-8 rounded-2xl overflow-hidden shadow-md h-[320px] sm:h-[400px] bg-[#f3ede7]">
              <img
                className="w-full h-full object-cover"
                src={HERO_MANIFOLD}
                alt="Plumber neatly laying water pipes before wall tiling"
                loading="eager"
              />
            </div>
            <div className="md:col-span-4 flex flex-col gap-4 justify-between">
              <div className="p-6 bg-[#f3ede7] rounded-2xl flex flex-col gap-2 flex-1 justify-center">
                <h3 className="text-[18px] leading-snug font-bold text-[#1d1b18]">
                  Trained hands only. No guesswork.
                </h3>
                <p className="text-[15px] leading-6 text-[#58423c]">
                  Every plumber on our team is properly trained in our workshop before stepping onto a family&apos;s property. We never send random casual labourers to your door.
                </p>
              </div>
              <div className="p-6 bg-[#516257] text-white rounded-2xl shadow-sm">
                <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#ffdbd1] block">
                  Est. 2014
                </span>
                <p className="text-[16px] font-semibold leading-snug text-white mt-1">
                  Abeokuta, Lagos &amp; nationwide
                </p>
                <p className="text-[14px] text-white/85 mt-1">
                  Trusted by families in Nigeria and homeowners living abroad.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Story */}
      <section className="w-full py-14 md:py-20 bg-[#f9f2ed] reveal-entry">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/3] lg:aspect-[4/4.5] bg-[#f3ede7]">
                <img
                  className="w-full h-full object-cover"
                  src={CRAFT_INSPECT}
                  alt="Neatly fitted basin mixer and watertight finish"
                  loading="lazy"
                />
              </div>
              <div className="mt-5 p-6 bg-white rounded-2xl shadow-sm border border-[#dfc0b7]/25">
                <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#a43716]">
                  How we build
                </span>
                <p className="text-[15px] leading-7 font-medium text-[#1d1b18] mt-1.5">
                  “If a pipe is going behind tiles for the next twenty years, we take the time to line it up straight, test it under full pump pressure, and check every joint before a single block is covered.”
                </p>
                <span className="text-[13px] font-semibold text-[#58423c] mt-2 block">
                  — Engr. Julius Adeleke, Master Plumber
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-5 lg:pl-4">
              <h2 className="font-['Fraunces',serif] text-[28px] md:text-[38px] leading-[1.12] tracking-[-0.03em] font-semibold text-[#1d1b18]">
                Built on honest craft, trusted at home and abroad.
              </h2>
              <p className="text-[16px] leading-7 text-[#58423c]">
                When we started in Abeokuta, most local plumbing relied on quick patches — thin pipes that rusted in two rainy seasons and upstairs showers that dropped to a trickle whenever someone opened the kitchen tap. We chose to do the unseen work properly, whether on a new house in Lekki or a family home in Abeokuta.
              </p>
              <div className="p-6 bg-white rounded-2xl border border-[#dfc0b7]/25 text-[15px] leading-7 text-[#58423c]">
                <strong className="font-bold block text-[#a43716] mb-1.5 text-[16px]">
                  Honest eyes on your building if you live abroad
                </strong>
                Managing a house build or repair from the UK, US, or Canada is hard when all you get are blurry snapshots. We send clear, dated video walk-throughs, original shop receipts, and call you on WhatsApp before and after every stage.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Classic 2x2 Commitments (Zero 01-04 numbers) */}
      <section className="w-full py-16 md:py-24 bg-[#fff8f3] reveal-entry">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#a43716] block mb-2">
              Our word
            </span>
            <h2 className="font-['Fraunces',serif] text-[30px] md:text-[40px] leading-[1.1] tracking-[-0.03em] font-semibold text-[#1d1b18]">
              Four promises we keep on every home
            </h2>
            <p className="text-[16px] leading-7 text-[#58423c] mt-3">
              How we quote fairly, keep your rooms clean, use proper materials, and answer your call long after we leave.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {COMMITMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl p-7 border border-[#dfc0b7]/30 shadow-sm flex items-start gap-5"
                >
                  <div className="w-11 h-11 rounded-full bg-[#f9f2ed] text-[#a43716] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#7b542b]">
                      {item.promise}
                    </span>
                    <h3 className="text-[19px] leading-snug font-bold text-[#1d1b18] mt-1">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-7 text-[#58423c] mt-2">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Classic 3-Column Team Section */}
      <section className="w-full py-16 md:py-24 bg-[#f9f2ed] reveal-entry">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#7b542b] block mb-2">
              Meet the people
            </span>
            <h2 className="font-['Fraunces',serif] text-[30px] md:text-[40px] leading-[1.1] tracking-[-0.03em] font-semibold text-[#1d1b18]">
              Qualified hands on every job
            </h2>
            <p className="text-[16px] leading-7 text-[#58423c] mt-3">
              The plumbers who knock on your door know their craft and take pride in leaving things neat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TEAM.map((person) => (
              <div
                key={person.name}
                className="bg-white rounded-2xl overflow-hidden border border-[#dfc0b7]/30 shadow-sm flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#ede7e2]">
                  <img
                    className="w-full h-full object-cover"
                    src={person.img}
                    alt={person.alt}
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#a43716]">
                    {person.tag}
                  </span>
                  <h3 className="text-[20px] font-bold text-[#1d1b18] mt-1">
                    {person.name}
                  </h3>
                  <p className="text-[13px] font-semibold text-[#7b542b] mt-0.5">
                    {person.role}
                  </p>
                  <p className="text-[15px] leading-6 text-[#58423c] mt-3 flex-1">
                    {person.bio}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#dfc0b7]/30">
                    <span className="text-[12px] font-semibold text-[#1d1b18]">
                      {person.cred}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Workshop Training */}
          <div className="mt-12 p-7 md:p-9 bg-[#32302d] text-[#f6f0ea] rounded-2xl shadow-lg flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="max-w-xl">
              <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#ffb5a0]">
                Teaching the next generation
              </span>
              <h3 className="text-[22px] md:text-[26px] leading-snug font-bold text-white mt-1">
                Training honest Nigerian plumbers
              </h3>
              <p className="text-[15px] leading-6 text-[#e7e1dc] mt-2">
                We take in technical college graduates and train them hands-on in our Abeokuta workshop — teaching straight pipework, clean jointing, and respectful manners in people&apos;s homes.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
              <a
                href="tel:+2349031386928"
                className="w-full sm:w-auto text-center px-7 py-3.5 bg-[#a43716] text-white text-[14px] font-semibold rounded-full hover:bg-[#c54f2c] transition-colors shadow-md"
              >
                Call our workshop
              </a>
              <a
                href="https://wa.me/2349031386928"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto text-center px-7 py-3.5 bg-white/10 text-white text-[14px] font-semibold rounded-full hover:bg-white/20 transition-colors border border-white/15"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
