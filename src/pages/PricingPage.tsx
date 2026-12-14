import React, { useEffect, useRef, useState } from "react";
import { ReadMore } from "../components/ReadMore";
import { Check, MessageSquare, ShieldCheck, Wrench, Receipt } from "lucide-react";

export interface PricingPageProps {
  onOpenQuote?: (serviceTitle?: string) => void;
}

type Faq = {
  q: string;
  a: string;
};

const FAQS: Faq[] = [
  {
    q: "Do you charge just to look at photos or give a quote?",
    a: "No. WhatsApp chats and photo quotes are always free. Send us a couple of clear photos or a short video and we will explain what is likely wrong and what it should cost. If we need to travel out to open panels or check hidden pipes in person, there is a small visit fee — and if you go ahead with the job, we deduct every naira of that fee from your bill.",
  },
  {
    q: "How do payments work for bigger jobs like full bathrooms?",
    a: "For multi-day bathrooms or full house piping, we keep it simple in three clear steps: 50% when we start putting in the pipes, 30% once every pipe passes its pressure test before tiling, and the final 20% only after taps are running, drains flow clean, and your room is swept.",
  },
  {
    q: "What if a leak comes back after you leave?",
    a: "Call or message us right away and we put you first. If a joint, tap, or pipe we fitted ever leaks or loosens, we come back and fix it at no extra cost to you.",
  },
  {
    q: "Can I buy the taps, pipes, and toilet fittings myself?",
    a: "Yes, plenty of our clients prefer to. We write out a clear shopping list with the exact pipe sizes and fittings needed so nothing gets bought twice. Or if you are busy or abroad, we can buy them for you and hand over every original shop receipt.",
  },
  {
    q: "How do you look after clients living abroad?",
    a: "We work with many Nigerians in the UK, US, and Canada. You get clear dated videos at each step, live pump-pressure tests on camera before walls are closed, and plain bank transfer invoices with no surprises.",
  },
];

const RED_LINES = [
  {
    icon: MessageSquare,
    title: "No fee just to check your photos",
    desc: "We never ask for money just to look at WhatsApp pictures or a short video clip. We will gladly tell you what looks wrong and give you a fair price range free of charge.",
    note: "Free photo & video advice",
  },
  {
    icon: ShieldCheck,
    title: "No fake valves or thin pipes",
    desc: "Thin pipes and cheap brass fittings crack as soon as a booster pump comes on. We only install proper, strong pipes and heavy brass valves from trusted suppliers.",
    note: "Trusted, lasting materials",
  },
  {
    icon: Wrench,
    title: "No loose pipes rattling inside walls",
    desc: "When pipes aren't clipped tightly, they bang inside the wall every time you shut a tap. We secure every pipe neatly with cushioned clips so your home stays quiet.",
    note: "Neatly clipped & quiet",
  },
  {
    icon: Receipt,
    title: "No vague lump-sum bills",
    desc: "We never lump parts and labour into one mystery figure. You always see what the parts cost and what our work costs separately, with shop receipts to match.",
    note: "Original shop receipts",
  },
];

export const PricingPage: React.FC<PricingPageProps> = ({ onOpenQuote }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const root = rootRef.current;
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

  const handleBook = (title?: string) => {
    if (onOpenQuote) onOpenQuote(title);
  };

  return (
    <div ref={rootRef} className="bg-[#fff8f3] text-[#1d1b18]">
      {/* Classic Centered Intro */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12 pt-10 pb-12 md:pt-14 md:pb-16 reveal-entry">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#a43716]">
            Honest pricing · No hidden extras
          </span>
          <h1
            className="font-['Fraunces',serif] font-semibold tracking-[-0.03em] text-[#1d1b18] mt-4 mb-5 text-[36px] leading-[1.12] md:text-[54px] md:leading-[1.1]"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Clear prices, written quotes, and <span className="text-[#a43716]">work we stand behind</span>.
          </h1>
          <p className="text-[16px] leading-7 text-[#58423c] max-w-2xl">
            Every job starts with a plain written price you agree on first — from an urgent tap repair to piping a brand-new house. We list our workmanship and parts separately so you always know where every naira goes.
          </p>
        </div>
      </section>

      {/* Classic 3-Column Pricing Cards */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12 py-12 md:py-16 w-full">
        <div className="text-center max-w-2xl mx-auto mb-12 reveal-entry">
          <h2 className="font-['Fraunces',serif] text-[#1d1b18] text-[28px] md:text-[38px] leading-[1.12] tracking-[-0.03em] font-semibold">
            How we charge for different jobs
          </h2>
          <p className="text-[16px] leading-7 text-[#58423c] mt-3">
            Buy the fittings yourself from our shopping list, or ask us to buy them and bring the original receipts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch reveal-entry">
          {/* Tier 1 */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-white rounded-2xl p-7 md:p-8 border border-[#dfc0b7]/30 shadow-sm">
            <div>
              <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#a43716] block mb-2">
                Everyday repairs
              </span>
              <h3 className="text-[#1d1b18] text-[22px] leading-snug font-bold mb-3">
                Leaks, taps &amp; quick fixes
              </h3>
              <ReadMore
                text="For dripping taps, running toilets, slow drains, and burst flexible pipes under the sink."
                clampLines={3}
                className="mb-5"
              />
              <div className="py-4 my-5 border-y border-[#dfc0b7]/30 flex flex-col">
                <span className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#58423c]">
                  How you pay
                </span>
                <span className="text-[16px] font-bold text-[#1d1b18] mt-1">
                  Agreed flat repair price
                </span>
                <span className="text-[14px] text-[#a43716] font-medium mt-0.5">
                  Parts charged at actual shop price
                </span>
              </div>
              <ul className="space-y-3 text-[14px] leading-6 text-[#58423c] mb-8">
                {[
                  "Careful leak finding before opening any tiles",
                  "Washers, seals, and tape included in our visit",
                  "Original store receipts for any new valves or taps",
                  "Floors wiped clean before we leave",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#a43716] shrink-0 mt-1" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => handleBook("Leaks, taps & quick fixes")}
              className="inline-flex items-center justify-center w-full py-3.5 px-6 rounded-full bg-[#f3ede7] text-[#1d1b18] text-[14px] font-semibold hover:bg-[#ede7e2] transition-colors cursor-pointer"
            >
              Book a repair visit
            </button>
          </div>

          {/* Tier 2 */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-[#fffaf7] rounded-2xl p-7 md:p-8 border-2 border-[#a43716]/35 shadow-sm">
            <div>
              <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#a43716] block mb-2">
                Pumps &amp; pressure · Most requested
              </span>
              <h3 className="text-[#1d1b18] text-[22px] leading-snug font-bold mb-3">
                Water pumps, tanks &amp; steady pressure
              </h3>
              <ReadMore
                text="Strong, reliable water flow upstairs and downstairs — quiet pumps, overhead tanks, auto switches, and clean water filters."
                clampLines={3}
                className="mb-5"
              />
              <div className="rounded-xl overflow-hidden mb-5 bg-[#f3ede7]">
                <img
                  src="/pressure-pump-installs.webp"
                  alt="Quiet water booster pump mounted on rubber pads"
                  className="w-full h-36 object-cover"
                  loading="lazy"
                />
              </div>
              <div className="py-4 my-5 border-y border-[#dfc0b7]/40 flex flex-col">
                <span className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#58423c]">
                  How you pay
                </span>
                <span className="text-[16px] font-bold text-[#1d1b18] mt-1">
                  Fixed price after checking site
                </span>
                <span className="text-[14px] text-[#a43716] font-medium mt-0.5">
                  Based on pump size and pipework needed
                </span>
              </div>
              <ul className="space-y-3 text-[14px] leading-6 text-[#58423c] mb-8">
                {[
                  "Pump pressure set safely so pipes and heaters stay safe",
                  "Thick rubber pads so motors never rattle bedroom walls",
                  "Bypass tap fitted so you still have water during servicing",
                  "Proper isolator switch and safe earthing checked",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#a43716] shrink-0 mt-1" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => handleBook("Water pumps, tanks & steady pressure")}
              className="inline-flex items-center justify-center w-full py-3.5 px-6 rounded-full bg-[#a43716] text-white text-[14px] font-semibold hover:bg-[#c54f2c] shadow-sm transition-all cursor-pointer"
            >
              Book a site check
            </button>
          </div>

          {/* Tier 3 */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-white rounded-2xl p-7 md:p-8 border border-[#dfc0b7]/30 shadow-sm">
            <div>
              <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#516257] block mb-2">
                New builds &amp; renovations
              </span>
              <h3 className="text-[#1d1b18] text-[22px] leading-snug font-bold mb-3">
                Bathrooms &amp; full house piping
              </h3>
              <ReadMore
                text="New bathrooms and full house pipe replacements done properly once — straight lines, quiet joints, and zero hidden drips."
                clampLines={3}
                className="mb-5"
              />
              <div className="py-4 my-5 border-y border-[#dfc0b7]/30 flex flex-col">
                <span className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#58423c]">
                  How you pay
                </span>
                <span className="text-[16px] font-bold text-[#1d1b18] mt-1">
                  Room-by-room written quote
                </span>
                <span className="text-[14px] text-[#516257] font-medium mt-0.5">
                  Paid in 3 easy stage milestones
                </span>
              </div>
              <ul className="space-y-3 text-[14px] leading-6 text-[#58423c] mb-8">
                {[
                  "Every hidden pipe tested under pressure before tiling starts",
                  "Taps and shower mixers lined up straight with tile joints",
                  "Photos of where pipes run behind your walls for future safety",
                  "Direct phone number of our lead plumber if you ever need us",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#516257] shrink-0 mt-1" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => handleBook("Bathrooms & full house piping")}
              className="inline-flex items-center justify-center w-full py-3.5 px-6 rounded-full bg-[#f3ede7] text-[#1d1b18] text-[14px] font-semibold hover:bg-[#ede7e2] transition-colors cursor-pointer"
            >
              Discuss your project
            </button>
          </div>
        </div>
      </section>

      {/* Reassurance Banner */}
      <section className="w-full bg-[#32302d] text-[#f6f0ea] py-16 md:py-20 reveal-entry">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 text-center">
          <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#d4e7d8] mb-3 block">
            No fine print
          </span>
          <h2 className="font-['Fraunces',serif] text-[#f6f0ea] text-[28px] md:text-[36px] leading-[1.15] font-semibold tracking-[-0.03em] mb-4">
            Every pipe tested while you watch.
          </h2>
          <p className="text-[16px] leading-7 text-[#e7e1dc]">
            We don&apos;t hide behind complicated paperwork. Every pipe, joint, and tap is checked under working pump pressure before we pack up — and if anything we fitted ever gives trouble, we come back and sort it out.
          </p>
        </div>
      </section>

      {/* Classic 2x2 What We Refuse To Do (Zero 01-04 numbers) */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12 py-16 md:py-24 w-full reveal-entry">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#a43716] block mb-2">
            Our promise
          </span>
          <h2 className="font-['Fraunces',serif] text-[#1d1b18] text-[28px] md:text-[38px] leading-[1.12] tracking-[-0.03em] font-semibold">
            Four habits you&apos;ll never see from us
          </h2>
          <p className="text-[16px] leading-7 text-[#58423c] mt-3">
            People often worry about rushed patches and sudden extra charges. Here is what we refuse to do.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {RED_LINES.map((item) => {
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
                  <span className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#516257]">
                    {item.note}
                  </span>
                  <h3 className="text-[18px] font-bold leading-snug text-[#1d1b18] mt-1">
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
      </section>

      {/* Classic Centered FAQ */}
      <section className="w-full bg-[#f9f2ed] py-16 md:py-24 mb-12 reveal-entry">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#7b542b] block mb-2">
              Questions &amp; answers
            </span>
            <h2 className="font-['Fraunces',serif] text-[#1d1b18] text-[28px] md:text-[36px] leading-[1.12] tracking-[-0.03em] font-semibold">
              Common questions on pricing
            </h2>
            <p className="text-[16px] leading-7 text-[#58423c] mt-2">
              Plain answers about quotes, materials, and how payments work.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="bg-white rounded-2xl border border-[#dfc0b7]/30 px-6 py-5 shadow-sm cursor-pointer transition-colors"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setOpenFaq(isOpen ? null : idx);
                    }
                  }}
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h4 className="text-[16px] md:text-[17px] font-bold leading-snug text-[#1d1b18]">
                      {faq.q}
                    </h4>
                    <span
                      className={`text-xl font-medium text-[#a43716] shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </div>
                  <div
                    className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-[15px] leading-7 text-[#58423c]">{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12 mb-20 w-full reveal-entry">
        <div className="bg-[#a43716] text-white rounded-2xl p-8 md:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="max-w-xl">
            <h3 className="text-white text-[24px] md:text-[30px] leading-tight font-bold">
              Got a leak or new building question right now?
            </h3>
            <p className="text-[15px] leading-6 text-[#ffdbd1] mt-2">
              Send a couple of photos on WhatsApp for a free estimate, or give us a ring directly.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <a
              href={`https://wa.me/2349031386928?text=${encodeURIComponent("Hello OOH JAY, I need a quotation for a plumbing job — here are photos of the issue.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-[#1d1b18] text-[14px] font-semibold hover:bg-[#f9f2ed] transition-all shadow-md"
            >
              Send photos on WhatsApp
            </a>
            <a
              href="tel:+2349031386928"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#32302d] text-white text-[14px] font-semibold hover:bg-[#1d1b18] transition-all"
            >
              Call 0903 138 6928
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;
