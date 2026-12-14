import React, { useEffect, useRef, useState } from "react";
import { ReadMore } from "../components/ReadMore";
import { Check, MessageCircle, Receipt, Sparkles, Gauge, ShieldCheck, KeyRound } from "lucide-react";

interface ServicesPageProps {
  onOpenQuote: (serviceTitle?: string) => void;
}

type DiagnosticItem = {
  tag: string;
  title: string;
  desc: string;
  time: string;
  benefit: string;
  waText: string;
};

const SERVICES = [
  {
    eyebrow: "Leaks & pipework",
    title: "Leaks, dripping taps & burst pipes",
    desc: "Fast, careful repairs for damp ceilings, leaking pipes, dripping taps, and burst mains — as well as neat first-fix pipework for new houses.",
    highlights: [
      "We find hidden leaks carefully without smashing good tiles",
      "Strong copper and PPR pipe joints plus proper brass shut-off taps",
      "Quick shut-off and tidy repair before water ruins woodwork or paint",
    ],
    image: "/leak-tester.jpg",
    alt: "Testing pipe pressure neatly before sealing walls",
  },
  {
    eyebrow: "Pumps & steady flow",
    title: "Water pressure, pumps & boreholes",
    desc: "Strong, steady water on every floor. We fit quiet booster pumps, sort out borehole connections, and fix airlocks so upstairs showers never trickle.",
    highlights: [
      "Silent booster and borehole pump fitting and servicing",
      "Automatic float switches so your overhead tanks never overflow",
      "Clearing trapped air so upstairs taps run properly",
    ],
    image: "/borehole.webp",
    alt: "Cleanly fitted borehole pipework and shut-off taps",
  },
  {
    eyebrow: "Bathrooms & kitchens",
    title: "Bathroom & kitchen fitting",
    desc: "Whether you are finishing a new home or refreshing an old bathroom, we fit showers, basins, toilets, and kitchen sinks straight, sealed, and leak-free.",
    highlights: [
      "Wall-hung toilets, showers, and frameless glass sealed cleanly",
      "Kitchen sinks and waste traps that drain fast without blocking",
      "Proper waterproof sealing around tubs and wet areas",
    ],
    image: "/bathroom-installation.webp",
    alt: "Finished modern bathroom with neatly fitted basin and shower",
  },
  {
    eyebrow: "Hot & clean water",
    title: "Water heaters & clean tank water",
    desc: "Safe water heater installation with proper pressure relief valves, plus water filters and clean overhead tanks so borehole water stays clear.",
    highlights: [
      "Safety valves and neat electrical isolation on every water heater",
      "Whole-house filters that catch rust, sand, and borehole grit",
      "Overhead tank washing and replacement of rusted valves",
    ],
    image: "/water-heater.webp",
    alt: "Water heater installed neatly with safety valve and tidy connections",
  },
  {
    eyebrow: "Drains & fresh rooms",
    title: "Drainage, soakaways & smell fixes",
    desc: "We stop bathroom and sink smells for good by fitting deep water-seal traps, clearing stubborn blockages, and sloping outdoor drains properly.",
    highlights: [
      "Permanent fix for bad drain smells coming up through bathroom floors",
      "Thorough clearing of blocked showers, kitchen sinks, and outdoor gullies",
      "Properly sloped soakaway and outdoor waste pipes",
    ],
    image: "/soakaways.webp",
    alt: "Outdoor soakaway and inspection chamber built to drain cleanly",
  },
  {
    eyebrow: "Helping from abroad",
    title: "Looking after your building from abroad",
    desc: "Building or fixing a house in Nigeria while living in the UK, US, or Canada? We send clear dated videos at every stage, original shop receipts, and honest updates.",
    highlights: [
      "Short, clear videos of hidden pipes before any tile goes over them",
      "Original market receipts — no padded material bills",
      "WhatsApp calls scheduled around UK, US, and Canadian hours",
    ],
    image: "/plumber-in-kitchen.webp",
    alt: "Plumber fitting kitchen pipes carefully for a homeowner abroad",
  },
] as const;

const HOW_WE_WORK = [
  {
    icon: MessageCircle,
    title: "Tell us what is happening",
    desc: "Send a quick WhatsApp message, a couple of photos, or a short voice note showing where water is leaking or what you want installed.",
    foot: "Quick 2-minute chat",
  },
  {
    icon: Receipt,
    title: "Agree on a clear price upfront",
    desc: "We explain what needs doing and share a written price first. Nothing starts until you are happy with the figures.",
    foot: "No surprise bills",
  },
  {
    icon: Sparkles,
    title: "Protect your floors and tiles",
    desc: "We wear clean shoe covers indoors and spread drop cloths under our tools before touching any tap or pipe.",
    foot: "Tidy inside your home",
  },
  {
    icon: Gauge,
    title: "Test every pipe before tiling",
    desc: "Every new or repaired joint stays under pump pressure while we check for even the smallest drop before walls are sealed.",
    foot: "Checked under load",
  },
  {
    icon: KeyRound,
    title: "Show you how it all works",
    desc: "Before packing up, we wipe everything dry and show you where every main shut-off tap is so your family always feels confident.",
    foot: "Clean handover",
  },
  {
    icon: ShieldCheck,
    title: "Stand behind our workmanship",
    desc: "You get the direct phone number of our workshop. If anything we fitted ever leaks or loosens, we come back and sort it out.",
    foot: "Peace of mind",
  },
] as const;

const DIAGNOSTICS: DiagnosticItem[] = [
  {
    tag: "Most likely cause",
    title: "A small hidden leak inside the wall or under upstairs tiles",
    desc: "Usually a worn-out coupling behind the shower mixer or a tired toilet seal upstairs. We trace the damp spot carefully without tearing down good tiles.",
    time: "Usually visited the same day",
    benefit: "Minimal disruption to tiles",
    waText: "Hello OOH JAY, I have damp stains on my ceiling or wall.",
  },
  {
    tag: "Most likely cause",
    title: "Trapped air in the pipe or a tired pump switch",
    desc: "When tanks run dry, air gets trapped at the top bends — or the pump pressure switch stops sensing flow properly. Once cleared and adjusted, water flows strong again.",
    time: "Usually visited the same day",
    benefit: "Strong, steady pressure",
    waText: "Hello OOH JAY, my upstairs shower has very weak water pressure.",
  },
  {
    tag: "Most likely cause",
    title: "A dry floor trap or missing seal under the basin",
    desc: "When the water seal in a floor trap dries up or sits too shallow, drain smell rises into the room. We fit deeper, proper water-seal traps that block smell for good.",
    time: "Usually visited the same day",
    benefit: "Fresh bathroom air",
    waText: "Hello OOH JAY, I have a bad smell coming from my bathroom drain.",
  },
  {
    tag: "Most likely cause",
    title: "A stuck tank float or a buried pipe slowly leaking",
    desc: "If your pump keeps clicking on when every tap in the house is shut, either the overhead float valve is stuck or an outdoor line is weeping. We stop it before the pump burns out.",
    time: "Usually visited the same day",
    benefit: "Protects your pump motor",
    waText: "Hello OOH JAY, my pump keeps running and won't turn off.",
  },
];

const DIAG_LABELS = [
  "Damp patches on ceiling or wall",
  "Weak shower upstairs",
  "Bad smell from bathroom drain",
  "Pump keeps running nonstop",
] as const;

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenQuote }) => {
  const [activeDiag, setActiveDiag] = useState(0);
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = revealRef.current;
    if (!root) return;
    const els = root.querySelectorAll<HTMLElement>(".reveal-entry");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const diag = DIAGNOSTICS[activeDiag];

  return (
    <div ref={revealRef} className="bg-[#fff8f3] text-[#1d1b18]">
      {/* Classic Hero Split */}
      <div className="relative w-full max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12 pt-8 pb-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-72 sm:w-96 h-72 sm:h-96 max-w-[90vw] bg-[#a43716]/[0.05] rounded-full blur-3xl -z-10"
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-5 reveal-entry">
            <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#a43716]">
              Homes, new builds &amp; businesses
            </p>
            <h1
              className="font-['Fraunces',serif] text-[36px] leading-[1.12] lg:text-[52px] lg:leading-[1.1] tracking-[-0.03em] font-semibold text-[#1d1b18]"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              Plumbing work that lasts, done without shortcuts.
            </h1>
            <p className="text-[16px] leading-7 text-[#58423c] max-w-xl">
              From a stubborn kitchen leak to full bathrooms and pumps for a new house — we give you an honest price upfront and leave every room spotless.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#a43716] text-white text-[14px] font-semibold shadow-md hover:bg-[#c54f2c] transition-all active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a43716] focus-visible:ring-offset-2"
              >
                Book a plumber
              </button>
              <a
                href="https://wa.me/2349031386928"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#f3ede7] text-[#1d1b18] text-[14px] font-semibold hover:bg-[#ede7e2] transition-colors"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="h-80 sm:h-96 w-full rounded-2xl overflow-hidden shadow-md bg-[#f3ede7]">
              <img
                className="w-full h-full object-cover"
                src="/plumber-working-in-kitchen.webp"
                alt="Plumber neatly connecting kitchen pipes"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Services List */}
      <section className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12 py-12 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12 reveal-entry">
          <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#7b542b] block mb-2">
            What we fix and install
          </span>
          <h2 className="font-['Fraunces',serif] text-[28px] md:text-[40px] leading-[1.12] tracking-[-0.03em] font-semibold text-[#1d1b18]">
            Plumbing services for homes and workplaces
          </h2>
          <p className="text-[16px] leading-7 text-[#58423c] mt-3">
            Written quotes agreed before any work starts. Based in Abeokuta with teams working across Lagos and nearby states.
          </p>
        </div>

        <div className="flex flex-col gap-10">
          {SERVICES.map((svc, idx) => {
            const isDiaspora = svc.eyebrow === "Helping from abroad";
            const reversed = idx % 2 === 1;
            const cardTone = isDiaspora
              ? "bg-[#32302d] border-white/10 text-[#f6f0ea]"
              : "bg-white border-[#dfc0b7]/30";
            return (
              <div
                key={svc.title}
                className={`reveal-entry rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border flex flex-col lg:flex-row group ${cardTone} ${reversed ? "lg:flex-row-reverse" : ""}`}
              >
                <div className="lg:w-[46%] h-64 sm:h-72 lg:h-auto lg:min-h-[360px] overflow-hidden bg-[#f3ede7] shrink-0">
                  <img
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    src={svc.image}
                    alt={svc.alt}
                    loading="lazy"
                  />
                </div>

                <div className="flex-1 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <span
                      className={`text-[12px] font-semibold tracking-[0.08em] uppercase mb-2 block ${
                        isDiaspora ? "text-[#ffdbd1]" : "text-[#a43716]"
                      }`}
                    >
                      {svc.eyebrow}
                    </span>
                    <h3
                      className={`text-[22px] md:text-[25px] leading-snug tracking-[-0.02em] font-bold mb-3 ${
                        isDiaspora ? "text-white" : "text-[#1d1b18]"
                      }`}
                    >
                      {svc.title}
                    </h3>
                    <ReadMore text={svc.desc} clampLines={3} variant={isDiaspora ? "dark" : "light"} className="mb-6" />

                    <ul className="space-y-3 mb-7">
                      {svc.highlights.map((h) => (
                        <li
                          key={h}
                          className={`flex items-start gap-2.5 text-[15px] leading-6 ${
                            isDiaspora ? "text-[#e7e1dc]" : "text-[#58423c]"
                          }`}
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 mt-1 ${isDiaspora ? "text-[#ffb5a0]" : "text-[#a43716]"}`}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`pt-4 border-t flex items-center justify-between ${
                      isDiaspora ? "border-white/15" : "border-[#dfc0b7]/25"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenQuote(svc.title)}
                      className={`inline-flex items-center gap-1.5 text-[14px] font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a43716] rounded-full ${
                        isDiaspora ? "text-[#ffdbd1] hover:text-white" : "text-[#a43716] hover:text-[#c54f2c]"
                      }`}
                    >
                      <span>Ask for a quote →</span>
                    </button>
                    <span
                      className={`hidden sm:inline-block text-[12px] font-medium ${
                        isDiaspora ? "text-[#e7e1dc]/70" : "text-[#58423c]/70"
                      }`}
                    >
                      Free photo quotes
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Classic 3x2 How We Work Section (Zero 01-05 numbers) */}
      <section className="w-full bg-[#f9f2ed] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12 reveal-entry">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#7b542b] block mb-2">
              What to expect
            </span>
            <h2 className="font-['Fraunces',serif] text-[30px] md:text-[40px] leading-[1.1] tracking-[-0.03em] font-semibold text-[#1d1b18]">
              How we work in your home
            </h2>
            <p className="text-[16px] leading-7 text-[#58423c] mt-3">
              Clear prices, clean work, and every pipe tested before anything is covered up.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOW_WE_WORK.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-[#dfc0b7]/30 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-full bg-[#f9f2ed] text-[#a43716] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-[18px] font-bold leading-snug text-[#1d1b18]">
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-7 text-[#58423c] mt-2">
                      {step.desc}
                    </p>
                  </div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#7b542b] mt-5 pt-4 border-t border-[#dfc0b7]/25">
                    {step.foot}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Problem Helper */}
      <section className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12 py-16 md:py-24 reveal-entry">
        <div className="bg-[#f3ede7] rounded-[24px] p-6 sm:p-8 md:p-10 lg:p-12 border border-[#dfc0b7]/30">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-10 items-start">
            <div>
              <span className="text-[12px] tracking-[0.08em] uppercase font-semibold text-[#a43716] block mb-2">
                Quick guide
              </span>
              <h3 className="font-['Fraunces',serif] text-[28px] md:text-[36px] leading-[1.12] tracking-[-0.03em] font-semibold text-[#1d1b18]">
                What&apos;s going wrong at home?
              </h3>
              <p className="text-[15px] md:text-[16px] leading-7 text-[#58423c] mt-3 max-w-xl">
                Pick what sounds closest to your problem, and we&apos;ll tell you what usually causes it and how we put it right.
              </p>
              <div className="flex flex-wrap gap-2.5 mt-7" role="group" aria-label="Problem helper">
                {DIAG_LABELS.map((label, idx) => {
                  const active = activeDiag === idx;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setActiveDiag(idx)}
                      aria-pressed={active}
                      className={`min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-full text-[13px] font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a43716] cursor-pointer ${
                        active
                          ? "bg-[#a43716] text-white shadow-sm"
                          : "bg-white text-[#1d1b18] hover:bg-[#ede7e2] border border-[#dfc0b7]/30"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="hidden lg:block relative rounded-2xl overflow-hidden bg-white self-stretch min-h-[260px]">
              <img
                src="/plumber-working-in-kitchen.webp"
                alt="Plumber carefully fitting kitchen pipes"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="mt-8 bg-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-start justify-between border border-[#dfc0b7]/25">
            <div className="space-y-3 max-w-xl">
              <span className="text-[#a43716] text-[12px] font-bold tracking-[0.06em] uppercase block">
                {diag.tag}
              </span>
              <h4 className="text-[20px] md:text-[22px] font-bold leading-snug text-[#1d1b18]">{diag.title}</h4>
              <p className="text-[15px] md:text-[16px] leading-7 text-[#58423c]">{diag.desc}</p>
              <p className="text-[13px] font-semibold text-[#7b542b] pt-2 border-t border-[#dfc0b7]/30">
                {diag.time} · {diag.benefit}
              </p>
            </div>
            <div className="flex flex-col gap-3 w-full md:w-[220px] shrink-0">
              <a
                href={`https://wa.me/2349031386928?text=${encodeURIComponent(diag.waText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#a43716] text-white text-[14px] font-semibold shadow-sm hover:bg-[#c54f2c] transition-colors text-center"
              >
                Send photo on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => onOpenQuote(diag.title)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#f3ede7] text-[#1d1b18] text-[14px] font-semibold hover:bg-[#ede7e2] transition-colors cursor-pointer"
              >
                Ask for a visit
              </button>
              <span className="text-[12px] text-[#58423c]/70 text-center">Free quotes · Abeokuta &amp; Lagos</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
