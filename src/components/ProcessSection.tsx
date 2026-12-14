import React, { useState, useEffect, useRef } from 'react';
import { PROCESS_STEPS } from '../data/testimonials';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ProcessSectionProps {
  onOpenQuote: () => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onOpenQuote }) => {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const activeStep = PROCESS_STEPS[activeStepIdx];

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 82%', toggleActions: 'play none none none' },
          }
        );
      }
      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: { trigger: gridRef.current, start: 'top 85%', toggleActions: 'play none none none' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process-section"
      ref={sectionRef}
      className="bg-[#fff8f3] py-14 sm:py-18 md:py-20 px-5 sm:px-8 md:px-12 max-w-[1200px] mx-auto border-t border-[#dfc0b7]/20"
    >
      <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
        <p className="text-[12px] font-semibold tracking-[0.1em] text-[#a43716] uppercase">How it works</p>
        <h2 className="font-['Fraunces',serif] text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-[#1d1b18] mt-2">
          From your first message to a tidy home
        </h2>
        <p className="text-[15px] text-[#58423c] leading-relaxed mt-2">
          Four simple stages so you always know what happens next and what is included.
        </p>
      </div>

      <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col rounded-2xl overflow-hidden border border-[#dfc0b7]/25 bg-white shadow-sm">
          {PROCESS_STEPS.map((step, idx) => {
            const isCurrent = idx === activeStepIdx;
            return (
              <button
                key={step.number}
                onClick={() => setActiveStepIdx(idx)}
                className={`text-left py-4 sm:py-5 px-5 sm:px-6 flex items-start justify-between gap-4 transition-colors duration-150 border-b last:border-0 border-[#dfc0b7]/20 cursor-pointer ${
                  isCurrent ? 'bg-[#f3ede7]' : 'bg-white hover:bg-[#f9f2ed]'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-3 text-xs">
                    <span className={`font-semibold tracking-[0.08em] uppercase ${isCurrent ? 'text-[#a43716]' : 'text-[#7b542b]'}`}>
                      {step.duration}
                    </span>
                  </div>
                  <h3 className={`font-sans text-base sm:text-lg font-bold tracking-[-0.02em] ${isCurrent ? 'text-[#1d1b18]' : 'text-[#58423c]'}`}>
                    {step.title}
                  </h3>
                </div>
                <ArrowRight className={`w-4 h-4 shrink-0 mt-1 transition-transform duration-150 ${isCurrent ? 'text-[#a43716] translate-x-0.5' : 'text-[#8b716a]/40'}`} />
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 bg-[#191513] text-white p-6 sm:p-8 rounded-2xl border border-white/10 flex flex-col gap-6 shadow-xl">
          <div className="flex items-center justify-between text-xs border-b border-white/10 pb-4">
            <span className="font-semibold tracking-[0.08em] text-[#ffdcbd] uppercase">{activeStep.number} stage</span>
            <span className="text-[#e7e1dc]/80">{activeStep.duration}</span>
          </div>

          {activeStep.image && (
            <div className="relative overflow-hidden rounded-xl aspect-video w-full border border-white/10 bg-black/40">
              <img
                key={activeStep.number}
                src={activeStep.image}
                alt={activeStep.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {activeStep.imageCaption && (
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3">
                  <p className="text-xs text-[#e7e1dc]">{activeStep.imageCaption}</p>
                </div>
              )}
            </div>
          )}

          <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-[-0.03em] text-[#f6f0ea]">{activeStep.title}</h3>
          <p className="text-sm sm:text-[15px] text-[#e7e1dc]/85 leading-relaxed">{activeStep.description}</p>

          <div className="space-y-3">
            <span className="text-xs font-semibold tracking-[0.08em] text-[#ffdcbd] uppercase">What you get</span>
            <div className="space-y-2">
              {activeStep.deliverables.map((del, dIdx) => (
                <div key={dIdx} className="flex items-start gap-2.5 text-sm text-[#e7e1dc]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#a43716] shrink-0 mt-2" />
                  <span>{del}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[#e7e1dc]/70">Ready to talk?</span>
            <button
              onClick={onOpenQuote}
              className="rounded-full bg-[#a43716] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#c54f2c] transition-all shadow-md active:scale-[0.98] cursor-pointer"
            >
              Book a site check →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
