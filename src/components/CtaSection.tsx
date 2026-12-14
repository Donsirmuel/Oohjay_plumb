import React from 'react';
import { ArrowRight } from 'lucide-react';

interface CtaSectionProps {
  onOpenQuote: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onOpenQuote }) => {
  return (
    <section className="relative bg-[#191513] text-white py-16 sm:py-20 md:py-24 px-5 sm:px-8 md:px-12 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/master-bathroom-ensuite.webp"
          alt="Master bathroom ensuite in Abeokuta — basin, shower and watertight finish as installed"
          className="w-full h-full object-cover opacity-25 filter brightness-[0.7]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#191513] via-[#191513]/80 to-[#191513]/90" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-5 md:space-y-6">
        <p className="text-[11px] sm:text-xs font-semibold tracking-[0.1em] text-[#ffdcbd] uppercase">
          Abeokuta, Lagos &amp; across Nigeria
        </p>

        <h2 className="font-['Fraunces',serif] text-2xl sm:text-3xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#f6f0ea]">
          Need a plumber you can actually count on?
        </h2>

        <p className="text-sm sm:text-base text-[#e7e1dc] leading-relaxed max-w-2xl mx-auto">
          Tell us what needs fixing or fitting. We will walk you through what is required and agree on a clear price before touching a single pipe.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          <button
            onClick={onOpenQuote}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#a43716] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#c54f2c] transition-all shadow-md active:scale-[0.98] cursor-pointer"
          >
            <span>Book a plumber</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="https://wa.me/2349031386928?text=Hello%20Ooh%20Jay%2C%20I%20would%20like%20help%20with%20a%20plumbing%20job."
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 hover:bg-white/15 px-7 py-3.5 text-sm font-medium text-white transition-all active:scale-[0.98]"
          >
            WhatsApp: +234 903 138 6928
          </a>
        </div>

        <p className="text-xs text-[#e7e1dc]/70">Send photos anytime — quotes are free</p>
      </div>
    </section>
  );
};

